'use strict';

const DEFAULT_MAX_ITERATIONS = 3;
const MAX_ITERATIONS = 5;
const MAX_COMPLETE_AT = MAX_ITERATIONS + 1;
const MAX_GOAL_LENGTH = 120;
const MAX_CONTENT_LENGTH = 160;
const INPUT_KEYS = ['goal', 'completeAt', 'maxIterations'];
const RESPONSE_KEYS = ['iteration', 'decision', 'content'];

class ContractError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ContractError';
    this.code = code;
  }
}

function isPlainRecord(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  try {
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
  } catch (error) {
    return false;
  }
}

function assertAllowedKeys(value, allowed, code) {
  let keys;
  try {
    keys = Object.keys(value);
  } catch (error) {
    throw new ContractError(code, 'Contract fields could not be inspected.');
  }
  if (keys.some(key => !allowed.includes(key))) {
    throw new ContractError(code, 'The contract contains an unsupported field.');
  }
}

function validateInput(input) {
  try {
    if (!isPlainRecord(input)) {
      throw new ContractError('invalid_input', 'Input must be a plain object.');
    }
    assertAllowedKeys(input, INPUT_KEYS, 'unsupported_input_field');

    if (typeof input.goal !== 'string' || input.goal.trim().length === 0 || input.goal.length > MAX_GOAL_LENGTH) {
      throw new ContractError('invalid_goal', 'goal must be a non-empty string of at most ' + MAX_GOAL_LENGTH + ' characters.');
    }
    if (!Number.isInteger(input.completeAt) || input.completeAt < 1 || input.completeAt > MAX_COMPLETE_AT) {
      throw new ContractError('invalid_complete_at', 'completeAt must be an integer from 1 through ' + MAX_COMPLETE_AT + '.');
    }

    const maxIterations = input.maxIterations === undefined ? DEFAULT_MAX_ITERATIONS : input.maxIterations;
    if (!Number.isInteger(maxIterations) || maxIterations < 1 || maxIterations > MAX_ITERATIONS) {
      throw new ContractError('invalid_iteration_limit', 'maxIterations must be an integer from 1 through ' + MAX_ITERATIONS + '.');
    }

    return {
      goal: input.goal.trim(),
      completeAt: input.completeAt,
      maxIterations
    };
  } catch (error) {
    if (error instanceof ContractError) throw error;
    throw new ContractError('invalid_input', 'Input could not be inspected.');
  }
}

function validateAgentResponse(response, expectedIteration) {
  try {
    if (!isPlainRecord(response)) return 'invalid_response';
    assertAllowedKeys(response, RESPONSE_KEYS, 'invalid_response');
    if (!Number.isInteger(response.iteration) || response.iteration !== expectedIteration) return 'invalid_response';
    if (response.decision !== 'continue' && response.decision !== 'complete') return 'invalid_response';
    if (typeof response.content !== 'string' || response.content.trim().length === 0 ||
        response.content.length > MAX_CONTENT_LENGTH) return 'invalid_response';
    return null;
  } catch (error) {
    return 'invalid_response';
  }
}

function createLocalAgent(completeAt) {
  return function localAgent(request) {
    const decision = request.iteration >= completeAt ? 'complete' : 'continue';
    const content = decision === 'complete'
      ? 'Completed: ' + request.goal
      : 'Progress ' + request.iteration + ' of ' + completeAt + ': ' + request.goal;
    return { iteration: request.iteration, decision, content };
  };
}

function makeResult(ok, status, stopReason, steps, answer, error) {
  return { ok, status, stopReason, steps, answer, error };
}

function rejectedResult(stopReason, type, code, message) {
  return makeResult(false, 'rejected', stopReason, [], null, { type, code, message });
}

function failedResult(stopReason, steps, type, code, message) {
  return makeResult(false, 'failed', stopReason, steps, null, { type, code, message });
}

function runAgent(input, agent) {
  let request;
  try {
    request = validateInput(input);
  } catch (error) {
    return rejectedResult(
      'invalid_input',
      'input_contract',
      error instanceof ContractError ? error.code : 'invalid_input',
      error instanceof ContractError ? error.message : 'Input could not be inspected.'
    );
  }

  const selectedAgent = agent === undefined ? createLocalAgent(request.completeAt) : agent;
  if (typeof selectedAgent !== 'function') {
    return rejectedResult('invalid_agent', 'agent_contract', 'invalid_agent', 'agent must be a synchronous function.');
  }

  const steps = [];
  for (let iteration = 1; iteration <= request.maxIterations; iteration += 1) {
    let response;
    try {
      response = selectedAgent({
        goal: request.goal,
        iteration,
        maxIterations: request.maxIterations
      });
    } catch (error) {
      steps.push({ iteration, outcome: 'failed', decision: null, content: null, errorCode: 'agent_error' });
      return failedResult(
        'agent_error',
        steps,
        'agent_execution',
        'agent_error',
        'The agent raised an error during execution.'
      );
    }

    const responseError = validateAgentResponse(response, iteration);
    if (responseError) {
      steps.push({ iteration, outcome: 'rejected', decision: null, content: null, errorCode: responseError });
      return failedResult(
        'invalid_response',
        steps,
        'agent_contract',
        responseError,
        'The agent response did not satisfy the response contract.'
      );
    }

    steps.push({
      iteration,
      outcome: 'accepted',
      decision: response.decision,
      content: response.content
    });
    if (response.decision === 'complete') {
      return makeResult(true, 'succeeded', 'completed', steps, response.content, null);
    }
  }

  return failedResult(
    'max_iterations',
    steps,
    'loop_exhausted',
    'max_iterations',
    'The agent did not complete within the configured iteration limit.'
  );
}

function createDemoOutput() {
  return {
    completed: runAgent({ goal: 'prepare a local outline', completeAt: 2, maxIterations: 3 }),
    exhausted: runAgent({ goal: 'finish every stage', completeAt: 5, maxIterations: 2 }),
    invalidInput: runAgent({ goal: '   ', completeAt: 1, maxIterations: 2 }),
    invalidResponse: runAgent(
      { goal: 'check response validation', completeAt: 1, maxIterations: 3 },
      request => ({ iteration: request.iteration, decision: 'finish', content: 'Not an allowed decision.' })
    ),
    agentError: runAgent(
      { goal: 'handle an execution error', completeAt: 1, maxIterations: 3 },
      () => { throw new Error('controlled local fixture error'); }
    )
  };
}

if (require.main === module) {
  process.stdout.write(JSON.stringify(createDemoOutput(), null, 2) + '\n');
}

module.exports = {
  DEFAULT_MAX_ITERATIONS,
  MAX_ITERATIONS,
  ContractError,
  validateInput,
  validateAgentResponse,
  runAgent,
  createDemoOutput
};

'use strict';

const DEFAULT_MAX_ATTEMPTS = 3;
const MAX_ATTEMPTS = 5;
const MAX_GRAPH_NODES = 20;
const MAX_INPUT_LENGTH = 120;
const MAX_OUTPUT_LENGTH = 256;
const IDENTIFIER_PATTERN = /^[a-z][a-z0-9-]{0,31}$/;
const STRATEGIES = ['accept-first', 'repair-once', 'always-reject', 'throw'];
const TASK_KEYS = ['id', 'input', 'strategy', 'maxAttempts', 'dependsOn'];

class HarnessContractError extends Error {
  constructor(code, message, taskId) {
    super(message);
    this.name = 'HarnessContractError';
    this.code = code;
    if (typeof taskId === 'string') this.taskId = taskId;
  }
}

function isRecord(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function checkKeys(value, allowedKeys, code) {
  if (Object.keys(value).some(key => !allowedKeys.includes(key))) {
    throw new HarnessContractError(code, 'The contract contains an unsupported field.');
  }
}

function validateIdentifier(value, field, taskId) {
  if (typeof value !== 'string' || !IDENTIFIER_PATTERN.test(value)) {
    throw new HarnessContractError(
      'invalid_identifier',
      field + ' must start with a lowercase letter and contain at most 32 lowercase letters, digits, or hyphens.',
      taskId
    );
  }
}

function validateTask(task) {
  if (!isRecord(task)) {
    throw new HarnessContractError('invalid_task', 'A task must be a plain object.');
  }
  checkKeys(task, TASK_KEYS, 'unknown_task_field');

  validateIdentifier(task.id, 'Task identifier');
  const taskId = task.id;

  if (typeof task.input !== 'string' || task.input.trim().length === 0 || task.input.length > MAX_INPUT_LENGTH) {
    throw new HarnessContractError(
      'invalid_input',
      'Task input must be a non-empty string of at most ' + MAX_INPUT_LENGTH + ' characters.',
      taskId
    );
  }
  if (typeof task.strategy !== 'string' || !STRATEGIES.includes(task.strategy)) {
    throw new HarnessContractError('invalid_strategy', 'Task strategy is not one of the fixed example strategies.', taskId);
  }

  const maxAttempts = task.maxAttempts === undefined ? DEFAULT_MAX_ATTEMPTS : task.maxAttempts;
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > MAX_ATTEMPTS) {
    throw new HarnessContractError(
      'invalid_attempt_limit',
      'maxAttempts must be an integer from 1 through ' + MAX_ATTEMPTS + '.',
      taskId
    );
  }

  const dependsOn = task.dependsOn === undefined ? [] : task.dependsOn;
  if (!Array.isArray(dependsOn)) {
    throw new HarnessContractError('invalid_dependencies', 'dependsOn must be an array of task identifiers.', taskId);
  }
  const seenDependencies = new Set();
  for (const dependency of dependsOn) {
    validateIdentifier(dependency, 'Dependency identifier', taskId);
    if (seenDependencies.has(dependency)) {
      throw new HarnessContractError('duplicate_dependency', 'A task cannot repeat a dependency.', taskId);
    }
    seenDependencies.add(dependency);
  }

  return {
    id: taskId,
    input: task.input,
    strategy: task.strategy,
    maxAttempts,
    dependsOn: dependsOn.slice()
  };
}

function validateOutput(candidate, taskId, attempt) {
  if (!isRecord(candidate)) return 'invalid_output';
  if (Object.keys(candidate).some(key => !['taskId', 'attempt', 'result'].includes(key))) return 'invalid_output';
  if (candidate.taskId !== taskId || !Number.isInteger(candidate.attempt) || candidate.attempt !== attempt) {
    return 'invalid_output';
  }
  if (typeof candidate.result !== 'string' || candidate.result.trim().length === 0 ||
      candidate.result.length > MAX_OUTPUT_LENGTH) {
    return 'invalid_output';
  }
  return null;
}

function produceCandidate(task, attempt) {
  if (task.strategy === 'throw') {
    throw new Error('controlled handler failure');
  }
  if (task.strategy === 'always-reject' || (task.strategy === 'repair-once' && attempt === 1)) {
    return { taskId: task.id, attempt, result: 'draft: ' + task.input };
  }
  return { taskId: task.id, attempt, result: 'accepted: ' + task.input };
}

function runValidatedTask(task) {
  const history = [];
  for (let attempt = 1; attempt <= task.maxAttempts; attempt += 1) {
    let candidate;
    try {
      candidate = produceCandidate(task, attempt);
    } catch (error) {
      history.push({ attempt, status: 'failed', code: 'handler_error' });
      continue;
    }

    const outputError = validateOutput(candidate, task.id, attempt);
    if (outputError) {
      history.push({ attempt, status: 'rejected', code: outputError });
      continue;
    }
    if (!candidate.result.startsWith('accepted: ')) {
      history.push({ attempt, status: 'rejected', code: 'candidate_not_accepted' });
      continue;
    }
    history.push({ attempt, status: 'accepted', code: 'accepted' });
    return {
      ok: true,
      status: 'succeeded',
      taskId: task.id,
      attempts: attempt,
      output: candidate,
      error: null,
      history
    };
  }

  const lastAttempt = history[history.length - 1];
  const code = lastAttempt && lastAttempt.code === 'handler_error' ? 'handler_error' : 'attempt_limit';
  return {
    ok: false,
    status: 'failed',
    taskId: task.id,
    attempts: history.length,
    output: null,
    error: {
      type: 'attempt_limit',
      code,
      message: 'No acceptable result was produced within the configured attempt limit.'
    },
    history
  };
}

function contractFailure(error, type) {
  const failure = {
    type,
    code: error.code,
    message: error.message
  };
  if (error.taskId) failure.taskId = error.taskId;
  if (error.nodeId) failure.nodeId = error.nodeId;
  return failure;
}

function runTask(taskInput) {
  let task;
  try {
    task = validateTask(taskInput);
  } catch (error) {
    if (!(error instanceof HarnessContractError)) throw error;
    return {
      ok: false,
      status: 'rejected',
      taskId: error.taskId || null,
      attempts: 0,
      output: null,
      error: contractFailure(error, 'task_contract'),
      history: []
    };
  }
  return runValidatedTask(task);
}

function validateGraph(graph) {
  if (!isRecord(graph) || Object.keys(graph).some(key => key !== 'tasks') || !Array.isArray(graph.tasks)) {
    throw new HarnessContractError('invalid_graph', 'A graph must be a plain object with a tasks array.');
  }
  if (graph.tasks.length < 1 || graph.tasks.length > MAX_GRAPH_NODES) {
    throw new HarnessContractError(
      'invalid_graph_size',
      'A graph must contain between 1 and ' + MAX_GRAPH_NODES + ' tasks.'
    );
  }

  const tasks = [];
  const taskIds = new Set();
  for (const taskInput of graph.tasks) {
    let task;
    try {
      task = validateTask(taskInput);
    } catch (error) {
      if (error instanceof HarnessContractError) {
        if (error.taskId) error.nodeId = error.taskId;
        throw error;
      }
      throw error;
    }
    if (taskIds.has(task.id)) {
      throw new HarnessContractError('duplicate_task_id', 'Graph task identifiers must be unique.', task.id);
    }
    taskIds.add(task.id);
    tasks.push(task);
  }

  for (const task of tasks) {
    for (const dependency of task.dependsOn) {
      if (dependency === task.id) {
        throw new HarnessContractError('self_dependency', 'A task cannot depend on itself.', task.id);
      }
      if (!taskIds.has(dependency)) {
        throw new HarnessContractError('unknown_dependency', 'A dependency must name a task in the same graph.', task.id);
      }
    }
  }

  const pending = new Set(tasks.map(task => task.id));
  const plan = [];
  while (pending.size > 0) {
    const ready = tasks
      .filter(task => pending.has(task.id) && task.dependsOn.every(dependency => !pending.has(dependency)))
      .map(task => task.id)
      .sort();
    if (ready.length === 0) {
      throw new HarnessContractError('dependency_cycle', 'The graph contains a dependency cycle.');
    }
    const next = ready[0];
    pending.delete(next);
    plan.push(next);
  }

  return { tasks, plan };
}

function runGraph(graphInput) {
  let validated;
  try {
    validated = validateGraph(graphInput);
  } catch (error) {
    if (!(error instanceof HarnessContractError)) throw error;
    return {
      ok: false,
      status: 'rejected',
      error: contractFailure(error, 'graph_contract'),
      plan: [],
      executionOrder: [],
      results: []
    };
  }

  const tasksById = new Map(validated.tasks.map(task => [task.id, task]));
  const statuses = new Map();
  const results = [];
  const executionOrder = [];

  for (const taskId of validated.plan) {
    const task = tasksById.get(taskId);
    const failedDependency = task.dependsOn.find(dependency => statuses.get(dependency) !== 'succeeded');
    if (failedDependency) {
      statuses.set(taskId, 'blocked');
      results.push({
        ok: false,
        status: 'blocked',
        taskId,
        attempts: 0,
        output: null,
        error: {
          type: 'dependency_failure',
          code: 'dependency_failed',
          message: 'A prerequisite did not succeed.',
          dependencyId: failedDependency
        },
        history: []
      });
      continue;
    }

    executionOrder.push(taskId);
    const result = runValidatedTask(task);
    statuses.set(taskId, result.ok ? 'succeeded' : 'failed');
    results.push(result);
  }

  const ok = results.every(result => result.ok);
  return {
    ok,
    status: ok ? 'succeeded' : 'failed',
    error: null,
    plan: validated.plan,
    executionOrder,
    results
  };
}

function createDemoResult() {
  return {
    retry: runTask({
      id: 'repair-example',
      input: 'local sample',
      strategy: 'repair-once'
    }),
    exhausted: runTask({
      id: 'bounded-failure',
      input: 'no accepted candidate',
      strategy: 'always-reject',
      maxAttempts: 2
    }),
    graph: runGraph({
      tasks: [
        { id: 'review', input: 'review note', strategy: 'accept-first', dependsOn: ['draft'] },
        { id: 'draft', input: 'draft note', strategy: 'accept-first' }
      ]
    }),
    dependencyFailure: runGraph({
      tasks: [
        { id: 'blocked-child', input: 'child data', strategy: 'accept-first', dependsOn: ['reject-node'] },
        { id: 'independent', input: 'independent data', strategy: 'accept-first' },
        { id: 'reject-node', input: 'reject data', strategy: 'always-reject', maxAttempts: 2 }
      ]
    })
  };
}

if (require.main === module) {
  process.stdout.write(JSON.stringify(createDemoResult(), null, 2) + '\n');
}

module.exports = {
  DEFAULT_MAX_ATTEMPTS,
  MAX_ATTEMPTS,
  MAX_GRAPH_NODES,
  HarnessContractError,
  validateTask,
  validateOutput,
  runTask,
  validateGraph,
  runGraph,
  createDemoResult
};

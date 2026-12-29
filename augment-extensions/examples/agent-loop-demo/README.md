# Agent Loop Demo

Small, deterministic bounded-loop agent that shows harness patterns, contract validation, and graceful failure.

## Overview

This example runs a synchronous local agent through a bounded harness. The harness validates its input before calling the agent, validates every response before using it, and returns a stable result for completion, exhaustion, contract rejection, invalid responses, and agent errors.

The included local agent follows a configured completion turn. It has no model provider, network, credentials, package installation, filesystem writes, clock reads, or external commands. The completion turn is fixture configuration, not an estimate of model behavior.

## Contracts and limits

The harness input is a plain object with exactly these fields:

- `goal`: non-empty string after trimming, at most 120 characters.
- `completeAt`: integer from 1 through 6. The local agent returns `complete` on this turn. A value of 6 lets the example demonstrate exhaustion with the maximum five-turn limit.
- `maxIterations`: optional integer from 1 through 5. It defaults to 3.

The harness calls a synchronous agent with `{ goal, iteration, maxIterations }`. Each response must be a plain object with exactly `iteration`, `decision`, and `content`. The iteration must match the current turn. Decision must be `continue` or `complete`; content must be a non-empty string of at most 160 characters. Unknown response fields and Promise results are rejected.

The final result always contains `ok`, `status`, `stopReason`, `steps`, `answer`, and `error`. `status` is `succeeded`, `rejected`, or `failed`. A successful result has `stopReason: "completed"`, the final response content in `answer`, and `error: null`. A rejected input or agent configuration has no steps. Invalid responses, thrown agent errors, and exhaustion are failed results with a null answer and a structured error. Step records show every agent call, including an invalid response or a thrown error.

The harness never retries a malformed response or a thrown agent error. A `continue` response consumes one turn. If no `complete` response arrives by `maxIterations`, the result is `failed` with `stopReason: "max_iterations"`; earlier progress text is not promoted to a final answer.

`maxIterations` caps agent calls, not elapsed time. A synchronous callback that never returns can block this process; this small harness is not a timeout or sandbox.

## Usage

Prerequisite: Node.js 16 or newer. From this module directory, run:

```console
node examples/agent-loop-demo.cjs
```

The command prints deterministic JSON with five cases: completed, exhausted, invalidInput, invalidResponse, and agentError. Each case uses the same public result shape. The two invalid agent cases use local callbacks to demonstrate the harness boundary. They do not contact a provider.

Representative outcomes:

- `completed` stops on its second response and returns that response as the answer.
- `exhausted` records exactly two `continue` responses because its configured maximum is two.
- `invalidInput` is rejected before the agent is called.
- `invalidResponse` stops after the first malformed response and reports `invalid_response`.
- `agentError` stops after the first thrown error and reports `agent_error` without exposing exception text.

These descriptions document the fixture behavior. Run the command to produce the JSON for the current checkout.

## Installation and GUI

~~~console
augx link examples/agent-loop-demo
augx show examples/agent-loop-demo README.md
~~~

The GUI browses the README and runnable example as static text. Linking adds the module through the standard module workflow; it does not execute the example.

## Contents

- `README.md`: input, response, and result contracts, bounds, failure behavior, and run instructions.
- `examples/agent-loop-demo.cjs`: the harness, validators, local agent, and runnable fixture cases.
- `module.json` and `metadata.json`: aligned module metadata and declared GUI assets.
- `CHANGELOG.md`: module history.

## Character Count

~12,936 characters.

## Version

1.0.0

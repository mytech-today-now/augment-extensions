# Agent Harness Example

Minimal, deterministic agent harness with bounded loops, validated contracts, and dependency graph (pairs with workflows/agent-engineering).

This module is a local educational reference. It shows a small contract, a bounded candidate-and-check loop, and a stable dependency graph using fixed in-memory handlers. For fuller agent roles, authorization, verification, durable state, and recovery guidance, see [Agent Engineering Workflow](../../workflows/agent-engineering/README.md).

## Overview

Run the included CommonJS example with Node.js to see successful repair, bounded exhaustion, deterministic graph order, and prerequisite failure handling.

## Scope and safety

The example uses only built-in Node.js features. It makes no network calls, reads no credentials, writes no files, and invokes no external commands or model providers. The strategies are fixed inside the example; input text is treated only as data.

This is not a production scheduler, sandbox, distributed worker system, exactly-once executor, or safe executor for untrusted code. Its limits make the teaching loop and graph finite. They do not isolate JavaScript from its host process.

## Contracts and limits

A task has a lowercase identifier, a non-empty input string of at most 120 characters, and one fixed strategy: accept-first, repair-once, always-reject, or throw. The optional attempt limit defaults to 3 and must be an integer from 1 through 5. Dependencies are optional task identifier arrays.

Each candidate must contain the matching task identifier, the current positive attempt number, and a non-empty result string of at most 256 characters. The fixed checker accepts only results beginning with accepted:. A rejected candidate or a controlled handler exception uses one attempt. Neither can exceed the configured limit. Error results include short codes and bounded attempt history, not exception text.

The graph accepts 1 through 20 tasks. It rejects duplicate identifiers, unknown or repeated dependencies, self-dependencies, invalid task contracts, and cycles before invoking any handler. A stable topological plan selects the alphabetically first ready task. Execution is sequential. A task whose prerequisite did not succeed is marked blocked and is skipped; independent tasks continue.

## Usage

Prerequisite: Node.js 16 or newer. No package installation is needed.

From this module directory, run:

```console
node examples/agent-harness.cjs
```

The program prints deterministic JSON with four results:

- retry succeeds on attempt 2 after the checker rejects the first draft.
- exhausted fails after its configured limit of 2 attempts.
- graph succeeds in the stable order draft, review.
- dependencyFailure shows a failed prerequisite, a blocked child, and a successful independent task.

The top-level output keys are retry, exhausted, graph, and dependencyFailure. Task results include ok, status, taskId, attempts, output or error, and a short history. Graph results also include plan, executionOrder, and per-task results. Invalid task or graph contracts return status rejected with attempts or executionOrder empty.

The example has no temporary output, so there is nothing to clean up.

## Installation

~~~console
augx link examples/agent-harness
augx show examples/agent-harness README.md
~~~

## Contents

- README.md - scope, contracts, limits, and run instructions
- examples/agent-harness.cjs - fixed handlers, validators, bounded runner, graph runner, and runnable demo
- module.json and metadata.json - aligned module metadata and declared GUI assets
- CHANGELOG.md - module history

## Character Count

~16,467 characters

## Version

1.0.0

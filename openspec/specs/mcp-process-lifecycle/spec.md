# mcp-process-lifecycle Specification

## Purpose

Defines ownership and bounded cancellation behavior for process trees started by stdio MCP requests.

## Requirements

### Requirement: Stdio MCP cancellation terminates only its owned process tree

For a stdio MCP request, Augx MUST establish ownership of the launched process tree. On timeout or abort, it MUST request graceful termination and forcefully terminate any remaining owned processes after the configured grace period. Cleanup MUST be idempotent and the cancellation result MUST settle once.

#### Scenario: Abort stops a wrapper and its worker

- **GIVEN** a stdio MCP command starts a worker process
- **WHEN** the request is aborted
- **THEN** Augx rejects the request as cancelled and stops the launched process tree within the configured cleanup bound

#### Scenario: Timeout stops a wrapper and its worker

- **GIVEN** a stdio MCP command starts a worker and returns no response
- **WHEN** the request reaches its timeout
- **THEN** Augx reports the timeout and stops the launched process tree within the configured cleanup bound

#### Scenario: Independent processes survive cancellation

- **GIVEN** an unrelated process is running outside the launched MCP process tree
- **WHEN** the MCP request is aborted or times out
- **THEN** Augx leaves the unrelated process running

#### Scenario: Normal response behavior is preserved

- **GIVEN** a stdio MCP command returns a valid JSON-RPC response
- **WHEN** the response is received before timeout or abort
- **THEN** Augx returns the response without terminating the process tree

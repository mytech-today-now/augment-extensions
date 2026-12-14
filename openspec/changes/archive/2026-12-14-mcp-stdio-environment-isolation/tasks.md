# Tasks

## 1. Environment configuration

- [x] 1.1 Add the `inheritEnv` stdio config field, fail-closed name validation, `--inherit-env` parsing, and HTTP-option rejection; verify with the focused MCP command tests and CLI parser tests.
- [x] 1.2 Document the exact POSIX and Windows baselines, allowlist syntax, and environment precedence in the README; verify the examples match the CLI help and config contract.

## 2. Runtime isolation

- [x] 2.1 Build the child environment from the platform baseline, allowlisted variables, and resolved config values in that order; redact all final values and make missing references actionable; verify with `npm run test:vitest -- cli/src/utils/__tests__/mcp-integration.test.ts`.
- [x] 2.2 Update the isolated real-child fixture to prove ambient sentinel absence, PATH and token availability, safe errors, and a successful JSON-RPC response; verify with `npm test -- --runInBand cli/src/commands/__tests__/mcp.test.ts`.

## 3. Integration and tracking

- [x] 3.1 Link Beads issue `bd-8aex`, the OpenSpec change, capability, and affected files in coordination tracking; verify JSON parsing and the final `bd show` status.
- [x] 3.2 Run the requested focused tests, build, lint, and strict OpenSpec validation; record exact outcomes before closing the Beads issue.

## Workflow follow-up

- Archive the OpenSpec change after all tracked acceptance checks pass and verify the archived change and updated canonical spec.

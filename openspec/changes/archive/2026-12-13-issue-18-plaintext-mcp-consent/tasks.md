# Tasks

## 1. Clarify add consent and preserve secure persistence

- [x] 1.1 Update MCP add help, default rejection, pre-save warning, and README guidance to state that `--allow-plaintext-env` is explicit consent in any TTY state and recommend full `${NAME}` references backed by the parent process environment; verify the published help and documentation show no configured values.
- [x] 1.2 Add noninteractive add regressions proving literals fail before the writer without the flag, the explicit flag warns before persistence without displaying values, and the real opt-in save retains POSIX `0600` permissions; run the focused Jest parser and command tests.

## 2. Keep legacy runtime warnings safe and useful

- [x] 2.1 Update list and stdio runtime warning guidance while preserving legacy literal compatibility; verify the focused MCP integration tests cover reference resolution, warning text, echoed-value redaction, and secure config permissions.

## 3. Track and validate the change

- [x] 3.1 Update `.augment/coordination.json` to relate `bd-4stf`, `mcp-config-integrity`, the OpenSpec change, and affected files; verify JSON parsing and query the affected file through `augx coord`.
- [x] 3.2 Run the focused parser, warning, redaction, permission, and strict OpenSpec validation commands; verify their outcomes and the final `bd show bd-4stf` status.

## Workflow follow-up

- The completed change was archived after focused validation, as required by the repository OpenSpec workflow.

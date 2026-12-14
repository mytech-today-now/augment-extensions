# Proposal

## Why

Literal MCP environment values can be intentionally saved with `--allow-plaintext-env`, but the shared `.augment/mcp/servers.json` file may be committed or shared. The option is already opt-in; its consent meaning and safer alternative should be clearer in noninteractive use and in add and runtime warnings.

## What Changes

- Keep literal values rejected before configuration mutation unless `--allow-plaintext-env` is explicitly supplied.
- Clarify in command help and the pre-save warning that the option is explicit consent to plaintext storage, including for noninteractive invocations.
- Point add and legacy runtime warnings to full `${NAME}` references resolved from the parent process environment, without displaying configured values.
- Preserve legacy runtime compatibility, atomic saves, and owner-only POSIX permissions.
- Add regressions for noninteractive consent, warning order and redaction, runtime compatibility and redaction, parser help, and secure file mode.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `mcp-config-integrity`: Clarify explicit plaintext consent in noninteractive use and require safe environment-reference guidance in add and legacy runtime warnings.

## Impact

The change affects `cli/src/cli.ts`, `cli/src/commands/mcp.ts`, `cli/src/utils/mcp-integration.ts`, their focused tests, the MCP configuration integrity spec, and the README MCP guidance. No dependencies or config schema changes are needed.

Tracked in Beads as `bd-4stf`.

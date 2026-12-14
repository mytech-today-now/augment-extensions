# Proposal

## Why

Augx currently gives each stdio MCP child the full parent process environment, exposing unrelated CI, cloud, package, and host credentials to a server that did not request them. The existing config already supports explicit launch-time environment references, so child launch can use a narrow documented baseline and explicit grants instead.

## What Changes

- Replace broad environment inheritance with a documented platform baseline, configured `env` values, and optional per-server inherited variable names.
- Add `inheritEnv` configuration and an `augx mcp add --inherit-env` option for deliberate additional inheritance.
- Validate allowlists before saving or spawning; fail closed on invalid names.
- Redact all values passed to a stdio child and make missing `${NAME}` references actionable without printing values.
- Add an isolated real-child regression for ambient-secret absence, PATH availability, explicit references, safe errors, and a working JSON-RPC exchange.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `mcp-config-integrity`: Define the stdio child environment baseline, explicit inheritance allowlist, validation, and diagnostic redaction contract.

## Impact

The change affects `cli/src/utils/mcp-integration.ts`, MCP CLI parsing and help, `README.md`, MCP unit and integration tests, the `mcp-config-integrity` spec, and coordination tracking. It adds no dependency and preserves the stdio protocol, cancellation, output limits, framing, and existing explicit environment references. Tracked by Beads issue `bd-8aex`, sourced from `ai-prompts/pre-mortem-2026-12-14-01-04-29.html#issue-01`.

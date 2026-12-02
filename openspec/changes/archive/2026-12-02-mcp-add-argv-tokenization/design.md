# Design

## Context

See proposal.md for the failure mode and scope. The existing `parseSkillCliCommand` tokenizer already defines a shell-free quoting grammar, while MCP execution passes `config.command` and `config.args` separately to `spawnCommand`.

## Goals / Non-Goals

**Goals:** Reuse one tokenizer for skill commands and MCP arguments; validate all user-supplied add options before persistence; return safe failures while relying on the existing atomic configuration writer.

**Non-Goals:** Add shell execution, change MCP transport support, rewrite server command paths, add dependencies, or change the persisted configuration schema.

## Decisions

- Extract the current tokenizer into a shared argument-string parser and keep `parseSkillCliCommand` as a wrapper that requires a nonempty executable. This gives MCP add the same established grammar and preserves skill command behavior.
- Treat whitespace as a separator only outside quotes. Both quote styles group text; an empty quoted group starts an empty argument. In double quotes, `\"` and `\\` represent a literal quote and backslash; other backslashes remain literal. No shell operators, variable expansion, or command substitutions are interpreted.
- Parse `--env` as JSON and accept only a non-array object with string-valued properties. Map parse and shape failures to one static diagnostic so environment excerpts and values are never printed.
- Parse args and env before calling `addMCPServer`. Preserve the supplied command and stdio transport. Keep known read and unsupported-transport messages; map other add/save failures to a safe message that states no registration was saved and the prior configuration was retained.
- Expand `mcp add --help` with the grammar and a PowerShell-friendly quoted Windows path example. For arguments ending in a backslash inside double quotes, document doubling the final backslash before the closing quote.

## Risks / Trade-offs

- [Users may assume POSIX shell expansion] → Help explicitly says metacharacters remain literal and provides an argv example.
- [The grammar intentionally differs from platform shell parsing] → It remains cross-platform because tokenization is independent of the invoking shell; the command receives the resulting argv directly.
- [Unexpected writer errors lose low-level detail in command output] → The writer continues to throw stage-specific sanitized errors to programmatic callers; the command presents the required safe recovery message.

## Migration Plan

No persisted schema migration is required. Existing unquoted, space-separated `--args` values continue to split into arguments. Users can quote values with spaces; invalid quotes and env shapes fail before any configuration write.

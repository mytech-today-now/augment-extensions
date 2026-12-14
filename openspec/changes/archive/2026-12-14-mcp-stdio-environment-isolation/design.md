# Design

## Context

`runMCPJSONRPCRequest` resolves configured values immediately before a stdio spawn, but currently spreads all of `process.env` into the child. Runtime configuration already passes through `assertMCPServerConfig`; the CLI parses `--env` before the shared config is changed. The new behavior is defined in the `mcp-config-integrity` delta.

## Goals / Non-Goals

**Goals:**

- Build one final child environment from bounded parent values and explicit server configuration.
- Keep configured environment references, command lookup, protocol handling, and safe diagnostics working.
- Provide a per-server opt-in for additional parent variables.

**Non-Goals:**

- Change MCP request framing, cancellation, timeouts, output limits, or HTTP transport.
- Make unset `inheritEnv` entries mandatory; only explicit `${NAME}` references require a value.

## Decisions

1. **Use a narrow platform baseline.** POSIX children receive `PATH`. Windows children receive `PATH`, `SystemRoot`, `WINDIR`, `COMSPEC`, `PATHEXT`, `SystemDrive`, `TEMP`, and `TMP`. Do not pass `HOME`, `USERPROFILE`, locale, package, cloud, or CI variables by default. This preserves command lookup and Windows startup needs while keeping user and developer context opt-in. The alternative of copying common developer variables by default retains unnecessary exposure.
2. **Use `inheritEnv` as an opt-in list.** Persist `inheritEnv: ["NAME"]` on a stdio server and accept comma-separated names with `--inherit-env`. Validate names both when adding a server and when reading saved configuration. Skip allowlisted names that are unset; exact `${NAME}` references remain required and fail before spawn. This avoids adding a second value-bearing secret configuration format.
3. **Merge in a fixed order.** Copy baseline values, then allowlisted parent values, then resolved configured `env` values. Configured values therefore win on name collisions. Match variable names case-insensitively on Windows to avoid duplicate aliases such as `Path` and `PATH`.
4. **Redact the final environment.** Collect every non-empty value in the final child environment and pass that set to existing diagnostic redaction. Keep raw environment objects and exception stacks out of errors. The alternative of redacting only configured `env` values leaves allowlisted or baseline values exposed if a child echoes them.
5. **Give missing references cross-platform recovery guidance.** Name the missing variable and provide PowerShell and POSIX shell examples using a placeholder value, or direct the user to remove the saved reference. Never include a resolved or example secret value.

## Risks / Trade-offs

- [Compatibility] An MCP server that depends on an unlisted variable such as `HOME` may stop working → document `--inherit-env` and the JSON `inheritEnv` field so the needed variable can be granted explicitly.
- [Diagnostic readability] Redacting baseline values such as `PATH` can obscure matching text in child output → retain the existing bounded, sanitized diagnostic format and prioritize secrecy.
- [Windows environment aliases] Case variants can otherwise create ambiguous child values → normalize collisions case-insensitively when constructing the child environment.

## Migration Plan

Existing configurations remain valid because `inheritEnv` is optional. Users who need additional variables can add them through `--inherit-env` or the server's `inheritEnv` array. Rollback requires reverting the code and documentation; it also restores full parent-environment inheritance, so do not treat rollback as a security-preserving mode.

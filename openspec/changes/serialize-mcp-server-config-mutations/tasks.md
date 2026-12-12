# Tasks

## 1. Serialize MCP configuration mutations

- [x] 1.1 Add a per-config cross-process lock and route add/remove through a read-validate-mutate-save transaction; verify lock timeout and persistence failures are sanitized, identify the affected path, and leave the existing config untouched.
- [x] 1.2 Add isolated concurrent distinct-add and remove/add process regressions plus temp-write and rename failure checks; verify preserved JSON, mode, environment references, unknown fields, and same-directory atomic replacement.

## 2. Verify and track the change

- [x] 2.1 Run focused MCP config, permission, add/remove, HTTP validation, available migration, build, and strict OpenSpec checks; report MCP migration-suite availability and record exact outcomes in Beads.
- [x] 2.2 Update the coordination manifest for `bd-6q4i`, the `mcp-config-integrity` spec, and all files created or changed by this work; verify the manifest remains valid JSON and tracks the affected files.

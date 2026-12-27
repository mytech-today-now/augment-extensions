# Synchronize and Recover Task State Safely

## Inspect the configured storage path

Beads behavior varies by CLI version, storage backend, and project configuration. Before synchronizing or recovering:

1. Read repository instructions and check `bd version` and the relevant `bd --help` output.
2. Inspect the configured backend and remote using that version's documented read-only commands. Do not print credential values into chat, issues, logs, or reports.
3. Confirm whether task data is local-only, shared through a configured Beads remote, or handled by another documented mechanism.
4. Check whether another writer is active and whether local or remote state may be newer.
5. Follow the project's documented backup and conflict process before any destructive repair.

Use read-only commands supported by the installed version to inspect its configuration and storage mode:

```sh
bd version
bd info --json
bd dolt status
bd dolt remote list
```

Remote listing output can contain private endpoints. Do not copy it into a task or report without review and redaction.

Do not run initialization, bootstrap, migration, remote adoption, import, or reset commands as a diagnostic. They can change project or database state. Ask the owner before changing a remote or storage mode.

## Keep Beads synchronization separate from Git

Current upstream documentation for Dolt-backed Beads describes `bd dolt pull` and `bd dolt push` for exchanging database history with the configured remote. The local `bd` CLI and project configuration determine which commands are supported. Check their help before use. Do not assume `bd sync` exists or means the same thing in every version.

Some versions also expose `bd sync` as a higher-level operation. In the authoring environment, its installed help describes a pull, conflict check, blocking-state repair, and push cycle with bounded retries. It may adopt the configured Git origin as a Beads remote. Treat it as a potentially mutating network operation, not as a read-only status check. Verify its exact behavior and target remote before running it.

For a Dolt-backed project, Beads data is stored and synchronized separately from ordinary source branches. A Beads push does not publish source changes, and a Git push does not necessarily publish Beads history. A generated JSONL file, when present, is an export for compatibility or interchange. Do not hand-edit it or treat it as the authoritative database or a complete backup.

Only synchronize when the project workflow calls for it. Pull and push behavior, auto-push, remote selection, retries, conflicts, and backup support depend on configuration and version. Never use a force option to make a failed sync appear successful. If a command fails or reports conflicts, preserve the error and local state, inspect the version-specific recovery instructions, and report which side is unverified. Do not select an automatic conflict strategy without authority from the project owner or documented policy.

## Recover conservatively

For missing, stale, malformed, or inconsistent records, preserve the observed error and compare the live tracker with its documented exports or backups. Do not delete a database, replace an export, reset history, or copy files from a live database while a writer is active. Use a version-supported backup or recovery workflow and verify the recovered task graph before resuming work.

If a dependency is absent or cannot be verified, do not silently remove the edge or claim the dependent task is ready. Resolve the ID, repository route, and intended relationship first. If the installed CLI rejects a command, stop and re-check its help rather than trying nearby flags against live state.

## Minimize sensitive task data

Treat issue titles, descriptions, comments, labels, exports, and handoff packets as shared and potentially long-lived. Include only the details required to perform and verify the work. Store secrets in the approved secret manager and refer to an authorized secret name only when necessary. Redact tokens, personal data, customer records, and private endpoints from examples, static exports, screenshots, and diagnostic output.

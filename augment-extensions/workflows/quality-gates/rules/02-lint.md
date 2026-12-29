# Lint and Formatting Gate

## Find the configured checks

Inspect the repository's package scripts, formatter and linter configuration, CI workflows, and contribution guidance. Identify which lint and formatting commands cover the changed files and what exit status or output counts as success.

## Run and record the right scope

1. Run the repository's configured checks for the affected scope.
2. If lint and formatting use separate commands, record both results.
3. Respect documented generated-file exclusions and include configuration or generated files when policy says they are in scope.
4. Record the exact command, working directory or target scope, relevant tool result, and outcome.

A command that linted only one package does not establish that another package passed. A formatter check is not a linter result.

Example evidence entry, with values taken from the consuming repository:

```text
Gate: Lint and formatting
Command: [exact configured command]
Scope: [files or packages actually checked]
Expected result: [repository-defined success criteria]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
```

If a required command cannot run, reports diagnostics, or covers less than the required scope, record NOT RUN or FAIL as appropriate and stop before commit or export. Fix authorized findings and rerun the affected checks.

# Record Gates, Stop, and Use Existing Exceptions

## Keep one truthful result per gate

Use the repository's task, review, or release record when one exists. For each gate, capture:

- Gate name and whether it is required or applicable.
- Exact command or other evidence source and the scope it covered.
- Outcome: PASS, FAIL, NOT RUN, or NOT APPLICABLE.
- Relevant diagnostics, skipped work, unresolved findings, and a safe reference to detailed output.
- For NOT APPLICABLE, the repository policy and change-scope reason.
- For an exception, the existing policy path, approval evidence, covered scope, and any required follow-up.

Do not paste credentials, secret candidates, private data, or unnecessary full logs into the record.

Example record fields, not a command to run:

```text
Gate: [name]
Required and applicable: [yes or no, with reason]
Command and scope: [actual command or evidence source]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
Exception: [existing policy and approval, or none]
```

## Make evidence current

Record the change state or revision the checks covered when the repository supports it. Any later edit that could affect a result makes that evidence stale. Rerun the affected gates and update the record before relying on it.

A passing check is a claim only about its actual command, configuration, input, and scope. Partial output, a successful build, a prior run, or a check on different files does not establish a pass for the current change.

## Stop before commit or export

Before commit or export, every applicable required gate must be PASS, unless an existing repository process explicitly permits and approves a scoped exception. Stop when a required gate fails, cannot run, has an unresolved finding, or lacks sufficient evidence. Fix issues within the authorized scope and rerun affected checks.

Do not create a new bypass, self-approve an exception, weaken a check, or proceed on the assumption that a missing result is acceptable. If required evidence cannot be obtained, leave the change uncommitted and unexported and report the blocker and next authorized step. This module is static guidance and does not technically prevent those operations.

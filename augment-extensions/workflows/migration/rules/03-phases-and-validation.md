# Phases and Validation

Turn the approved strategy into small changes that each have an owner, a recovery point, and an observable gate. Preserve the source baseline so that a passing target check has a meaningful comparison.

## Define each phase

For every phase, record:

- Scope, prerequisites, responsible implementer and reviewer, and affected users or systems.
- Exact source and target versions, configuration, or behavior being changed.
- A backup or recoverable checkpoint and evidence that it can be restored.
- Expected results, relevant checks, acceptance thresholds, and where results will be recorded.
- Stop conditions, rollback or forward-recovery criteria, communication owner, and next decision point.

Keep phases narrow enough that a failure can be localized. Avoid combining unrelated runtime, framework, data, deployment, and AI-tool changes unless their interaction itself must be tested.

## Validate each boundary

Run checks that exercise the affected behavior on the source baseline and the target phase. Select from the following according to risk and project policy:

- Unit tests for local logic, parsing, transformations, and edge cases.
- Integration and contract tests for boundaries between services, libraries, tools, and external consumers.
- End-to-end checks for routes, user journeys, commands, accessibility, and error recovery.
- Performance and capacity checks for latency, throughput, memory, cold start, and scale-sensitive behavior.
- Accessibility checks for keyboard access, semantics, focus, announcements, and assistive-technology workflows.
- Security checks for authentication, authorization, secret handling, dependencies, input handling, file access, and network access.
- Data-integrity checks for counts, schema, ordering, referential integrity, reconciliation, and replay behavior.
- Operational checks for deployment, monitoring, alerts, logs, backup restoration, rollback, and incident procedures.

Use the existing project harness and exact pinned toolchain. Add or adapt checks only where they can observe a migration contract. A mock can check a branch but cannot establish an external deployment or provider behavior.

## Gate each phase

Before proceeding, compare results with the source baseline and the approved acceptance criteria. Stop and notify the owner when a required check fails, an unexpected behavior appears, data cannot be reconciled, permissions broaden, a target feature is unavailable, or the recovery checkpoint is not usable. Do not waive a gate by editing the acceptance criterion after a failure without the required review.

Record each check with its command or procedure, tool version, scope, environment, result, relevant output or artifact, date, reviewer, and limitations. Use `NOT RUN`, `FAILED`, or `NOT VERIFIED` where appropriate. A build or test subset does not prove checks that were not run.

```text
check: <project-defined behavior>
baseline: <source result and environment>
target: <result and environment>
status: <PASS, FAILED, NOT RUN, or NOT VERIFIED>
```

## Review changes between phases

Review generated edits and configuration for unintended changes. Recheck the file list, package or deployment contents, lockfile changes, permissions, generated artifacts, route ownership, and user-visible defaults. Update the risk classification and recovery plan when new evidence changes an assumption.

# Migration Workflow Index

Use this index before changing a framework, language, runtime, or AI coding tool. A migration is a change to project behavior and operations. Linking this guidance does not execute one.

## Sequence

1. [Scope and inventory](01-scope-and-inventory.md): establish the source and target state, affected systems, constraints, owners, and success criteria.
2. [Compatibility and strategy](02-compatibility-and-strategy.md): check pinned versions, classify risks, and choose a suitable strategy.
3. [Phases and validation](03-phases-and-validation.md): define recoverable work phases, stop conditions, and evidence-based checks.
4. [Cutover, recovery, and cleanup](04-cutover-recovery-and-cleanup.md): plan release, monitoring, reconciliation, rollback or forward recovery, communication, and delayed retirement.
5. [AI coding-tool migration](05-ai-coding-tool-migration.md): inventory and map agent instructions, tools, permissions, integrations, models, and user workflows.

For a worked fictional case, see [Cursor to Claude Code](../examples/cursor-to-claude-code.md) or [Next.js Pages Router to App Router](../examples/nextjs-pages-to-app-router.md). Read [sources.md](../sources.md) for dated official documentation and evidence limits.

## Before starting

- Read the consuming project's `AGENTS.md`, `README`, contribution and release instructions, OpenSpec or equivalent plan, test policy, migration policy, and relevant linked modules.
- Confirm the exact source and proposed target versions from project-controlled files such as manifests, lockfiles, toolchain files, CI, and deployment configuration.
- Identify the people authorized to approve compatibility exceptions, downtime, data changes, permission changes, cutover, and rollback.
- Preserve a baseline and a recoverable checkpoint before changes. Do not treat an unverified backup as a recovery point.
- Keep scope bounded. Separate framework, runtime, data, provider, and tool changes when their interactions make combined validation unclear.

## Required record

Keep a short record that contains:

- Source state, target state, exact versions, constraints, affected systems, dependencies, owners, and success criteria.
- Inventory findings, evidence links, and any item marked uncertain, unsupported, or awaiting an owner decision.
- Chosen strategy with alternatives, phases, prerequisites, gates, checkpoints, stop conditions, and rollback or forward-recovery criteria.
- Baseline and target checks with commands or procedures, tool versions, results, environment, and date. Mark unrun checks as `NOT RUN` and unresolved behavior as `NOT VERIFIED`.
- Deployment, monitoring, reconciliation, communication, delayed cleanup, and the owner who authorizes each consequential step.

```text
source: <verified version and state>
target: <candidate version and state>
phase: <reviewable unit of change>
gate: <observable result and owner>
status: <VERIFIED, UNCERTAIN, or NOT VERIFIED>
```

## Stop and escalate

Pause dependent changes when the target version is unknown, authoritative support cannot be established, a behavior contract is unclear, a required owner decision is missing, a checkpoint cannot be restored, security or data integrity checks fail, or a phase gate fails. State the evidence gap and the specific decision needed. Do not turn an unknown into a compatibility claim.

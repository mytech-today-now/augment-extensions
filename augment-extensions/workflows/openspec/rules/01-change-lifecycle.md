# Change Lifecycle and Decision Gates

Use a written artifact lifecycle when a change needs durable agreement about behavior, scope, or completion. Keep each artifact tied to the problem it solves and stop at review gates when its inputs are incomplete.

## 1. Inspect before proposing

- Read applicable `AGENTS.md` files, project context, OpenSpec configuration, and the related source specifications.
- Check active changes for overlapping scope before starting a new one.
- Inspect the current worktree and preserve unrelated edits.
- Identify the required task tracker, coordination rules, test commands, and closeout path from the repository itself.
- Record unknowns that affect acceptance or architecture. Resolve those before committing to a design.

## 2. Propose a reviewable change

Write why the change is needed and what outcome users should see. State in-scope and out-of-scope behavior, constraints, assumptions, dependencies, and observable acceptance criteria. Identify which capabilities are new and which existing requirements change.

Do not use a proposal as a task dump. Keep design and implementation detail in the artifacts intended for those decisions.

## 3. Define the behavior contract

Create capability-scoped specification deltas from the accepted proposal. Make requirements testable, use the repository's requirement conventions, and cover important success, failure, and boundary cases. Do not restate unchanged requirements or invent a capability solely to satisfy a validator.

When the repository uses an OpenSpec CLI, check its reported status and instructions. The configured schema determines which artifacts are required and how they are formatted.

For the spec-driven CLI used in this repository, the opening commands are:

```bash
openspec new change <change-name>
openspec status --change <change-name>
openspec instructions proposal --change <change-name>
```

## 4. Plan implementation and evidence

Break accepted criteria and scenarios into ordered, actionable tasks. Each task names its output and how completion will be checked. Put the necessary test and documentation work in the task group that changes that behavior, then add a final integration check for cross-cutting behavior.

Use the repository task tracker where required. Record traceability with the fields or references the repository supports. A task checklist is not a live task database unless the repository explicitly implements that integration.

## 5. Hold implementation at gates

Before implementation, confirm the proposal, deltas, design decisions, tasks, and review status are sufficient under repository policy. At meaningful milestones, compare the code and evidence with the approved criteria.

If implementation requires a new behavior, broader scope, or a different contract, pause the dependent work. Update the proposal, specification, and tasks, then obtain the review required by the repository before proceeding.

## 6. Verify and close

Run the checks that map to the acceptance criteria and scenarios. State what passed, failed, was skipped, or remains unverified, and include the evidence and limits. Complete repository-specific synchronization, archive, issue closure, and delivery steps only when their conditions are met.

See [implementation gates and verification](04-implementation-gates-and-verification.md) and [closeout](05-closeout-and-boundaries.md) for the final gates.

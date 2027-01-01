# Accessibility Testing Rule Index

Use these rules to plan and report accessibility checks for the user interface behavior you change or review.

## Apply This Workflow to UI Changes

When using this module, read this index and the relevant rules whenever you change, add, or review user interface behavior. Start from the affected user flow, not from a scanner's available rules. Follow the consuming project's own policy, standard, target, platforms, test tools, owners, and approval process.

This is static guidance. It does not run a test, enforce a gate, approve a release, or certify that a product conforms to an accessibility standard.

## Choose the Relevant Rules

1. Read [Project authority and criteria](01-project-authority-and-criteria.md) to establish the project's sources of truth, target, platform, and applicable criteria.
2. Read [Plan by flow and risk](02-plan-by-flow-and-risk.md) to identify affected tasks, states, risks, and useful evidence.
3. Read [Automated checks](03-automated-checks.md) to select existing static analysis, scanners, component or browser tests, and CI checks.
4. Read [Manual evaluation](04-manual-evaluation.md) to choose applicable keyboard, focus, semantics, forms, dynamic behavior, visual, media, pointer, touch, and assistive technology checks.
5. Read [Results and issue handling](05-results-and-issue-handling.md) to report outcomes and findings with evidence and follow-up.
6. Read [Safe and platform-aware testing](06-safe-and-platform-aware-testing.md) before using sensitive data, external services, production-like environments, or standards outside web content.

## Working Sequence

- Identify the UI change, important user flows, states, and supported platforms.
- Inspect project requirements and name decisions that are missing or conflicting.
- Map checks to the established project target and affected risks.
- Add or update regression coverage when it can preserve an important check.
- Run checks that are available and authorized.
- Use human evaluation for questions automation cannot answer.
- Record pass, fail, blocked, not run, or not applicable with scope, evidence, and reasons.
- Assign unresolved issues and checks to a project owner when known.

## Keep Claims Within the Evidence

Report exactly which flow and environment were checked. Do not turn a scanner's clean result, a sample checklist, a mock, or a partial manual review into a general claim that the product is accessible or conforms to WCAG. A project conformance evaluation follows its own approved scope and process.

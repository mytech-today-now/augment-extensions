# Design System Workflow Index

Use this workflow to make shared design decisions explicit and maintainable. It does not choose an adopting project's design language, technology, owner, or policy. The consuming repository and its authorized maintainers remain the source of those decisions.

## Choose an entry point

| Situation | Start here | Expected result |
|---|---|---|
| The source of truth or decision owner is unclear | [01. Authority and tokens](01-authority-and-tokens.md) | A confirmed source, owner, applicable rules, or a recorded unresolved decision |
| A token is new, changing, or being removed | [01. Authority and tokens](01-authority-and-tokens.md) | A token record with meaning, consumers, review, and lifecycle |
| A shared component or pattern is proposed | [02. Components and patterns](02-components-and-patterns.md) | A usage contract, composition, states, content guidance, and limitations |
| A change affects how people perceive, operate, or understand an interface | [03. Accessibility and content](03-accessibility-and-content.md) | Project-specific checks, observed evidence, and remaining gaps |
| A change needs approval, exception, versioning, or migration | [04. Governance and change](04-governance-and-change.md) | An authorized decision and a clear adoption or transition path |
| An agent is asked to change a product interface | [05. Agent guidance](05-agent-guidance.md) | Repository-grounded reuse, review, and escalation behavior |

## Establish authority before editing shared foundations

1. Inspect the consuming repository's design-system documentation, rules, manifests, and contribution instructions.
2. Identify which source controls token definitions, component contracts, patterns, accessibility requirements, and approvals.
3. Resolve conflicting instructions using the repository's documented precedence and authorized owner.
4. Record the scope and decision in the existing system of record. If the source, owner, or approval route cannot be established, keep that item open and request a focused owner decision before making a consequential shared change.

Do not create another token list or component inventory just because the current source is difficult to find. Report the gap and propose a discoverable location through the project's normal review process.

## Keep a useful decision record

Use the consuming project's template if one exists. A decision record commonly includes:

- Purpose, affected surfaces, and the user or contributor need.
- Authoritative source, owner, reviewers, approval state, and policy reference.
- Existing alternatives and why the proposal fits or does not fit.
- Token, component, or pattern changes and their known consumers.
- Accessibility, content, responsive, localization, and interaction considerations that apply.
- Compatibility, exception, rollout, deprecation, and migration choices.
- Checks performed, evidence and scope, untested conditions, and follow-up owner.

Do not add irrelevant fields to satisfy a fixed checklist. Mark unknown decisions as unresolved rather than inventing values, roles, or approvals.

## Distinguish proposal from adoption

A drafted token, component contract, or example is not approved merely because it is written down. Keep proposal, review, approval, implementation, documentation, and release or adoption states distinct according to local policy. Do not claim an interface uses a proposed foundation until implementation evidence supports that claim.

## Continue with the relevant rules

- Use [01. Authority and tokens](01-authority-and-tokens.md) for semantic foundations and token lifecycle.
- Use [02. Components and patterns](02-components-and-patterns.md) for reusable interface contracts.
- Use [03. Accessibility and content](03-accessibility-and-content.md) for inclusive design and review evidence.
- Use [04. Governance and change](04-governance-and-change.md) for contribution and migration decisions.
- Use [05. Agent guidance](05-agent-guidance.md) when AI agents inspect or change a consuming interface.
- Adapt the [examples guide](../examples/README.md) only as illustrative input to project-owned records.

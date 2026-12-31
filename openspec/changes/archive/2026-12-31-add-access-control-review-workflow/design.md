# Design

## Context

The repository already supports workflow manifests, canonical discovery, static GUI asset browsing, and reversible linking. The `workflows/security-review` module covers broad change review topics. The current checkout also contains separate access-control coding and domain guidance in progress; this workflow keeps their implementation details separate.

## Goals / Non-Goals

**Goals:**

- Present the authorization lifecycle in five focused, reusable rule files.
- Keep model selection, review depth, evidence, monitoring signals, cadence, and outcomes controlled by each consuming project.
- Exercise the existing CLI and GUI paths with a focused fixture-based test.

**Non-Goals:**

- Add a GUI registry, authorization engine, policy evaluator, identity integration, scanner, or live monitoring capability.
- Reproduce broad security-review guidance or the details maintained by access-control implementation modules.
- Define organization-wide approval roles, risk scores, retention periods, or compliance claims.

## Decisions

1. **Keep the module as a workflow.** The canonical ID is `workflows/access-control-review`. Its rules connect design, implementation review, testing, manual assessment, and operational reassessment without requiring a particular language, provider, or policy model.

2. **Separate process from implementation detail.** The README links to the existing Security Review Workflow for broader change review. The workflow points readers to their consuming project's dedicated access-control and stack-specific guidance where available, but has no hard dependency on adjacent modules and does not duplicate their detailed patterns.

3. **Use static assets and one synthetic record.** The module contains its README, five rules, a source list, and one clearly fictional decision and review record. The manifest declares every file and every browsable asset, excluding `module.json` from GUI browsing.

4. **Rely on generic module behavior.** A focused Jest integration test checks canonical discovery, metadata and documentation validators, inventory and asset containment, catalog generation, CLI commands, and a scripted GUI browse/link/unlink lifecycle using a disposable project. No production GUI source change is planned because the existing manifest-driven path already handles workflow modules.

## Risks / Trade-offs

- **Guidance could overlap with adjacent modules** -> Keep this module focused on lifecycle coordination and evidence; link broader security-review guidance and defer system-specific implementation decisions to the consuming project.
- **Examples could be mistaken for a universal policy** -> Mark every subject, resource, outcome, and evidence item synthetic and state that the example is illustrative.
- **Monitoring advice could imply a fixed operational obligation** -> Let the consuming project choose signals and review cadence from its own risk and policy, and distinguish event monitoring from periodic review.

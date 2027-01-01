# Design

## Context

The module system discovers canonical `module.json` files, lists manifest-declared `guiAssets`, and uses generic workflows for search, display, linking, and unlinking. `workflows/test-strategy` covers selection and ownership of a testing portfolio. `workflows/code-review` covers changed-code review, while `workflows/quality-gates` covers configured checks and project gate decisions. See [proposal.md](proposal.md) and [the capability spec](specs/workflows/test-review/spec.md) for the motivation and behavior contract.

## Goals / Non-Goals

**Goals:** Provide ordered, practical rules for reviewing specific tests; keep advice evidence-based and advisory; use existing manifest, catalog, CLI, GUI, and package-verification patterns.

**Non-Goals:** Create a test runner, repository scanner, approval service, commit hook, policy precedence, GUI exception, or universal severity scheme.

## Decisions

- Organize the module as a README, a numbered rule index, seven focused lifecycle rules, an examples index, and one synthetic review example. This matches neighboring workflow modules and keeps coverage, assertions, flakiness, maintainability, evidence, findings, and follow-up easy to find.
- Keep the module identity under `workflows/test-review`. Declare all distributable files in `files`, Markdown browsing content in `guiAssets`, and calculate the self-inclusive count with the existing module-system helper. Do not add a new registry or module-specific GUI code.
- Extend the existing manifest-driven source integration test and explicit installed-package verifier. Exercise canonical discovery, search, display, validation, GUI assets, and consumer link/unlink while checking that unrelated consumer files survive.
- Update the maintained README inventory and curated `modules.md`; regenerate `cli/MODULES.md` with `augx catalog --output cli/MODULES.md`. Keep displayed module totals consistent with the manifests currently present in the checkout.
- Record the capability, Beads issue, and affected files in the current coordination manifest shape without replacing existing task or module records.

## Risks / Trade-offs

- Static guidance cannot establish whether a test actually fails when behavior regresses. Reviewers must keep claims within inspected code and observed evidence.
- Review topics overlap with portfolio strategy and changed-code review. The index and README assign those purposes explicitly and describe the workflows as complementary, without ranking their policies.
- The full installed-package verifier contains assertions for other modules and can fail before reaching this module. Report that result separately from a focused installed-consumer check or source test.
- Automated GUI prompt coverage exercises generic terminal workflow behavior but does not prove a manually operated terminal session. Report manual interaction only if it was performed.

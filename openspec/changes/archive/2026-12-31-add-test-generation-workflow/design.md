# Design

## Context

See [proposal.md](proposal.md) for motivation and scope. The existing Test Strategy module chooses and owns a project testing portfolio. A separate Test Review workflow is being planned to assess specific existing or proposed tests. Test Generation covers the intermediate work of mapping requirements to concrete test cases and drafting those cases. The generic module system already discovers workflow manifests and exposes their declared Markdown assets to CLI and GUI flows.

## Goals / Non-Goals

**Goals:**

- Give each requirement and material risk a traceable scenario, level, assertion or oracle, and expected result before test code is written.
- Explain unit, integration, and property-based testing by the behavior each can establish.
- Keep examples fictional and independent of any particular repository or test framework.
- Verify source and installed-package discovery, declared GUI assets, and link lifecycle through existing generic interfaces.

**Non-Goals:**

- Add a test runner, automatic test-generation service, repository scanner, GUI menu exception, dependency, CI policy, or coverage enforcement.
- Replace project test policy, portfolio ownership, review disposition, or release decisions.
- Prescribe universal test ratios, coverage percentages, or property-based test budgets.

## Decisions

### Organize rules around planning, test level, safety, and evidence

The index orders six focused rules: scope and coverage goals; unit tests; integration tests; property-based tests; data, fixtures, and isolation; review and reporting. The README connects this workflow to existing Test Strategy and Quality Gates guidance and leaves test-review instructions to the consuming project's available process.

An illustrative matrix includes requirement or risk, observable behavior, test level, scenario, assertion or oracle, and expected result. The matrix is a planning aid, not a required repository artifact or percentage target.

### Keep test-tool choices with the consuming project

The rules ask agents to inspect local language, framework, test runner, property-testing support, commands, and policy. Property-based testing is recommended only where a useful invariant and broad input domain exist. No dependency is added solely to introduce a property-testing library.

### Reuse generic discovery and packaging

The module declares every distributable file and every browseable Markdown asset in its manifest. A focused integration test exercises manifest validation, discovery, search, show, CLI validation, GUI browsing, link and unlink preservation, and unsafe or missing assets. The installed-package verifier checks the same module and assets after packing. No production GUI code is planned because workflow discovery is manifest-driven.

### Keep examples safe and bounded

The example describes a fictional text-normalization endpoint and a test plan only. It identifies its domain, expected results, and limitations as illustrative and states that no example tests were run.

## Risks / Trade-offs

- **Coverage matrices can become checklists without useful assertions.** Require observable behavior, a concrete assertion or oracle, and expected results for each row.
- **Property-based tests can be unbounded or hard to reproduce.** Require a bounded domain and execution, and record seeds or minimized failures when supported.
- **Fictional plans can be mistaken for project policy.** Label them illustrative and direct agents to inspect the consuming repository.
- **Source checks can be mistaken for package evidence.** Add explicit installed-consumer assertions and report each verification boundary separately.

## Migration Plan

No consuming-project migration is required. To remove the change, unlink the module from a consumer and remove only this module, its focused test and package assertions, its catalog entries, its canonical spec, and its coordination records.

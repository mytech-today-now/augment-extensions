# Design

## Context

See [proposal.md](proposal.md) for the motivation and scope. Workflow modules are discovered from their manifests. Their declared files and optional `guiAssets` already support CLI discovery, search, display, generic GUI browsing, linking, and package inclusion.

Existing testing workflows cover portfolio selection, case planning, test review, flaky-test investigation, performance-test scenarios, and test-data lifecycle. This module needs to connect these areas at the backlog level without taking over their detailed purposes.

## Goals / Non-Goals

**Goals:**

- Keep the module static, project-agnostic, evidence-led, and useful with a consuming project's existing tracker.
- Make each debt category and its next safe action easy to find through indexed rules and a compact record format.
- Prove generic source and installed-package behavior through existing test and verifier patterns.

**Non-Goals:**

- Add runtime scanning, test execution, CI configuration, enforcement, or universal coverage and timing targets.
- Add a module-specific GUI registry or alter generic discovery behavior.
- Rework adjacent testing modules or their existing in-progress catalog entries.

## Decisions

### Keep the module centered on debt inventory and reduction

The rules establish a baseline, record evidence and limits, prioritize candidates, choose bounded remediation, and compare results. Missing and brittle tests receive concise remediation guidance. Observed flakiness and slow-suite profiling point to the existing Flaky Test and Performance Testing modules for their deeper procedures. Test Strategy, Test Generation, Test Review, and Test Data Management remain complementary references.

This keeps the module useful as a coordination layer without duplicating the neighboring modules' end-to-end guidance.

### Use existing manifests and generic Augx behavior

Declare every module file in `files` and every browsable Markdown document in `guiAssets`. Keep the CLI and GUI unchanged unless focused evidence shows a generic defect. Add source coverage for discovery, search, display, GUI asset selection, and safe link or unlink behavior. Add package checks for inventory and asset availability.

An alternate design would add a test-debt entry to GUI code. The manifest contract already supports arbitrary workflow modules, so a special case would duplicate registration and is not warranted.

### Keep sample data fictional and estimates optional

The record template uses adaptable fields and existing project labels. Synthetic examples show evidence, confidence, risk, effort, next action, and remaining uncertainty without setting numeric thresholds or prescribing a tracker.

## Risks / Trade-offs

- Broad category names can overlap adjacent modules. Mitigation: keep this module focused on backlog identification and prioritization, and link to specialized workflows for detailed execution.
- Teams can mistake incomplete evidence for low risk. Mitigation: record evidence limits and treat unknown measurements as uncertainty rather than absence of debt.
- Faster feedback can be pursued by removing useful checks. Mitigation: require profiling and before-and-after comparison while preserving meaningful protection.

## Migration Plan

No runtime or consuming-project migration is needed. Add the module, validate its manifest, tests, catalogs, and package inclusion, then archive the validated capability specification. Removing the static module and its catalog entries reverses the change.

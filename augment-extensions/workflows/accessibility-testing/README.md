# Accessibility Testing Workflow

Project-agnostic guidance for planning, performing, and reporting risk-based accessibility checks for user interface changes.

## Overview

Use this workflow when a team or agent changes, adds, or reviews user interface behavior. It connects the consuming project's accessibility requirements to affected user flows, available automated checks, appropriate manual evaluation, regression coverage, and honest evidence.

The [rule index](rules/00-index.md) explains where to begin. Follow the rules that fit the changed flow and project. Use the [fictional settings flow](examples/fictional-settings-flow.md) to see a synthetic plan and evidence record, or start with the [evidence record template](examples/evidence-record-template.md).

## Purpose and Boundaries

This module is reusable static process guidance. Linking it does not install tools, inspect a consuming project, run checks, configure CI, enforce a gate, approve a release, or certify accessibility. A checklist or a collection of automated results does not prove conformance.

## Project Authority

The consuming project determines its accessibility policy, applicable standard and version, conformance target, platforms, supported browsers and assistive technology, tools, owners, and approval process. Agents must inspect the project's own requirements and guidance. This module does not choose a default target. Record missing or conflicting decisions and identify the responsible owner.

WCAG is guidance for web content. Do not apply a web criterion to a native interface or assume WCAG alone covers a platform when the project specifies another applicable standard.

## When to Use This Module

Agents using this module must include accessibility testing whenever they change, add, or review user interface behavior. Identify the affected flows and risks, plan checks against the project's requirements, add or update regression coverage where appropriate, run available checks, and report manual checks that could not be performed.

## Workflow

1. Read this module's rule index and the rules relevant to the change.
2. Inspect project policy, standards, target, platform support, tools, owners, and approvals.
3. Identify affected user flows, states, users, risks, and established criteria.
4. Select relevant automated and manual checks. Use existing project tools and add regression coverage where it improves future detection.
5. Run available checks in an approved environment. Review automated findings and use human judgment where needed.
6. Record actual outcomes, evidence, environment, limitations, and follow-up owners. Keep unrun or blocked checks visible.

## Installation

Link the static guidance into a consuming project:

~~~sh
augx link workflows/accessibility-testing
~~~

Without Augx, read this guide and its relevant rule files directly.

## Usage

Search, inspect, and browse through the existing CLI or terminal GUI:

~~~sh
augx search "accessibility testing"
augx show workflows/accessibility-testing README.md
augx show workflows/accessibility-testing rules/00-index.md
augx gui
~~~

Replace example assumptions with project evidence. Do not report a check as passed unless it was performed and its result supports that scope.

## Contents

### Rules

- [Rule index](rules/00-index.md) - Apply the workflow to each UI change and select relevant guidance.
- [Project authority and criteria](rules/01-project-authority-and-criteria.md) - Identify project policy, platform scope, and authoritative criteria.
- [Plan by flow and risk](rules/02-plan-by-flow-and-risk.md) - Select checks and regression coverage for affected user flows.
- [Automated checks](rules/03-automated-checks.md) - Use existing scanners and tests while reviewing their limits.
- [Manual evaluation](rules/04-manual-evaluation.md) - Exercise applicable interaction and presentation behavior with people and tools supported by the project.
- [Results and issue handling](rules/05-results-and-issue-handling.md) - Record honest dispositions, evidence, findings, and follow-up.
- [Safe and platform-aware testing](rules/06-safe-and-platform-aware-testing.md) - Protect data and use standards appropriate to each platform.

### Examples

- [Examples guide](examples/README.md) - Explains the fictional examples and how to adapt them safely.
- [Evidence record template](examples/evidence-record-template.md) - Blank project-specific fields for plans, outcomes, and findings.
- [Fictional settings flow](examples/fictional-settings-flow.md) - Synthetic test planning and outcomes for a made-up web flow.

## Complementary Guidance

- [Accessibility Design Workflow](../accessibility-design/README.md) covers discovery, requirements, design decisions, and handoff. This module covers testing and evidence.
- [Test Strategy Workflow](../test-strategy/README.md) covers the project's broader testing portfolio and lifecycle ownership.
- Follow the consuming project's language, platform, security, privacy, and release guidance while applying this workflow.

## Sources

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/) - Normative web content requirements when this is the project's selected target.
- [Evaluating Web Accessibility Overview](https://www.w3.org/WAI/test-evaluate/) - W3C WAI guidance on evaluation tools, conformance evaluation, and human expertise.
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) - Informative explanations to support evaluation; use the Recommendation for exact normative criteria.

Confirm the project-required version and criterion scope. Techniques, explanatory material, examples, and tool suggestions can help plan a check, but they do not replace the applicable normative requirement or project policy.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~30,649 characters. The verified recursive count is maintained in augment.characterCount in module.json.

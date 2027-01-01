# OWASP ASVS Review Guidance

Project-agnostic guidance for focused, evidence-based application security reviews using the OWASP Application Security Verification Standard (ASVS). Canonical module ID: `domain-rules/owasp-asvs`.

## Overview

Use this module to define what is being reviewed, select a version and verification level, decide which expectations apply, map evidence, record uncertainty, and communicate findings. It provides navigation across the ASVS security areas and practical review worksheets. The module records ASVS v5.0.0 as the stable release checked on 2026-12-31. Recheck the official OWASP sources before each new review because stable releases and identifiers can change.

This is a review aid. It does not prove security, establish compliance, provide legal advice, certify an application, or replace project-specific security decisions or a qualified assessment.

## Boundaries

- [Security Guidelines](../security/README.md) covers general secure-coding and OWASP Top 10 advice. Use it for broad implementation guidance; this module focuses on review scope, evidence, and reporting against ASVS.
- The exact requirements, level markings, and definitions are in the [official ASVS v5.0.0 release](https://github.com/OWASP/ASVS/tree/v5.0.0_release/5.0). This module does not reproduce the standard.
- Select a level, applicable requirements, testing methods, and severity method from the project's purpose, architecture, risk context, contract, and owners. The module does not select them for a consuming project.

## Installation

```sh
augx search ASVS
augx search "application security verification"
augx show domain-rules/owasp-asvs
augx show domain-rules/owasp-asvs README.md
augx validate domain-rules/owasp-asvs
augx link domain-rules/owasp-asvs
augx list --linked
augx unlink domain-rules/owasp-asvs
```

## Usage

In `augx gui`, search for ASVS, open the module details, and browse its README, rules, source list, and examples. The GUI displays declared Markdown assets as static text. Linking makes guidance available to the consuming project's agent workflow. It does not contact OWASP, run checks, or assess an application.

Start with Rule 01 to establish the boundary. Use Rule 02 to choose and record a stable release and review scope. Use Rules 03 and 05 to preserve evidence limits and report findings. Rule 04 is only a navigation map; consult the official release for exact requirements and level markings.

## Contents

### Rules

- [01. Scope the review](rules/01-scope-the-review.md): target boundary, purpose, architecture, data, trust boundaries, deployment context, and exclusions.
- [02. Select release, level, and applicability](rules/02-select-release-level-and-applicability.md): stable source selection, verification levels, and reasoned applicability.
- [03. Map evidence and record results](rules/03-map-evidence-and-record-results.md): evidence quality, review methods, dispositions, and uncertainty.
- [04. Navigate ASVS v5 control areas](rules/04-navigate-asvs-v5-control-areas.md): the 17 version-pinned chapter names with brief navigation notes.
- [05. Write findings and report limits](rules/05-write-findings-and-report-limits.md): actionable findings, contextual severity, and assurance limits.

### Examples

- [Review scope worksheet](examples/review-scope-worksheet.md): a synthetic scoping record.
- [Evidence matrix](examples/evidence-matrix.md): illustrative results across the five dispositions.
- [Finding record](examples/finding-record.md): an invented, actionable finding with contextual priority.
- [Example guide](examples/README.md): limits and use of all worksheets.

All examples are fictional and illustrative. None describes an actual project or assessment.

## Sources and validation limits

The source list records the OWASP pages, release data, level guidance, license, stable version, and check date. OWASP is authoritative for ASVS content. Confirm exact wording and level markings in the selected official release before recording a requirement reference. Do not use an in-progress branch as a stable standard.

Read-only source inspection, test execution, dynamic testing, penetration testing, production verification, and formal assessment are separate evidence types. State what was examined and what was not performed. Missing, unavailable, or conflicting evidence never becomes a pass.

## Character Count

- Module version: 1.0.0
- ASVS stable release checked: 5.0.0
- Checked on: 2026-12-31
- Character Count: ~34,982 characters

See [CHANGELOG.md](CHANGELOG.md) for module changes and [sources.md](sources.md) for the verified source record.

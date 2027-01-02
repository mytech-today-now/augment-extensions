# Secure SDLC Workflow

## Overview

This module provides static, project-agnostic guidance for carrying security decisions through requirements, design, implementation, testing, release, and operational feedback. It helps teams choose work that fits a change, preserve assumptions and findings, and connect decisions to evidence.

The guide is adaptable. Follow the consuming project's security, privacy, risk, engineering, release, and incident policies wherever they define requirements. Recommendations here do not create universal roles, thresholds, approval gates, or legal obligations.

Linking this module exposes guidance only. It does not install or run tools, access a system, authorize testing, enforce a policy, approve a release, certify compliance, or prove that a system is secure.

## When to use it

Use the lifecycle for a feature, service, dependency, configuration, or operational change that can affect data, identity, authority, exposed capabilities, trust boundaries, or security expectations. A small, low-impact change may need only a brief triage and a focused check. Expand the work when sensitive data, meaningful authority, external exposure, an important dependency, a material unknown, or a plausible high-impact failure path is involved.

The team should use its existing source of truth for requirements, design decisions, issues, test results, release records, and risk exceptions. The included template is optional and may be adapted or split across those records.

## Workflow

1. **Requirements and planning:** identify relevant assets, data, actors, trust assumptions, exposed capabilities, misuse cases, policy constraints, and unknowns. Translate applicable needs into observable requirements and acceptance criteria.
2. **Design:** review affected boundaries, flows, identity, authorization, dependencies, privileged actions, failure behavior, and control placement. Use deeper threat modeling or architecture review when the change warrants it.
3. **Implementation:** connect requirements to reviewable changes. Apply the consuming project's secure coding, data handling, dependency, and secret-management practices.
4. **Testing and verification:** select checks for the risks and requirements. Record what ran, its scope, results, limitations, findings, remediation, and retest evidence.
5. **Release and deployment:** compare the candidate artifact and configuration with the reviewed change. Record finding dispositions through the project's process and understand relevant rollback or containment options.
6. **Operations and feedback:** use applicable incident, monitoring, and vulnerability processes. Feed meaningful findings, incidents, changed dependencies, and observed control behavior into future requirements and design.
7. **Handoffs:** retain links among the requirement, decision, code or configuration change, check, finding, release, and follow-up. Revisit the record when its assumptions change.

## Contents

- [Rules index](rules/00-index.md) explains the flow and links to each stage.
- [Examples guide](examples/README.md) describes the illustrative lifecycle and optional record template.
- [Synthetic callback lifecycle](examples/synthetic-callback-lifecycle.md) demonstrates requirements through operational feedback without real systems or data.
- [Lifecycle record template](examples/security-lifecycle-record-template.md) provides adaptable fields for decisions, evidence, findings, and open questions.

## Related focused guidance

Use focused modules when their work applies. In a checkout that contains them, inspect workflows/threat-modeling for deeper threat analysis, workflows/security-architecture-review for architecture principles and evidence, workflows/vulnerability-management for finding intake and remediation, workflows/secrets-hygiene for credential lifecycle, workflows/penetration-testing for authorized assessments, and workflows/security-monitoring for detections and response playbooks. This lifecycle guide does not reproduce or replace those workflows.

## Installation

Link the static guidance with Augx:

```sh
augx link workflows/secure-sdlc
```

## Usage

Search, inspect, and browse the module through the existing Augx commands:

```sh
augx search secure SDLC
augx show workflows/secure-sdlc README.md
augx gui
```

In the GUI, search for Secure SDLC, open the workflow details, and browse its declared README, rules, and examples. Browsing or linking makes these files available; it does not run a security activity.

## Character Count

The verified recursive character count is 40913 characters.

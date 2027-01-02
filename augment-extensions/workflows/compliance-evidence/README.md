# Compliance Evidence Workflow

Static, project-agnostic guidance for planning, collecting, reviewing, protecting, and reporting evidence about security controls for an audit or other assessment.

## Overview

### Scope and limits

Use this workflow to organize evidence and explain what it does and does not support. It does not collect evidence, connect to providers, configure tools, determine which laws or controls apply, map controls to a framework, certify compliance, or prove that an organization meets a requirement.

The consuming organization supplies the assessment criteria and versions, system boundary, applicability decisions, authorized roles, evidence sources, review method, approved storage, sharing rules, records requirements, and decision authority. Record unresolved choices and ask the authorized owner to decide. Do not turn a missing decision into approval or invent a universal deadline, threshold, sample size, control mapping, retention period, or sign-off role.

An evidence item can support a narrow fact for a stated source, scope, and period. Its existence alone does not establish that a control is suitably designed or operating effectively. Keep those claims separate, state uncertainty, and do not claim more than the evidence supports.

## Workflow at a glance

1. **Set scope and authority.** Identify the assessment reference and version, applicable boundary and period, local applicability decisions, and accountable roles. See [scope and authority](rules/01-scope-and-authority.md).
2. **Plan evidence.** State each claim, distinguish design from operation, identify permitted sources, and define the collection and review boundaries. See [planning and source selection](rules/02-plan-and-select-evidence.md).
3. **Collect and record provenance.** Collect only what authorized people are permitted to access. Capture source, method, time, period, scope, and any transformations. See [collection and provenance](rules/03-collect-and-record-provenance.md).
4. **Review the evidence.** Assess relevance, coverage, quality, freshness, integrity, contradictions, and limitations against the stated claim. See [quality and freshness](rules/04-review-quality-and-freshness.md).
5. **Protect the material.** Apply local classification, access, storage, sharing, retention, and disposal requirements. See [classification and handling](rules/05-classify-protect-and-retain.md).
6. **Manage gaps and changes.** Keep missing, weak, failed, conflicting, or stale evidence visible with an owner and an authorized next step. Reassess when relevant conditions change. See [gaps and reassessment](rules/06-gaps-exceptions-and-reassessment.md).
7. **Report and hand off.** Respond through approved channels with traceable references, bounded conclusions, open decisions, and follow-up owners. See [audit requests and handoff](rules/07-audit-requests-and-handoff.md).

Start with the [workflow index](rules/00-index.md) when selecting an entry point or when a required decision is missing.

## Usage

### Installation and setup

Link the static guidance from the consuming project:

```sh
augx link workflows/compliance-evidence
```

Start with the index, then read only the rules relevant to the assessment. Use the [evidence planning template](examples/evidence-plan-template.md) only if it fits the organization's records and handling process. Unlink with `augx unlink workflows/compliance-evidence` when the guidance is no longer needed.

Search and browse with Augx:

```sh
augx search "audit evidence provenance"
augx show workflows/compliance-evidence
augx show workflows/compliance-evidence rules/00-index.md
augx gui
```

Linking and browsing expose static text. They do not collect, validate, store, or transmit evidence.

## Roles and local authority

Use the role names and decision rights established by the consuming organization. Depending on its process, relevant roles may include an assessment owner, control owner, evidence custodian, collector, reviewer, records owner, auditor liaison, and security, privacy, legal, or compliance authority. One person may hold more than one role, but the record should make clear who supplied evidence, who reviewed it, and who can make any required decision.

Use the approved framework, contract, policy, or assessment reference selected by an authorized owner. Preserve its name, version, and applicability decision where allowed. This module does not reproduce external criteria or resolve conflicts among them.

## Contents

### Rules

- [00. Workflow index](rules/00-index.md): entry points, expected records, decision states, and safe stops.
- [01. Scope and authority](rules/01-scope-and-authority.md): criteria, boundaries, periods, roles, and local applicability decisions.
- [02. Plan and select evidence](rules/02-plan-and-select-evidence.md): claims, design and operation, sources, boundaries, and review plans.
- [03. Collect and record provenance](rules/03-collect-and-record-provenance.md): authorization, collection context, transformations, and integrity limits.
- [04. Review quality and freshness](rules/04-review-quality-and-freshness.md): relevance, coverage, source quality, freshness, conflicts, and uncertainty.
- [05. Classify, protect, and retain](rules/05-classify-protect-and-retain.md): approved handling, access, storage, sharing, retention, and disposal.
- [06. Gaps, exceptions, and reassessment](rules/06-gaps-exceptions-and-reassessment.md): open evidence gaps, decisions, ownership, and change triggers.
- [07. Audit requests and handoff](rules/07-audit-requests-and-handoff.md): authorized requests, traceable references, bounded reporting, and follow-up.

### Examples

- [Examples guide](examples/README.md): safe adaptation and limits of the sample material.
- [Evidence plan template](examples/evidence-plan-template.md): blank prompts for local scope, evidence, handling, review, gaps, and reporting decisions.
- [Synthetic evidence review](examples/synthetic-evidence-review.md): a fabricated planning scenario that contains no real evidence or assessment result.

## Relationship to adjacent modules

This workflow organizes evidence references and review decisions. It does not replace related implementation or response guidance.

- `workflows/data-protection` focuses on data purposes, classification, flows, minimization, safeguards, and suspected data leaks. Use it when evidence handling involves information lifecycle decisions.
- `workflows/security-review` focuses on reviewing software changes, threats, secrets, dependencies, and AI-generated code. It is not a general audit evidence lifecycle.
- `workflows/incident-response` covers the incident response lifecycle and incident records. Use the local incident process when evidence belongs to a response.
- `domain-rules/security` provides broader security guidance. It does not define local audit authority or records obligations.

These modules are optional companions. This workflow creates no dependency on them.

## Safe evidence handling

Use only approved systems for sensitive evidence. When permitted, keep detailed material there and reference it with an authorized identifier. Do not place credentials, raw customer records, personal information, restricted evidence, or provider exports in these examples, general chat, public repositories, or unapproved issue trackers. Apply local access, disclosure, retention, and disposal requirements.

The template is not a system of record. Replace every placeholder, confirm the handling path, and follow the organization's actual policies before adapting it.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~39,527 characters. The canonical recursive count for all module files is maintained in `augment.characterCount` in [module.json](module.json).

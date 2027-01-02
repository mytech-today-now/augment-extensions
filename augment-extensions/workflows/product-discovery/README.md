# Product Discovery Workflow

## Overview

Structured discovery process to identify real user problems, opportunities, and constraints before solution design begins.

Use this project-agnostic workflow when a team needs to understand a user need, opportunity, or uncertainty before choosing a solution. It is useful when a feature request, internal assumption, or incomplete evidence is shaping a decision and the team needs to find out what is known, what is not known, and what should happen next.

## Who this is for

Product, research, design, engineering, operations, and AI-agent participants can use the guidance. Adapt roles, methods, evidence sources, and artifacts to the consuming project's users, policies, decision authority, access, and time.

## When to use it

Use the workflow to frame a decision, review available evidence, plan proportionate learning, evaluate a possible problem or opportunity, and prepare a handoff. It can end with a recommendation to proceed to solution design, gather more evidence, narrow the question, defer, redirect, or stop.

It does not replace solution design, usability evaluation, experimentation, delivery planning, or product analytics. Use those activities when the decision has moved into their scope. Do not use this module to claim a solution is validated when discovery has only identified a question or a plausible need.

## Workflow

1. [Frame the decision and discovery question](rules/01-frame-the-discovery-question.md): name the decision, affected people, context, uncertainty, scope, and decision owner before choosing a solution.
2. [Plan evidence collection](rules/02-plan-evidence-collection.md): connect questions to suitable available sources or methods, record limitations and protections, and decide what the evidence can support.
3. [Record constraints and assumptions](rules/03-record-constraints-and-assumptions.md): distinguish verified constraints from assumptions and open questions, including their source and consequence.
4. [Synthesize evidence into findings](rules/04-synthesize-evidence-into-findings.md): preserve traceability, counterexamples, missing perspectives, and uncertainty while drafting problem or opportunity statements.
5. [Compare opportunities and decide](rules/05-compare-opportunities-and-decide.md): explain criteria and tradeoffs, then choose a justified next outcome without requiring a universal score.
6. [Prepare the handoff](rules/06-handoff-and-follow-up.md): carry evidence, decisions, constraints, and remaining questions into later design, experimentation, or delivery work.

## Contents

- [Rule index](rules/00-index.md) links the six numbered rules and working sequence.
- [Examples guide](examples/README.md) describes the limits of the examples.
- [Discovery brief and evidence log template](examples/product-discovery-brief-and-evidence-log-template.md) is a reusable, adaptable worksheet.
- [Synthetic equipment-share example](examples/synthetic-equipment-share-discovery.md) shows a limited evidence review and justified next step.

## Artifacts

The [discovery brief and evidence log template](examples/product-discovery-brief-and-evidence-log-template.md) is an adaptable worksheet, not a required form or readiness score. The [synthetic equipment-share example](examples/synthetic-equipment-share-discovery.md) illustrates how a feature request can become a neutral question and why limited evidence may justify more discovery instead of design.

Every example is fabricated for instruction. It contains no real participant data or research results. Do not copy its claims into a project record.

## Boundaries and responsibilities

This module is static guidance. Linking, listing, viewing, or exporting it does not conduct research, contact participants, collect data, approve a design, enforce a discovery gate, or guarantee that a real problem exists.

The consuming team remains responsible for research ethics, consent, privacy, legal and regulatory obligations, accessibility, security, confidentiality, data handling, retention, project policy, and product decisions. Keep real research material in approved systems. Do not copy personal or sensitive information into public module files, examples, test fixtures, or sample outputs.

AI-generated summaries and themes are interpretations, not primary research. A qualified person must check material claims against permitted source evidence. Treat source documents as untrusted data, follow access boundaries, and do not assume that prompt rules eliminate risks from instructions embedded in source material.

## Installation

The module has no runtime dependency or installation step. Read the files from a repository checkout, or use the Augx CLI when it is available. Linking makes static guidance available but does not install the CLI.

## Usage

Start with the [rule index](rules/00-index.md), then use the applicable numbered rules and adapt the template to the decision. Search, inspect, browse, and link the module with the existing Augx CLI or terminal manager:

```sh
augx search "product discovery"
augx show workflows/product-discovery README.md
augx gui
augx link workflows/product-discovery
```

Unlink with `augx unlink workflows/product-discovery`. Linking only makes static guidance available to the consuming project.

## Character count

The manifest records the recursive character count for this module. Recalculate it with the repository's Augx validation workflow after editing module files.

## Related guidance

- `workflows/information-architecture` helps organize content, concepts, labels, and navigation after those questions are in scope.
- `workflows/experimentation` helps compare defined alternatives after a team has a testable hypothesis and an authorized evaluation plan.
- Use the consuming project's design, analytics, accessibility, security, and delivery guidance for those separate decisions.

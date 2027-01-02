# User Research Workflow

## Overview

Use this project-agnostic workflow to plan and conduct bounded user research, interpret its evidence carefully, and connect findings to product decisions. It covers interviews, surveys, and usability tests from the first decision question through follow-up.

Start with the [workflow index](rules/00-index.md). Use the [research brief template](examples/research-brief-template.md) to plan a study and the [synthetic account recovery study](examples/synthetic-account-recovery-study.md) to see how evidence, limitations, a recommendation, and a decision can be kept distinct.

## Workflow

1. [Frame the decision and plan the study](rules/01-frame-decision-and-plan.md): identify the decision owner, uncertainty, users, existing evidence, timing, and cost of a wrong conclusion.
2. [Select a method and set scope](rules/02-select-method-and-scope.md): match the method to the question and evidence needed, then define boundaries and stopping conditions.
3. [Recruit and protect participants](rules/03-recruitment-consent-and-privacy.md): set relevant criteria, make participation accessible and voluntary, obtain informed consent, and handle data under local policy.
4. [Conduct the selected method](rules/04-conduct-interviews-surveys-and-tests.md): prepare and run interviews, surveys, or usability tests consistently and without leading participants.
5. [Analyze evidence and synthesize](rules/05-analyze-evidence-and-synthesize.md): separate observations from interpretations, preserve disagreement, and state what the sample and method can support.
6. [Share, decide, and follow up](rules/06-share-decide-and-follow-up.md): communicate evidence and limits, route recommendations to an authorized owner, and track decisions and next steps.

## Contents

### Rules

- [Workflow index](rules/00-index.md)
- [Frame the decision and plan the study](rules/01-frame-decision-and-plan.md)
- [Select a method and set scope](rules/02-select-method-and-scope.md)
- [Recruitment, consent, and privacy](rules/03-recruitment-consent-and-privacy.md)
- [Conduct interviews, surveys, and usability tests](rules/04-conduct-interviews-surveys-and-tests.md)
- [Analyze evidence and synthesize](rules/05-analyze-evidence-and-synthesize.md)
- [Share, decide, and follow up](rules/06-share-decide-and-follow-up.md)

### Examples and template

- [Examples guide](examples/README.md) describes safe adaptation of the supporting materials.
- [Research brief template](examples/research-brief-template.md) provides a bounded study planning worksheet.
- [Synthetic account recovery study](examples/synthetic-account-recovery-study.md) demonstrates evidence labels, method limits, and a decision handoff.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/user-research
```

Linking makes the written guidance available. It does not install a research platform or change the consuming product.

## Usage

Read the index and the rules for the planned study. Replace template prompts with current project evidence and decisions from authorized owners. Choose the least burdensome method that can answer the decision question, and record what remains unknown.

Discover, display, and manage this static guidance through the existing Augx commands:

```sh
augx search "user research"
augx show workflows/user-research README.md
augx gui
augx link workflows/user-research
augx unlink workflows/user-research
```

Linking makes the written guidance available to a consuming project. It does not recruit participants, conduct research, collect or store research data, install a research service, approve a study, or make product decisions.

## Boundaries

- The consuming project supplies its product context, decision authority, research policy, privacy and retention requirements, approved tools, and participant support.
- This module does not provide legal advice or promise compliance, anonymity, representativeness, or a particular product outcome.
- Research observations describe the people, tasks, product version, setting, and time studied. They do not automatically establish population prevalence, causality, or future behavior.
- A survey with many responses is not automatically representative. Qualitative findings can explain patterns and reveal opportunities without estimating how common they are in a population.
- Treat a template or synthetic example as a writing aid, not as study evidence or an approved protocol.
- Do not place participant identities, raw recordings, transcripts, or sensitive research notes in source control or an unapproved model or service.

## Related guidance

- [Data Protection](../data-protection/README.md) covers broader data handling and control review.
- [Accessibility Testing](../accessibility-testing/README.md) covers evaluation of accessibility against applicable requirements and assistive technology.
- [Experimentation](../experimentation/README.md) covers controlled comparisons and quantitative evaluation.
- [Information Architecture](../information-architecture/README.md) covers content structure and findability decisions.

Use related guidance when its work is in scope. Keep each study's question, evidence, limits, and authority clear.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 47,030

The canonical recursive character count is maintained in augment.characterCount in [module.json](module.json).

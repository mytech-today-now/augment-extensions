# Persona and Journey Workflow

## Overview

Use this project-agnostic workflow when a team needs to understand a relevant user context across decisions or stages of an experience. It helps teams decide whether a persona, a journey map, both, or neither will help with a named product decision. It connects evidence and uncertainty to experience-design questions and possible opportunities.

A persona is a bounded decision aid about a supported user group or situation. A journey map describes a specified goal and context across selected stages. Neither is a complete model of all users or behavior. The guidance keeps evidence, interpretation, hypotheses, opportunities, and authorized decisions distinct.

## Start here

Begin with the [rule index](rules/00-index.md). First frame the decision and scope. Do not create an artifact only because a template is available. The [persona worksheet](examples/persona-worksheet-template.md) and [journey map worksheet](examples/journey-map-template.md) are adaptable aids. The [synthetic learning journey](examples/synthetic-learning-journey-example.md) illustrates traceability, uncertainty, and a decision to learn more.

## Workflow

1. [Frame the decision](rules/01-frame-the-decision.md): identify the owner, audience, user goal, context, boundaries, and uncertainty, then choose an appropriate artifact.
2. [Review evidence](rules/02-review-evidence.md): check permitted sources, scope, recency, limitations, disagreement, and gaps. Keep claims traceable without copying sensitive source material.
3. [Synthesize personas](rules/03-synthesize-personas.md): describe only decision-relevant patterns supported by evidence and keep provisional interpretations visible.
4. [Map a journey](rules/04-map-a-journey.md): set an actor or group, goal, context, start and end, and stages that fit the actual experience.
5. [Connect opportunities and prioritize](rules/05-connect-opportunities-and-prioritize.md): move from evidenced needs to design questions and candidate opportunities, then let authorized owners compare them using stated local criteria.
6. [Maintain and share](rules/06-maintain-and-share.md): assign stewardship, revisit artifacts when context changes, record revisions, and communicate limits to the intended audience.

## Contents

### Rules

- [Rule index](rules/00-index.md)
- [Frame the decision](rules/01-frame-the-decision.md)
- [Review evidence](rules/02-review-evidence.md)
- [Synthesize personas](rules/03-synthesize-personas.md)
- [Map a journey](rules/04-map-a-journey.md)
- [Connect opportunities and prioritize](rules/05-connect-opportunities-and-prioritize.md)
- [Maintain and share](rules/06-maintain-and-share.md)

### Examples and worksheets

- [Examples guide](examples/README.md)
- [Persona worksheet](examples/persona-worksheet-template.md)
- [Journey map worksheet](examples/journey-map-template.md)
- [Synthetic learning journey](examples/synthetic-learning-journey-example.md)
Templates are optional. Remove fields that do not help the decision and add records required by the consuming project. They do not prescribe a universal persona format or scoring method.

## Related guidance

This workflow organizes evidence into user-context and journey artifacts. It does not replace study planning or research conduct. Use augx show workflows/user-research README.md for interviews, surveys, and usability tests. Use augx show workflows/product-discovery README.md to investigate user problems, opportunities, and constraints before solution design. Use augx show workflows/problem-framing README.md to define a problem, boundaries, and outcome measures. Keep each workflow's decision, evidence, limits, and authority clear.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/persona-journey
```

Linking makes the written guidance available to a consuming project. It does not run examples or gather data.

## Usage

Read the rule index and the stages that fit the decision. Replace worksheet prompts with project-approved evidence, policy, and decisions. Discover and browse the module through the generic CLI and GUI:

```sh
augx search "persona journey"
augx show workflows/persona-journey README.md
augx show workflows/persona-journey rules/00-index.md
augx gui
augx unlink workflows/persona-journey
```

Browsing displays declared Markdown assets as text. It does not execute examples or alter the consuming project.

## Boundaries

- The consuming project supplies product context, approved evidence sources, research and design policy, privacy and retention rules, accessibility requirements, authorized tools, decision authority, and prioritization criteria.
- A persona does not represent every person in a segment or prove that the group is internally uniform.
- A journey map covers only its stated goal, context, stages, channels, product state, and period. It does not establish a universal lifecycle or prove that an opportunity will work.
- A feature ranking or score is a local decision aid, not objective truth. A map can surface an opportunity without validating a solution.
- Keep identities and raw or sensitive source material in approved systems. Store only references and the minimum context needed in shared artifacts.
- This module does not conduct research, validate a persona or design, approve a study, prioritize work, contact participants, collect or store data, or make a product decision.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 37906

The canonical recursive character count is maintained in augment.characterCount in [module.json](module.json).

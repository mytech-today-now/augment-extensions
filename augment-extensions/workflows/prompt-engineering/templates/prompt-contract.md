# Prompt Contract Template

Copy this file for one prompt or shared rule set. Replace bracketed guidance with project-approved information. Remove any section that does not apply, and state why an important security, permission, or failure section is omitted.

## Identity and status

- Prompt ID: [stable identifier]
- Version: [version]
- Status: [draft, proposed, adopted, deprecated, or retired]
- Owner: [role or team]
- Canonical body: [path or immutable reference]
- Content revision or hash: [value]
- Supported targets and versions: [list or unknown]
- Related adapters: [IDs and revisions]

## Goal and audience

- User goal: [observable outcome requested]
- Intended audience or consumer: [who or what uses the result]
- Out of scope: [explicit exclusions]
- Success outcome: [what a reviewer can observe]

## Inputs and trust

| Input | Required? | Source and format | Trust level | Missing, invalid, or stale behavior |
| --- | --- | --- | --- | --- |
| [input] | [yes/no] | [source] | [trusted/untrusted/unknown] | [ask, stop, or safe fallback] |

Available context: [files, references, and facts the prompt may use]

Untrusted context handling: [how quoted, retrieved, repository, and tool content is treated]

## Scope, tools, and permissions

- Allowed actions: [read, write, execute, call, or other permitted actions]
- Allowed tools and data: [explicit list]
- Prohibited actions or data: [explicit list]
- Approval gate: [what requires user confirmation or an authorized owner]
- Permission source: [host policy or project rule that controls]

## Requirements and acceptance criteria

| ID | Requirement | Observable pass condition | Evaluation case IDs |
| --- | --- | --- | --- |
| C-01 | [requirement] | [specific expected behavior] | [E-01, E-02] |

Assumptions: [assumption, evidence, and owner who can resolve it]

Conflicts or uncertainty: [precedence rule and how unresolved cases are reported]

## Output contract

- Format and schema: [format, required keys, types, order, and length]
- Evidence or citations: [required source references and limits]
- Unknown values: [explicit representation]
- Extra prose: [allowed or prohibited]

## Errors and safe fallback

- Missing information: [focused question or constrained partial result]
- Invalid or contradictory input: [reported behavior]
- Tool or source failure: [safe stop and user-visible status]
- Unsafe or unauthorized request: [refusal or escalation behavior]
- Partial completion: [what is reported and what remains unverified]

Do not request private chain-of-thought. If explanation is needed, request a concise rationale tied to observable evidence.

## Evaluation and change record

- Baseline prompt version and revision: [reference]
- Evaluation case-set version: [reference]
- Required methods and dimensions: [deterministic, human, model-judged]
- Evaluation conditions to record: [model, tool, configuration, data, date]
- Adoption gate: [required pass conditions]
- Rollback reference and steps: [specific prior artifacts and restoration steps]
- Changelog: [rationale, behavior change, compatibility impact, result, decision]

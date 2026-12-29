# Workflow Stages and Transitions

## Start and terminal states

Start only from a brief whose owner has approved the requested work and the permitted source and data scope. The pipeline ends in one explicit state: `approved`, `needs-human-review`, `rejected`, `cancelled`, or `failed`. `complete` may describe process completion, but it does not mean approved. Never infer approval from an empty queue, a successful model response, or a schema-valid artifact.

Use the following dependency graph. A missing or failed required artifact blocks every dependent stage.

```mermaid
flowchart LR
  A[Brief intake] --> B[Source intake and evidence map]
  B --> C[Planning]
  C --> D[Drafting]
  D --> E[Independent review]
  E -->|correctable findings and budget remains| F[Bounded revision]
  F --> E
  E -->|checks pass| G[Human approval]
  E -->|uncertain, unsafe, or exhausted| H[Human review]
  G -->|approved exact revision| I[Final handoff]
  G -->|changes or rejection| H
```

## Stage contract

| Stage | Purpose and owner | Required input and output | Acceptance check | Failure outcome and handoff |
|---|---|---|---|---|
| Brief intake | Request owner defines the desired outcome | Input: audience, purpose, channel, constraints, requested format, source requirements, acceptance criteria, data class, and owner. Output: `brief.json` with approved or needs-clarification status | Required fields are unambiguous and criteria are observable | Return named questions to the request owner; do not plan until approved |
| Source intake | Source steward gathers authorized references and records provenance | Input: approved brief and permitted source references. Output: evidence map with source IDs, provenance, privacy class, access status, claim links, and verification status | Each source is within scope and its use is permitted for the intended channel | Mark missing, stale, inaccessible, or restricted evidence; request a safer source or human decision |
| Planning | Planner turns the brief and evidence into a bounded content plan | Input: approved brief and evidence map. Output: structure, key claims, claim-to-evidence map, unresolved questions, and review criteria | Every factual claim has evidence or an uncertainty route; criteria cover the brief's acceptance requirements | Return missing facts to source intake or ask for clarification; do not let a judgment invent evidence |
| Drafting | Drafter writes only the authorized content artifact | Input: accepted plan, brief, evidence references, and format constraints. Output: versioned draft and structured stage handoff | Requested format and constraints are met; factual statements point to claim IDs; no unapproved effect is requested | Return a bounded failure and artifact reference to the planner or request owner |
| Independent review | Reviewer evaluates the exact candidate against the brief and evidence | Input: draft revision, criteria, evidence map, and applicable safety rules. Output: review decision with checks and findings | Required review areas have pass, fail, not-applicable, or human-review outcomes supported by evidence | Correctable findings go to bounded revision; uncertainty, unsafe data, or conflicts go to human review |
| Bounded revision | Drafter corrects only named findings | Input: exact draft revision and scoped findings. Output: new revision, changed artifact identity, and change summary | At least one relevant change addresses a finding; acceptance criteria and limits remain unchanged | Stop on no progress, changed authority, or exhausted limit; preserve the candidate and escalate |
| Human approval | Authorized content owner decides on the exact reviewed artifact | Input: artifact identity, review evidence, checks, and unresolved risks. Output: approval, rejection, or requested changes | Approval records the approver, exact artifact revision, and decision time or reference | No approval channel or an uncertain decision means pending review; material changes invalidate approval |
| Final handoff | Coordinator prepares the reviewable deliverable | Input: approved artifact and evidence. Output: final handoff with status, identity, checks, unresolved risks, and next action | The handoff matches the approved revision and distinguishes verified from unverified work | If identity or evidence mismatches, reopen review; never publish or send automatically |

## Handoff rules

- Every handoff names its owner, stage, status, input references, output references, checks, failure route, and next stage or terminal outcome. Use [the stage handoff schema](../schemas/stage-handoff.schema.json).
- Use references and compact decision records. Do not record hidden reasoning, full private source documents, credentials, or unbounded transcripts.
- One controller or human owner writes each state record. A delegated agent returns a candidate; it does not rewrite the brief, acceptance criteria, budget, or approval state.
- Separate data dependencies from execution order. Independent stages may run in parallel only when their input, write scope, and resource ownership are independent and their results join through an explicit check.
- Keep state lightweight for a short human-run workflow. Use durable state and recovery records when work crosses sessions, has multiple delegated stages, or needs restart-safe accounting.

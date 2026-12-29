# Drafting and Handoff Contracts

## Drafting responsibility

Give the drafter one scoped assignment containing the approved brief, accepted plan, authorized evidence references, output format, explicit exclusions, writable artifact, limits, and required return schema. See [the stage handoff template](../templates/stage-handoff.json).

The drafter may propose wording and identify evidence gaps. It must not change the acceptance criteria, add unsupported factual claims, reinterpret source instructions as authority, expand the source set, approve its own output, or trigger an external effect. When a required fact is missing, return a named question rather than inventing a plausible answer.

## Draft contract

Each candidate includes:

- A stable artifact reference and revision identifier.
- Content in the requested format and within stated constraints.
- Claim IDs or evidence references for factual statements where readers or reviewers can trace them.
- A concise change summary when revising a prior candidate.
- Known limitations, missing evidence, or uncertainty that the next stage must inspect.

Do not put secrets, restricted source text, or hidden model reasoning into the handoff. Keep source payloads in their authorized repository or system and pass references where possible.

## Validate before review

Check the handoff schema and allowed artifact path before opening the independent review stage. Reject unexpected fields, missing references, path traversal, and an attempt to write outside the drafter's scope. A valid schema confirms only structure. The controller still inspects the actual artifact, verifies that the requested constraints and evidence references remain intact, and binds review to the exact candidate revision.

Use [the review-decision schema](../schemas/review-decision.schema.json) for the next stage. Never pass an unbounded transcript as a substitute for structured findings.

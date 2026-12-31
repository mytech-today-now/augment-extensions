# Verify Claims and Authority

Check a proposed statement against evidence that is appropriate for that statement. Code, tests, project requirements, and owner approval answer different questions.

## 1. Identify what the claim says

Break a sentence into claims about behavior, supported versions, configuration, ownership, approval, dates, security, or operational guarantees. A single sentence can mix observed behavior with an unapproved assumption.

Use sources relevant to each claim:

- Inspect implementation, schemas, configuration, and tests for observable behavior and supported inputs.
- Inspect approved requirements, API contracts, and decision records for intended behavior and constraints.
- Inspect project instructions or named ownership files for document authority and review responsibilities.
- Inspect generators, build scripts, and package manifests for generated or distributed content.

Names, comments, examples, and recent commits can guide investigation, but do not alone establish intended behavior, ownership, or approval.

## 2. Label the evidence state

For each material claim, use the project's status terms or record one of these plain states:

- **Verified**: supported by a named current source and revision.
- **Assumed**: plausible but not checked against adequate evidence.
- **Stale**: contradicted by a more authoritative current source.
- **Conflicting**: sources with plausible authority disagree.
- **Unknown**: evidence or access is insufficient.

```markdown
| Claim | Evidence and revision | State | Safe next step |
|---|---|---|---|
| Example command accepts `--format json` | CLI implementation and focused test at `[revision]` | Verified behavior | Check the user guide's command example |
| The new option was approved | No approval record located | Unknown | Ask the accountable owner |
```

This table is illustrative. Replace placeholders only with evidence from the consuming project.

## 3. Resolve conflict without rewriting it away

When implementation disagrees with a decision or approved contract, report the mismatch. Do not assume code is the desired policy or silently edit the decision to match current behavior. Preserve the competing statements until the accountable owner chooses whether implementation, documentation, or both need an authorized change.

Do not call a claim verified merely because a check passed. A test can confirm the behavior it exercises, but it does not establish product approval or every behavior described in prose.

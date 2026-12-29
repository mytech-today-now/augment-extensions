# Project Rule Compliance Gate

## Turn instructions into observable criteria

Review the active request, acceptance criteria, repository and directory AGENTS.md files, linked Augx modules, contribution rules, and any applicable OpenSpec or task records. Identify which instructions govern the change and what observable evidence will show each one was followed.

1. List acceptance criteria and applicable rules for the changed files.
2. Connect each requirement to a specific file, behavior, test, command, or review record.
3. Check the diff and generated outputs against those criteria.
4. Record unmet, conflicting, or unverifiable requirements instead of assuming compliance.

Examples include required files and catalog entries, supported APIs, protected user files, compatibility constraints, failure behavior, required approvals, and limits on external actions. Do not treat an agent's confidence or a broad statement of intent as evidence.

Example evidence entry, with values taken from the consuming repository:

```text
Gate: Rule compliance
Criteria: [request and applicable rules]
Evidence: [diff, output, test, or approval record]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
```

## Resolve conflicts by authority

Follow the applicable instruction hierarchy and the consuming repository's established process. Do not silently ignore a requirement, invent an approval, expand the authorized scope, or claim compliance when a required criterion has no evidence.

If a required rule cannot be met or verified, record FAIL or NOT RUN and stop before commit or export unless an existing, authorized exception covers that specific criterion.

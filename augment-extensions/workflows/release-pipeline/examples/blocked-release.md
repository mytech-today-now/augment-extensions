# Release Blocked by a Failed Gate

This fictional example shows the required stop behavior. It does not describe a real repository or release.

## Candidate Summary

| Field | Example value |
|---|---|
| Project | Lantern Notes |
| Proposed version | `2.4.0` |
| Candidate commit | Fictional candidate from the project review |
| Required gate | Integration suite |
| Gate result | `FAIL` |
| Approval | Not requested |

## Decision Record

```text
Candidate: blocked
Reason: required integration gate failed
Failed evidence: attach the actual CI run in a real project
Tag: not created
Publication: not started
Deployment: not started
```

- Keep the candidate blocked. Do not use a successful lint or build result to waive the failed integration gate.
- Investigate the failure, update the change or test fixture, and select the resulting exact candidate.
- Re-run all required gates that the project policy says must cover that candidate.
- Ask the authorized release owner to review the complete evidence before any tag or external operation.

If a separate Augx export preview reports drift, stop and inspect the changed target. Do not use `--force` to bypass the refusal without explicit review of the exact diff. The failed gate and export drift remain separate blockers.

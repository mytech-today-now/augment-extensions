# Blocked Draft With Conflicting Evidence

**Illustrative example only.** Mosaic Board, all revisions, claims, check results, output paths, policy statements, and owner decisions below are fabricated. No real repository was inspected and no release action occurred.

## Candidate review

| Field | Fictional observation |
|---|---|
| Proposed range | A draft says `v1.6.4` through `HEAD`, but the last released boundary cannot be confirmed from the available repository records |
| Proposed version | `1.7.0`, justified only by a `feat` label |
| Claimed impact | "Board rendering is 30% faster" |
| Required integration check | FAIL in the candidate CI record |
| Relevant export | A Windsurf mirror has a banner hash that does not match its current content |

## Evidence assessment

- **Range:** unresolved. The available tag and release record disagree, so the candidate changes cannot be enumerated reliably.
- **Version:** unsupported. The project version policy and public compatibility impact have not been checked. A label does not prove a Minor release.
- **Performance claim:** unsupported. The draft has no reviewed benchmark result or authoritative measurement. Exclude the claim.
- **Integration check:** failed. A passing build does not waive the required failure.
- **Windsurf mirror:** ownership conflict. The existing output may contain a local edit; no replacement is authorized.

## Safe outcome

```text
Status: BLOCKED
Draft: not ready for owner review
Version: UNKNOWN pending documented policy and compatibility review
Canonical changelog: unchanged
Export: existing mirror preserved; no force option used
Tag, publication, deployment: not started
```

Do not describe the range, speed improvement, version, or failed integration gate as resolved. Do not replace the mirror or edit the canonical changelog to make the candidate look complete.

## Evidence and decision needed

1. The release owner identifies the authoritative last-release boundary and exact candidate revision.
2. A reviewer checks the project's version source and documented policy against the verified public compatibility impact.
3. The required integration check passes on the exact candidate, or the owner follows the documented exception process.
4. The export owner reviews the exact mirror diff and decides whether its local edit should be preserved or replaced through the supported workflow.
5. A human reviewer checks a corrected draft and explicitly approves each next release action under project policy.

Until those inputs exist, retain the blocked status and keep the unsupported performance statement out of the release notes.

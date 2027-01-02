# Continuous Detection and Prevention

Build coverage from controls configured by the consuming team. Combine checks at appropriate points rather than assuming one scan sees every source, history, artifact, or runtime path.

## Choose relevant layers

Use locally approved tools and scope to consider:

- Local development feedback that helps an author catch accidental values before sharing work.
- Pre-commit or equivalent checks that inspect the files and content the local policy defines.
- Repository scanning for the current tree and, when authorized and configured, relevant history or branches.
- CI gates that block or report findings according to an established owner and policy.
- Periodic scans or inventory reviews that catch older paths and credentials not touched by a new commit.
- Checks of relevant package, container, build, release, and deployment artifacts where source checks do not cover the resulting copy.

Document which repositories, branches, paths, file types, history, and artifacts each layer covers. A running tool or passing job is not evidence that unconfigured sources were checked.

## Prevent new exposure

Use approved secret-management facilities and scoped access in development and delivery. Where supported, prefer short-lived credentials or workload identity over long-lived shared credentials. Keep secrets out of source, examples, documentation, fixtures, command history, logs, build arguments, and published artifacts. Review new scanner findings without revealing candidate values.

Do not treat an environment variable as inherently safe. It can be exposed through process inspection, crash reports, diagnostic output, child processes, deployment metadata, or misconfigured collection. Use it only when approved for the system and threat model, with controlled delivery and scope.

## Triage duplicates and exceptions safely

Correlate duplicate reports using safe file references, finding identifiers, and approved fingerprints. Review suspected false positives without printing or copying the candidate value. Preserve only enough protected evidence to explain why a finding is or is not a credential.

Keep baselines and exclusions narrow. Record the affected path or rule, rationale, owner, approver if required, review trigger or expiry under local policy, and compensating check. Do not suppress a broad directory, entire repository, or future findings without an authorized reason. Reassess an exclusion when files, ownership, or scanner behavior changes.

## Measure coverage, not just pass counts

Review whether each configured layer still covers the intended paths, whether findings reach an accountable owner, and whether artifact or periodic checks are needed. State tool and scope only as local policy allows. A clean scan result supports a claim about that scan's configured scope and time; it does not prove that no credential exists elsewhere.

Synthetic coverage planning record only. It is not evidence that a control is configured:

```yaml
local_check: planned
pre_commit_check: owner_to_confirm
ci_gate_scope: approved_branches_only
artifact_check: not_assessed
candidate_values_in_output: forbidden
```

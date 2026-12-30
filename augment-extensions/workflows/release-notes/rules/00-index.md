# Release Notes Rule Index

Use this sequence to prepare and review a release-note draft. Adapt the steps to the consuming project's actual files, tools, version scheme, audience, and approval policy.

Require verified evidence for every material claim.

| Phase | Rule | Use it to |
|---|---|---|
| Scope | [01. Establish release evidence and scope](01-evidence-and-scope.md) | Identify the candidate range, verify changes, and connect claims to evidence. |
| Policy | [02. Follow version policy](02-version-policy.md) | Find the authoritative version source and make a policy-based proposal only when justified. |
| Draft | [03. Draft and review with the owner](03-drafting-and-human-review.md) | Record inputs, write in the existing format, and keep decisions with authorized people. |
| Artifacts | [04. Check changelogs and export artifacts](04-changelog-and-export-artifacts.md) | Identify the canonical record and review configured generated outputs safely. |

Read the [successful example](../examples/successful-release-review.md) for a complete fictional review. Read the [blocked example](../examples/blocked-release-draft.md) for missing evidence, a failed check, and an export conflict.

## Required outcomes

- `READY FOR OWNER REVIEW` means the draft's material claims have evidence and the required checks are recorded. It does not mean the owner approved it.
- `NEEDS OWNER INPUT` means a policy, scope, or decision only the project owner can resolve is missing.
- `BLOCKED` means a required check failed, evidence conflicts, or an output conflict must be resolved before continuing.
- `UNVERIFIED` means a check or source could not be inspected. State what is missing and do not imply success.

An outcome may be combined with one or more open decisions. Never downgrade a blocker to make the draft appear complete.

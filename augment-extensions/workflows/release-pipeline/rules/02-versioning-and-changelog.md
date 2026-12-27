# Versioning and Changelog Decisions

## Follow the Consuming Project's Policy

Read the release policy before choosing a version. Find the authoritative version source, the allowed prerelease sequence, the supported synchronization command, and any constraints on tags or package versions. Do not assume the version lives in a package manifest or that a generator, commit convention, or release bot is in use.

When the project uses Semantic Versioning, classify the public compatibility impact:

- **Major**: an incompatible change to a public contract or supported behavior.
- **Minor**: a backward-compatible capability that the project treats as a new feature.
- **Patch**: a backward-compatible correction or maintenance change.
- **Prerelease**: use only when the project defines a prerelease policy and the candidate is intentionally unstable.

These categories guide a decision; they do not replace the project's own policy. A change's commit prefix, AI-generated summary, or file count is not sufficient evidence for a version choice.

## Check the Source and Synchronized Files

1. Identify the canonical version field from repository documentation and release automation.
2. Compare it with every version field the policy requires to stay synchronized.
3. Use the documented preview or validation step before a sync command that writes.
4. Review the resulting diff and confirm that only supported version fields changed.
5. Verify the candidate reports the intended version before approval.

Do not change a workspace or package version solely because this guidance module was added. Do not rewrite an existing release section or create a tag to make versions appear aligned.

## Write Evidence-Based Release Notes

Describe user-visible changes, compatibility impact, known limitations, and migration actions that are supported by reviewed changes and test results. Keep each entry concise and specific. Exclude credentials, personal data, unreleased claims, private task details, and checks that have not actually passed.

If a changelog generator is part of the repository policy, inspect its input and output and review the generated result. If the project has no generator or prescribed commit convention, write the entry using its existing format. Do not introduce a new generator or a new versioning convention as part of release preparation.

Example decision record:

```text
Current version: <read from the authoritative source>
Proposed version: <value allowed by project policy>
Compatibility rationale: <evidence from the public change>
Changed version fields: <list from project documentation>
Changelog evidence: <reviewed changes and verified checks>
```

## Augx Repository Example

In this repository, root `VERSION` is the workspace version source of truth. `VERSIONING.md` documents that `pnpm run version:sync:dry-run` previews synchronization and that the supported sync updates `package.json`, the top-level `package-lock.json` version, and `package-lock.json` `packages[""].version`. It does not update module manifests or perform a commit, tag, push, registry publication, or deployment. Treat this as an example of explicit repository policy, not a rule for consuming projects.

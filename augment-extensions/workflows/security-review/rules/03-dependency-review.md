# Dependency Review

Review dependencies that are added, upgraded, removed, or otherwise materially changed, including meaningful lockfile or source changes. Use the consuming project's dependency policy and existing tools. Do not add a new scanner or approval gate just to complete this checklist.

## Review the change

- **Purpose:** Is the dependency needed for a clear use case? Could an existing project API or dependency meet the need?
- **Source and identity:** Is the package from the expected registry or source, and does its name and ownership match the intended project?
- **Maintenance:** Is there enough current release and maintenance information to judge whether it can be supported? Note uncertainty rather than assuming health from popularity.
- **Known advisories:** Check the advisories or audit output produced by the repository's existing process. Confirm the affected version and the paths that use it.
- **License:** Check compatibility with the repository's license policy. If that policy is not available, record the question for the established maintainer process rather than making a legal determination.
- **Integrity and provenance:** Review lockfile integrity data, signatures, provenance, or source pinning when the ecosystem and repository provide them.
- **Dependency tree:** Consider material transitive dependencies, install or build scripts, native code, permissions, and network behavior when applicable.
- **Lockfile and reproducibility:** Confirm the lockfile reflects the intended package and versions, matches repository conventions, and does not contain unrelated churn.

## Record exceptions and evidence

Record the package identity and version or range, reason for the change, relevant tool output or source references, lockfile changes, and unresolved concerns. If repository policy allows an exception, document its scope, rationale, supporting evidence, and any required review or follow-up. Do not invent a severity threshold, approval role, or update deadline.

If no dependency changed, say so. Do not imply that dependency security was re-audited when the change did not require it.

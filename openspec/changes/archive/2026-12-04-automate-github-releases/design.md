# Design

## Context

The repository has one GitHub Actions workflow that already runs the full Jest, Vitest coverage, CLI typecheck, distribution, and packed-consumer checks on Node.js 22, 24, and 26 on Windows and Linux. The workflow grants `contents: read`. The root `VERSION` is canonical and `scripts/version-sync.cjs` keeps package metadata in `package.json` and `package-lock.json` aligned. GitHub is the origin host and the latest published stable release is v3.7.3.

## Goals / Non-Goals

**Goals:**

- Preserve the existing proposed-change gate and run the same checks on the exact versioned commits that will be tagged.
- Account for every unreleased commit reachable from main, including commits in a multi-commit push and retryable work from an interrupted release.
- Keep main's latest version metadata aligned with the latest release without rewriting history.
- Publish the exact validated npm tarball and its source/version provenance as GitHub Release assets.

**Non-Goals:**

- Publish packages to the npm registry.
- Deploy application services or modify repository, ruleset, or branch-protection settings.
- Change module versions or infer contributor identities.

## Decisions

### Keep validation read-only and isolate release writes

The existing workflow remains the only CI entry point. Pull requests and non-main pushes use the existing read-only validation matrix. Trusted main release jobs alone receive `contents: write`, and only after candidate checks pass. All actions remain pinned to reviewed commit SHAs. A workflow-level main concurrency group uses GitHub's queued mode so competing release runs do not allocate versions concurrently.

### Plan releases from the published baseline

For main, a planning job reads published GitHub Releases and the current main history. It finds the newest stable SemVer release, then plans every unreleased commit reachable after that baseline. Existing versioned candidates and tags are matched by source-commit trailers and reused, so a retry can complete an interrupted publication. Auto-generated release commits are excluded from source work.

Candidates are built in source-history order. Each candidate includes its source commit and carries forward the previous candidate's release metadata through a merge commit when necessary. This forms a fast-forwardable chain: the final candidate is a descendant of the current main tip, while each earlier source commit still has its own candidate and tag. Conflicting release metadata merges stop the run for manual resolution rather than discarding source changes.

### Allocate and synchronize versions before candidate validation

The root `VERSION` from each source tree is honored when it is a valid stable version greater than the current allocation. Otherwise the planner assigns the next patch version. It uses the existing version synchronization command for package metadata, derives a changelog entry from the verified source commit message, and refreshes the README version and release links. It does not create a `CONTRIBUTORS.md` or edit ignore files because neither is required by current repository conventions or generated outputs.

### Validate and publish the same candidate

Each prepared candidate is checked out by its exact commit SHA and runs the existing lockfile install, distribution verification, typecheck, Jest, and Vitest coverage gate across all six operating system and Node.js combinations. The Ubuntu Node.js 22 matrix entry creates the npm tarball after checks complete and records its SHA-256 plus the source and candidate commit IDs. The tarball and provenance are passed as workflow artifacts to a serial release publisher. The publisher verifies or creates the immutable version tag, creates or resumes the matching GitHub Release, and uploads only missing assets whose digests match. It never rebuilds the package.

After all candidates pass, the final candidate is pushed to `main` only when the update is a fast-forward from the source tip. This makes the latest release version the main branch's canonical version. A `GITHUB_TOKEN` push does not trigger a second push workflow, which prevents a release loop. If main advanced independently, the current release can complete from its validated candidates and the next queued run carries its metadata forward. If repository policy rejects the required branch, tag, or release write, the workflow fails without force-updating refs or replacing existing releases.

### Keep other delivery paths separate

The validated `.tgz`, checksum, and provenance are attached to the GitHub Release. The existing npm publishing guides describe a separate registry publishing process; this change does not create npm credentials, publish to npm, or configure deployment infrastructure.

## Risks / Trade-offs

- **Repository rules may reject the fast-forward, tag, or release write** -> keep the release job fail-closed and require an administrator to verify the existing rules and `GITHUB_TOKEN` policy before enabling automatic publication. No remote setting is changed by this work.
- **A large untagged history requires repeated full matrix checks** -> process the commits in order and let the existing required gate stop the batch on the first failed candidate; do not skip checks to reduce cost.
- **A source change conflicts with carried-forward release documentation** -> stop candidate creation and report the conflicting paths; do not resolve by overwriting either side.
- **A release API or upload fails after another asset succeeds** -> retain the tag and published assets, then let a rerun verify their commit and digest and complete only missing work.
- **Actions queue capacity is finite** -> use the queued concurrency mode and reconstruct pending work from main on the next run or a manual dispatch.

## Migration Plan

1. Merge the workflow and automation changes to the configured default branch.
2. On the next main release run, validate and release each commit not already covered by a published stable release, starting after the current release baseline.
3. Verify the required aggregate workflow check separately in repository settings. Verify that the existing token policy permits the fast-forward, tags, and GitHub Release creation; do not alter branch protection automatically.
4. If publication is interrupted, rerun the same workflow. It reuses tagged candidates and matching assets.
5. If the automatic process must be rolled back, disable the release job in a reviewed source change. Do not delete published releases or force-move tags.

## Open Questions

None that change the implementation. The authenticated branch-protection and tag-ruleset state is not available from this checkout; any rejected write is an explicit fail-closed platform blocker.

# GitHub Release Automation

The release flow is implemented by `.github/workflows/release-validation.yml` and `scripts/release-automation.cjs`. It publishes GitHub Releases only. npm registry publication and production deployment remain separate manual operations.

## Checks

Pull requests and branch pushes run the existing validation matrix with read-only repository contents permission. It installs from `package-lock.json` and runs `npm run verify:dist`, the CLI TypeScript check, Jest, and the Vitest coverage gate on Node.js 22, 24, and 26 on Ubuntu and Windows.

A separate required compatibility job installs and builds with Node.js 24, then runs `augx sync watch` with Node.js 16 in a disposable project on Ubuntu and Windows. The fixture checks watcher startup, syncing a nested OpenSpec Markdown file, and process shutdown. This keeps the declared Node.js 16 runtime boundary covered without running the newer development toolchain on Node.js 16.

After the stable **Release validation required** check passes for a main event, the planner reads the latest stable GitHub Release and the latest npm package metadata. It validates the npm version and full `gitHead`, requires both published sources to be ancestors of `origin/main`, then uses the descendant source as the release boundary. If the two source histories cannot be ordered, or the npm registry request fails, planning stops before release writes. The higher published SemVer version is the version-allocation baseline.

The planner walks all non-release source commits after the selected boundary and creates one candidate at the newest source commit. That candidate contains the entire unreleased range, including documentation-only, report-only, and routine maintenance commits, even when they do not change runtime package files. It synchronizes root `VERSION`, `package.json`, and both root lockfile version fields. If the selected version already has a changelog section, it preserves that prepared section; otherwise it adds a source-linked entry. It refreshes the README version badge and latest-release link, and preserves a curated current-version summary when it already names the selected version.

The planner supports both the current `Current version` README summary and the earlier `Workspace version` format. When a source commit overlaps generated release metadata, it preserves the source package and README changes, carries forward prior generated changelog sections, and then applies the next release version.

The planner does not classify release ranges by changed paths or commit subject. When it must generate missing changelog notes, the newest source commit subject is used as a fallback summary. Treat commits delivered to `main` after the selected publication boundary as part of the next validated public GitHub Release. The package may contain unchanged runtime files with new generated version metadata. If a change must not be included in the next release, do not deliver it to `main` under this policy.

All candidates run the same six-entry platform and Node.js matrix. Each matrix lane tests every candidate by its exact commit SHA. The Ubuntu Node.js 22 lane creates each npm tarball only after its checks pass and records the source commit, candidate commit, workflow run ID, and SHA-256 in provenance files.

## Publication and retries

The publisher receives only the candidate bundle and exact package artifacts from the validation jobs. Before it writes anything, it checks candidate identities and ancestry, package checksums, provenance, release notes, local and remote tag targets, and any existing GitHub Release assets. It then fast-forwards the validated version metadata into main, creates or verifies annotated version tags, and creates or resumes each GitHub Release. It uploads only assets that are missing and fails if an existing release body, tag target, or asset digest differs.

Release runs share a queued concurrency group. GitHub allows up to 100 queued runs in that group. The nightly scan at 04:17 UTC reconstructs any remaining work from main history after a canceled or interrupted run. A maintainer can also use **Actions > Release validation > Run workflow** on `main` to retry the scan. The workflow does not force-update a ref, delete a release, or bypass branch policy.

Only the publisher job has `contents: write`. Pull requests do not receive release credentials. A push made using `GITHUB_TOKEN` does not start another push workflow, which prevents a release loop. GitHub Releases contain `package.tgz`, its checksum, and provenance. The workflow does not run `npm publish` and does not configure or invoke a deployment target.

When npm's latest source is newer than the latest GitHub Release, the planner starts after the npm `gitHead`; this avoids generating GitHub releases for source already covered by a published npm package. All later commits on main are validated together as one candidate. npm registry publication remains separate and may be performed manually after the GitHub Release.

Repository administrators still need to verify separately that `Release validation required` is required before merge and that current repository rules permit the publisher's fast-forward, tag, and release writes. The workflow does not change branch protection or tag rules. A rejected write fails the run without bypassing the policy.

See [Versioning](../VERSIONING.md), [Contributing](../CONTRIBUTING.md), and the [npm publishing guide](./NPM_PUBLISHING.md) for version selection and the separate npm registry process.

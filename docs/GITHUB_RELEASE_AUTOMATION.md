# GitHub Release Automation

The release flow is implemented by `.github/workflows/release-validation.yml` and `scripts/release-automation.cjs`. It publishes GitHub Releases only. npm registry publication and production deployment remain separate manual operations.

## Checks

Pull requests and branch pushes run the existing validation matrix with read-only repository contents permission. It installs from `package-lock.json` and runs `npm run verify:dist`, the CLI TypeScript check, Jest, and the Vitest coverage gate on Node.js 22, 24, and 26 on Ubuntu and Windows.

A separate required compatibility job installs and builds with Node.js 24, then runs `augx sync watch` with Node.js 16 in a disposable project on Ubuntu and Windows. The fixture checks watcher startup, syncing a nested OpenSpec Markdown file, and process shutdown. This keeps the declared Node.js 16 runtime boundary covered without running the newer development toolchain on Node.js 16.

After the stable **Release validation required** check passes for a main event, the planner reads the latest published stable GitHub Release and walks every unreleased commit on `origin/main`. It creates one candidate per source commit in history order. A candidate starts from that exact source commit, synchronizes root `VERSION`, `package.json`, and both root lockfile version fields, adds a source-linked changelog entry, and refreshes the README version badge, latest-release link, and current-version summary.

The planner supports both the current `Current version` README summary and the earlier `Workspace version` format. When a source commit overlaps generated release metadata, it preserves the source package and README changes, carries forward prior generated changelog sections, and then applies the next release version.

This policy includes documentation-only, report-only, and routine maintenance commits, even when they do not change runtime package files. The planner does not classify releases by changed paths or commit subject. A commit subject is used as changelog text only. Treat every commit delivered to `main` as intent to create a validated public GitHub Release. The package may contain unchanged runtime files with new generated version metadata. If a change must not produce a release, do not deliver it to `main` under this policy.

All candidates run the same six-entry platform and Node.js matrix. Each matrix lane tests every candidate by its exact commit SHA. The Ubuntu Node.js 22 lane creates each npm tarball only after its checks pass and records the source commit, candidate commit, workflow run ID, and SHA-256 in provenance files.

## Publication and retries

The publisher receives only the candidate bundle and exact package artifacts from the validation jobs. Before it writes anything, it checks candidate identities and ancestry, package checksums, provenance, release notes, local and remote tag targets, and any existing GitHub Release assets. It then fast-forwards the validated version metadata into main, creates or verifies annotated version tags, and creates or resumes each GitHub Release. It uploads only assets that are missing and fails if an existing release body, tag target, or asset digest differs.

Release runs share a queued concurrency group. GitHub allows up to 100 queued runs in that group. The nightly scan at 04:17 UTC reconstructs any remaining work from main history after a canceled or interrupted run. A maintainer can also use **Actions > Release validation > Run workflow** on `main` to retry the scan. The workflow does not force-update a ref, delete a release, or bypass branch policy.

Only the publisher job has `contents: write`. Pull requests do not receive release credentials. A push made using `GITHUB_TOKEN` does not start another push workflow, which prevents a release loop. GitHub Releases contain `package.tgz`, its checksum, and provenance. The workflow does not run `npm publish` and does not configure or invoke a deployment target.

The first run after this workflow is merged releases every unreleased commit after the most recent published stable release, including documentation-only and report-only commits. Current repository evidence shows the baseline is v3.7.3, so that first run can create multiple sequential releases if main has received multiple commits since then.

Repository administrators still need to verify separately that `Release validation required` is required before merge and that current repository rules permit the publisher's fast-forward, tag, and release writes. The workflow does not change branch protection or tag rules. A rejected write fails the run without bypassing the policy.

See [Versioning](../VERSIONING.md), [Contributing](../CONTRIBUTING.md), and the [npm publishing guide](./NPM_PUBLISHING.md) for version selection and the separate npm registry process.

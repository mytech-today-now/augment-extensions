# NPM Publishing Guide

Guide for publishing the `augx` CLI to npm.

## Prerequisites

1. **npm account**: Create account at https://www.npmjs.com/signup
2. **npm login**: Run `npm login` to authenticate
3. **Organization access**: Request access to `@mytechtoday` organization (or use your own)

## Package Information

- **Package name**: `@mytechtoday/augment-extensions`
- **Current version**: See the root `VERSION` file (3.7.4)
- **Scope**: `@mytechtoday` (scoped package)
- **Access**: Public
- **Binary**: `augx` command
- **Publisher**: myTech.Today ([company profile](./company-profile.md))
- **Publisher contact**: sales@mytech.today
- **Publisher website**: https://mytech.today

## GitHub Release and npm Registry Responsibilities

GitHub Releases are created automatically by the [release validation workflow](GITHUB_RELEASE_AUTOMATION.md). Each release has the validated `package.tgz`, its SHA-256 checksum, a provenance file, and changelog notes. This repository does not configure automatic npm registry publication.

For routine changes, do not run `npm version` or edit version tags. Automation uses root `VERSION`, synchronizes package metadata, and selects the release version. If a change intentionally requires a higher stable version, update `VERSION` on the source branch and use the [version sync command](../VERSIONING.md) to keep both package lock versions aligned.

## Pre-Publishing Checklist

### 1. Build the CLI

```bash
npm run build
```

This compiles TypeScript to JavaScript in `cli/dist/`.

### 2. Test Locally

```bash
# Link package locally
npm link

# Test commands
augx list
augx search typescript
augx show typescript-standards

# Unlink when done
npm unlink -g @mytechtoday/augment-extensions
```

### 3. Verify Package Contents

```bash
# See what will be published
npm pack --dry-run --json
```

Review the JSON file list before publishing. `npm pack` writes an archive named for the package and synchronized version when you need to inspect the actual tarball.

### 4. Review the Release Version

Check the root `VERSION` and latest published GitHub Release. Routine patch selection and package metadata synchronization are handled by the main-branch release workflow. Use `npm run version:sync:dry-run` and `npm run version:sync:force` only when a source change deliberately selects a higher stable version.

## Publishing Steps

### First-Time Publishing

```bash
# 1. Login to npm
npm login

# 2. Download and checksum-verify package.tgz from the validated GitHub Release

# 3. Publish that exact archive
npm publish ./package.tgz --access public
```

### Subsequent Releases

1. Wait for the matching GitHub Release and verify its tag, source commit, `provenance.json`, and `package.tgz.sha256`.
2. Download `package.tgz` from that release and verify its checksum against `package.tgz.sha256`.
3. After authenticating with the authorized npm account, publish the validated archive with `npm publish ./package.tgz --access public`.

Do not rebuild a different tarball for the npm registry publication. The CI workflow does not run `npm publish` and does not need an npm token.

## Post-Publishing

### 1. Verify Publication

```bash
# Check on npm
npm view @mytechtoday/augment-extensions

# Install globally to test
npm install -g @mytechtoday/augment-extensions

# Test
augx --version
augx version
augx --v
augx --help
augx list
```

### 2. Update Documentation

Update README.md with installation instructions:

```markdown
## Installation

\`\`\`bash
npm install -g @mytechtoday/augment-extensions
\`\`\`

## Usage

\`\`\`bash
augx list
augx search <keyword>
augx show <module>
augx link <module>
\`\`\`
```

### 3. Verify GitHub Release

The main-branch workflow creates the version tag and GitHub Release after all required candidate checks pass. Confirm the release notes, source commit, package archive, checksum, and provenance before using the tarball for the separate npm registry publication.

## Troubleshooting

### Error: Package name already exists

- Change package name in `package.json`
- Or request access to existing package

### Error: Not logged in

```bash
npm login
```

### Error: No permission to publish

- Check organization membership
- Verify `publishConfig.access` is set to `public`

### Build errors

```bash
# Clean and rebuild
rm -rf cli/dist
npm run build
```

## Automated Release Validation and GitHub Releases

The `.github/workflows/release-validation.yml` workflow runs on pushes and pull requests. A nightly scan recovers pending release work. It covers Node.js 22, 24, and 26 on Ubuntu and Windows. Each matrix job runs:

- `npm ci`
- `npm run verify:dist` for lint, build, and the disposable packed-consumer smoke
- `npm exec -- tsc --noEmit --project cli/tsconfig.json`
- `npm test -- --runInBand` for Jest
- `npm run test:vitest:coverage -- --maxWorkers=1 --no-file-parallelism` for the Vitest source inventory and percentage thresholds, separate from Jest
- `npm run test:vitest:coverage:rehearsal` in the Ubuntu Node.js 22 matrix job to verify under-covered failure, full-coverage recovery, and rejection of an incomplete repository inventory

The Vitest gate measures `cli/src/**/*.{ts,tsx}` and executable workflow sources under `augment-extensions/workflows/**/*.{js,cjs,mjs,ts,tsx}`. It excludes tests, test files, examples, declarations, configuration files, and generated `dist/` output. The gate writes unique reports under ignored `test-artifacts/vitest-coverage/` directories so earlier reports are preserved. If the coverage provider is unavailable or the report lacks valid source inventory, the command fails with `Coverage gate did not run; release coverage is unverified.` and does not claim the threshold check passed.

Its stable aggregate status is named **Release validation required**. The trusted main-branch path compares the latest GitHub Release source with npm's latest published `gitHead`, then plans one candidate at the newest main commit after the later source boundary. It validates that exact versioned candidate on the same matrix and publishes its exact validated tarball and provenance to a GitHub Release only after all checks pass. The release planner reads npm metadata but does not publish to npm.

The packed-consumer smoke installs the local tarball and its runtime dependencies from the public npm registry. This registry access needs no npm credential and does not call a model provider. Pull request and non-main validation jobs have read-only `contents` permission, do not use provider secrets, do not synchronize Beads, and never publish a package. Only the isolated trusted main-branch publisher receives `contents: write` for the guarded version commit, tags, and GitHub Releases; it does not publish to npm.

The workflow does not change branch protection or rulesets. Repository administrators must configure branch protection or a ruleset to require **Release validation required** separately and verify that policy permits the version metadata fast-forward, tags, and GitHub Release write. **Release candidates required** aggregates the post-merge candidate matrix and gates publication. npm registry publication remains a separate, intentional operation.

## npm Registry Automation Status

No npm registry publishing workflow or npm publishing credential is configured by this change. Use the manual archive publication steps above when registry publication is separately authorized.

## Version Strategy

Follow [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0 -> 2.0.0): Breaking changes
- **MINOR** (1.0.0 -> 1.1.0): New features (backward compatible)
- **PATCH** (1.0.0 -> 1.0.1): Bug fixes

## Current Status

✅ Package configured for publishing
✅ Build scripts ready
✅ Binary (`augx`) configured
✅ Files list defined
✅ Public access configured

**Ready to publish!**

## Quick Publish Command

```bash
npm run build && npm publish --access public
```


# NPM Publishing Guide

Guide for publishing the `augx` CLI to npm.

## Prerequisites

1. **npm account**: Create account at https://www.npmjs.com/signup
2. **npm login**: Run `npm login` to authenticate
3. **Organization access**: Request access to `@mytechtoday` organization (or use your own)

## Package Information

- **Package name**: `@mytechtoday/augment-extensions`
- **Current version**: See the root `VERSION` file (3.7.1)
- **Scope**: `@mytechtoday` (scoped package)
- **Access**: Public
- **Binary**: `augx` command
- **Publisher**: myTech.Today ([company profile](./company-profile.md))
- **Publisher contact**: sales@mytech.today
- **Publisher website**: https://mytech.today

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

### 4. Update Version

```bash
# Edit VERSION using the rules in VERSIONING.md, then preview the package metadata sync
pnpm run version:sync:dry-run

# Synchronize package.json and package-lock.json without installing or resolving dependencies
pnpm run version:sync:force
```

## Publishing Steps

### First-Time Publishing

```bash
# 1. Login to npm
npm login

# 2. Build the package
npm run build

# 3. Publish (first time)
npm publish --access public
```

### Subsequent Releases

```bash
# 1. Set VERSION and synchronize package metadata
pnpm run version:sync:dry-run
pnpm run version:sync:force

# 2. Build
npm run build

# 3. Publish
npm publish
```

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

### 3. Create GitHub Release

```bash
# Tag the release
release_version=$(cat VERSION)
git tag "v${release_version}"
git push origin "v${release_version}"

# Create release on GitHub
# Go to: https://github.com/mytech-today-now/augment/releases/new
```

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

## Automated Release Validation

The `.github/workflows/release-validation.yml` workflow runs on pushes and pull requests. It covers Node.js 22, 24, and 26 on Ubuntu and Windows. Each matrix job runs:

- `npm ci`
- `npm run verify:dist` for lint, build, and the disposable packed-consumer smoke
- `npm exec -- tsc --noEmit --project cli/tsconfig.json`
- `npm test -- --runInBand` for Jest
- `npm run test:vitest:coverage -- --maxWorkers=1 --no-file-parallelism` for the Vitest source inventory and percentage thresholds, separate from Jest
- `npm run test:vitest:coverage:rehearsal` in the Ubuntu Node.js 22 matrix job to verify under-covered failure, full-coverage recovery, and rejection of an incomplete repository inventory

The Vitest gate measures `cli/src/**/*.{ts,tsx}` and executable workflow sources under `augment-extensions/workflows/**/*.{js,cjs,mjs,ts,tsx}`. It excludes tests, test files, examples, declarations, configuration files, and generated `dist/` output. The gate writes unique reports under ignored `test-artifacts/vitest-coverage/` directories so earlier reports are preserved. If the coverage provider is unavailable or the report lacks valid source inventory, the command fails with `Coverage gate did not run; release coverage is unverified.` and does not claim the threshold check passed.

Its stable aggregate status is named **Release validation required**.

The packed-consumer smoke installs the local tarball and its runtime dependencies from the public npm registry. This registry access needs no npm credential and does not call a model provider. The workflow grants read-only `contents` permission, does not use secrets, does not synchronize Beads, and never publishes a package.

The workflow reports validation results but does not make them required for merging. Repository administrators must configure branch protection or a ruleset to require **Release validation required** separately. This workflow does not change those settings. Package publication remains a separate, intentional operation.

## Publishing Automation (Future)

### GitHub Actions

Create `.github/workflows/publish.yml`:

```yaml
name: Publish to npm

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm run build
      - run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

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


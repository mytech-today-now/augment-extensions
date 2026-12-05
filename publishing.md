# Publishing Guide

This guide covers the separate manual npm and GitHub Packages registry operations. GitHub Releases are created automatically by `.github/workflows/release-validation.yml`; that workflow does not publish to either package registry. For its validation, versioning, and retry behavior, see [GitHub Release Automation](docs/GITHUB_RELEASE_AUTOMATION.md).

The package publisher identity is **myTech.Today**. Keep `package.json` author metadata aligned with [docs/company-profile.md](./docs/company-profile.md); publisher contact is [sales@mytech.today](mailto:sales@mytech.today), and the company website is [mytech.today](https://mytech.today).

## Quick Start: Publish the Validated npm Archive

After the matching GitHub Release is published, download `package.tgz` and `package.tgz.sha256` from its assets. Verify the checksum, then publish that exact archive with the authorized npm account:

```bash
sha256sum -c package.tgz.sha256
npm publish ./package.tgz --access public
```

The repository workflow does not use an npm publishing token. Do not create or push release tags manually.

---

## Publishing to GitHub Packages

### Installation from GitHub Packages

Users can install from GitHub Packages by creating `.npmrc` in their project:

```
@mytech-today-now:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Then install:

```bash
npm install @mytech-today-now/augment-extensions
```

### Manual Publishing to GitHub Packages

If you need to publish manually:

```bash
npm run build
npm publish --registry=https://npm.pkg.github.com
```

Make sure you have a `.npmrc` file with your GitHub token (see Manual Setup below).

---

## Manual Publishing to npm

### Prerequisites

1. **npm account**: Create one at https://www.npmjs.com/signup
2. **npm CLI**: Installed with Node.js
3. **Git repository**: Code should be committed and pushed to GitHub
4. **Build tools**: TypeScript compiler installed

### One-Time Setup

#### 1. Create npm Account (if you don't have one)

```bash
npm adduser
# Or login if you already have an account
npm login
```

Enter your:
- Username
- Password
- Email (this will be public)
- One-time password (if 2FA is enabled)

#### 2. Verify Login

```bash
npm whoami
```

This should display your npm username.

#### 3. Setup Authentication for Both Registries

Copy the example configuration:

```bash
cp .npmrc.example .npmrc
```

Edit `.npmrc` and replace the tokens:

```
registry=https://registry.npmjs.org/
@mytech-today-now:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN_HERE
//registry.npmjs.org/:_authToken=YOUR_NPM_TOKEN_HERE
```

**⚠️ Never commit `.npmrc` to git!** It's already in `.gitignore`.

**Getting tokens:**
- **npm Token**: Create at https://www.npmjs.com/settings/YOUR_USERNAME/tokens
- **GitHub Token**: Create a Personal Access Token (classic) with `write:packages` scope at https://github.com/settings/tokens

Or use your personal scope:
```json
"name": "@YOUR-USERNAME/augment-extensions"
```

## Publishing Steps

### Step 1: Prepare the Code

Wait until the main-branch workflow creates the matching GitHub Release. Review its tag, changelog body, source commit, and provenance before downloading the package archive.

### Step 2: Verify the Release Archive

Run `sha256sum -c package.tgz.sha256` in the directory containing the downloaded asset. Do not rebuild a different tarball for the npm registry.

### Step 3: Test the Package Locally (Optional)

```bash
# Inspect the validated tarball
tar -tzf package.tgz

# Test install locally
npm install -g ./package.tgz

# Test the CLI
augx --version

# Uninstall test version
npm uninstall -g @mytechtoday/augment-extensions
```

### Step 4: Publish to npm

```bash
# Dry run to see what will be published
npm publish ./package.tgz --dry-run

# Publish the same validated artifact
npm publish ./package.tgz --access public
```

If you get an error about the package name being taken, you'll need to:
1. Change the package name in `package.json`
2. Or use your personal scope: `@YOUR-USERNAME/augment-extensions`

### Step 6: Verify Publication

```bash
# Check on npm website
# https://www.npmjs.com/package/@mytechtoday/augment-extensions

# Or install it globally to test
npm install -g @mytechtoday/augment-extensions

# Test it works
augx --version
augx list
```

## Updating/Publishing New Versions

The main-branch release workflow assigns an unused patch version for routine changes or honors a valid higher stable version selected in the source commit. It synchronizes package metadata, changelog, and README, then creates the GitHub tag and Release after the exact candidate passes the full check matrix. Do not run `npm version`, create a release tag, or push release metadata by hand. Publish the exact release asset to npm only when that separate publication is authorized.

## Troubleshooting

### "You do not have permission to publish"

- Make sure you're logged in: `npm whoami`
- Make sure the organization exists or use your personal scope
- Check `publishConfig.access` is set to `"public"` in package.json

### "Package name already exists"

- Change the package name in `package.json`
- Use a scoped package: `@YOUR-USERNAME/package-name`

### "No README data found"

- Make sure `README.md` exists in the root directory
- It will be automatically included in the npm package

### Build fails

```bash
# Clean and rebuild
rm -rf dist/
npm run build
```

## Best Practices

1. **Verify the validated archive**: Check release provenance and the package checksum before registry publication.
2. **Use semantic versioning**: Follow semver.org guidelines
3. **Update CHANGELOG**: Document changes between versions
4. **Verify the automatic GitHub Release**: The workflow creates it after main validation.
5. **Test installation**: Install globally and test CLI works
6. **Keep augment-extensions/ updated**: Ensure all extension modules are current

## Files Included in npm Package

The following files are included (see `package.json` "files" field):
- `dist/` - Compiled JavaScript
- `augment-extensions/` - Extension modules
- `README.md` - Documentation
- `LICENSE` - License file
- `AGENTS.md` - AI agent integration
- `modules.md` - Module catalog

Files excluded (see `.npmignore`):
- `.augment/` - Project-specific rules
- `.beads/` - Task tracking
- `openspec/` - Specifications
- `tests/` - Test files
- `cli/src/` - TypeScript source (only compiled dist/ is included)

## Post-Publication

After publishing:

1. **Verify the automatic GitHub Release**: Confirm its notes, tag, archive, checksum, and provenance.
2. **Monitor**: Watch for issues on GitHub
3. **Update docs**: Keep README.md current
4. **Add badges**: Keep the npm version badge aligned with registry publication.
5. **Publish the npm archive separately**: Use the verified release tarball when registry publication is authorized.

## npm Badge for README

Add this to your README.md:

```markdown
[![npm version](https://img.shields.io/npm/v/%40mytechtoday%2Faugment-extensions.svg)](https://www.npmjs.com/package/@mytechtoday/augment-extensions)
[![npm downloads](https://img.shields.io/npm/dm/%40mytechtoday%2Faugment-extensions.svg)](https://www.npmjs.com/package/@mytechtoday/augment-extensions)
```


# npm Publishing Checklist

Quick checklist for publishing Augment Extensions to npm.

GitHub Releases are created by the main-branch workflow. npm registry publication stays manual and uses the exact `package.tgz` attached to a validated GitHub Release. See [GitHub Release Automation](docs/GITHUB_RELEASE_AUTOMATION.md) and [NPM_PUBLISHING.md](docs/NPM_PUBLISHING.md).

## ✅ Pre-Publishing Checklist

### One-Time Setup
- [ ] Create npm account at https://www.npmjs.com/signup
- [ ] Login to npm: `npm login`
- [ ] Verify login: `npm whoami`
- [ ] Request publish access to the `@mytechtoday` npm scope

### Before Each Publish
- [ ] All code changes committed to git
- [ ] All tests passing: `npm test`
- [ ] Build succeeds: `npm run build`
- [ ] Verify the GitHub Release version, source commit, and provenance
- [ ] Download `package.tgz` and verify its SHA-256 checksum
- [ ] Confirm the changelog notes and README version summary match the GitHub Release
- [ ] Module character counts are accurate

## 📦 Publishing Steps

### 1. Prepare the Validated Archive
```bash
# Download package.tgz and package.tgz.sha256 from the validated GitHub Release
sha256sum -c package.tgz.sha256
```

### 2. Test Locally (Optional but Recommended)
```bash
# Install the validated archive locally
npm install -g ./package.tgz

# Test CLI
augx --version
augx list

# Uninstall test
npm uninstall -g @mytechtoday/augment-extensions
```

### 3. Dry Run
```bash
# See what will be published
npm publish ./package.tgz --dry-run
```

### 4. Publish
```bash
# Actually publish to npm
npm publish ./package.tgz --access public
```

### 5. Verify
```bash
# Check npm website
# https://www.npmjs.com/package/@mytechtoday/augment-extensions

# Install and test
npm install -g @mytechtoday/augment-extensions
augx --version
```

### 6. Verify the GitHub Release

The main-branch workflow creates the tag and GitHub Release after the source commit and exact release candidate pass validation. Do not create or push a release tag manually.

## 🔄 Updating Versions

The root `VERSION` file remains authoritative. The release workflow assigns the next unused patch version for routine changes or honors a valid higher stable version selected in the source commit. It synchronizes package metadata, changelog, and README, then creates a validated GitHub Release. Do not run `npm version`, create a tag, or push release metadata by hand. Registry publication is the separate manual process described above.

## 🚨 Common Issues

### "You do not have permission to publish"
**Solution**: 
- Run `npm whoami` to verify login
- Check organization exists or use personal scope
- Verify `publishConfig.access: "public"` in package.json

### "Package name already exists"
**Solution**:
- Change package name in `package.json`
- Use scoped package: `@YOUR-USERNAME/augment-extensions`

### "No README data found"
**Solution**:
- Ensure `README.md` exists in root
- Check it's not in `.npmignore`

### Build fails
**Solution**:
```bash
rm -rf dist/ node_augment-extensions/
npm install
npm run build
```

## 📋 What Gets Published

### ✅ Included
- `dist/` - Compiled JavaScript
- `augment-extensions/` - Extension modules
- `README.md`
- `LICENSE`
- `AGENTS.md`
- `modules.md`

### ❌ Excluded (via .npmignore)
- `.augment/` - Project-specific
- `.beads/` - Project-specific
- `openspec/` - Project-specific
- `tests/` - Test files
- `cli/src/` - TypeScript source
- Development files

## 🎯 Quick Commands

```bash
# First npm registry publish after a GitHub Release exists
npm login
sha256sum -c package.tgz.sha256
npm publish ./package.tgz --dry-run
npm publish ./package.tgz --access public

# Subsequent npm registry publish
# Download and verify the matching package.tgz from the GitHub Release
npm publish ./package.tgz --access public

# Test installation
npm install -g @mytechtoday/augment-extensions
augx --version
```

## 📝 Post-Publish

- [ ] Verify package on npm website
- [ ] Test global installation
- [ ] Verify the automatically created GitHub Release
- [ ] Update documentation
- [ ] Announce on social media
- [ ] Monitor for issues

---

**See publishing.md for detailed instructions.**


# Versioning

The root `VERSION` file is the authoritative workspace version. Use semantic versioning for releases:

- **Major**: incompatible changes to the public CLI or package behavior.
- **Minor**: backward-compatible commands, options, capabilities, or other features.
- **Patch**: backward-compatible fixes and documentation-only corrections.
- **Prerelease**: a release candidate or other explicitly unstable build, such as `3.6.0-rc.1`.

The 3.6.1 release updates the terminal manager's Exit copy and documentation after 3.6.0, so it increments the patch version.

## Synchronized files

After changing `VERSION`, synchronize these package metadata fields:

- `package.json` `version`
- `package-lock.json` top-level `version`
- `package-lock.json` `packages[""].version`

The sync command does not update module manifests, dependency versions, or generated CLI files. It does not install dependencies, resolve the package tree, or stage, commit, tag, or push Git changes.

## Workflow

Preview the synchronization before writing:

```bash
pnpm run version:sync:dry-run
```

Run `pnpm run version:sync` in an interactive terminal to review and confirm changes. In non-interactive local contexts, use:

```bash
pnpm run version:sync:force
```

The force variant writes only the supported package version fields and never commits, tags, or pushes. The GitHub Actions release workflow uses its locked npm install and invokes the same script through `npm run version:sync:force`.

## Automatic GitHub releases

`.github/workflows/release-validation.yml` runs the repository checks on proposed changes and main commits. After the stable **Release validation required** check succeeds on main, the release planner processes every commit not covered by the latest published stable GitHub Release. Routine changes receive the next unused patch version. A valid higher stable version already selected in a source commit is preserved.

For each source commit, automation creates a versioned candidate with synchronized package metadata, a changelog entry linked to the source commit, and updated README version and release-note links. It runs the existing Node.js 22, 24, and 26 Windows and Linux checks against each exact candidate commit. Only after all candidate checks pass does the publisher fast-forward the version metadata into main, tag the candidate, and create or resume its GitHub Release. The exact validated npm tarball, SHA-256 checksum, and provenance are attached to that GitHub Release.

The release process is serialized and retryable. It fails closed on a conflicting tag or release, invalid metadata, failed checks, an incomplete or changed artifact, a failed fast-forward, or a denied repository write. See [GitHub Release Automation](docs/GITHUB_RELEASE_AUTOMATION.md) for the plan, recovery steps, and external repository settings that remain to be verified.

This automation does not publish to the npm registry. Follow [NPM_PUBLISHING.md](docs/NPM_PUBLISHING.md) for that separate operation. It also does not deploy a service. Administrators must verify branch protection and token write policy separately; this repository change does not modify remote settings.

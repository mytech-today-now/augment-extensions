# Versioning

The root `VERSION` file is the authoritative workspace version. Use semantic versioning for releases:

- **Major**: incompatible changes to the public CLI or package behavior.
- **Minor**: backward-compatible commands, options, capabilities, or other features.
- **Patch**: backward-compatible fixes and documentation-only corrections.
- **Prerelease**: a release candidate or other explicitly unstable build, such as `3.5.1-rc.1`.

The 3.5.1 release contains backward-compatible fixes and documentation corrections after 3.5.0, so it increments the patch version.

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

Run `pnpm run version:sync` in an interactive terminal to review and confirm changes. In non-interactive release automation, use:

```bash
pnpm run version:sync:force
```

The force variant writes only the supported package version fields and never commits, tags, or pushes.

# Versioning

The root `VERSION` file is the authoritative workspace version. Use semantic versioning for releases:

- **Major**: incompatible changes to the public CLI or package behavior.
- **Minor**: backward-compatible commands, options, capabilities, or other features.
- **Patch**: backward-compatible fixes and documentation-only corrections.
- **Prerelease**: a release candidate or other explicitly unstable build, such as `3.6.0-rc.1`.

The 3.6.0 release adds the backward-compatible first-chat Jev connection check after 3.5.1, so it increments the minor version.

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

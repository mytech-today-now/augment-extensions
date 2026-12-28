# Cross-Platform Exports

## Use the Canonical Augx Workflow

Use `workflows/cross-platform` for full export and mirror guidance. This module covers how to review exports as one release-readiness input. It does not replace the cross-platform module or make export a release mechanism.

The Augx aggregated export targets are:

| Target | Default output |
|---|---|
| `claude-code` | `CLAUDE.md` |
| `cursor` | `.cursor/rules/augx.mdc` |
| `windsurf` | `.windsurfrules` |
| `copilot` | `.github/copilot-instructions.md` |
| `all` | all four target files |

The target names map to Claude Code, Cursor, Windsurf, and GitHub Copilot. Confirm the installed Augx version and the consuming project's `export.targets` before relying on defaults.

## Preview and Review

`augx export --target all --dry-run` lists the resolved outputs and projected sizes without writing files. It previews Augx export only. It does not simulate a package registry publication, Git tag, CI provider action, or application deployment.

Record a preview without implying that a release action occurred:

```text
Targets: <confirmed from this project>
Preview command: augx export --target all --dry-run
Result: <record the actual output or mark NOT RUN>
Tag, publication, deployment: not simulated by this preview
```

An export writes an aggregated file only after drift checks. If the existing file's recorded source hash does not match its content, Augx refuses to overwrite it and exits with code 3. Review the diff and decide whether the change belongs in canonical module sources or is an intentional project-local edit. Do not pass `--force` until an authorized reviewer has accepted the exact overwrite and its consequences.

For a normal export, the documented flags are `--target`, `--output`, `--dry-run`, `--force`, and `--verbose`. `--output` is valid with one target. Use per-module `augx link --mirror` only when the project wants native per-module files; that is distinct from an aggregated export.

## Release Review

- Confirm each requested target and generated output path against the installed CLI and `workflows/cross-platform`.
- Keep hand-edited targets intact until their owner has reviewed the diff.
- Record whether the export preview ran and what it reported. Do not describe a preview as a completed export.
- Validate generated files as static guidance. Never place secrets, credentials, or live task data in them.
- Run any repository-required drift or generated-file check on the exact release candidate.

Use the consuming project's coding standards modules for language-specific code gates. Keep those requirements separate from Augx export behavior.

# Lifecycle Management

This repository treats `.augment/lifecycle.json` as the canonical project-level lifecycle record for Augment Extensions.

## What It Covers

- Fresh installation
- Same-version reinstallation
- Upgrade and refresh flows
- Rollback from a retained backup
- Diagnostic review and redacted reports
- Safe repair actions
- Explicit uninstall cleanup

## State Model

The lifecycle status field is one of:

- `not-installed`
- `installation-detected`
- `installation-in-progress`
- `installation-completed`
- `installation-partially-completed`
- `installation-failed`
- `upgrade-available`
- `upgrade-in-progress`
- `rollback-available`
- `rollback-in-progress`
- `uninstallation-pending-confirmation`
- `uninstallation-in-progress`
- `uninstallation-partially-completed`
- `uninstallation-completed`
- `diagnostic-analysis-in-progress`
- `repair-available`
- `repair-in-progress`
- `recovery-required`

The command line also reports individual issues, backup availability, archive availability, and safe fixes.

## Main Command

Use `augx lifecycle` for inspection and recovery:

- `augx lifecycle status`
- `augx lifecycle repair`
- `augx lifecycle rollback`
- `augx lifecycle report`
- `augx lifecycle uninstall`

When run with no action in an interactive terminal, the command opens a menu.

## Artifact Locations

- Artifact: `.augment/lifecycle.json`
- Backups: `.augment/lifecycle/backups/`
- Archives: `.augment/lifecycle/archives/`
- Reports: `.augment/lifecycle/reports/`

The artifact is JSON and is safe to regenerate when the current state is valid. Invalid or unsupported artifacts are preserved for diagnostics.

## ai-prompts Archive Limits

Lifecycle archive creation streams files and ZIP data, then publishes a completed archive atomically. The defaults match the lifecycle restore limits:

- At most 10,000 files
- At most 64 MiB per file
- At most 512 MiB of expanded file data in total
- At most 128 MiB for the completed ZIP
- At most a 1,000:1 compression ratio per file

File count and source-byte limits are checked before file contents are opened. ZIP-size and compression-ratio limits are checked while staging output. If a limit or write failure prevents archive creation, the source directory and previously published archives remain available, and temporary files are removed. The diagnostic identifies the project-visible `ai-prompts` path. Back up that directory before moving or reducing files, then retry the lifecycle action.

## Safe Fixes

The repair flow can apply these safe fixes when they are relevant:

- `recreate-config`
- `restore-backup`
- `restore-ai-prompts-directory`
- `reinstall-core-rules`
- `rebuild-command-help`
- `rebuild-ai-prompts-archive`
- `refresh-artifact`

When `restore-ai-prompts-directory` is selected, `augx lifecycle repair --dry-run` lists every conflicting prompt path without changing project files. Replacing existing files requires interactive confirmation, or `--force` in noninteractive use. Before replacement, repair creates and checksums a timestamped archive of the current `ai-prompts` tree. Files not present in the selected archive remain untouched. Structural file/directory conflicts are reported and cannot be forced.

When `reinstall-core-rules` is selected, repair compares the character-count and no-em-dash rule files byte-for-byte with their generated content. Missing rules are installed and unchanged generated rules are retained without a prompt. Edited rules are listed by path without printing their contents. Interactive use asks before replacing them; JSON and other noninteractive use require `--force-core-rules` together with `--fix reinstall-core-rules`. Generic `--force` does not approve edited core rules or select additional fixes. Before any replacement, repair records and verifies the existing core rule files in a lifecycle backup. The result reports its backup path, and `augx lifecycle rollback --force` restores the pre-repair bytes.

## Recovery Flow

Recommended recovery sequence:

1. Run `augx lifecycle status`.
2. Export a report with `augx lifecycle report`.
3. Preview prompt restoration conflicts with `augx lifecycle repair --fix restore-ai-prompts-directory --dry-run` and inspect core rule states with `augx lifecycle repair --fix reinstall-core-rules --dry-run`.
4. Run repair interactively to confirm replacement. For noninteractive replacement of edited core rules, pass `--force-core-rules` with `--fix reinstall-core-rules`; `--force` remains available for prompt archive conflicts.
5. If repair fails, run `augx lifecycle rollback`.
6. If uninstall is desired, run `augx lifecycle uninstall`.

## Security Notes

- The lifecycle artifact does not store plaintext credentials.
- Diagnostic reports redact path-like evidence strings.
- ZIP extraction rejects traversal and symbolic-link ancestry.
- Uninstall and rollback create backups before changing state.

## Limitations

- This repository does not manage operating-system credential managers or external services directly.
- Credential values are not captured in the lifecycle artifact.
- If a project already has an invalid artifact, the repair flow preserves it until an explicit recovery action replaces it.


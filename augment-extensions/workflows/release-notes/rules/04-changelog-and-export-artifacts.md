# Check Changelogs and Export Artifacts

## Identify canonical and generated files

Read project documentation, contribution instructions, and scripts to identify the canonical release record and any generated outputs. Do not assume the project uses `CHANGELOG.md`, a particular release-note file, or a generator. When a generator is documented, inspect its actual inputs, command, and output behavior, then review the resulting diff against the verified release range.

Treat a file as generated only when the project documents it as generated or its provenance can be verified. Edit the authoritative inputs, not an export. Keep public release-note content separate from static coding-agent rules unless the consuming project's release process explicitly connects them.

## Select only relevant exports

Check current configuration to determine whether cross-tool artifacts are part of the candidate. If they are, identify the installed Augx version and read its supported target names, output paths, export settings, and mirror records. Do not copy a target list from a different checkout or assume a default is still current.

Distinguish an aggregated export from a per-module mirror. For Augx mechanics, follow the consuming project's installed CLI and [the Cross-Platform Distribution Workflow](../../cross-platform/README.md). A general release-note draft does not make every configured tool an artifact in scope.

## Preview, detect drift, and record provenance

Prefer the project's documented dry-run or preview command before a write. Confirm the command's documented effect and record its actual result. A preview is not a generated artifact, release approval, tag, publication, or deployment.

Before accepting generated output, verify that it corresponds to the intended source revision and configuration. Record only provenance data the tool actually supports, such as a source hash or generated-file banner. Review the exact output diff and its relationship to the canonical input.

If an ownership hash, hand edit, missing source, invalid path, or other conflict is found:

- Stop before replacing the output.
- Preserve the existing file and record the observed conflict.
- Ask the authorized owner whether the change belongs in canonical inputs or is an intentional local edit.
- Do not use a force option to bypass a refusal without explicit authorization for that exact output and diff.

Never place secrets, live task IDs, statuses, dependency snapshots, or endpoint URLs in static exports. Follow the consuming project's MCP-first task-context contract where applicable. For mirror recovery or unlink behavior, use the cross-platform workflow rather than duplicating its mechanics here.

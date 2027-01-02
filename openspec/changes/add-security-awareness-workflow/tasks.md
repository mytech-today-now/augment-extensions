# Tasks

## 1. Module content and metadata

- [x] 1.1 Add the README, rules index, lifecycle rules, examples guide, synthetic planning template, and no-send scenario under `augment-extensions/workflows/security-awareness/`; verify every link resolves, policy boundaries are stated, and the content has no em dash characters.
- [x] 1.2 Add `module.json` with the canonical identity, workflow metadata, complete file list, contained Markdown GUI assets, useful search tags, and measured character count; verify it with the existing module metadata, structure, category, documentation, and project-agnostic validators.
- [x] 1.3 Add a focused integration test for unique discovery, listing, search, show, metadata and file validation, count and links, synthetic safety boundaries, and invalid or missing GUI assets; run the focused Jest test.

## 2. Catalog and GUI package integration

- [x] 2.1 Add the module to maintained documentation and coordination metadata while preserving existing entries; verify each index contains the canonical ID once and coordination points to the active change and task.
- [ ] 2.2 Extend the installed package verifier for the new module and its GUI assets; run the verifier and confirm the packaged GUI reaches the README, rules, and examples using the normal browsing flow.

## 3. Integrated verification

- [ ] 3.1 Regenerate `cli/MODULES.md` with the repository catalog command, then verify catalog freshness, strict OpenSpec validity, build, focused tests, and the installed GUI package result.
- [ ] 3.2 Review the final diff and Git status to confirm only intended security-awareness edits were added and all pre-existing staged, unstaged, untracked, and ignored work is preserved.

## Workflow follow-up

- Archive the OpenSpec change only after all tracked work and validation are complete.
- Follow the repository's synchronization and push rules without staging or committing unrelated checkout changes.

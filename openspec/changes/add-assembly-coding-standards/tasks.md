# Tasks

## 1. Module content

- [x] 1.1 Add synchronized Assembly `module.json`, `metadata.json`, `VERSION`, `CHANGELOG.md`, README, official references, focused rules, and dependency-free examples.
- [x] 1.2 Verify the manifest inventory exactly matches shipped files and the declared recursive character count.
- [x] 1.3 Document target architecture, NASM syntax, ELF64/Linux ABI, tool requirements, build commands, unsupported targets, and ambiguous suffix limits.

## 2. CLI, GUI, context, and package integration

- [x] 2.1 Add generic `.asm`, `.s`, and `.S` Assembly context mapping with case and ambiguity regression coverage.
- [x] 2.2 Add focused tests for metadata, canonical lookup, aliases, validation, static assets, CLI lifecycle, GUI search/details/selection/link/unlink, and preservation of unrelated links.
- [x] 2.3 Extend the installed-package verifier and update maintained and generated module catalogs.
- [x] 2.4 Update README, changelog, OpenSpec indexes, and coordination metadata.

## 3. Versioning and verification

- [x] 3.1 Preview and apply version synchronization for the selected SemVer increment.
- [x] 3.2 Run focused module and context tests, package verification, lint, build, catalog freshness, and strict OpenSpec validation.
- [x] 3.3 Run assembler examples only if NASM and a Linux x86-64 C toolchain are available; record otherwise as not run.
- [x] 3.4 Review scope, exact inventory/count, internal links, no-em-dash requirement, and task-only diff.
- [ ] 3.5 Commit and push to `origin/main`; verify the workflow, remote tag, GitHub Release object, and changelog-based release notes.

## Workflow follow-up

- [ ] Archive the completed OpenSpec change and validate the archived specifications.
- [ ] Close the Beads task and synchronize Beads after validation and commit.

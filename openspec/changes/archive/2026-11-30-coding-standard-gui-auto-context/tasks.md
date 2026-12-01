# Tasks

## 1. Automatic context relevance

- [x] 1.1 Include nested `augment.language` metadata and Fortran and Swift source suffixes in prompt relevance matching; verify type-checking succeeds and each suffix maps to its intended language term.
- [x] 1.2 Add table-driven prompt and SessionStart recovery coverage for all nine real coding-standard modules; verify with `pnpm exec vitest run tests/automatic-module-context.test.ts`.

## 2. Installed GUI availability

- [x] 2.1 Add Django and Fortran to the packed module inventory and exercise GUI search, checkbox selection, linking, and preservation of pinned project links for all nine modules; verify using the packed consumer flow in `scripts/verify-gui-package.cjs`.

## 3. Skill-list regression

- [x] 3.1 Add a repository skill-discovery regression test and verify it passes with `pnpm exec vitest run tests/skill-discovery.test.ts`; confirm `augx skill list` emits no parse warnings.

## 4. Integration validation

- [x] 4.1 Validate both OpenSpec deltas and run lint, build, automatic-context tests, and the packed GUI consumer verifier; record the Windows symlink skip and nested lockfile omission from the full package run.

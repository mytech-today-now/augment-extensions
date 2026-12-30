# Tasks

## 1. Host capability registry and CLI

- [x] 1.1 Add the typed registry for all thirteen requested products, with verified instruction, skill, MCP, live-context, Ollama, and evidence fields; add deterministic coverage for IDs, uniqueness, status combinations, and source links.
- [x] 1.2 Add `augx integrations [host] [--json]` from the shared registry; verify list, detail, JSON, unknown-host errors, and read-only behavior.
- [x] 1.3 Write the product support matrix with official sources checked on 2026-12-30; verify every registry row and every asserted path has a matching source.

## 2. Static export adapters

- [x] 2.1 Add `agents-md`, `agents-skills`, and `claude-skills` targets without changing the mirror target set; verify target parsing, configured target validation, and legacy export behavior.
- [x] 2.2 Add managed-block merge, drift refusal, preservation, atomic write, and dry-run behavior for `AGENTS.md`; verify existing content, malformed markers, edits inside and outside the block, and repeated exports with fixtures.
- [x] 2.3 Add valid Agent Skills frontmatter and safe destinations; verify skill exports, drift protection, custom output path behavior, and package inclusion.

## 3. Droid live context

- [x] 3.1 Add Droid host events, project settings path, hook output, trust guidance, and aliases using the shared context refresh engine; verify prompt and resume/compaction fixtures.
- [x] 3.2 Preserve unrelated Droid settings and edits on setup, repeated setup, disable, malformed configuration, and write failures; verify receipt ownership with deterministic tests.

## 4. CLI and GUI workflows

- [x] 4.1 Add project-scoped export options and clear help text for the new targets; verify explicit and configured selection and existing CLI compatibility.
- [x] 4.2 Add registry-backed Host Integrations browsing and target-specific actions to the GUI; verify all thirteen rows, scope display, cancellation, and read-only browsing.
- [x] 4.3 Add preview-first, default-no GUI exports and context setup; verify declined writes leave files unchanged and confirmed writes call canonical services.

## 5. Integration verification

- [x] 5.1 Update package verification and focused GUI/export/context tests; run focused tests, build, lint, CLI help, and `npm run verify:gui-package` and record exact outcomes.
- [x] 5.2 Validate the OpenSpec change and inspect Git status and the coordination update; verify unrelated `ai-prompts/` work remains untouched.
- [ ] 5.3 Re-run the complete offline GUI package consumer verification after triaging the intermittent Windows configuration replacement failures under existing Beads task `bd-6dd52bd3`.

## Validation record

- TypeScript build and no-emit check, ESLint, strict OpenSpec validation, cross-platform module validation, and `git diff --check` passed.
- Focused Vitest checks passed: 113 tests across seven files, with one skipped; the focused GUI compatibility check passed; the focused MCP module Jest check passed four tests.
- The complete Vitest suite previously reported 1,671 passed, 23 failed, and three skipped. The remaining failures were existing Windows timeouts and coordination lock failures; several stale assertions were corrected and their focused checks now pass. A full Jest run was stopped during triage and is not reported as passing.
- `npm run verify:gui-package -- --offline` built the CLI and exercised the installed host list and preview checks. After fixing the verifier's 1 MiB output limit, two full consumer runs failed on Windows while replacing `.augment/extensions.json` during existing module-link scenarios. Direct retries of the affected links succeeded. A focused installed-package check passed all thirteen host IDs, Droid details, packaged documentation, and the 2.36 MB preview while preserving an existing `AGENTS.md`.
- Live host and Ollama behavior was not tested, and no provider calls or model changes were made, as requested.

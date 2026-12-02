# Tasks

## 1. Runtime metadata contract

- [x] 1.1 Validate YAML root and known required/optional field shapes before returning a parsed skill; verify valid prerelease, optional defaults, extension-field retention, and unchanged body behavior in parser tests.
- [x] 1.2 Add budget and identifier-array decision-table tests, including invalid YAML roots and safe field-only errors; verify with `pnpm exec vitest run tests/unit/utils/skill-system.test.ts --maxWorkers=1 --no-file-parallelism`.

## 2. Loading and recovery

- [x] 2.1 Stop loading invalid selected or referenced skills before dependency traversal and token accounting; verify rejected dependencies are never recursively visited in focused loader tests.
- [x] 2.2 Surface the exact metadata injection error in CLI and GUI, preserve the selected menu flow, and verify retry/cancel behavior at 80 and 120 columns with `pnpm exec jest cli/src/commands/__tests__/skill.test.ts cli/src/commands/__tests__/gui.test.ts --runInBand`.

## 3. Integration and gates

- [x] 3.1 Verify a generated MCP wrapper and all ordinary repository skills satisfy the runtime contract while preserving content; run the focused skill discovery and wrapper tests.
- [x] 3.2 Run the requested lint and TypeScript checks and validate this OpenSpec change with `pnpm run lint`, `pnpm exec tsc --noEmit --project cli/tsconfig.json`, and `openspec validate skill-metadata-runtime-validation --strict`.

## Workflow follow-up

- Update `.augment/coordination.json` with the issue, change, and affected files; validate and archive the change after tracked work passes.
- Close the Beads issue after verification, sync Beads, and complete the repository's authorized git landing workflow.

# Tasks

## 1. Request-correct loading

- [x] 1.1 Make cached and fresh skill loads apply the current dependency mode and token limit, and verify warm-high/low-budget and dependency-on/off state transitions in `tests/unit/utils/skill-system.test.ts`.
- [x] 1.2 Use the explicit context-budget error for fresh and cached over-budget graphs, preserve the caller's selected limit in CLI injection, and verify the CLI reports the error without injecting content.

## 2. Source identity and cache lifecycle

- [x] 2.1 Scope completed graph entries to the resolved project and source path, refresh entries after source edits, and verify same-ID multi-project loads and root/dependency edits in focused unit tests.
- [x] 2.2 Keep incomplete graph or read-failure results uncached, ensure `cache: false` performs fresh resolution, isolate returned values, and verify graph retry and mutation behavior.
- [x] 2.3 Add scoped cache clearing while preserving clear-all behavior, and compare warm versus uncached source-read work in the focused unit test smoke.

## 3. Injection recovery and integration

- [x] 3.1 Show the budget recovery message in GUI injection without printing or writing skill content, and verify retry/browse and cancel flows at mocked 80- and 120-column widths.
- [x] 3.2 Update coordination entries for `bd-ncix`, the OpenSpec change, and every affected file; run the focused Vitest command, `pnpm run lint`, CLI TypeScript check, and strict OpenSpec validation.

## Workflow follow-up

- Validate the complete OpenSpec change before closing `bd-ncix` or archiving the change.
- Close the issue only after focused checks pass, then archive the change and verify the archived spec and tracker linkage.

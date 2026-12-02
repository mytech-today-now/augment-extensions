# Tasks

## 1. Bounded Loader and Graph Tests

- [x] 1.1 Add private path-local cycle detection, safe bounded cycle descriptions, depth and visit limits, and completed-root-only caching in `cli/src/utils/skill-system.ts`; verify self-cycle, two-node cycle, long-cycle, excessive-depth, excessive-visits, cache-cleanliness, and corrected-graph retry tests pass.
- [x] 1.2 Add acyclic graph tests for a leaf, chain, diamond, and independent roots; verify depth-first order, shared-child acceptance, and existing per-branch token totals.

## 2. GUI Injection Recovery

- [x] 2.1 Catch cycle, limit, parse, and file-loading failures in `injectSkillInGui`, print a recoverable message without skill content or a raw stack, and preserve the selected skill's retry and browse flow; verify `cli/src/commands/__tests__/gui.test.ts` covers cycle and file-error recovery at simulated 80- and 120-column widths.

## 3. Focused Verification

- [x] 3.1 Run the focused Vitest and Jest commands, lint, CLI TypeScript check, and strict OpenSpec validation; record exact outcomes and distinguish automated mock coverage from any manual terminal or accessibility checks.

## Workflow follow-up

- Archive the OpenSpec change after all implementation tasks and strict validation pass.
- Close the linked Beads issue only after the accepted behavior and focused checks are verified.

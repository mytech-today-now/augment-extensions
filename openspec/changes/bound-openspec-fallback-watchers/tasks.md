# Tasks

## 1. Bounded fallback setup and regressions

- [x] 1.1 Preflight no more than 512 OpenSpec directories before opening fallback watchers, report actionable over-limit errors, and verify complete watching below, at, and above the limit in the focused Jest suite.
- [x] 1.2 Close all watchers after a midway `fs.watch` failure and after runtime tree growth exceeds the limit; verify fault-injection tests assert every acquired handle closes and partial coverage is not retained.

## 2. Integration and validation

- [x] 2.1 Run the focused auto-sync Jest suite, CLI TypeScript check, scoped lint, and compiled CLI sync-watch runtime smoke using the installed runtime; record its exact version and whether Node 16 is available.
- [x] 2.2 Link the verified Beads issue and OpenSpec capability in the coordination manifest, then verify the change and tracking record with OpenSpec validation and `bd show`.

## 3. Minimum-runtime follow-up

- [ ] 3.1 Run `node scripts/test-sync-watch-runtime.cjs` after `npm run build` under Node 16.x and verify OpenSpec event sync and shutdown; keep this task open until a Node 16 runtime is available without installing one in this environment.

# Coverage, snapshots, CI and diagnosis

## Meaningful regression protection

- Choose coverage thresholds from risk and existing baselines. Include untested production files with `collectCoverageFrom`; exclude declarations, generated code and fixtures with a documented reason. Do not raise coverage by asserting constants or duplicating implementation logic.
- Inspect branches, rejection paths and cancellation behavior as well as line totals. A passing threshold does not establish that assertions detect a regression.
- Keep snapshots small, stable and reviewable. Assert critical behavior directly. Use property matchers or explicit clock/ID inputs for unavoidable variability rather than hiding every field.
- Update snapshots only after reviewing the intended output change. Do not run `--updateSnapshot` automatically in CI or approve a large snapshot replacement to make a failing run green.

Example policy fragment, to adapt to the consumer rather than impose universally:

```js
module.exports = {
  collectCoverageFrom: ['src/**/*.{js,ts}', '!src/**/*.d.ts'],
  coverageThreshold: {
    global: { branches: 80, functions: 85, lines: 85, statements: 85 },
  },
};
```

## Reproducible execution

1. Install from the repository lockfile using the declared package manager's frozen/clean-install mode. Select the supported Node runtime and local runner explicitly.
2. Run type checking separately where applicable, then tests in non-watch CI mode. Preserve nonzero exit codes. Do not use `--passWithNoTests` where missing collection is a defect.
3. Bound workers for available memory/CPU. Use a small `--maxWorkers` value or `--runInBand` for constrained CI; measure before changing defaults. Do not combine both flags.
4. Save failure logs, coverage and relevant seeds as CI artifacts. Keep test output free of secrets and production records.
5. Watch mode is for interactive development. Use `--ci` for automated runs; do not assume a watch process exiting manually proves completion.

```sh
node node_modules/jest/bin/jest.js --config jest.config.cjs --ci --maxWorkers=2
node node_modules/jest/bin/jest.js --config jest.config.cjs --runInBand --detectOpenHandles
```

The second command is diagnostic and can be slower. `--detectOpenHandles` implies serial execution; it is not a permanent performance fix. Avoid `--forceExit` as normal cleanup.

## Diagnose the failing boundary

| Symptom | First check | Corrective direction |
|---|---|---|
| No tests found | `--showConfig`, `--listTests`, roots/patterns/ignores | Fix collection; confirm the intended runner |
| Unexpected token/import error | Module format and actual transform output | Align transform, extension and dependency handling |
| Cannot resolve alias | Mapper regex and real target | Align test/build/TypeScript resolution |
| Passes alone, fails in suite | Restored globals, module cache, filesystem paths | Isolate state and resource ownership |
| Rejection assertion passes too early | Returned/awaited promise | Await `.rejects` and test the failure contract |
| Timeout or process remains alive | Open servers, streams, timers and subscriptions | Await shutdown and remove leaked work |
| Fake-clock deadlock | Timer APIs, microtasks, real I/O boundary | Advance bounded modern timers asynchronously or use real time |
| CI memory exhaustion | Worker count and per-test fixture size | Bound concurrency, reduce duplicate setup, profile |
| Snapshot drift | Locale/time/IDs and intended output diff | Make inputs deterministic and review changes |

- Reproduce with the same runtime, dependency lock, config and command before changing behavior. Run the smallest failing case, then its neighboring suite.
- Temporary serial execution can reveal shared-state races. A permanent serial-only workaround does not prove isolation.
- Cache clearing is a targeted diagnostic for stale transforms, not a substitute for fixing nondeterminism. Record any test-order or seeded input needed to reproduce a failure.
- Validate worker/performance changes with representative workloads and clean failure behavior. Report source, mock, integration, browser and provider evidence separately.

Refer to [Jest 29.7 CLI](https://jestjs.io/docs/29.7/cli) and [coverage/snapshot configuration](https://jestjs.io/docs/29.7/configuration). Recheck option names and defaults against the installed major.

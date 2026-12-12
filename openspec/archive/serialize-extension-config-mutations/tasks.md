# Tasks

## 1. Shared transaction boundary

- [x] 1.1 Add the bounded cross-process extension-config lock and sync/async transaction helpers; verify that each transaction reads the latest valid snapshot under the lock and reports lock failures with the config path and safe recovery steps.
- [x] 1.2 Preserve candidate validation and atomic replacement through the transaction commit path; add isolated temporary-write and rename failure tests that verify the original JSON bytes remain parseable and unchanged.

## 2. Mutating command integration

- [x] 2.1 Move link, unlink, and update read-modify-write workflows under the shared transaction, including mirror side effects and guarded rollback; verify their focused command suites pass and unknown config fields survive.
- [x] 2.2 Move pin/use, upgrade, self-remove, initialization overwrite, and lifecycle restore/repair writers under the shared transaction or guarded replacement path; verify their focused existing suites pass.

## 3. Cross-process regressions

- [x] 3.1 Add a child-process regression that links two distinct modules from one initial fixture and verifies both records persist; the test rendezvous captures shared snapshots on lockless readers.
- [x] 3.2 Exercise link overlapping unlink and update in child processes; verify each final config matches a valid serial outcome and remains valid JSON.

## 4. Integration verification and tracking

- [x] 4.1 Run the config, link, unlink, update, pin/use, and coordination-manifest suites plus build and lint; record exact commands and results, and run OpenSpec validation. One unrelated coordination migration expectation mismatch remains documented in the handoff.
- [x] 4.2 Sync the verified Beads record `bd-26au` and OpenSpec change into the coordination manifest, verify both mappings, then close the Beads record only after all acceptance checks pass.

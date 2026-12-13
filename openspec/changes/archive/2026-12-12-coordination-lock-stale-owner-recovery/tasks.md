# Tasks

## 1. Validate lock owners and fail closed

- [x] 1.1 Extend lock-owner validation and liveness diagnostics with same-host identity, strict PID/token/timestamp checks, and path-specific safe recovery guidance; preserve that diagnostic through Beads sync, then verify live-owner timeout, malformed-owner, token-mismatch, and wrapped sync-error cases.

## 2. Reclaim confirmed dead owners safely

- [x] 2.1 Add exclusive token-specific recovery claims and revalidate the owner before unlinking; add child-termination recovery and simultaneous-reclaimer tests that prove only one writer enters at once.

## 3. Verify persistence integration

- [x] 3.1 Run the coordination persistence and race suites, including rename failure, plus the CLI build, lint, and strict OpenSpec validation; confirm the manifest remains valid and prior bytes survive failed replacement.

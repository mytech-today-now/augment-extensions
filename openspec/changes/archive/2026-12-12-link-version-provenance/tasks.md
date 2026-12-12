# Tasks

## 1. Link version contract

- [x] 1.1 Replace the test that accepts a mismatched version and add malformed, unavailable, matching, and inconsistent-source regressions; verify the mismatch reproduces before the fix.
- [x] 1.2 Validate requested and resolved local module versions before any config or mirror write, update `link --version` help, and verify the focused link-command suite passes.

## 2. Baseline and specification verification

- [x] 2.1 Run link, pin, update, default-version, and mirror regressions; compare a materialized mirror digest with its local source and record exact outcomes.
- [x] 2.2 Validate the OpenSpec change and confirm the Beads and coordination links identify this change and its affected files.

## Workflow follow-up

- Archive the verified change after all tracked tasks are complete.
- Close the Beads issue after validation and push the completed changes per repository instructions.

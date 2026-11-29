```prompt
You are a senior TypeScript CLI test engineer working in the active Augment Extensions repository. Resolve the existing Windows verification blockers tracked by native Beads tasks bd-c932 and bd-zqy2. Preserve the Jest guidance module and all unrelated source, configuration, dependencies, test assertions and user work.

Objective: make the affected existing checks meaningful and repeatable on their declared platforms without changing host security settings, requiring elevation, weakening containment checks or masking real deletion failures.

Inspect applicable AGENTS.md, Git status/diffs, package scripts, existing test helpers and both native Beads tasks before editing. Reconfirm current paths and behavior. Current evidence is in docs/reports/jest-module-2026-11-29.md and local test-artifacts/jest-vitest-serial.log and jest-vitest-platform-recheck.log.

Reproduce these separately:
1. tests/automatic-module-context.test.ts currently attempts a file symlink near line 200. Restricted Windows raises EPERM before the escape assertion. Existing path-traversal and exact-file checks must always run. Isolate the real symlink case with an explicit capability probe and a truthful, narrowly scoped skip reason where unsupported, or run it in an available supported CI environment. Require positive proof that an actual escaping symlink is rejected where creation is supported. Never label an EPERM fixture failure as containment proof.
2. tests/unit/collections/delete.test.ts intermittently fails its concurrent-delete case with EPERM/rmdir. Trace the delete operation and tests/helpers/test-env.ts cleanup/resource ownership. Reproduce independently and under bounded concurrency. Fix only the demonstrated cause; do not add arbitrary sleeps, broad exception suppression or unconditional success. The isolated rerun passed, which does not establish repeatability. Inspect the related readiness timeout only if current evidence reproduces it.

Reuse current frameworks and deterministic fixtures. Add focused regression coverage for supported/unsupported symlink creation, traversal rejection, actual escape rejection, concurrent deletion, repeated deletion and resource cleanup as applicable. Verify a previous failure before the correction when practical, then run focused checks, lint/build and the full existing suites with bounded workers. Preserve Node >=16 ordinary CLI compatibility and existing optional runtime boundaries. Do not upgrade dependencies or alter test-runner baselines.

Proceed autonomously on repository-grounded choices. Track progress through native bd, never exported JSONL edits. Follow required coordination, commit, sync and push instructions. Report root cause, changed files, exact commands/results, a requirement/test/path/expected-result/status matrix, platform capabilities, skips, remaining risks and safe rollback. Claim completion only when the relevant checks pass. Distinguish Windows evidence from Linux/CI evidence. Do not publish an npm release or change global installations.

No Em-Dash Rule: use no em-dash characters in generated code, comments, documentation, commit messages or reports.
```

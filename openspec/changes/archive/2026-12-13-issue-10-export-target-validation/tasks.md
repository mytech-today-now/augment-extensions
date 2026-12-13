# Tasks

## 1. Validate configured export targets

- [x] 1.1 Add a shared runtime validator for supported, unique target arrays and use it in export configuration selection; verify malformed, empty, duplicate, mixed, valid, and explicit `--target` cases, including unchanged outputs on rejection.
- [x] 1.2 Reuse the validator for configured mirror defaults and add a regression proving duplicate targets fail before linked config or mirror output changes.

## 2. Align specifications and tracking

- [x] 2.1 Update the legacy export and coordination-block references, then link `bd-5gim`, the capability spec, and all changed files in `.augment/coordination.json`; verify the JSON and tracked paths.
- [x] 2.2 Run export adapter, dry-run, drift refusal, and mirror configuration tests plus build, lint, and strict OpenSpec validation; record exact results in `bd-5gim` and verify the issue with `bd show`.

## Workflow follow-up

- Archive this change after all tracked tasks are complete, then verify the archived capability and OpenSpec status.

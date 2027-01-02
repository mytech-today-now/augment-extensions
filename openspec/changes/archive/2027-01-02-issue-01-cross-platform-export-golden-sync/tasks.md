# Tasks

## 1. Regression coverage

- [x] 1.1 Assert all four committed export golden banners match the root `package.json` version; verify the focused export suite reports synchronization for each target.
- [x] 1.2 Extend the isolated non-banner drift fixture to prove changed module text is rejected by full-content comparison; verify the focused suite's drift regression passes.

## 2. Golden refresh

- [x] 2.1 Refresh only the `augx-version` line in the four related export goldens; verify every banner matches `package.json` and every non-version byte is preserved.

## 3. Integration verification

- [x] 3.1 Run the focused export suite and its update-mode command; verify all four targets pass and no unrelated goldens change.

## Workflow follow-up

- Archive this change after its implementation and verification tasks pass.

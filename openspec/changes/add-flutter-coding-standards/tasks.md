# Tasks

## 1. Flutter module content

- [x] 1.1 Create the synchronized Flutter module manifests, version, README, changelog, checked official sources, focused rules, and complete examples; verify every file is inventoried once, counts match, and module validation passes.

## 2. Official-source validation

- [x] 2.1 Allow exact official Flutter documentation hosts in project-agnostic validation and add tests for accepted official hosts plus rejected lookalike and unknown hosts; verify the focused module-system test passes.

## 3. CLI and GUI integration coverage

- [x] 3.1 Add a focused Flutter integration test for discovery, distinct search, list, show, validation, malformed metadata, missing and unsafe assets, static GUI browse, repeated link/unlink, and Dart regression behavior; verify the focused Jest test passes.

## 4. Installed package and catalogs

- [x] 4.1 Add Flutter to explicit installed-package inventories and lifecycle assertions, regenerate both catalogs with the existing generator, and cover its declared packaged assets and GUI flow; verify the relevant catalog tests and `npm run verify:gui-package` pass.

## 5. Specification and coordination tracking

- [x] 5.1 Update coding-standards catalog documentation and `.augment/coordination.json` for the Flutter capability, terminal-manager inventory, Beads task, and created outputs; verify JSON parsing, every output path, and `openspec validate --strict`.

## 6. Integrated verification

- [x] 6.1 Run the focused CLI tests, relevant GUI regressions, build, lint, package verification, catalog checks, and final diff checks; report unavailable Flutter/Dart SDK validation and preserve unrelated work.

## Workflow follow-up

- Archive the OpenSpec change only after implementation and verification are complete, then update coordination paths to the archived artifacts.
- Close `bd-m5xj` and synchronize Beads after all tracked implementation and verification work is complete.

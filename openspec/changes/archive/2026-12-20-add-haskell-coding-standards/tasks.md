# Tasks

## 1. Haskell module content

- [x] 1.1 Create the synchronized module manifests, version, README, changelog, source records, rules, and examples; calculate the canonical recursive count and validate every declared file.

## 2. Source validation and CLI integration

- [x] 2.1 Allow exact official Haskell, GHC, and Cabal documentation hosts in project-agnostic validation; scan Haskell and Cabal example files and test unknown and lookalike hosts.
- [x] 2.2 Add focused coverage for Haskell discovery, search separation, list, show, validation, malformed metadata, missing and unsafe assets, static GUI browse, invalid selections, and repeatable link and unlink behavior.

## 3. Package and catalog integration

- [x] 3.1 Add Haskell to the installed-package verifier inventories and lifecycle assertions, regenerate both catalogs, and verify packaged static assets and a fresh consumer.

## 4. Specifications and coordination

- [x] 4.1 Update the coding-standards catalog and terminal-manager requirements, then record the task, capability, and changed files in coordination tracking.

## 5. Verification

- [x] 5.1 Run focused module and validator tests, build, lint, module validation, catalog checks, OpenSpec validation, and installed-package verification. The installed package was also checked in a focused fresh consumer; the full repository verifier reports a pre-existing MongoDB character-count mismatch (45,836 calculated, 45,837 declared).
- [x] 5.2 Compile and run the example package if GHC and Cabal are available; otherwise report the compiler check as unavailable and identify the remaining limit. GHC and Cabal were not installed in this environment.

## Workflow follow-up

- Archive this OpenSpec change after implementation and verification complete. Close the related Beads task and synchronize its state.

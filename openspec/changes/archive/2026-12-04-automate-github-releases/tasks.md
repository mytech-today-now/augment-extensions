# Tasks

## 1. Release candidate planning

- [x] 1.1 Implement bounded main-history discovery, stable version allocation, resumable candidate matching, and release metadata updates; verify invalid ranges, versions, and conflicts fail closed.
- [x] 1.2 Add focused tests for multi-commit ordering, patch rollover, explicit higher versions, existing tags, interrupted retries, changelog generation, and README synchronization; run the focused suite.

## 2. Validated GitHub release workflow

- [x] 2.1 Extend the existing workflow with serialized planning, exact candidate matrix validation, one-time artifact packaging, fast-forward version synchronization, and isolated GitHub release writes; verify pull request permissions stay read-only.
- [x] 2.2 Add local workflow and publisher safety checks for failed validation, conflicting tags, duplicate delivery, partial asset upload, and concurrent main pushes; run supported workflow validators and focused tests.

## 3. Documentation and repository coordination

- [x] 3.1 Update versioning, contributing, README, and npm publishing guidance for automatic GitHub Releases and the separate npm registry process; verify current version references and command examples.
- [x] 3.2 Update OpenSpec and Beads coordination records for the changed workflow, scripts, tests, and documentation; verify the tracked paths and task links.

## 4. Integration verification

- [x] 4.1 Run relevant version synchronization, package, test, lint, typecheck, and strict OpenSpec checks; record any unsupported matrix or authenticated GitHub checks as not verified.
- [x] 4.2 Confirm the final diff preserves the unrelated untracked files and contains no task-created em dashes; complete the Beads task and archive the verified OpenSpec change.

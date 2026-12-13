# Tasks

## 1. Bounded ZIP writer

- [x] 1.1 Add restore-compatible creation limits, metadata preflight, incremental ZIP/CRC/SHA streaming, and same-directory staged publication; verify normal archives remain checksum-correct and readable by the existing extractor.
- [x] 1.2 Add synthetic boundary and mid-write fault-injection regressions; verify bounded source chunks, early refusal above limits, byte-identical prior archive preservation, and temporary-file cleanup with the focused ZIP utility suite.

## 2. Lifecycle integration and recovery guidance

- [x] 2.1 Await archive creation at lifecycle call sites, return path-specific safe guidance for limit refusal, and add lifecycle backup/restore regressions; verify the focused lifecycle utility tests.
- [x] 2.2 Document archive creation limits and safe recovery steps in `docs/LIFECYCLE.md`; verify the documented limits match the restore defaults and strict OpenSpec spec.

## 3. Integration validation and tracking

- [x] 3.1 Link the Beads record and affected files in `.augment/coordination.json`, run focused archive/lifecycle tests, lint, build, and strict change/spec validation, and verify the final Beads state with `bd show`.

## Workflow follow-up

- Archive the completed OpenSpec change after implementation and strict validation pass.
- Close the linked Beads issue after verification, then confirm the archived OpenSpec and coordination links.

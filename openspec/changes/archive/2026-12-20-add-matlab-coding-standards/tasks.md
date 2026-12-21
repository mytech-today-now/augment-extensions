# Tasks

- [x] Create the MATLAB module metadata, documentation, nine rules, examples, and MathWorks source list.
- [x] Add a focused CLI integration test for discovery, validation, search separation, catalogs, static GUI browsing, and link lifecycle.
- [x] Add installed-package assertions for identity, inventory, character count, search, static GUI browsing, and link lifecycle.
- [x] Update the curated catalog, generated catalog, coding-standards index, terminal-manager inventory, and coordination record.
- [x] Run focused tests, package verification, catalog checks, and OpenSpec validation; record MATLAB runtime availability.

## Verification notes

- The focused MATLAB integration suite passed all six tests. Build, lint, generated catalog check, strict change validation, and strict spec validation passed.
- The installed-package verifier executed and passed the MATLAB module assertions, then exited with an existing MongoDB count mismatch: the manifest declares 45,837 characters and the package calculator reports 45,836.
- MATLAB and GNU Octave runtimes are unavailable in this environment, so the `.m` examples and MATLAB unit tests were not executed.
- Module validation passed with one project-agnostic URL warning for the official MathWorks documentation host in `sources.md`.

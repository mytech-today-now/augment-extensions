# Tasks

- [x] Inspect existing archive and lifecycle behavior, and preserve a source backup before changing restore behavior.
- [x] Add documented default and hard-ceiling budgets with explicit bounded per-call overrides.
- [x] Replace whole-file buffering with streamed archive parsing, actual byte accounting, and bounded staged output.
- [x] Preflight entry paths and destination conflicts; commit with rollback and owned-stage cleanup.
- [x] Add bounded threshold, misleading-header, path, symlink, force, round-trip, and injected-I/O regression coverage.
- [x] Run the focused archive and lifecycle tests, lint, and CLI TypeScript check; record exact outcomes.
- [x] Validate this OpenSpec change, update coordination, close `bd-jj5h`, and archive the completed change.

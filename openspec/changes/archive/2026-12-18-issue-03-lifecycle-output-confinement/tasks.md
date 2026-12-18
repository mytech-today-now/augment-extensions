# Tasks

## 1. Lifecycle output preflight and backup creation

- [x] 1.1 Add a shared resolved-root and path-component preflight for lifecycle storage, create missing directories one component at a time, and verify ordinary, escaping, dangling, and inaccessible-path cases with focused utility tests.
- [x] 1.2 Harden backup directory, file, and manifest creation with exclusive creation and pre-write revalidation; verify backup format, checksum, no external changes, and the focused backup tests.

## 2. Archive output confinement

- [x] 2.1 Add ZIP source-preparation and output-validation hooks with a safe existing-directory mode; verify existing ZIP callers retain their default behavior and lifecycle archive writes revalidate before temporary output and final publication.
- [x] 2.2 Add archive regressions for ordinary output, escaping `.augment` and archive-root links, dangling links, nested source links, and a root retargeted after initial preflight; verify external targets remain unchanged and focused archive tests pass.

## 3. Integration verification and tracking

- [x] 3.1 Run the requested lifecycle utility and command baseline, lifecycle path-safety tests, lint and type checks, and strict OpenSpec validation; inspect artifacts and the full diff, recording platform-specific results and any unavailable link behavior.
- [x] 3.2 Update Beads and the coordination manifest with the completed implementation and verification evidence; verify the issue status and manifest references.

# Tasks

## 1. Module content and manifest

- [x] 1.1 Add the interaction-design README, focused rules, fictional success and recovery examples, and reusable specification template; verify local links resolve and the content contains no em dash.
- [x] 1.2 Add the manifest with exact files and contained Markdown GUI assets, then verify metadata, category, structure, and recursive character count with the existing module validators.

## 2. Discovery and lifecycle coverage

- [x] 2.1 Add focused Jest integration coverage for canonical discovery, searchable metadata, CLI details and validation, exact inventory, documentation, project-agnostic checks, malformed metadata, unsafe assets, cancellation, and temporary-project link and unlink preservation; run the focused test.
- [ ] 2.2 Extend installed GUI package verification for the interaction-design manifest, search, declared static assets, and safe lifecycle behavior; run the offline package verifier and record its completed result.
  - Verification result: the packed consumer contains and discovers this module. A focused installed-package harness passed CLI search, details, validation, all 12 assets, GUI browsing, cancellation, link, unlink, and config preservation. Manual TTY browsing and link/unlink also passed. The full verifier stopped in the preceding design-system GUI fixture before reaching its interaction-design section.

## 3. Catalogs and verification

- [x] 3.1 Update the maintained module catalog and README inventory, regenerate the CLI catalog through its supported command, and verify catalog freshness plus the final module counts.
- [x] 3.2 Verify the OpenSpec delta in strict mode, run the required build and applicable lint checks, inspect the final diff and task-owned file list, and record any unavailable checks accurately.
  - Verification result: strict OpenSpec, type checking, lint, and catalog freshness passed. The package verification command completed its `npm run build` stage before starting consumer checks. The package verifier failure above remains open under task 2.2.

## Workflow follow-up

- Archive the change after implementation and verification are complete, then confirm the new capability is present in the main spec set.

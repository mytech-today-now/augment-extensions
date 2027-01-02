# Tasks

## 1. Static module content and metadata

- [x] 1.1 Write the README, lifecycle rules, template, and synthetic scenario, then check internal links, project-agnostic scope, sensitive-data boundaries, and unsupported claims in the focused module test.
- [x] 1.2 Add a complete manifest inventory and GUI asset list, calculate the canonical character count, and verify the module with `augx validate workflows/compliance-evidence`.

## 2. Source and packaged discovery

- [x] 2.1 Add source integration coverage for discovery, search, show, validation, every declared static asset, and generic GUI link/unlink in a disposable consumer; run the focused Jest test.
- [x] 2.2 Extend the installed-package verifier for workflow filtering, asset browsing, link/unlink, and consumer-state preservation; run `npm run verify:gui-package -- --offline`.

## 3. Catalogs and coordination

- [x] 3.1 Update the maintained README inventory and regenerate `modules.md` and `cli/MODULES.md` with the canonical catalog command; verify both catalogs describe the discovered module set.
- [x] 3.2 Link the OpenSpec change, Beads task, affected files, and applicable rules in coordination; validate the JSON structure and strict OpenSpec change.

## 4. Integrated verification

- [x] 4.1 Run focused module and CLI checks, catalog freshness, build, and strict OpenSpec validation, recording each actual result.
- [x] 4.2 Run the installed-package GUI verifier and confirm it leaves unrelated ignored build output and consumer data intact.

## Workflow follow-up

- Archive the OpenSpec change after implementation and required validation are complete.
- Close the Beads task and sync task history, then complete the repository's scoped commit and push workflow without including unrelated staged or unstaged changes.

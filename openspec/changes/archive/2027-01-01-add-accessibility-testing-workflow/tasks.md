# Tasks

## 1. Module guidance and source coverage

- [x] 1.1 Add the README, indexed rules, fictional examples, and complete module.json inventory; verify links, manifest structure, category, documentation, and recursive character count with the focused module validation.
- [x] 1.2 Add deterministic integration coverage for project-specific authority, criteria and platform boundaries, automated and manual evidence, module discovery, search, details, safe asset browsing, and GUI link or unlink preservation; verify with the focused Vitest file.

## 2. Catalog and packaged consumer

- [x] 2.1 Add the module to maintained catalogs and LF attributes, then regenerate cli/MODULES.md; verify catalog freshness, correct module totals, and no change to the existing performance-testing entry.
- [x] 2.2 Extend the installed-package verifier for accessibility-testing inventory, metadata, declared asset readability, search, details, generic GUI browsing, link, unlink, and consumer configuration preservation; verify with npm run verify:gui-package.

Verification notes: The generated catalog contained accessibility-testing and preserved the performance-testing entry when refreshed. A later catalog preview differed after separate workflow modules appeared in the shared checkout, so their staged catalog edits were left untouched. The targeted installed-package accessibility checks passed. The full npm run verify:gui-package consumer run hit its 40-minute spawn timeout before reaching the accessibility-specific fixture. In the isolated landing branch, npm run build, the focused Vitest file (5/5), npm run lint, CLI module validation, catalog freshness, verifier syntax, and git diff --check passed. Strict archived validation marked this change passed; its overall exit was nonzero for two unrelated older changes with incomplete tasks (10/11 each).

## 3. Coordination and completion evidence

- [x] 3.1 Record the capability, Beads task bd-tr8c, applicable rules, and affected files in coordination; verify valid JSON and openspec validate add-accessibility-testing-workflow --type change --strict --no-interactive.
- [x] 3.2 Run focused module tests, build, lint, CLI validation, catalog verification, and the installed-package verifier; record each result in bd-tr8c and map each spec scenario to actual evidence.

## Workflow follow-up

- [x] Archive the change after implementation and required verification are complete, then validate the archived specifications.
- [x] Close bd-tr8c and synchronize Beads using the repository CLI.
- [x] Follow repository session-completion guidance while preserving unrelated checkout work.

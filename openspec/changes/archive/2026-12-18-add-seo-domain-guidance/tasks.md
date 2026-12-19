# Tasks

## 1. Build the SEO module

- [x] 1.1 Add the `domain-rules/seo` manifest, metadata, README, version, changelog, sources, focused rules, and static examples; verify the recursive character count and module structure with `node cli/dist/cli.js validate domain-rules/seo`.
- [x] 1.2 Review each search-platform claim against the dated official references and verify the examples contain no real business data, secret values, deceptive practices, or outcome guarantees.

## 2. Integrate discovery and documentation

- [x] 2.1 Add the SEO module to root discoverability, curated module documentation, and the module-scoped LF rules; verify CLI list, search, README and example access, and generated catalog consistency with `node cli/dist/cli.js catalog --output cli/MODULES.md --check`.

## 3. Verify packaged GUI behavior

- [x] 3.1 Add the SEO ID and metadata, asset, CLI, and interactive GUI assertions to the installed-package verifier; verify search, detail browsing, link, unlink, and sibling preservation with `npm run verify:gui-package`.
- [x] 3.2 Verify malformed module metadata remains rejected or unavailable through existing validation and discovery tests, and run the focused module-system regression suite.

## 4. Record specifications and coordination

- [x] 4.1 Add the SEO and terminal-manager change specifications, map the Beads task and affected files in `.augment/coordination.json`, and verify the manifest parses and all linked paths exist.
- [x] 4.2 Validate the change and synced specifications with strict OpenSpec validation.

## Workflow follow-up

- Synchronize and archive the completed OpenSpec change after the delta requirements match the canonical specs.
- Close the Beads task and run `bd sync`.
- Commit only the scoped SEO change, then follow the repository's fetch, rebase, push, and post-push status checks.

# Design

## Context

See [proposal.md](proposal.md) for the motivation. The repository discovers modules recursively from `module.json`, and the terminal manager reads manifest metadata and declared static assets. The package verifier and catalogs also maintain explicit inventories that require updates when a module is added. The existing `domain-rules/seo-sales-marketing` package is a legacy combined module and remains a separate choice.

## Goals / Non-Goals

**Goals:**

- Add a standalone, project-agnostic SEO guidance module with versioned metadata, rules, examples, and dated authoritative references.
- Exercise the real packaged CLI and injected interactive GUI path for search, details, assets, link, and unlink.
- Keep catalog and OpenSpec records aligned with the module.

**Non-Goals:**

- Add an SEO analyzer, crawler, hosted service, analytics integration, or search-engine API client.
- Add SEO-specific GUI code or alter the legacy combined module's content.
- Claim live-site performance, ranking, indexing, traffic, or rich-result outcomes.

## Decisions

1. **Use `augment-extensions/domain-rules/seo/` and ID `domain-rules/seo`.** This follows the repository's domain-rule taxonomy and keeps search optimization distinct from broad marketing and sales copy guidance. The legacy combined module remains available; the new README identifies this module as the current dedicated SEO reference.

2. **Use the established module metadata and companion-file format.** Keep `module.json` and `metadata.json` consistent, declare every module file, include `VERSION`, `CHANGELOG.md`, `sources.md`, rules and examples, and calculate the recursive character count with the existing module utility. Add the module path to root `.gitattributes` so the declared count remains stable on Windows.

3. **Keep GUI behavior manifest-driven.** The current manager already searches metadata, displays declared assets, and delegates link and unlink actions to shared services. Add no special menu, registry, or GUI branch. Add an explicit package inventory and a package-consumer scenario proving the new module uses those shared paths.

4. **Update curated and generated inventories separately.** Add a user-facing entry to root `README.md` and curated `modules.md`; regenerate `cli/MODULES.md` with the catalog command. Include the module in the installed-package verifier and the terminal-manager contract.

5. **Treat platform documentation as dated evidence.** The module will distinguish stable user-focused practices from Google-specific behavior, link official Google Search Central references checked on 2026-12-18, and tell maintainers to recheck volatile rules. Other engines' current documentation remains authoritative for those platforms.

## Risks / Trade-offs

- **Platform rules can change.** Dated sources and verification guidance reduce stale claims, but future maintainers still need to recheck the sources.
- **Legacy SEO text may disagree.** The old combined module remains unchanged for compatibility and may contain older recommendations. The new module will state its boundary and direct users to current primary sources.
- **Injected prompt coverage is not a manual terminal session.** The package verifier exercises the installed CLI's prompt flow and state changes, but does not claim manual TTY or accessibility testing.

## Migration Plan

No migration is required. Users can link `domain-rules/seo` independently. Rollback consists of reverting the scoped module, catalog, verifier, specification, and coordination changes; no user project configuration is rewritten.

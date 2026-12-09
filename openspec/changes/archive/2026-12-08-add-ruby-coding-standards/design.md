# Design

## Context

Module discovery recursively loads valid manifests. The GUI derives coding-standard categories from discovered modules, lists safe static assets, and delegates persistence to the existing link and unlink services. The installed-package verifier exercises those same behaviors from an isolated consumer.

## Decisions

- Use canonical ID coding-standards/ruby and manifest name ruby-standards. Identify Ruby as a language in both metadata surfaces.
- Keep the module language-focused and project-agnostic. Frameworks, test libraries, linters, and type tools are project-selected.
- Record official release and API sources checked on 2026-12-08. Use Ruby 3.4-compatible examples and describe Ruby 4.0 as the latest stable line at that check.
- Declare every module file in module.json, keep metadata inventories aligned, and calculate the recursive character count with the repository utility.
- Use existing manifest discovery, search, static browsing, link, unlink, validation, and packaging behavior. Do not introduce a parallel registry or Ruby-specific runtime code.
- Cover malformed and unsafe inventories using the shared validation path and verify link changes in isolated projects.

## Verification approach

Add behavior tests for metadata, exact inventory, recursive count, canonical discovery, Ruby-specific search terms, separation from unrelated standards, CLI detail and file display, GUI browsing and forged asset selection, link and unlink preservation, and catalog freshness. Extend the installed-package verifier for discovery, search, metadata, validation, declared files, browseable assets, and link lifecycle. Run focused tests before build, lint, catalogs, OpenSpec validation, and package verification. Run Ruby examples only if a compatible Ruby runtime is already available.

# Design

## Context

Module discovery reads manifests under `augment-extensions/`. The CLI and GUI already search canonical IDs and metadata, browse declared static files, and share link and unlink services. The package verifier has maintained module inventories and explicit GUI flows. The Ruby module and its specification define language guidance and explicitly exclude Rails.

## Goals / Non-Goals

**Goals:**

- Add a standalone Rails framework module that complements the Ruby language module.
- Keep compatibility decisions local to each consuming project and date the documentation snapshot.
- Exercise existing CLI and GUI paths, module validation, and an installed package using declared static assets.

**Non-Goals:**

- Add Rails-specific discovery, GUI menus, scanners, or runtime dependencies.
- Install or execute Rails, Ruby gems, databases, or external services.
- Change the scope or assets of the existing Ruby module.
- Set a required Rails, Ruby, database, server, hosting, or architecture baseline.

## Decisions

1. **Use the canonical directory and derived module ID.** Place the module at `augment-extensions/coding-standards/rails/`, with the manifest name `rails-standards` and canonical ID `coding-standards/rails`. This follows the framework module pattern while keeping the Rails name distinct from `coding-standards/ruby`.

2. **Use official documentation as a dated reference.** Check the Rails Guides, API documentation, release notes, and security guide. At the documentation check date, record the latest official release context and direct links in `sources.md`. Explain that the snapshot and example API context do not promise support for a consuming application.

3. **Keep Rails examples static and self-contained as excerpts.** Include compatible route, model, migration, controller, view, and request-test examples using synthetic public article data. Do not scaffold a separate Rails application or require optional authentication, job, storage, or database services to browse them. Explain any app-specific boundary the excerpts assume.

4. **Use existing discovery and asset contracts.** Declare every shipped module file in both manifests and use only supported metadata fields. Verify discovery, search, details, static browsing, link, and unlink through existing CLI and GUI services before considering a shared implementation change.

5. **Integrate through maintained inventories and tests.** Add the Rails ID to curated and generated catalogs, the coding-standards specification index, terminal-manager inventory, and packaged verifier. Add a focused Rails module integration test and retain the existing Ruby test that ensures Rails searches do not return the Ruby module.

6. **Track scoped files without replacing current coordination data.** Add the new OpenSpec capability and a task/file mapping through the repository's coordination conventions. Preserve unrelated user edits already present in `.augment/coordination.json` and the Beads export by using native `bd` operations and a focused manifest edit.

## Risks / Trade-offs

- **Official APIs and support dates change.** The dated source index and explicit compatibility policy direct maintainers to recheck upstream sources when updating the module.
- **Catalog and package inventories can drift.** Use the canonical catalog generator, module validation, source inventory comparison, and installed-package verification.
- **Static excerpts can be mistaken for a complete application.** Label their assumptions, keep examples internally consistent, and direct consumers to the project lockfile, authorization model, tests, and deployment policy.

## Migration Plan

No consumer migration is required. Add the module as an optional linked rule set, validate the source and installed package, then archive the OpenSpec change after implementation checks pass. To roll back, unlink the module and revert only the Rails-owned module and inventory entries.

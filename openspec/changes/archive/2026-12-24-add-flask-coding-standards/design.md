# Design

## Context

The module loader discovers manifests recursively, validates declared file paths, and exposes declared README, rules, examples, and `guiAssets` through shared CLI and GUI code. The Django integration test already exercises source discovery, metadata, CLI behavior, GUI asset browsing, and disposable-project link and unlink. The package verifier has explicit blocks for recent framework modules, while `package.json` includes the full `augment-extensions/` tree. The terminal-manager specification also keeps an explicit canonical coding-standards list.

Official Flask stable documentation is on the 3.1.x line. Pallets lists Flask 3.1.3 as the latest release when checked on 2026-12-24. That is a dated documentation context only. Consumer dependency locks, extensions, server, and deployment remain authoritative.

## Goals / Non-Goals

**Goals:**

- Provide independent Flask framework guidance and safe static examples.
- Keep identity and file inventories synchronized and calculate counts with the repository utility.
- Verify CLI, GUI, catalogs, and packed consumer behavior using existing mechanisms.
- Preserve the Python and Django module contents and unrelated working-tree changes.

**Non-Goals:**

- Add Flask-specific discovery code, a Flask runtime dependency, or a consuming application.
- Require a database, extension, WSGI server, platform, or fixed consumer support matrix.
- Change shared CLI behavior unless a focused regression test proves a gap.
- Change the Augx release version or publish a package.

## Decisions

1. **Use the existing manifest contract.** Declare Python language and Flask framework metadata, distinctive Flask tags, complete `files` inventories, and `sources.md` as a GUI asset. The generic loader and GUI remain responsible for discovery, search, display, and scoped link operations. A specialized registry would duplicate the existing source of truth.

2. **Keep framework rules focused and conditional.** Organize rules around application setup and routing, configuration and contexts, request and response boundaries, templates, security, optional integrations and async behavior, testing, and deployment. Cite official Flask documentation with a checked date. Describe Flask 3.1.x and 3.1.3 as a release snapshot rather than an implied minimum for consumers.

3. **Use dependency-light static examples.** Include a small factory and blueprint, a safe Jinja template, and Flask test-client coverage using synthetic local values. The module declares no install dependencies. Its examples README names the destination and the already-installed Flask and pytest prerequisites; GUI browsing only displays files.

4. **Extend focused existing coverage.** Add a source integration test modeled on the Django test for metadata, file integrity, recursive counts, CLI operations, search identities, GUI static browsing, invalid assets, and reversible link operations in a disposable project. Add a Flask block to the packaged GUI verifier. Update the explicit terminal-manager inventory and generate the catalog with the existing command.

5. **Avoid package and shared-code changes.** The package allowlist already contains `augment-extensions/`, and the loader resolves manifests and GUI assets generically. Update `package.json` or shared CLI code only if verification demonstrates the current behavior is insufficient.

## Risks / Trade-offs

- **Official documentation may advance after authoring.** The sources index records the checked date and release notes; version-sensitive guidance directs consumers to matching docs.
- **The compatibility count can vary with checkout line endings.** Add a module-scoped LF attribute if the canonical counter confirms it is needed, then compute and verify counts using the CLI utility.
- **A source test cannot prove manual TTY behavior or Flask runtime behavior.** Keep source integration, installed-package checks, and optional framework execution as separate evidence. Do not install Flask or pytest just for verification.
- **Shared configuration is already dirty.** Merge only the Flask spec and task records into the current coordination data and preserve existing entries and unrelated edits.

## Migration Plan

No consumer migration is needed. Add and validate the module, regenerate maintained catalogs, run focused and package checks, archive the completed OpenSpec change, synchronize canonical specs, close and sync the Beads task, then commit and push only the scoped work.

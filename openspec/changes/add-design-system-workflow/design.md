# Design

## Context

See proposal.md for the motivation and spec delta for the guidance contract. The terminal manager discovers manifests under supported module trees, derives workflow choices from discovered IDs, and reads declared static assets. Existing workflow manifests separate distributable `files` from browsable `guiAssets`.

## Goals / Non-Goals

**Goals:** Add a complete static module that fits the existing manifest, catalog, source test, and installed-package verification conventions.

**Non-Goals:** Change production GUI behavior, define a consuming project's design decisions, install a component library, or connect a design tool or provider.

## Decisions

- Use `workflows/design-system` as the canonical module ID and declare every shipped file in `files`. Declare only human-readable Markdown guidance in `guiAssets`; do not expose `module.json` as a guidance asset.
- Keep rules and examples independent of a framework, design tool, token serialization format, and approval platform. Examples describe decisions and records instead of runnable UI code.
- Exercise generic discovery, search, detail display, static browsing, and reversible link behavior in focused tests. Extend installed-package verification to check the same manifest and assets after packaging.
- Update the maintained root catalog and README inventory, then regenerate the CLI catalog through its supported command. Use the workflow capability spec for content behavior; the existing terminal-manager spec already covers generic manifest-backed module behavior.

## Risks / Trade-offs

- Static guidance cannot verify a consuming project's source of truth or accessibility evidence. The module directs contributors to local owners and standards and prohibits unsupported conformance claims.
- The module's character count includes all declared files and its own manifest. Recalculate after content changes and keep the README and manifest count synchronized.
- Installed-package checks operate on a disposable local consumer. They do not establish manual interactive TTY behavior or hosted publication.

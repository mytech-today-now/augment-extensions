# Design

## Module discovery

Keep `discoverModules()` as the source of truth. The new GUI entry filters its result by the existing `coding-standards` module type, so future valid standards appear without adding their IDs to a GUI registry. The Perl directory currently contains its guidance but no manifest or `rules/` file; register it using the existing module contract and retain the current guidance in `rules/perl-standards.md`.

## User flow

Add a top-level `Browse Coding Standards & Tools` action. Reuse `browseModulesInteractive()` for the filtered inventory so the current metadata, static asset browsing, and per-module link/unlink interactions stay consistent. Keep search and the all-module manager available.

## Verification

Use the packed-consumer verifier as the end-to-end contract. Compare source and packaged manifest inventories, then drive the installed GUI through the dedicated category list and through search/link for every requested ID. Confirm each ID appears once in project configuration and pre-existing unrelated links remain unchanged.

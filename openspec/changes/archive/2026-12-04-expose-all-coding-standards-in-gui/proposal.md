# Proposal

## Why

The terminal manager discovers modules from their manifests. Of the 28 coding standards named for this change, 27 are registered and discoverable; the existing Perl guidance is only a README and has no `module.json`, so it is skipped. The main GUI menu also has no direct entry for browsing the coding standards as a group.

## What Changes

- Register the existing Perl guidance as a valid coding-standards module and retain its content as a browsable rule.
- Add a category-based GUI entry that lists discovered `coding-standards` modules and reuses existing detail, browse, link, and unlink flows.
- Expand installed-package verification to search, select, link, and browse the complete set of 28 requested modules while preserving unrelated links.
- Update the maintained module catalogs.

## Capabilities

### Modified Capabilities

- `terminal-manager`: expose all requested coding standards in a dedicated browse path, including Perl, and verify the installed consumer can search and link every canonical module ID.

## Impact

The change affects the terminal manager, its GUI tests, the Perl module files, the installed-package verifier, module catalogs, coordination records, and the terminal-manager specification. It does not change automatic linking or install software into consuming projects.

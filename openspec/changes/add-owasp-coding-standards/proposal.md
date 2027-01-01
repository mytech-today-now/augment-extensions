# Proposal

## Why

Developers need focused, project-agnostic implementation guidance that connects the current OWASP Top 10 awareness categories to relevant, verifiable ASVS requirements. The existing general security and data-protection guidance does not provide this versioned, rule-by-rule implementation map.

## What Changes

- Add `coding-standards/owasp` with actionable implementation rules, multi-language examples, source mappings, and version-qualified ASVS references.
- Add deterministic source, CLI, and installed-package coverage for mapping integrity, discovery, search, browsing, and reversible linking.
- Update maintained module catalogs, the coding-standards index, and coordination records for this work.
- Keep the module static and project-agnostic. Add no runtime enforcement, scanner, new dependency, or module-specific GUI behavior.

## Capabilities

### New Capabilities

- `coding-standards/owasp`: Secure implementation guidance mapped to the verified OWASP Top 10 release and version-qualified ASVS requirements.

### Modified Capabilities

None. Existing terminal-manager requirements already cover manifest discovery, static browsing, search, and reversible linking for future modules.

## Impact

The change adds static module files, focused integration coverage, a packaged-consumer verifier case, OpenSpec artifacts, coordination records, and entries in the maintained module catalogs. It uses the existing manifest-driven CLI and GUI, changes no shared runtime behavior, and adds no dependency.

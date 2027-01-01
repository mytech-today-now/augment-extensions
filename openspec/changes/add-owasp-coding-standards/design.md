# Design: OWASP Secure Coding Standards

## Context

The repository discovers modules from category directories and their `module.json` manifests. The current CLI and GUI read declared metadata and safe static assets, while catalog generation and package verification use the same module inventory. The `coding-standards/data-protection` and `domain-rules/security` modules have separate scopes.

At implementation time, the official OWASP sources identify Top 10:2025 and stable ASVS 5.0.0. ASVS requirement identifiers are version-qualified in the module to prevent silent drift. The selected tagged release provides 345 unique requirement identifiers for deterministic source checks.

## Goals and non-goals

### Goals

- Provide concrete language-neutral secure behaviors with boundaries, unsafe patterns, and verification guidance.
- Cover all ten current Top 10 categories and map only relevant ASVS requirements.
- Make the sources, versions, mapping basis, and limits auditable.
- Verify that the existing generic source and installed-package flows expose the module and its declared assets.

### Non-goals

- Add runtime security enforcement, scanners, assessment records, or compliance claims.
- Change the shared discovery or GUI implementation.
- Replace project-specific technology choices or policy.

## Decisions

### Add a coding-standards module, not a domain-rule module

The content tells developers how to implement and verify controls in code and configuration. Broad security principles remain in domain guidance; data lifecycle remains in Data Protection coding standards.

### Pin the source record and test identifiers from the tagged release

Record the official overview, category pages, downloads page, tagged release, tagged English requirements JSON, identifier format, and access date in `sources.md`. Store the 345 unique requirement IDs from that release in a deterministic test fixture. The focused test checks every cited ID and version prefix against that inventory. It does not fetch the network during tests.

### Keep one indexed rule per Top 10 category

Each of the ten rules states secure behavior, where it applies, unsafe behavior, and how to verify it. A coverage table links each category to its rule and the relevant version-qualified ASVS IDs. The mapping is described as this module's topical navigation aid, not an OWASP-published crosswalk.

### Use the existing generic discovery and browse flow

Declare the actual module files and useful Markdown assets in `module.json`. Exclude `module.json` from `guiAssets`. Test source CLI commands and GUI browsing with a disposable consumer, then repeat discovery, asset reads, and reversible linking through the installed package verifier. No one-off GUI code is justified.

## Risks and trade-offs

- **Authored topical mapping may be read as an official OWASP crosswalk** -> State its basis and limits next to the mapping and in the module README.
- **A future OWASP release can invalidate IDs or category names** -> Pin the release, retain the source URL and access date, and test against the tagged identifier fixture.
- **Examples can be mistaken for complete application code** -> Keep them small, label safe and unsafe patterns, and identify their scope and prerequisites.
- **A static module cannot prove a consumer is secure** -> State that it provides guidance only and makes no assessment, certification, or compliance claim.

## Migration and rollback

No consumer data migration is needed. If the module is withdrawn, remove only its manifest tree, focused test and fixture, catalog entries, and coordination record after the change is reviewed. Existing module links remain governed by the normal Augx unlink lifecycle.

## Open questions

None. The source release baseline, module category, and generic integration approach were verified before implementation.

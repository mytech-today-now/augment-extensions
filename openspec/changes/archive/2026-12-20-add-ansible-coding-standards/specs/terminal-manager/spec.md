## ADDED Requirements

### Requirement: Ansible standards are a canonical static module

The terminal manager SHALL discover the Ansible coding-standards module from its manifest, preserve its canonical identity, search its metadata without matching unrelated standards, and expose declared guidance as static text through the existing browsing and lifecycle flow.

The maintained package and terminal-manager inventories SHALL include each supported canonical coding-standards ID exactly once and remain synchronized with the packaged manifests.

#### Scenario: Search and manage Ansible standards

- **GIVEN** the installed Augx package contains the `coding-standards/ansible` manifest and declared assets
- **WHEN** a user searches for an Ansible alias, browses module details, and chooses to link or unlink it
- **THEN** the canonical module appears once with its manifest metadata and README, rules, sources, and examples
- **AND** content is read as text without executing Ansible code
- **AND** link, unlink, and cancellation preserve unrelated and pinned project configuration
- **AND** unrelated Python, Terraform, and general YAML searches do not return the Ansible module

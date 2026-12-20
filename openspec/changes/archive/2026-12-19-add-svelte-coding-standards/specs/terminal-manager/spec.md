# Spec Delta

## ADDED Requirements

### Requirement: Svelte is distinct and browseable in the module manager

The installed module manager SHALL discover the canonical coding-standards/svelte manifest once, return it for its unambiguous Svelte aliases, and keep unrelated JavaScript, TypeScript, React, and SvelteKit choices distinct. Svelte detail browsing SHALL expose README.md, rules, sources.md, and examples as static text. GUI link and unlink operations SHALL preserve existing module records and project settings.

#### Scenario: Search Svelte terms

- **GIVEN** the Svelte standards module is available
- **WHEN** a user searches for Svelte, svelte-standards, svelte-framework, svelte-components, svelte-runes, or coding-standards/svelte
- **THEN** the result contains coding-standards/svelte exactly once with the manifest description and version
- **AND** a SvelteKit-only query and unrelated language or framework searches do not select the Svelte module

#### Scenario: Browse Svelte source as static content

- **GIVEN** a user opens Svelte module details
- **WHEN** the user selects README.md, a rule, sources.md, or an example
- **THEN** the manager displays the file contents and does not execute the selected source

#### Scenario: Link and unlink Svelte through the GUI

- **GIVEN** a project has unrelated linked modules, version pins, and settings
- **WHEN** a user links Svelte and later unlinks it through the module manager
- **THEN** the Svelte link is present exactly once while linked
- **AND** unlinking restores the original unrelated module records and settings

# coding-standards/svelte Specification

## Purpose

Provides project-agnostic guidance for Svelte components and applications, including component contracts, reactivity, accessibility, security, rendering, and maintenance.

## Requirements

### Requirement: Svelte guidance follows the consumer project

The module SHALL use the canonical ID coding-standards/svelte and provide Svelte-specific guidance without imposing a Svelte version, application framework, language, bundler, router, state library, styling system, or test framework on the consuming project. Its static examples SHALL identify their Svelte 5 syntax baseline, and its guidance SHALL distinguish Svelte 5 runes and component contracts from legacy-mode and Svelte 4 patterns.

#### Scenario: Apply guidance to a project with existing version constraints

- **WHEN** an engineer applies the module to a Svelte project with pinned compiler and tooling versions
- **THEN** those project constraints determine compatibility and the examples do not imply an upgrade requirement

#### Scenario: Maintain a legacy component

- **WHEN** a project maintains Svelte 4 components or Svelte 5 components in legacy mode
- **THEN** the guidance describes legacy reactive declarations, events, and stores separately from Svelte 5 runes and callback props

### Requirement: Svelte guidance covers framework-specific behavior

The module SHALL cover component boundaries, typed props, callbacks, events, snippets or legacy slots, bindings, context, state ownership, runes, stores, asynchronous work, forms, lifecycle cleanup, accessibility, security, SSR and hydration, testing, and maintenance. SvelteKit-only routing and server behavior SHALL be identified as optional application integration.

#### Scenario: Choose a component API

- **WHEN** an engineer designs a Svelte component for reuse
- **THEN** the module guides explicit inputs, event or callback contracts, content composition, and intentional binding ownership

#### Scenario: Review untrusted content

- **WHEN** a component receives user-controlled text, URLs, event values, or server data
- **THEN** the module preserves safe text rendering, identifies raw HTML as a dangerous escape hatch, and requires validation at the correct trust boundary

### Requirement: Svelte assets are synchronized and statically browseable

The module SHALL include complete documentation, official source links checked on 2026-12-19, static examples, an exact declared file inventory, synchronized version metadata, and a recursive character count. Its README, rules, source index, and examples SHALL be discoverable and displayable as static content through the GUI.

#### Scenario: Discover and inspect Svelte

- **WHEN** an engineer searches or browses for Svelte coding standards
- **THEN** the module appears once under coding-standards/svelte with its correct name, version, description, and character count

#### Scenario: Read module guidance in the GUI

- **WHEN** an engineer opens Svelte module details and chooses README, rules, sources, or examples
- **THEN** Augx displays the corresponding file as text without executing it

#### Scenario: Validate an incomplete or malformed module

- **WHEN** a module has malformed metadata, duplicate tags, or a missing or unsafe declared asset
- **THEN** existing validation rejects the invalid structure and project link configuration remains unchanged

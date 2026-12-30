# Spec Delta

## Purpose

Give users one source of truth for verified host capabilities and safe Augx exports across coding agents, desktop shells, and the terminal. Keep static guidance, runtime context, tools, and model-provider configuration distinct.

## ADDED Requirements

### Requirement: Canonical host capability registry

Augx SHALL expose one canonical, typed registry that identifies every requested product and reports its category, native instruction and skill surfaces, Augx export and live-context support, MCP status, Ollama status, and evidence links. It SHALL represent `Terminal` as a generic shell rather than an AI host.

#### Scenario: Registry contains all requested products
- **WHEN** a user lists integration capabilities
- **THEN** the result contains Claude Code, OpenClaw, Codex CLI, Hermes Agent, Droid, Cline, Oh My Pi, Qwen Code, OpenCode, Hermes Desktop, Pi, DeepSeek Harness, and Terminal exactly once

#### Scenario: Host surfaces are distinguished from Augx features
- **WHEN** a product supports a native hook, skill, MCP server, or Ollama endpoint that Augx does not configure
- **THEN** the registry identifies the host capability separately from the Augx-supported operation

### Requirement: Integration capability discovery

The CLI and terminal GUI SHALL display host identity, supported Augx operations, host limitations, Ollama status, and source links from the canonical registry without maintaining duplicate target data.

#### Scenario: Inspect one host in the CLI
- **WHEN** a user runs `augx integrations <host>`
- **THEN** Augx displays that host's verified capabilities and limitations without writing project files or contacting the host or a provider

#### Scenario: List all hosts as JSON
- **WHEN** a user runs `augx integrations --json`
- **THEN** Augx emits the complete registry as machine-readable JSON without filesystem mutation or provider requests

#### Scenario: Browse integrations in the GUI
- **WHEN** a user opens and browses Host Integrations
- **THEN** the GUI displays registry-backed details and performs no configuration writes or content execution

### Requirement: Native static instruction and skill exports

Augx SHALL provide generated static instruction exports for the documented `AGENTS.md` and Claude Code `CLAUDE.md` surfaces, plus project skill exports for documented Agent Skills directories. Generated files SHALL say that they contain static guidance and do not install hooks, tools, or providers.

#### Scenario: Export linked guidance to AGENTS.md
- **WHEN** a user selects the `agents-md` export target
- **THEN** Augx adds or updates only its marked managed block in the project `AGENTS.md`

#### Scenario: Export linked guidance as Agent Skills
- **WHEN** a user selects the `agents-skills` or `claude-skills` export target
- **THEN** Augx writes a valid project `SKILL.md` under the selected host's documented skills directory

#### Scenario: Export all static targets
- **WHEN** a user selects `all`
- **THEN** Augx previews and processes every registered export adapter, while module mirrors remain limited to targets with mirror adapters

### Requirement: Preserve user-owned instruction and skill content

Static exports SHALL preserve content outside an Augx-managed block, refuse malformed ownership markers or edited generated content by default, support a read-only preview, and write atomically after complete preflight.

#### Scenario: Append managed instructions to an existing AGENTS.md
- **GIVEN** a project `AGENTS.md` contains user-authored content and no Augx markers
- **WHEN** the user exports to `agents-md`
- **THEN** the original bytes remain intact and one Augx block is appended

#### Scenario: Preserve edits outside the managed block
- **GIVEN** a project `AGENTS.md` contains an intact Augx block and user-authored text before or after it
- **WHEN** linked modules are exported again
- **THEN** only the Augx block is updated and the surrounding user content remains unchanged

#### Scenario: Refuse an edited managed block
- **GIVEN** the generated Augx block has been edited after export
- **WHEN** the user exports without `--force`
- **THEN** Augx reports drift and preserves the entire destination

#### Scenario: Preview does not write
- **WHEN** a user previews an export from the CLI or GUI
- **THEN** Augx reports target paths and projected changes without creating or changing files

### Requirement: Ollama remains host-managed

Augx SHALL report only official Ollama compatibility evidence and SHALL NOT make provider requests, choose a model, pull a model, start Ollama, change host provider settings, or silently route to a hosted provider.

#### Scenario: Inspect Ollama compatibility
- **WHEN** a user inspects a host with documented Ollama support
- **THEN** Augx reports whether the host uses a native Ollama provider or a documented compatible endpoint and links the configuration source

#### Scenario: Augx never calls a provider during discovery or export
- **WHEN** a user lists integrations, inspects Ollama support, previews, or writes static exports
- **THEN** Augx makes no HTTP request to Ollama or any hosted model provider

#### Scenario: Unverified Ollama compatibility stays unverified
- **WHEN** official documentation does not verify a host's Ollama configuration
- **THEN** Augx labels the compatibility unverified and does not infer support from a generic custom endpoint

### Requirement: GUI export is preview-first and opt-in

The GUI SHALL display the selected host, project scope, exact output paths, and static or skill-only behavior before an export. It SHALL require an explicit default-no confirmation before writing.

#### Scenario: Cancel a GUI export
- **WHEN** a user declines or cancels export confirmation
- **THEN** Augx leaves every target file unchanged

#### Scenario: Confirm a GUI export
- **WHEN** a user confirms after reviewing the preview
- **THEN** Augx calls the same export service used by the CLI for the selected target and project

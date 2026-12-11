## ADDED Requirements

### Requirement: Automatic refresh host capability registry

Augx SHALL identify each context-refresh target by a canonical host ID and SHALL keep model providers distinct from interactive chat hosts. The live host IDs SHALL include `codex`, `claude-code`, `github-copilot`, `gemini-cli`, and `muse-code`.

#### Scenario: Host alias resolves to a canonical live host

- **WHEN** setup, status, or disable receives a registered alias such as `copilot`, `gemini`, or `muse`
- **THEN** Augx resolves it to `github-copilot`, `gemini-cli`, or `muse-code`
- **AND** the result identifies the requested alias and resolved host

#### Scenario: Unknown or non-live host is reported explicitly

- **WHEN** setup or status receives an unknown, unsupported, or static-only host ID
- **THEN** Augx reports the exact identifier and an actionable support explanation
- **AND** setup does not write host configuration
- **AND** `--host all` does not include that identifier

### Requirement: Host-specific live hook adapters

Augx SHALL install project-scoped lifecycle handlers only where the documented host hook contract accepts refreshed context before the model response. Each adapter SHALL map its native event input and output to the shared selection and safe content resolver without changing the native output schema.

#### Scenario: Copilot receives current rules before a model request

- **GIVEN** GitHub Copilot hooks are enabled for a trusted local project
- **WHEN** `userPromptTransformed` runs for an ordinary user turn
- **THEN** Augx selects current relevant linked rules and returns them in `modifiedTransformedPrompt`
- **AND** a resumed session can restore its saved selection through `sessionStart`

#### Scenario: Gemini CLI receives current rules before an agent turn

- **GIVEN** Gemini CLI hooks are enabled for a project
- **WHEN** `BeforeAgent` runs for an ordinary user turn
- **THEN** Augx selects current relevant linked rules and returns them through `hookSpecificOutput.additionalContext`
- **AND** `SessionStart` restores saved selection on a documented session resume

#### Scenario: Muse Code receives current rules and recovers after compaction

- **GIVEN** Muse Code project hooks are enabled for a trusted project
- **WHEN** `UserPromptSubmit` or a `SessionStart` event with source `compact` runs
- **THEN** Augx injects complete current selected rule files through `hookSpecificOutput.additionalContext`
- **AND** saved selection is refreshed from current linked sources

#### Scenario: Host without prompt-time context output is not live-supported

- **WHEN** a host hook can only observe, block, start a session, or add context after a tool result
- **THEN** Augx SHALL NOT report automatic live linked-rule refresh for that host
- **AND** setup SHALL preserve the host's existing static export and mirror behavior

### Requirement: Safe host setup ownership

Host setup SHALL be project scoped, opt-in, idempotent, and safe to remove. Setup SHALL preserve unrelated settings, record owned handler hashes or dedicated-file content hashes, and refuse to overwrite unowned or hand-edited configuration. Disable SHALL remove only unchanged Augx-owned resources and SHALL preserve edits.

#### Scenario: Repeated setup is idempotent

- **WHEN** setup runs more than once for an implemented host
- **THEN** the host configuration and ownership receipt contain one unchanged set of Augx handlers
- **AND** unrelated settings retain their original values

#### Scenario: Edited host resource survives disablement

- **GIVEN** a registered Augx handler or dedicated hook file has been edited
- **WHEN** the user disables refresh for that host
- **THEN** Augx preserves the edited resource and reports that it was not removed

#### Scenario: Copilot dedicated hook file has no ownership receipt

- **GIVEN** `.github/hooks/augx-context-refresh.json` already exists without an Augx ownership receipt
- **WHEN** setup is requested for GitHub Copilot
- **THEN** Augx refuses to overwrite the file and reports that it is unowned

### Requirement: Truthful compaction and resume reporting

Augx documentation SHALL distinguish prompt-time refresh from compaction recovery. A host with no context-producing compaction or resume hook SHALL document per-user-turn refresh as its recovery path and SHALL NOT claim immediate same-turn compaction recovery.

#### Scenario: Gemini compaction limitation is documented

- **GIVEN** Gemini CLI emits `PreCompress` without an additional-context output and does not emit `SessionStart` for compaction
- **WHEN** Augx reports Gemini CLI support
- **THEN** it identifies per-user-turn refresh as the recovery path after compaction
- **AND** it does not claim an immediate compaction injection
## MODIFIED Requirements

### Requirement: Automatic linked module refresh

Setup SHALL register documented hooks for supported hosts and refresh relevant current linked rules before ordinary model responses without per-turn user action. A host with a documented context-producing resume or compaction callback SHALL restore its saved selection there. Otherwise, the next ordinary user turn SHALL refresh current rules, and Augx SHALL NOT claim same-turn recovery. Trust and runtime limits SHALL be reported accurately.

#### Scenario: Ordinary prompt selects a linked module
- GIVEN a project has an enabled live host adapter and a linked module whose metadata or rule headings match the prompt
- WHEN the user submits an ordinary task prompt
- THEN the host's documented pre-response event injects the current selected rule files with canonical module, version, relative path, and SHA-256 metadata

#### Scenario: Compaction omits module names
- GIVEN the session previously selected linked module IDs and relative rule paths
- WHEN a host compacts the conversation and the compacted text omits those names
- THEN a documented context-producing resume or compaction hook restores current rule files before continuation, or the next ordinary user turn reevaluates current rules if no such hook exists

#### Scenario: Ordinary prompt refreshes through the host-native event

- **GIVEN** a project has linked modules and a trusted live host adapter
- **WHEN** the host reaches its documented pre-response prompt event
- **THEN** Augx injects the complete current selected rule files using the host's native output schema
- **AND** the injected metadata identifies canonical module IDs, versions, relative file paths, and SHA-256 hashes
- **AND** the injected content does not expose local absolute source paths

#### Scenario: Supported resume or compaction restores active rules

- **GIVEN** a host documents a context-producing resume or compaction event and the session has a saved active selection
- **WHEN** that event fires before continuation
- **THEN** Augx reloads the saved relative rule paths from current local sources and injects the current file contents

#### Scenario: Per-turn refresh recovers after compaction without a callback

- **GIVEN** the host has no documented context-producing compaction event
- **WHEN** the user sends the next ordinary prompt after compaction
- **THEN** Augx evaluates that prompt and refreshes current relevant linked rules
- **AND** Augx does not claim an immediate compaction injection

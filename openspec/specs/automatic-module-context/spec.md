# automatic-module-context Specification

## Purpose

Defines project-scoped lifecycle hooks that refresh current linked Augx module rules during supported host chats.

## Requirements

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

### Requirement: Project scoped relevance selection

Refresh SHALL select modules only from the nearest Augx project manifest. It SHALL evaluate canonical module references, rule-file paths, prompt relevance, metadata, and rule headings on every user prompt. Invalid or unavailable links SHALL produce diagnostics and SHALL NOT fall back to stale content.

#### Scenario: Prompt relevance selects scoped rules
- GIVEN a project links TypeScript and Python modules
- WHEN a prompt names a TypeScript source file and asks about its tests
- THEN the refresh selects the linked TypeScript test rules and excludes the unrelated Python module

### Requirement: Terraform requests and file suffixes select linked Terraform guidance
Prompt relevance SHALL select linked coding-standards/terraform guidance for explicit Terraform or HCL work and for supported Terraform source and variable-file suffixes. Suffix checks SHALL be case-insensitive and SHALL NOT treat generic JSON files as Terraform evidence.

#### Scenario: Explicit Terraform terminology selects the linked module
- **GIVEN** the nearest Augx project links coding-standards/terraform
- **WHEN** a prompt asks about Terraform, HashiCorp Terraform, or HCL configuration
- **THEN** refresh SHALL select the linked Terraform module's current rules

#### Scenario: Terraform source and variable suffixes select the linked module
- **GIVEN** the nearest Augx project links coding-standards/terraform
- **WHEN** a prompt refers to a .tf, .tfvars, .tf.json, or .tfvars.json path in any letter case
- **THEN** refresh SHALL select the linked Terraform module's current rules

#### Scenario: Generic JSON does not infer Terraform
- **GIVEN** the nearest Augx project links coding-standards/terraform
- **WHEN** a prompt refers only to a generic .json path without Terraform or HCL context
- **THEN** refresh SHALL NOT select the Terraform module based only on that suffix

### Requirement: Current source and per-session recovery

Session selection state SHALL be isolated by host, session, and project root and SHALL NOT contain chat text or rule content. Every refresh SHALL reread current local files and verify linked version constraints without silently changing pins or fetching remote updates.

#### Scenario: Source or link changes after injection
- GIVEN a module was injected earlier in the chat
- WHEN its source content or linked version changes before the next prompt or compaction
- THEN the hook injects only content resolved from the current canonical local source and reports unresolved version constraints

#### Scenario: Concurrent chats and projects
- GIVEN two host sessions or project roots select different modules
- WHEN each session refreshes or compacts
- THEN each receives only its own stored selection and current project links

### Requirement: Routine module updates preserve explicit pins
Routine bulk and targeted module updates SHALL preserve records with an explicit `pinnedAt` marker and report skipped pins separately from unchanged and failed modules. A pin SHALL change only through an explicit version-selection operation.

#### Scenario: Bulk update skips pinned module selections
- **GIVEN** a project has pinned and unpinned modules at older versions while newer local sources are available
- **WHEN** the user runs a routine bulk update
- **THEN** pinned records retain their version, pin marker, custom properties, and position, eligible unpinned records update, and each skipped pin is explained and counted separately

#### Scenario: Targeted update by alias still respects a pin
- **GIVEN** a canonical module record is pinned and the module has an unambiguous short-name alias
- **WHEN** the user targets that module through the alias for a routine update
- **THEN** Augx resolves the canonical record, leaves it pinned at its selected version, and reports the skipped pin

#### Scenario: Explicit version selection changes a pin
- **GIVEN** a user deliberately selects an available module version
- **WHEN** the user runs `augx pin <module> <version>` or loads an available version with `augx use <module> --version <version> --pin`
- **THEN** Augx records the selected version and refreshes its pin marker

### Requirement: Pin version inputs use the established semantic-version policy
Explicit `augx pin` inputs SHALL satisfy the repository's `semver.valid` policy. Exact stable and prerelease semantic versions are supported; ranges and dist-tags are rejected before config persistence.

#### Scenario: Reject invalid pin versions before persistence
- **GIVEN** a project has existing linked-module records
- **WHEN** a user runs `augx pin <module> <version>` with a malformed version, range, or dist-tag
- **THEN** Augx exits with a failure before changing the config and preserves all existing manifest bytes

### Requirement: Routine update persistence is failure-safe
Routine module updates SHALL validate all manifest records before writing, avoid rewriting a manifest when no module changes, and report an update only after the updated manifest has been persisted successfully.

#### Scenario: Malformed record prevents the update write
- **GIVEN** the project manifest contains a malformed module record and another module has an available update
- **WHEN** the user runs a routine update
- **THEN** Augx reports the malformed record and leaves the manifest bytes unchanged

#### Scenario: Failed persistence preserves the prior manifest
- **GIVEN** an unpinned module has an available update and persisting the updated manifest fails
- **WHEN** the user runs a routine update
- **THEN** Augx reports the persistence failure, retains the prior manifest for recovery, and does not report any module update as applied

#### Scenario: No-op update leaves manifest bytes unchanged
- **GIVEN** every eligible module is already current or skipped because it is pinned
- **WHEN** the user runs a routine update
- **THEN** Augx reports the outcomes without rewriting the manifest

#### Scenario: Unavailable source version is not reported as an update
- **GIVEN** an unpinned module has no valid local source version
- **WHEN** the user runs a routine update
- **THEN** Augx reports the source error, leaves that linked record unchanged, and does not report it as updated

### Requirement: Exact rule content and safe failure

Refresh SHALL inject complete selected rule files within a documented per-host context budget, not summaries. It SHALL use Augx module path containment checks, deduplicate files, and return machine-readable diagnostics for omitted, oversized, invalid, unreadable, or unlinked selections. It SHALL never reuse cached rule content after a refresh failure.

#### Scenario: Exact file reference
- GIVEN a prompt names a linked module and a module-relative rule file
- WHEN the hook refreshes the prompt
- THEN it injects the current complete file when the path is contained and reports the same file-not-found or outside-module class of error when it is not

#### Scenario: Unsupported live host
- GIVEN a host has only a static export or mirror integration
- WHEN setup or status is requested for automatic context refresh
- THEN Augx reports that live lifecycle refresh is unsupported for that host and does not claim activation

### Requirement: Idempotent host ownership

Setup SHALL preserve unrelated host settings, detect malformed configuration and conflicts without overwriting them, and be idempotent. Disablement SHALL remove only unchanged Augx-owned hook handlers and retain hand-edited or unrelated configuration.

#### Scenario: Repeated setup and removal
- GIVEN a host has unrelated hooks or settings
- WHEN Augx setup runs repeatedly and is later disabled
- THEN it creates at most one Augx hook per event, preserves unrelated settings, and removes only unchanged Augx-owned handlers

### Requirement: Requested coding standards are eligible for automatic context selection

Prompt relevance SHALL consider linked C++, C#, Django, Fortran, Java, Jest, Lua, Next.js, Playwright, R, Rust, Spring, Swift, and Vue modules using their canonical metadata and recognized source suffixes. Generic `.js`, `.jsx`, `.ts`, and `.tsx` suffixes SHALL NOT be treated as specific evidence for selecting Next.js guidance.

#### Scenario: Prompt terms select a requested coding standard

- **GIVEN** the relevant requested coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to C++, C#, Django, Fortran, Java, Jest, Lua, Next.js, Playwright, R, Rust, Spring, Swift, or Vue work
- **THEN** the refresh selects the matching linked module's relevant rules for that prompt

#### Scenario: Fortran and Swift file suffixes select their linked modules

- **GIVEN** the Fortran and Swift coding-standard modules are linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.f`, `.for`, `.ftn`, `.f77`, `.f90`, `.f95`, `.f03`, `.f08`, `.f18`, or `.swift` source file
- **THEN** the refresh selects the corresponding linked module for that prompt

#### Scenario: Rust source suffix selects its linked module

- **GIVEN** the Rust coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.rs` source file
- **THEN** the refresh selects the linked Rust module for that prompt

#### Scenario: R source suffix selects its linked module

- **GIVEN** the R coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.R` or `.r` source file
- **THEN** the refresh selects the linked R module for that prompt

#### Scenario: Lua source suffix selects its linked module

- **GIVEN** the Lua coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.lua` or `.LUA` source file
- **THEN** the refresh selects the linked Lua module for that prompt

#### Scenario: Vue single-file component suffix selects Vue guidance

- **GIVEN** the Vue and JavaScript coding-standard modules are linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.vue` single-file component
- **THEN** the refresh selects the linked Vue module and retains the existing JavaScript relevance for that suffix
- **AND** `.js` and `.ts` prompts retain their existing module selection behavior

#### Scenario: Explicit Next.js terms select Next.js guidance without generic suffix inference

- **GIVEN** the Next.js, React, and TypeScript coding-standard modules are linked in the nearest Augx project
- **WHEN** a prompt names Next.js while asking about its router or rendering behavior
- **THEN** the refresh selects relevant Next.js rules based on the explicit framework terms
- **AND** a prompt that identifies only a `.js`, `.jsx`, `.ts`, or `.tsx` file does not select Next.js solely from that suffix

#### Scenario: Requested module selection returns after compaction

- **GIVEN** a prompt selected one of the requested linked coding-standard modules before compaction
- **WHEN** the host starts a continuation session after compaction
- **THEN** the refresh reloads the saved module selection from current linked sources

### Requirement: Routine module updates report aggregate outcomes
Routine bulk and targeted module updates SHALL return separate succeeded, unchanged, skipped, and failed records. A succeeded update SHALL represent a version change persisted to the project manifest. If any requested eligible module fails, the command SHALL preserve persisted successes, report partial completion, and exit with a nonzero status. Per-module failures SHALL use safe reason codes without exposing parser excerpts.

#### Scenario: A healthy update persists beside a failed module
- **GIVEN** a project has one module with a newer local source and another whose source is unavailable or invalid
- **WHEN** the user runs a routine update and the updated manifest is saved
- **THEN** the result reports only the saved version change as succeeded, keeps the failed record at its original version with a safe reason code, prints `Update partially completed; some modules were not changed.`, reports matching counters, and exits nonzero

#### Scenario: Every selected module fails
- **GIVEN** every selected unpinned module has an unavailable or invalid local source
- **WHEN** the user runs a routine update
- **THEN** the result contains no succeeded records, reports each failure with a safe reason code, leaves the manifest unchanged, and exits nonzero without printing a full-success message

#### Scenario: The final manifest save fails
- **GIVEN** one or more selected modules have valid updates but the atomic manifest save fails
- **WHEN** the user runs a routine update
- **THEN** the prior manifest remains unchanged, no candidate is reported as succeeded, each candidate is reported as failed with a configuration-save reason, and the command reports zero committed updates

#### Scenario: Selected modules are already at or ahead of source
- **GIVEN** selected unpinned modules are already at their source versions or have versions newer than their local sources
- **WHEN** the user runs a routine update
- **THEN** the result reports each module as unchanged, preserves manifest bytes, and exits successfully

### Requirement: Deterministic active module selection across prompts

For each user prompt, Augx SHALL merge the saved active selection with newly relevant linked modules only for a continuation. A topic change SHALL replace the selection, and a prompt with no relevant module SHALL clear it.

#### Scenario: Continuation keeps a prior module

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt begins with a continuation cue and matches no new module
- **THEN** Augx refreshes the still-linked selection from current local rule sources

#### Scenario: Continuation adds another linked module

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt begins with a continuation cue and matches another linked module
- **THEN** Augx includes both the saved selection and the newly matched module once each

#### Scenario: Topic change replaces the selection

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt contains a topic-change cue and matches a different linked module
- **THEN** Augx includes the new selection and excludes the prior module and its rule content

#### Scenario: Unrelated prompt clears the selection

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt matches no linked module and has no continuation cue
- **THEN** Augx injects no prior rule content and saves an empty active selection

### Requirement: Persisted selection matches injected rules

After refreshing a session with an available session ID, Augx SHALL persist only the linked module IDs and relative rule paths for rule files included in the final injected context. If Augx cannot persist the refreshed active selection, it SHALL fail closed by injecting no selected rule files and SHALL attempt to clear the previous saved selection.

#### Scenario: Invalid or unreadable source is removed from active state

- **GIVEN** a saved module is unavailable, violates its linked version constraint, or a selected rule cannot be read
- **WHEN** the session refresh completes
- **THEN** Augx reports a diagnostic, injects no stale content for that source, and excludes it from the saved active selection

#### Scenario: Budget omissions are absent from saved state

- **GIVEN** one or more selected rule files exceed the host context budget
- **WHEN** the session refresh completes
- **THEN** omitted files are absent from injected context and saved active selection

#### Scenario: Compaction restores the current active paths

- **GIVEN** a session has a saved active selection and a selected rule source changes
- **WHEN** a supported host resumes after compaction
- **THEN** Augx reloads only the saved relative paths from current local sources and keeps the persisted selection aligned with the injected files

#### Scenario: Active selection cannot be saved

- **GIVEN** a session has a saved active selection
- **WHEN** Augx cannot write the refreshed selection
- **THEN** Augx injects no selected rule files, reports a diagnostic, and attempts to clear the prior saved selection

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

### Requirement: Routine module updates refresh recorded copy mirrors
After a module version is persisted, a routine update SHALL refresh only its Augx-recorded copy-mode targets and update their ownership digests. Symlink entries SHALL retain their existing behavior. A module at its source version SHALL allow targeted mirror retries without rewriting the module manifest. Hand-edited copy targets SHALL remain untouched and be reported with their exact path and a safe relink action. Any mirror refresh failure SHALL make the command exit nonzero.

#### Scenario: A committed update refreshes recorded copies only
- **GIVEN** an eligible module has a newer local source and recorded copy-mode and symlink mirrors
- **WHEN** the module version is persisted successfully
- **THEN** Augx refreshes only recorded copy-mode targets, updates their recorded digests, and leaves symlink targets and records unchanged

#### Scenario: A hand-edited copy target is not overwritten
- **GIVEN** a module has a recorded copy target whose content differs from its recorded digest
- **WHEN** the module update is persisted and mirror refresh is attempted
- **THEN** the target bytes remain unchanged, the aggregate outcome identifies the exact target and a safe relink action, and the command exits nonzero

#### Scenario: A targeted update retries a failed mirror refresh
- **GIVEN** a module version is already current and an earlier mirror refresh failed
- **WHEN** the user runs a targeted update after resolving the target conflict
- **THEN** Augx retries the recorded copy mirror, reports the refreshed target, leaves the module manifest bytes unchanged, and exits successfully

#### Scenario: An already-current copy mirror is unchanged
- **GIVEN** a selected module is at its source version and every recorded copy target matches current source content
- **WHEN** the user runs a routine update
- **THEN** the result reports the mirror targets as unchanged, preserves module manifest bytes, and exits successfully

### Requirement: Explicit link versions identify the local module source

An explicit `augx link --version` value SHALL satisfy the repository's `semver.valid` policy and match the resolved local module version. The command SHALL NOT fetch another version. It SHALL persist only the resolved local source version and SHALL reject invalid or unavailable versions before linked configuration or mirror targets change.

#### Scenario: Link with the matching local version

- **GIVEN** a module is locally bundled at version `1.0.0`
- **WHEN** the user runs `augx link <module> --version 1.0.0`
- **THEN** the linked configuration records `1.0.0` and any generated mirror uses the locally resolved rules

#### Scenario: Reject a malformed link version before writes

- **GIVEN** a module is locally bundled at version `1.0.0` and the project has linked configuration and a mirror target
- **WHEN** the user supplies a malformed value to `--version`
- **THEN** the command fails before changing the linked configuration or mirror target

#### Scenario: Reject a valid version that has no local source

- **GIVEN** a module is locally bundled at version `1.0.0` and the project has linked configuration and a mirror target
- **WHEN** the user runs `augx link <module> --version 2.0.0`
- **THEN** the command reports that only the locally bundled version can be linked and leaves the linked configuration and mirror target unchanged

#### Scenario: Reject inconsistent local version metadata before mirroring

- **GIVEN** the module metadata and resolved local rules report different versions
- **WHEN** the user requests a mirror
- **THEN** the command fails before changing linked configuration, mirror targets, or mirror ownership records

#### Scenario: Default link uses the local module version

- **GIVEN** a module is locally bundled at version `1.0.0`
- **WHEN** the user links it without a `--version` value
- **THEN** the linked configuration records `1.0.0`

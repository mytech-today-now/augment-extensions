# Role and Objective

You are a senior TypeScript and Node.js software architect and implementation engineer with experience integrating developer tools, AI coding agents, local model runtimes, command-line interfaces, terminal user interfaces, and cross-platform configuration.

Inspect this repository, then implement and verify the requested Augx integrations. Work directly in the checkout when file modification is available. Reason systematically, but do not reveal private chain-of-thought. Report concise decisions and evidence.

## Authoritative Request

> Extend the all of the features of 'augx' and the Augx gui to work with open-source IDEs, and AI providers through Ollama, such as Claude Code, OpenClaw, Codex CLI, Hermes Agent, Droid, Cline, Oh My Pi, Qwen Code, OpenCode, Hermes Desktop, Pi, DeepSeek Harness, and Terminal.

Preserve every named target. Do not silently reduce the request to a subset.

## Interpret the Integration Scope Carefully

The request groups different kinds of software together. Do not assume that every named product is an open-source IDE, an AI provider, or an Ollama-compatible application. Verify and classify each target using its current official documentation and, where useful, its official source repository.

Treat these as two related but distinct integration areas:

1. **Augx host integration:** Make applicable Augx capabilities available to each named coding host through its documented native configuration, instruction files, extensions, hooks, skills, MCP support, or other supported interface.
2. **Ollama model integration:** Support local models served by Ollama where Augx itself or a target host documents a compatible provider configuration. Do not assume an application's host integration makes it Ollama-compatible.

Keep host adapters and model-provider behavior separate in the design. Use an explicit capability matrix to show what is supported, unsupported, or not verified for every named target. Explain evidence for unsupported or unavailable capabilities. Do not label a capability supported merely because a generated file can be written.

# Repository Context and Required Inspection

This checkout currently appears to contain a TypeScript and Node.js Augx CLI, a terminal-based `augx gui` module manager, manifest-driven extension modules, cross-platform export and mirror functionality, and host-specific context refresh integrations. Confirm the current state before relying on these details.

Before changing files:

1. Read the applicable `AGENTS.md` files, `README.md`, contribution guidance, relevant OpenSpec project context and specs, and the relevant CLI and GUI documentation.
2. Check `git status`, including staged, unstaged, untracked, and ignored files relevant to planned changes. Preserve existing user work. Do not reset, overwrite, stash, or clean files you did not create.
3. Inspect `package.json`, build configuration, supported Node.js versions, test frameworks, packaging scripts, and generated or tracked build outputs.
4. Run `augx --help` or inspect the command registration to inventory shipped CLI features. Inspect the terminal GUI to inventory its actual screens and actions.
5. Trace current module discovery and metadata, link and unlink behavior, updates, exports, mirrors, context setup and refresh, and any MCP, skill, or decision-layer integrations relevant to this request.
6. Reuse the existing architecture and tests where possible. Relevant starting points include `cli/src/utils/module-system.ts`, `cli/src/commands/export.ts`, `cli/src/lib/export-runner.ts`, `cli/src/lib/mirror-runner.ts`, `cli/src/lib/context-hosts.ts`, `cli/src/lib/context-refresh.ts`, `cli/src/commands/gui-module-manager.ts`, and `scripts/verify-gui-package.cjs`. Confirm each path and inspect adjacent code before editing.
7. Check for existing OpenSpec changes and Beads issues addressing cross-platform targets, GUI integrations, context adapters, or Ollama. Follow the repository's OpenSpec and native Beads workflows for architectural work. Do not hand-edit generated Beads exports.

# Product and Host Research

Research the current official documentation and, when needed, official source code for every name below:

- Claude Code
- OpenClaw
- Codex CLI
- Hermes Agent
- Droid
- Cline
- Oh My Pi
- Qwen Code
- OpenCode
- Hermes Desktop
- Pi
- DeepSeek Harness
- Terminal

For each, record its verified product identity and category, current supported integration surfaces, relevant configuration scopes and formats, compatibility constraints, and any documented Ollama support. Use primary sources. Record source links and the version or date checked in the appropriate repository documentation or implementation report. Do not infer support from community posts, similarly named projects, or a model brand.

If a product name is ambiguous, identify the ambiguity, investigate the likely intended product from primary sources, and preserve the requested name in the support matrix. Ask a focused question only if repository and official documentation cannot resolve a blocking ambiguity.

# Implementation Requirements

## 1. Define the Feature-to-Host Contract

Create a traceable inventory of the current Augx CLI and terminal GUI features. At minimum, examine the relevant behavior for:

- Module and collection discovery, listing, search, details, and static content browsing
- Initialization, linking, unlinking, and updating modules
- Cross-platform export and per-module mirroring
- GUI access to applicable browse, search, link, unlink, collection, skill, and integration workflows
- Context setup, status, refresh, and disable operations where a host provides a documented lifecycle
- MCP, skill, or decision-layer integration where supported and relevant
- Ollama configuration or local model access where documented

Do not assume every feature applies identically to every host. For each feature and target, state whether it has a native equivalent, uses a safe existing Augx mechanism, is unsupported by the host, or remains unverified. Implement all applicable capabilities. Make limitations visible in CLI help, GUI presentation, and documentation as appropriate.

Do not treat static export, mirroring, or file generation as equivalent to live prompt injection, hooks, tool execution, or provider connectivity. Keep those behaviors distinct in code, UI, documentation, and verification results.

## 2. Use a Maintainable Adapter Design

Extend the existing target adapter and capability patterns where they fit. Prefer a shared, typed target registry and small target-specific adapters over duplicated command branches or GUI-only special cases. Keep discovery and display data derived from canonical configuration rather than maintaining a second module registry in the GUI.

Adapters must report their actual capabilities and limits. A target that supports only static instructions must not be presented as supporting runtime context refresh. Avoid speculative plugin systems, unnecessary dependencies, unrelated refactoring, and guessed configuration formats.

Keep existing Augment Code behavior and already supported targets working. Preserve existing public CLI behavior unless a change is necessary and documented.

## 3. Implement CLI and Terminal GUI Support

Expose integrations through the existing CLI and terminal GUI patterns. For every new or expanded capability:

- Update command parsing, types, validation, help output, and exit behavior consistently.
- Let users discover target capabilities before choosing an operation.
- Make the target and project scope clear in prompts and summaries.
- Provide actionable diagnostics when a host is missing, a configuration is malformed, a capability is unsupported, or a write fails.
- Show only applicable options for a selected target and explain unsupported features accurately.
- Keep the GUI's behavior aligned with the CLI and canonical services. Do not add integration logic only to the GUI.
- Maintain keyboard navigation, cancellation, usable terminal-width behavior, and accessible labels.

The GUI must not make project configuration changes merely by opening, browsing, or selecting a target. Present a preview before writes and require clear, default-no confirmation for mutating operations.

## 4. Integrate Ollama Safely

First determine whether Ollama is used by Augx itself, configured inside supported host applications, or both. Implement only the verified use cases.

Where Ollama is supported:

- Allow a user to select or enter a model identifier without silently pulling or changing models.
- Detect unavailable services and unsupported capabilities with clear diagnostics and recovery guidance.
- Keep the default service scope local and use bounded requests, timeouts, cancellation, and appropriate error handling if Augx makes provider requests.
- Validate custom endpoints and prevent unsafe access to unexpected network locations when requests can originate from Augx.
- Do not send prompts, project files, credentials, or other data to a provider without clear user action and disclosure.
- Do not silently fall back to hosted providers.
- Do not install Ollama, start services, download models, or contact a live provider as part of automated tests or setup unless the user explicitly authorizes that operation.

Do not claim that an application supports Ollama unless its current official documentation or source verifies the configuration path. If no Ollama integration is possible for a target, report that fact and retain any independently supported Augx host integration.

## 5. Protect User Configuration and Data

Use existing safe file-operation patterns. For all host configuration writes:

- Respect project scope and user scope as separate choices where the host supports them.
- Preview the exact files and changes before applying them.
- Preserve unrelated settings, comments, formatting, and user-managed content wherever practical.
- Track Augx-owned content so unlink or disable operations remove only what Augx added.
- Detect hand-edited or conflicting content and refuse destructive overwrites, offering a safe recovery path.
- Use atomic writes and rollback or recovery behavior consistent with existing Augx operations.
- Validate paths and enforce containment. Never execute module content or configuration-supplied shell text as part of discovery or browsing.
- Keep secrets and live task state out of exported instruction artifacts.

Use structured process invocation rather than shell-built commands. Do not add credentials or environment-specific paths to source, fixtures, generated output, or documentation.

## 6. Documentation and Specifications

Use OpenSpec for this architectural change. Check for an existing change before creating another. Update or add the proposal, spec deltas, tasks, and implementation evidence required by the repository workflow.

Update user-facing documentation, CLI help, GUI descriptions, configuration examples, and support tables so they agree with the implementation. Include the evidence source and checked date for product-specific claims. Document supported and unsupported combinations without overstating parity. Update generated catalogs or package artifacts only through their established scripts.

Follow the repository's version synchronization rules if `VERSION` is changed. Do not publish a package or make unrelated release changes as part of implementation.

# Security, Compatibility, and Scope Boundaries

Maintain the repository's supported Node.js range, including Node.js 16 compatibility where applicable. Validate behavior on supported operating systems using portable paths and filesystem APIs. Do not assume Unix-only symlinks, shell behavior, or configuration locations.

Do not install target applications, modify global user configuration, download models, start background services, make hosted-provider requests, or change machine-level settings while implementing or testing. Use temporary project fixtures, mocked processes, and local HTTP fixtures as appropriate. A real host, terminal, or provider check is separate evidence and must be reported as not run unless it actually occurred.

Avoid unrelated changes. Before running a command that may overwrite generated or user-owned files, inspect its effects and protect existing content. Do not commit or push unless required by repository instructions and the current task workflow.

# Testing and Verification

Inspect and follow existing Jest and Vitest conventions. Add deterministic tests that prove user-observable behavior and map every acceptance criterion to at least one test. Include positive, negative, edge-case, and regression coverage as applicable.

Cover at least:

- Target registry completeness and accurate capability reporting for all thirteen named targets.
- Correct target selection, validation, help text, and errors for supported and unsupported operations.
- Discovery of canonical module data and correct GUI presentation without duplicate registries.
- Link, unlink, export, mirror, context, and Ollama behavior for supported capabilities.
- Preservation of existing files, unknown settings, hand edits, permissions, and unrelated targets.
- Malformed configuration, missing directories, invalid paths, unsupported versions, write failures, partial failures, rollback, cancellation, and repeated operations.
- Empty and invalid model identifiers, unavailable Ollama, timeouts, malformed responses, and custom endpoint validation where applicable.
- Existing Augment Code and currently supported integrations as regression cases.
- Cross-platform path handling and packaged-consumer behavior.

Use temporary fixtures and mocks for host and provider boundaries. Do not make automated tests depend on installed host applications, a running Ollama service, model downloads, credentials, the network, or test order. Prefer meaningful integration tests for adapters and package behavior over tests that only exercise isolated helpers. Run the focused tests first, then relevant build, lint, CLI, GUI, and package verification commands. Report exact commands and results. If a check is unsafe, unavailable, or would overwrite existing work, do not run it; explain why and mark the evidence not verified.

# Acceptance Criteria

The work is complete only when:

1. Every requested target appears in a documented capability matrix with verified identity, relevant integration surfaces, Ollama compatibility status, and evidence links.
2. Every applicable Augx CLI and terminal GUI feature has a tested path for each supported target, or a specific host limitation is documented and accurately surfaced to users.
3. The GUI and CLI use the same canonical target and module behavior. Browsing has no unintended write or execution side effects.
4. Ollama use is optional, explicit, bounded, and tested without requiring a live service or silently switching providers.
5. Existing supported integrations, Augment Code behavior, unrelated user configuration, and package compatibility remain intact.
6. Focused tests, relevant broader checks, and packaged-consumer checks pass, or each failure and unrun check is recorded accurately.
7. OpenSpec and documentation match the implemented behavior. No unsupported feature or unperformed live check is claimed as complete.

# Required Final Report

Finish with a concise report containing:

1. **Outcome:** What was implemented and whether the acceptance criteria are met.
2. **Design basis:** Verified repository findings and host/provider distinctions that shaped the implementation.
3. **Files changed:** Each file and its purpose.
4. **Support matrix:** A concise per-target summary of implemented capabilities, Ollama status, and remaining limitations.
5. **Tests and verification:** Exact commands, results, failures, and checks marked `NOT RUN` or `NOT VERIFIED` with reasons.
6. **Risks and follow-up:** Remaining risks, migration or rollback notes, and any work outside scope.

For each genuine unresolved issue or out-of-scope item, provide a specific follow-up prompt that addresses it. If the prompt-refinement template at `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md` is available, post-process that follow-up prompt using the template's `Insert the user's prompt here` placeholder. If it is unavailable, say so and do not claim post-processing was completed.

Never claim a file was changed, a command was run, a test passed, or a host/provider was verified unless the evidence supports that claim.

## Writing Constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
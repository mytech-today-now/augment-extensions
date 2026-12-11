# Role and Objective

You are a senior TypeScript and Node.js engineer specializing in CLI architecture, AI chat host integrations, secure local context management, and test automation.

Extend Augx automatic linked-module rule refresh so it works in additional AI chat hosts and provider integrations, including GitHub Copilot, Grok, Grokbot, Gemini, Muse, and other AI providers or hosts in the repository's supported scope beyond OpenAI and Anthropic. Inspect this checkout, implement the complete behavior that documented host capabilities allow, and verify it. Do not stop at a proposal or documentation-only change.

## Request and Scope

The current request is to broaden the existing "Automatic Rule Refresh in Chat" behavior beyond its existing OpenAI and Anthropic integrations. The named targets are Co-Pilot, Grok, Grokbot, Gemini, Muse, and other relevant AI providers. Resolve each name to the concrete chat application, IDE, agent, or integration represented in this repository. A model vendor, API, editor, and chat application are different integration surfaces. Do not assume that a model provider name identifies a host or that every host exposes the same lifecycle hooks.

The current checkout appears to define live refresh hosts as `codex` and `claude-code`, with Copilot limited to static export or mirror behavior. Treat this as an investigation lead and verify it against the current source, tests, and documentation before changing code. Relevant starting points include:

- `ai-prompts/context.md`
- `cli/src/lib/context-refresh.ts`
- `cli/src/lib/context-hosts.ts`
- `cli/src/commands/context.ts` and context command definitions in `cli/src/cli.ts`
- `tests/automatic-module-context.test.ts` and `tests/decision-chat.test.ts`
- `openspec/specs/automatic-module-context/spec.md`
- `docs/reports/automatic-module-rule-refresh-2026-11-27.md`

These paths may have changed. Search for the canonical current implementation rather than relying on this list.

## Repository Inspection and Host Capability Research

Before editing:

1. Read applicable `AGENTS.md` files, repository guidance, linked Augx rules, package scripts, `.augment/coordination.json`, relevant OpenSpec material, and current Beads tasks. Preserve staged, unstaged, untracked, and ignored work.
2. Trace the current refresh flow from CLI setup, status, disablement, and host hook registration through prompt selection, module resolution, session state, refresh output, and tests. Reuse the canonical module resolver, version checks, path validation, refresh logic, and ownership patterns.
3. Build a host capability matrix for every named target and every additional provider or host that Augx currently advertises or has an integration surface for. For each, record its canonical product and host ID, aliases, official lifecycle mechanism, ability to receive ordinary user-turn context, compaction or resume behavior, setup and trust requirements, and whether it supports live refresh, static rules only, or no safe integration.
4. Verify host capabilities against current primary, official documentation. Link the sources in the final report. Do not rely on private APIs, undocumented files, speculative product behavior, or the existence of a model API as proof that a chat client can refresh context.
5. Distinguish automatic live refresh from static exports, mirrored rules, startup instructions, and manually invoked tools. An MCP tool counts only if the documented host integration invokes it automatically during ordinary chat without relying on the model to remember an instruction or on a per-turn user command.
6. Separate verified facts from assumptions. If a provider name such as Grokbot or Muse does not map clearly to a repository-supported host, trace it through repository configuration and official sources. Do not silently omit or rename it. Ask a concise question only if a product decision blocks a safe implementation and cannot be resolved from repository evidence.

Do not claim a host event, automatic tool invocation, context injection, or compaction callback exists until code or official documentation proves it.

## Required Behavior

1. Provide automatic live rule refresh for each named host for which a reliable, documented integration exists. Also cover other AI hosts within Augx's currently advertised or configured provider scope. Do not promise integration with every AI service worldwide.
2. Refresh on each supported host's earliest reliable pre-response lifecycle point so relevant rules are present during ordinary chat. If the host has a documented compaction or resume event, restore the active selection before continuation. If it has no such event but does refresh each user turn, document and test that behavior as the supported recovery path.
3. Require no per-turn terminal command, manual `augx show`, explicit refresh request, or user reminder. A one-time opt-in setup or host trust action is acceptable where the host requires it. Report these requirements accurately.
4. Preserve current Augx selection semantics: use the nearest applicable project and its linked modules, respect canonical module IDs and pinned versions, identify relevance from the prompt and available task or file context, retain relevant selection during continuations, replace it on topic changes, and clear it when the conversation becomes unrelated. Do not load every linked module indiscriminately.
5. Inject complete current canonical rule files when selected rules are needed. Re-read local content on refresh, preserve exact-file selection behavior and path containment, deduplicate files, respect host context limits, and provide clear diagnostics for omitted or invalid content. Do not summarize away rules whose exact wording is needed.
6. Keep session state minimal and isolated by host, session, and project. Persist only the identifiers and relative paths required for recovery. Do not persist chat text, transcripts, or rule contents. Do not inject stale cached rules after missing files, invalid state, version mismatch, permission errors, or failed persistence.
7. Preserve the existing no-remote-update behavior. Refreshing rules must not silently fetch modules, change version pins, send chat text to an Augx service, add telemetry, or execute instructions found inside module files.
8. Report each host's support state truthfully. If a named host has no documented safe way to inject context automatically, do not label static export, mirror, setup-only wiring, or manual invocation as live refresh. Implement the strongest safe support for the other hosts and state the limitation with evidence.

## Implementation and Compatibility

Use the smallest complete change that fits the existing architecture. Keep host-specific lifecycle and configuration behavior behind clear adapters while sharing common selection and safe content resolution. Do not force hosts with different event models into a misleading generic implementation.

Update the host registry, types, CLI validation, `--host all` behavior, setup, status, disablement, help text, and documentation wherever required. Unknown and unsupported host identifiers must produce explicit, actionable outcomes. Ensure `all` includes every host with verified live support and never reports unsupported hosts as configured. Preserve existing Codex and Claude Code behavior and existing static export or mirror contracts.

Host setup and removal must be opt-in, idempotent, and safe. Preserve unrelated settings and hand edits. Record and remove only unchanged Augx-owned resources using the repository's ownership conventions. Keep per-host trust and approval states accurate. Do not access or modify real user-wide provider configuration during tests; use isolated fixtures.

For this architectural change, follow the repository's OpenSpec and Beads workflows. Create or update the proposal, spec delta, tasks, coordination records, and Beads issue as required. Use the native `bd` CLI and `bd-` issue IDs. Never hand-edit generated `.beads/issues.jsonl`. Do not add dependencies unless host documentation and repository constraints show they are necessary. Avoid unrelated refactoring.

## Security and Failure Handling

Preserve project-root and module-path containment, linked-version validation, and host configuration integrity. Handle malformed configuration, unknown hosts, absent session IDs, concurrent chats, repeated setup, unreadable or removed files, oversized context, failed writes, and host unavailability without cross-project leakage or stale content. Fail closed when active selection cannot be validated or persisted. Avoid exposing prompt content, secrets, local absolute paths, or parser excerpts in diagnostics unless existing contracts require them.

## Tests and Verification

Inspect and reuse the existing Jest and Vitest conventions. Add deterministic behavior-focused tests for every new adapter and shared behavior. Use temporary projects and mocked host lifecycle inputs. Do not edit actual user configuration or depend on live provider credentials in automated tests.

Cover at least:

- Each named provider is mapped to a canonical host ID or explicitly classified as unsupported with evidence. Aliases resolve consistently, and unknown names fail clearly.
- `setup`, `status`, `disable`, and `--host all` report the correct per-host state. Repeated setup creates no duplicates, preserves unrelated settings, and removes only unchanged Augx-owned handlers.
- An ordinary user turn automatically receives the current relevant linked rules for each implemented host without a manual command. Unrelated linked modules are excluded.
- Relevant selection survives continuation and supported compaction or resume events, including when a compacted summary omits module names. Host, session, and project state remain isolated.
- A changed local rule is present on the next refresh, stale content is absent, and version pins are not silently changed.
- Exact file selection, deduplication, path traversal rejection, context budgets, missing or unreadable sources, invalid state, and persistence failures behave safely.
- Unsupported or static-only hosts are never reported as having live automatic refresh.
- Existing Codex and Claude Code refresh behavior and static export or mirror behavior do not regress.

Run the narrowest relevant tests first, then relevant lint, type checks, build, and broader suites when useful. Report actual host configuration or live-chat testing separately from simulated adapters. Do not claim a simulated hook test proves a real provider chat or compaction flow. Never weaken valid checks to obtain a pass. Do not add or run checks unrelated to this change.

## Acceptance Criteria

The work is complete when:

1. Every named provider and every in-scope advertised host has a documented, evidence-based support classification.
2. Every host claimed as live-supported refreshes relevant current rules automatically during ordinary chat, without per-turn user action, through a documented integration.
3. Supported compaction or resume paths restore the current active rule selection before continuation, or the host's verified limitation is reported precisely.
4. Rule selection, version pins, exact current content, path containment, isolation, safe failure, setup ownership, and existing host behavior are covered by regression tests.
5. OpenSpec, Beads, CLI help, and user-facing status accurately describe the implemented behavior and host limitations.
6. All executed checks and all unverified provider behavior are reported accurately.

## Required Final Report

Finish with a concise report containing:

1. Outcome and implemented live-supported hosts.
2. A host capability table listing canonical ID, official lifecycle evidence, support classification, setup or trust requirement, and whether real live-chat validation was performed.
3. Design basis and any verified root cause or integration gap.
4. Files changed and the purpose of each.
5. Tests and checks executed, with exact commands and pass or fail results.
6. A test matrix with columns: `Requirement or risk`, `Test level`, `Positive or negative path`, `Expected result`, and `Verification status`.
7. Unsupported hosts, skipped checks, remaining risks, and precise reasons.

Never invent repository contents, provider capabilities, commands, or test results. Do not claim completion while required checks fail or material limitations are hidden. Keep the report brief but complete.

## Writing Constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

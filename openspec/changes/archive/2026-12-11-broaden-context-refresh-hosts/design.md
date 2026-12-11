# Design

## Host registry

Define canonical live IDs `codex`, `claude-code`, `github-copilot`, `gemini-cli`, and `muse-code`. Resolve documented aliases through one registry and report the canonical ID and requested alias. Keep known static-only and unsupported IDs queryable through `context status`; reject their setup with a product-specific explanation. Unknown IDs receive an explicit unknown-host result. `--host all` enumerates only live IDs.

## Host adapters

Keep host event names, input fields, output envelopes, settings locations, trust requirements, and removal behavior behind the host adapter layer. Map each event to the existing shared `refreshContextForHost` input. Copilot uses a dedicated owned file under `.github/hooks/`, Gemini CLI merges handlers into `.gemini/settings.json`, and Muse Code merges handlers into `.muse/hooks.json`. Codex and Claude Code retain their current settings contracts.

Return the exact host output schema. Copilot uses `additionalContext` on `sessionStart` and prepends refreshed context to `transformedPrompt` through `modifiedTransformedPrompt` on every user turn. Gemini uses `hookSpecificOutput.additionalContext` on `BeforeAgent` and `SessionStart`. Muse Code uses `hookSpecificOutput.additionalContext` on `UserPromptSubmit` and `SessionStart`.

## Recovery and limits

Persist only the canonical host ID, hashed session key, project root, selected module IDs, selection modes, and relative rule paths. Continue to reread all rule files from current linked sources on every injection. Muse Code `SessionStart` restores after resume and compaction. Copilot refreshes every transformed user prompt and restores on documented session resume; compaction has no context-producing hook. Gemini refreshes every `BeforeAgent` turn and on session resume; its `PreCompress` event cannot inject context and `SessionStart` does not fire on compaction. Document these per-turn recovery limits accurately.

Use conservative per-host context budgets and preserve existing failure behavior. A host adapter must not fall back to cached rule contents when parsing, validation, persistence, or file loading fails. Copilot's current cloud hook runtime has project config discovery, but this adapter invokes the Augx executable by command name and has not been installed or validated in cloud jobs. The supported Copilot claim is limited to local harnesses where `augx` is available on `PATH`.

## Ownership

Use the existing receipt and stable handler hashes for merged settings. Treat Copilot's dedicated JSON file as one owned resource identified by its content hash. Refuse to overwrite an unreceipted file at the Augx-owned path. Remove only unchanged Augx resources and preserve unrelated settings and edits.

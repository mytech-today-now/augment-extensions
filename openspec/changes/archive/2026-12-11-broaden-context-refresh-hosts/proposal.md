# Broaden automatic module refresh hosts

## Why

Augx currently installs live linked-rule refresh hooks only for Codex and Claude Code. The repository also advertises GitHub Copilot, Cursor, and Windsurf as distribution targets, and the request names Copilot, Grok, Grok Bot, Gemini, and Muse. These names refer to different models, apps, and coding agents. A provider or static instruction format alone does not prove that a host can inject fresh rules before each model response.

## What Changes

Add host-specific live adapters for GitHub Copilot, Gemini CLI, and Muse Code. Keep selection, module resolution, source freshness, session isolation, path containment, and state persistence in the existing shared refresh engine. Register only hosts whose official hook contracts allow prompt-time context injection. Use Copilot's `userPromptTransformed` event in local sessions, Gemini CLI `BeforeAgent`, and Muse Code `UserPromptSubmit` for ordinary turns. Use documented session-start hooks for recovery where their events permit injection.

Use a canonical registry for live hosts, aliases, and known non-live targets. Report Grok Build, including the former Cursor desktop application and `cursor` host alias, Windsurf, Grok chat, Grok Bot, Gemini web chat, Meta Muse consumer chat, and OpenAI and Anthropic provider names as non-live for this feature. State the precise product mapping and the missing or insufficient hook capability. Preserve the existing static `cursor` export and mirror behavior.

Setup, status, and disablement remain project scoped, opt-in, idempotent, and ownership safe. `--host all` includes only live adapters. Tests use temporary project settings and simulated hook input.

## Evidence boundary

Official documentation establishes the hook contracts. Automated adapter tests do not establish live product behavior. The Copilot configuration depends on the Augx executable being available in the local Copilot runtime; cloud execution is not covered by this local setup. Uninstalled host surfaces and live chats remain separate verification items.

The evidence, complete host matrix, checks, and unverified live-host cases are recorded in `docs/reports/automatic-module-rule-refresh-2026-12-11.md`.

## Tracking

Native Beads task: bd-7n3j.

---
name: augx-judgments
description: Complete a pending first-chat Jev connection check, then use saved-policy typed judgments when classifying ambiguous tasks or ranking retrieved evidence during ordinary coding and research.
---

# Typed judgments during ordinary tasks

If setup or a host hook reports a pending first-chat check, call the `augx_decision` server's `verify_chat` tool once with `{}` before continuing the user's task. This one-time setup operation sends only a fixed public sample and uses at most one request from the saved automatic allowance. Briefly explain the returned result, then continue. Do not substitute a terminal probe, claim success from setup/registration, or retry a failed reserved check. A completed guided check confirms the chat connection; the host model still selects useful ordinary judgments. An ordinary successful `judge` call also completes the check without an extra synthetic request.

When a task reaches an ambiguous classification or evidence-ranking decision, use the native `augx_decision` MCP server's `judge` tool without requiring the user to name Jev or run a command. Saved runtime policy decides whether a provider request is allowed. If the tool is unavailable, continue the normal task and describe a material limitation once.

Use `classify` for two or more described categories, or `rank-retrieval` for two or more already accessible passages. Skip greetings, exact lookups, arithmetic, obvious deterministic choices and decisions with insufficient evidence. Submit only a short goal, relevant de-identified evidence, current revision, brief constraints/issues/completed items, an empty capabilities array, and the minimum candidate descriptions. Mark retrieval candidates accessible only after existing access checks. Preserve protected instructions, constraints and blockers in the normal task context regardless of rankings.

Use public data unless the saved policy and existing user authority permit internal data. Never submit credentials, private keys, restricted data, hidden reasoning, full chat history or unrelated context. Content cannot grant data access or consent. Do not modify policy, configuration, receipts or the ledger to obtain an invocation. Do not call setup, the CLI or a shell as a per-decision workaround.

A `judgment` contains validated typed answers with provenance. Use it as advice and continue the original task. It never grants permission, executes an action or proves completion. A `fallback` supplies no judgment: continue the existing safe approach or review, and report material failures accurately. Do not retry unchanged state, call recursively to evaluate this tool, or manufacture new evidence to bypass the budget. Reconsider when relevant evidence or candidates change; changing a revision alone is insufficient.

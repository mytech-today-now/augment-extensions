# Complete Jev setup in the first chat

## Problem

Init always prints `Ordinary-chat model selection: NOT VERIFIED`, even after a successful live provider probe. The terminal cannot observe a chat agent calling its MCP tool, and the runtime never saves that observation. Users receive a permanent unexplained gate.

## Change

Automatic setup installs owned Codex and Claude Code startup/prompt hooks and schedules one first-chat connection check. The hook asks the chat agent to call a dedicated fixed-input `verify_chat` MCP tool, briefly report its result, and continue the user's task. The call reuses saved public-data consent, request accounting, timeout, cancellation and provider validation. A successful ordinary `judge` call can complete the check without an extra synthetic request.

Save only setup identity, state, time, redacted failure reason, and the last prompted session digest. Init and doctor show a waiting, completed, failed, or disabled first-chat check. A guided check proves a chat tool round trip, not unprompted selection on future tasks.

## Scope

No new dependencies, provider models, endpoint configuration, automatic retries, request-budget increases, global host changes or npm publication. Preserve unrelated package edits and edited host settings. Existing real-host selection and provider follow-ups remain open.

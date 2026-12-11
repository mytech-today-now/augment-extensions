# Automatic Module Rule Refresh: Host Capability and Verification Report

**Review date:** 2026-12-11
**Scope:** Augx local automatic injection of current linked module rules during ordinary chat turns.

## Outcome

Augx now has live adapters for Codex, Claude Code, the local GitHub Copilot harness, Gemini CLI, and Muse Code. The Copilot adapter uses `userPromptTransformed`, Gemini CLI uses `BeforeAgent`, and Muse Code uses `UserPromptSubmit`. Resume or compaction recovery follows each documented host lifecycle. Gemini CLI and Copilot refresh on the next ordinary prompt after compaction. Muse Code refreshes from `SessionStart` after compaction.

The original integration gap was in the host adapter layer. The shared engine already handled linked-module selection, pinned version checks, current local file reads, path containment, prompt continuation, and session state, but its live host type and setup path only covered Codex and Claude Code. Static exports and mirrors do not provide per-turn injection.

## Host capability matrix

| Canonical ID | Aliases and product mapping | Official lifecycle evidence | Augx classification | Setup and trust | Real chat check |
|---|---|---|---|---|---|
| `codex` | OpenAI Codex | `UserPromptSubmit` and `SessionStart` hook outputs accept additional context. [Codex hooks](https://learn.chatgpt.com/docs/hooks) | Live | Opt-in project `.codex/hooks.json`; review and trust project configuration. | NOT RUN |
| `claude-code` | `claude`; Anthropic Claude Code | `UserPromptSubmit` accepts `hookSpecificOutput.additionalContext`; session hooks support context output. [Claude Code hooks](https://code.claude.com/docs/en/hooks) | Live | Opt-in project `.claude/settings.json`; review and approve project settings when prompted. | NOT RUN |
| `github-copilot` | `copilot`, `co-pilot`, `copilot-cli`; local VS Code, Copilot app, and Copilot CLI Copilot session target | `userPromptTransformed` can replace model-facing prompt text; `sessionStart` can add context. The shared Copilot target is documented by [VS Code](https://code.visualstudio.com/docs/agent-customization/hooks) and [GitHub](https://docs.github.com/en/copilot/reference/hooks-reference). | Live for local Copilot sessions | Opt-in `.github/hooks/augx-context-refresh.json`; trusted workspace, `chat.useHooks` enabled, and no blocking enterprise policy. The Augx executable must be on `PATH`. The event exists in cloud hooks, but this local setup does not provision the executable there. | NOT RUN |
| `gemini-cli` | `gemini`; Google Gemini CLI | `BeforeAgent` accepts `hookSpecificOutput.additionalContext`; `SessionStart` supports resume. `PreCompress` cannot inject context, and `SessionStart` does not run on compaction. [Gemini CLI hooks](https://github.com/google-gemini/gemini-cli/blob/main/docs/hooks/reference.md) | Live | Opt-in `.gemini/settings.json`; review the project hook and approve it if Gemini CLI requests trust. | NOT RUN |
| `muse-code` | `muse`; Muse Code developer host | `UserPromptSubmit` and `SessionStart` accept additional context. `SessionStart.source` includes `compact`; project hooks require a trusted folder and hook stdout is limited to 16 KiB. [Hook events](https://meta-models.github.io/muse-code-sdk/1.4/guides/plugins/reference/hook-events/) and [hook setup](https://meta-models.github.io/muse-code-sdk/1.4/guides/extend/hooks/) | Live | Opt-in `.muse/hooks.json`; trust the project folder. The adapter limits context to 1,800 characters. | NOT RUN |
| `augment-code` | `augment`; Augment Code | No documented per-turn project hook was verified for this Augx feature. The repository integration is the native `.augment/` rule surface. | Static-only | Use native linked rules; no live hook setup. | NOT RUN |
| `windsurf` | `cascade`; Windsurf Cascade | The official `pre_user_prompt` hook documentation describes prompt observation and blocking. The former documentation URL now redirects to Devin Local docs. [Windsurf hook page](https://docs.windsurf.com/de/windsurf/cascade/hooks) | Static-only | Augx static export or mirror. No live setup. | NOT RUN |
| `grok-build` | `cursor`; Cursor desktop was renamed Grok Build | `sessionStart` can add initial context, but it is fire-and-forget. `beforeSubmitPrompt` only allows or blocks, and `preCompact` is observational. [Grok Build hooks](https://docs.grok.com/build/agents-window/hooks), [Cursor hook examples](https://github.com/cursor/cookbook/blob/main/hooks/README.md), and [product rename notice](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) | Unsupported for per-turn refresh | Grok Build project hooks use trusted `.cursor/hooks.json`; Augx retains the `cursor` static export and mirror targets. No live Augx hook is installed. | NOT RUN |
| `grok` | `xai`, `x-ai`; Grok model and hosted chat | A model or hosted chat name does not identify a local project hook lifecycle. No supported local per-turn injection contract was verified. | Unsupported | No Augx live setup. | NOT RUN |
| `grok-bot` | `grokbot`; Grok Bot enterprise and consumer agent | Enterprise inference hooks send signed prompt frames to an external security endpoint and accept allow or deny verdicts. That documented response contract does not add project rules to model input. This last point is an inference from the published verdict contract. [Grok Bot inference hooks](https://docs.grok.com/grok-bot/inference-hooks) | Unsupported | Requires an external enterprise policy endpoint, outside Augx project-local setup. | NOT RUN |
| `gemini-web` | `gemini-chat`; hosted Gemini web chat | The verified project lifecycle applies to Gemini CLI. No local project hook contract was verified for hosted web chat. | Unsupported | No Augx live setup. | NOT RUN |
| `muse-chat` | `meta-muse`; Muse consumer chat | The implemented `muse` alias means Muse Code because it has documented developer hooks. Consumer chat is a separate surface; no local project hook contract was verified. | Unsupported | No Augx live setup. | NOT RUN |
| `openai-provider` | `openai`, `openai-api`; model or API provider | Provider APIs are not interactive project hook hosts. Codex is the supported OpenAI-owned host. | Unsupported as a provider ID | Use the `codex` host adapter where applicable. | NOT RUN |
| `anthropic-provider` | `anthropic`, `anthropic-api`; model or API provider | Provider APIs are not interactive project hook hosts. Claude Code is the supported Anthropic-owned host. | Unsupported as a provider ID | Use the `claude-code` host adapter where applicable. | NOT RUN |

The repository's `cursor` target remains a static distribution format. For host status and setup, `cursor` is an alias of the current Grok Build application. This keeps product classification separate from an output path name.

## Design and safety

Each live adapter maps its native event and output schema to the shared current-source resolver. Hooks do not fetch modules or change version pins. Complete selected rule files are reread locally on each injection. A file that cannot be validated, read, or fit within the host budget is omitted with a diagnostic; stale cached rule content is never substituted. Exact rule paths remain contained within linked module roots.

Session recovery state contains the host, project root, a hashed session key, canonical module IDs, selection mode, and relative rule paths. It excludes prompts, transcripts, and rule bytes. Copilot's transformed prompt is bounded below its documented 10 MiB hook output limit. Muse output is capped at 1,800 context characters to remain below the documented 16 KiB serialized stdout limit. Absolute source paths are not included in injected metadata or diagnostics.

Host setup is opt-in, project scoped, and idempotent. Merged settings keep unrelated values. Augx records ownership hashes and removes only unchanged resources. Copilot uses a dedicated file and refuses to overwrite an unowned or edited file. `--host all` covers only the five live adapters. Status lists known static-only, unsupported, and unknown IDs separately.

## Verification matrix

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|
| Ordinary turns inject only relevant current files for each live host | Isolated adapter fixtures | Positive prompt selection; unrelated linked module excluded | Native output schema includes current selected rule content only | Automated tests: PASS |
| Continuation and supported session recovery | Isolated adapter fixtures | Resume after source edit; compacted summary omits module name | Current bytes return from saved canonical IDs and relative paths | Automated tests: PASS |
| Gemini CLI compaction contract | Official source review and fixture | `PreCompress` cannot inject; next `BeforeAgent` refreshes | No same-turn compaction claim; next prompt is recovery path | Source review: PASS; fixture: PASS |
| Muse Code compaction recovery and stdout cap | Isolated adapter fixtures | `SessionStart` with `source: compact`; control-character content | Current rules return and serialized output stays below 16 KiB | Automated tests: PASS |
| Setup ownership and preservation | Temporary host settings | Repeated setup, unrelated config, hand-edited handler, unowned Copilot file | No duplicates; unrelated settings and hand edits survive disable | Automated tests: PASS |
| Alias and support classification | Registry and CLI unit fixtures | Copilot, Gemini, Muse, Cursor/Grok Build, unsupported and unknown names | Canonical IDs and support states are explicit; `all` excludes non-live IDs | Automated tests: PASS |
| Path containment, pinned versions, stale files, state isolation, and persistence failures | Existing shared-engine fixtures | Invalid, missing, unreadable, changed, or oversized sources | No stale rule bytes; no path escape or cross-session state reuse | Automated tests: PASS |
| TypeScript, lint, build, and OpenSpec structure | Repository checks | Current worktree | All required local gates pass | See check results below |
| Actual host application lifecycle and live model response | Manual host sessions | Real chat, resume, and compaction on installed products | Host confirms hook execution and model receives expected current rules | NOT RUN: host applications and live sessions were not exercised |
| Copilot cloud runtime | Cloud agent job | Execute the checked-in command in a cloud job | Augx CLI availability and hook execution are confirmed | NOT RUN: the adapter is limited to local harnesses |

## Commands and results

- `npm run test:vitest -- tests/automatic-module-context.test.ts tests/decision-chat.test.ts`: PASS, 137 passed and 1 skipped across both suites.
- `npm run lint`: PASS.
- `npx tsc --noEmit -p cli/tsconfig.json`: PASS.
- `npm run typecheck`: NOT AVAILABLE. `package.json` has no `typecheck` script; the direct TypeScript no-emit command above passed.
- `npm run build`: PASS.
- `npx openspec validate broaden-context-refresh-hosts --strict --type change --no-interactive`: PASS before archival.
- `npx openspec validate automatic-module-context --strict --type spec --no-interactive`: PASS after archival.
- `npx openspec validate 2026-12-11-broaden-context-refresh-hosts --strict --type change --no-interactive`: NOT APPLICABLE after archival. The validator reports no active delta because archival merged the delta into the active spec. The active spec validation passed.
- OpenSpec archival completed as `2026-12-11-broaden-context-refresh-hosts`. The archive command's required proposal-heading warning was corrected in the archived proposal.
- `node cli/dist/cli.js context setup --help`: PASS; the help lists supported live host aliases.
- Compiled CLI smoke in a disposable project: `context setup --host all`, `context status --host all`, `context refresh --host gemini-cli --event BeforeAgent`, and `context disable --host all`: PASS. Five live hosts configured and removed, 14 canonical statuses reported, linked TypeScript guidance refreshed, and unrelated Gemini and Muse settings preserved.
- `npm run test:vitest`: FAIL, 10 test files and 13 tests failed, 1,436 passed and 1 skipped. `tests/export-e2e.test.ts` expects package version `3.9.0` while the current package is `3.10.1`. Three upgrade tests expect source version `1.0.0` but find `1.1.0`. Other failures were in C++ and C# mirror unlink containment, a GUI write-denial fixture, Beads sync, coordination persistence, SQL and C# timeouts, and one decision-layer timeout. The `decision-chat` suite passed when rerun alone. No failures occurred in the focused automatic context suite.

A simulated hook fixture verifies Augx input and output handling, not a live host chat.

## Remaining limits

- Live chat, host trust prompts, provider response behavior, and real compaction or resume events were NOT RUN.
- Copilot cloud hooks were NOT RUN. The local setup calls `augx` by command name and does not provision that executable into a cloud job.
- Grok Bot capability is an inference from its official external-verdict response contract. It remains unsupported because the contract does not document adding content to model input.
- Windsurf's current English documentation path redirects to Devin Local documentation. Augx keeps static export and mirror support and does not claim a verified live Windsurf hook.
- `muse` is mapped to Muse Code, the developer host with documented project hooks. The separate consumer chat surface is unsupported.

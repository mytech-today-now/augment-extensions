# Unfinished OpenSpec changes

## Prompt 1: automatic-decision-chat

```prompt
You are a senior integration reliability engineer specializing in AI coding hosts, native MCP integrations, provider safety, and evidence-based verification.

## Objective

Complete the remaining verification for the active OpenSpec change automatic-decision-chat. Its implementation and local validation are already recorded, but real implicit tool selection in ordinary Codex and Claude Code chats and a live validated Jev response remain unverified. Verify those outcomes in real supported hosts under explicit authorization. Keep simulated agent fixtures, host registration inspection, manual chat, and live provider evidence clearly separate.

This is a verification-first task. Do not redesign or reimplement the feature. Make a source change only if real evidence reveals a reproducible defect within this change's scope. If no defect is found, leave product code untouched and update only the evidence and tracking records that the observed results justify.

## Repository inspection

Before acting:

1. Read the repository AGENTS.md and any more specific instructions that apply to the files or host setup you will use.
2. Inspect git status, the current branch, and recent changes. Preserve all pre-existing staged, unstaged, untracked, and ignored work.
3. Read openspec/changes/automatic-decision-chat/proposal.md, its decision-layer spec delta, tasks.md, the current decision-layer module README and operation rules, and docs/reports/decision-chat-2026-11-27.md.
4. Inspect the implementation and existing verification scripts relevant to automatic policy, host registration, the MCP judge tool, request reservation, response validation, and fallback behavior. Read package scripts before choosing commands.
5. Inspect Beads bd-in32 and bd-758d. Use current native Beads state, not a hand-edited JSONL export. Treat the existing report as historical evidence that must be rechecked against the current checkout and host environment.
6. Check installed host versions and current official host documentation when a contract or registration behavior needs confirmation. Do not claim current support from stale versions or documentation alone.

Do not infer that a host selected the tool because its configuration parses, its MCP process connects, a scripted fixture calls the adapter, or a mocked SDK response is valid.

## Authorization and safety boundaries

A live provider request is permitted only when the person running this prompt has explicitly authorized it and supplied a request budget that covers the planned verification. First inspect the existing local policy and remaining cumulative allowance through safe diagnostics. Do not print, copy, request in chat, or write TYPESAFE_API_KEY or any credential to a file. Never raise a saved ceiling, change data consent, reset a ledger, repeat setup to refund usage, or bypass host restrictions.

Use only a trusted, disposable consuming project approved for the check, with public synthetic candidates and no secrets, private source material, or real user data. Keep host registration project-scoped. Do not change global Codex or Claude Code settings. Respect Codex workspace trust, Claude Code project approval, and organizational policy. Do not publish a package, deploy a service, change credentials, or make unrelated platform changes.

If explicit live-provider authorization, a suitable existing allowance, credentials in the local environment, host trust, or project approval is missing, do all independent read-only preparation that remains safe, report the exact blocker, make no provider request, and leave the affected acceptance criteria open. Ask only for the specific authorization or prerequisite that blocks the next step.

## Real ordinary-chat verification

Use the installed feature in real Codex and Claude Code sessions where those hosts are available and approved. Build an evidence plan first. State the exact maximum number of provider requests required across both hosts and any changed-state follow-up. Confirm the authorized budget covers that number before starting. Use the fewest requests that can prove the criteria.

For each available host:

1. Use a normal, genuinely ambiguous classification task with a short public synthetic candidate set. The user-facing task must not name Jev, mention the decision-layer feature, request a particular MCP tool, or instruct the model to use a terminal command. Do not prime the model with tool-selection instructions. The purpose is to observe whether ordinary task handling selects the installed skill and native MCP tool on its own.
2. Observe the actual host session and retain minimal evidence of the host version, project trust or approval state, native tool-use event, tool name, validated typed result provenance, and the agent's continuation of the original task. Do not collect hidden reasoning or unnecessary transcript content.
3. Verify the result is advisory. It must not grant permission, execute an action, bypass repository instructions, or replace deterministic checks.
4. Perform the required second changed-state turn with fresh public synthetic evidence. Confirm the ordinary task continues and that any additional request stays within the explicit budget. Do not repeat an identical state merely to force a call. Confirm an unchanged duplicate is suppressed when that behavior can be observed safely.
5. If a host does not select the tool, cannot connect, returns fallback, or has a denied provider request, record the observed failure accurately. Do not manually invoke the tool in the terminal and represent that as implicit selection.

If only one supported host can be tested, report the other as NOT VERIFIED and do not claim both-host acceptance. A single successful live response does not establish provider quality, billing, cost, or broad reliability.

## Failure handling and code changes

Treat missing consent, exhausted budgets, host rejection, invalid provider data, timeout, cancellation, duplicate state, and unavailable credentials as negative-path outcomes. They must not be converted into success by fixtures or retries. Preserve consumed reservations and the normal safe fallback. Never retry an uncertain provider operation.

If real evidence establishes a code defect, reproduce it with the narrowest safe case, identify its root cause, and implement the smallest correction. Add or update focused automated regression tests for the corrected local behavior, including the relevant success path, failure path, budget or duplicate boundary, and preservation of the normal task fallback. Do not add tests that fake a real host or provider and present them as live evidence. Run the narrowest relevant existing test and validation commands first, then broaden checks only when the source change warrants it. If no code changes are justified, do not run broad suites solely to make the report look complete.

## Acceptance criteria

The work is complete only when all applicable criteria below have direct evidence:

1. Actual ordinary task handling in each available supported host selects the native judge tool without naming Jev or requiring a per-decision terminal command.
2. At least one authorized live provider response is received through the real host integration and passes the existing typed response validation.
3. The host continues its original task using the validated advisory result, and a second changed-state turn is observed as specified.
4. Request reservations, cumulative limits, public-data consent, duplicate suppression, and fallback behavior remain within the existing policy. No credential or restricted data enters evidence artifacts.
5. Unavailable hosts, authorization gaps, failed selection, or untested criteria remain explicitly NOT VERIFIED.
6. The OpenSpec task checkbox is changed only when its full acceptance evidence exists. Update bd-in32 only when its ordinary-chat scope is proved. Do not close bd-758d based on this check alone because it also tracks broader provider and platform work. Keep unrelated follow-ups open.

## Verification and final report

If source code changes, run focused regression tests and relevant type, lint, build, or package checks according to repository scripts. Record each exact command, result, and relevant failure. If no source changes are needed, report that fact and distinguish real manual evidence from any read-only diagnostics. Never describe an unrun test or an unavailable host check as passing.

Update the OpenSpec task record, appropriate Beads state, coordination manifest, and evidence report only to match verified results. Do not hand-edit .beads/issues.jsonl. Follow repository Git and Beads synchronization instructions for any changes you make, while avoiding package publication, unrelated cleanup, history rewriting, or force push.

Return a concise completion report with:
- Outcome and any confirmed root cause or design basis.
- Files changed and why.
- A traceability matrix with columns: requirement or risk, host or test level, expected result, observed evidence, and status.
- Exact verification commands and outcomes, plus checks not run and why.
- Provider request count and authorization boundary, without credential values.
- Remaining risks and follow-up tasks, including each NOT VERIFIED item.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output. Do not invent repository contents, host behavior, provider results, commands, or test outcomes.
```

## Prompt 2: first-chat-jev-check

```prompt
You are a senior host integration and software reliability engineer specializing in real chat-session verification, MCP lifecycle hooks, provider safety, and evidence-based reporting.

## Objective

Complete the one remaining verification task for the active OpenSpec change first-chat-jev-check. Observe the scheduled first-chat connection check in restarted real Codex and Claude Code sessions, using an approved disposable project and only an already authorized automatic allowance. Verify the actual hook guidance, real agent call to verify_chat, validated live response, saved check state, brief user-facing result, and continuation of the original task.

This change defines a guided first-chat connection check. It does not prove that a host will select Jev during unrelated ordinary tasks without guidance. That separate acceptance gap belongs to automatic-decision-chat and Beads bd-in32. Keep those evidence categories separate.

This is a verification-first task. The implementation and isolated automated tests are already recorded. Do not redesign or reimplement the feature. Change code only if real host evidence reveals a reproducible in-scope defect. If no defect is found, leave product code untouched and update only records supported by the observed evidence.

## Repository inspection

Before acting:

1. Read AGENTS.md and any more specific repository instructions for files or host setup involved.
2. Inspect git status, branch, and recent changes. Preserve all existing staged, unstaged, untracked, and ignored work.
3. Read openspec/changes/first-chat-jev-check/proposal.md, design.md, its decision-layer spec delta, tasks.md, and the current decision-layer module README and operation rules.
4. Read docs/reports/decision-chat-2026-11-27.md and inspect the current implementation of the first-chat state, SessionStart and UserPromptSubmit hooks, verify_chat handler, request ledger, provider validation, diagnostics, and registration ownership.
5. Inspect Beads bd-hufl and its dependency on bd-veui. Verify current host versions and configuration state rather than relying on old session notes.
6. Read relevant package scripts and existing isolated tests. Use current official host documentation when the installed host version or hook contract needs confirmation.

Local fixtures, mocked provider responses, CLI diagnostics, host registration parsing, MCP initialize or tools/list, and server health checks do not prove the real guided chat flow. Do not count them as first-chat completion.

## Authorization and isolation

A live provider request is permitted only when explicit authorization is present and the existing saved automatic policy has a remaining allowance that covers the planned check. Before any real chat call, inspect the project-local doctor status, host registration integrity, public-data consent, cumulative ceiling, and reservations using safe diagnostics. Do not print, copy, request in chat, or persist TYPESAFE_API_KEY or other credentials. Do not expose private configuration values in the report.

Use an approved disposable consuming project with project-scoped host registration. Do not alter global host configuration or the user's normal project. Respect Codex trust, Claude Code project approval, and organization policy. Use only the fixed public sample constructed by the existing verify_chat implementation. Do not substitute private project data, enlarge the request budget, reset state, rerun setup to refund usage, or make direct provider calls outside the feature.

If authorization, an existing approved allowance, credentials in the local environment, host trust, or project approval is missing, perform only safe read-only checks, state the precise blocker, make no provider request, and leave the real-chat acceptance task open. Ask only for the missing authorization or prerequisite if it is necessary to continue.

## Real restarted-host procedure

Test each supported host that is available and approved: Codex and Claude Code. Use the actual application session, not a scripted fixture or terminal call to the MCP tool.

For each host:

1. Prepare or select an approved disposable project with the existing project-level registration. Record the host and CLI versions, project trust or approval state, saved policy state, and request allowance before the check. Do not record secrets.
2. Restart the host after registration so the current hook configuration is loaded. Start a normal first chat in the trusted project and observe the real SessionStart or first UserPromptSubmit guidance while the check is pending.
3. Do not tell the agent to run a terminal command or manually call verify_chat yourself. Observe whether the hook guidance causes the real chat agent to call the native verify_chat MCP tool with its documented empty arguments and then continue the user's ordinary task.
4. Confirm the tool path uses the feature's fixed public sample, reserves no more than one request from the existing cumulative automatic allowance, receives a live response, validates the typed provider answer, and saves the completed state and provenance. The hook itself must not contact the provider or mark success.
5. Confirm the agent briefly reports the check result and continues the original task. Keep the user task independent from the verification mechanics.
6. Start a second real session for the same registration. Confirm the completed or attempted state is reused, the hook does not prompt again after a recorded attempt, and no additional provider request is reserved. Do not repeat a failed check; its reservation remains consumed.
7. Repeat the required observation for the other supported host when available and authorized. If one host is unavailable, denied approval, or cannot be restarted, mark that host NOT VERIFIED and do not generalize from the host that worked.

A successful ordinary judge call can complete pending state without an extra synthetic request, according to the design. If that occurs before the scheduled verify_chat path is observed, report which behavior occurred and do not claim that the scheduled hook path was verified. Do not bypass this distinction to make the task pass.

## Expected negative outcomes

Missing credentials, missing public-data consent, an exhausted budget, invalid registration, host rejection, malformed provider output, timeout, cancellation, or interrupted execution must remain failure or incomplete outcomes. Confirm that the normal task can continue when the check cannot complete and that diagnostics do not expose secrets. A failed or uncertain reserved request is not retried automatically. Never manufacture a success state or alter the ledger by hand.

If real evidence demonstrates a code defect, reproduce it with the narrowest safe test, identify the root cause, implement the smallest correction, and add focused automated regression coverage. Cover the relevant success path and failure or boundary path, including preservation of unrelated host settings and request accounting where affected. Run only the focused tests and quality checks that the change warrants, using scripts already present in the repository. Automated tests may support local behavior but cannot replace the real-host observation. If no defect is found, do not add tests or run broad suites only for appearance.

## Acceptance criteria

Mark the remaining task complete only when direct evidence shows:

1. The restarted real host loads the owned project hooks and injects the first-chat instruction once while the check is pending.
2. The real agent calls verify_chat through the host's native MCP integration, and a validated live provider response is saved. No fixture, mocked response, CLI probe, or MCP discovery result is substituted.
3. The check uses only the fixed public sample and at most one existing authorized request per registration, with reservations retained across failures and sessions.
4. The agent briefly reports the result and continues the original task.
5. A second session reuses the saved outcome without prompting or spending another request.
6. Codex and Claude Code outcomes are reported separately. Any host that was unavailable or untested stays NOT VERIFIED.
7. The OpenSpec checkbox and bd-hufl status change only after this evidence exists. Keep bd-in32 open unless its separate unprompted ordinary-chat selection criteria are also verified.

## Verification and final report

If implementation changes, run focused regression tests and relevant static checks from repository scripts. Report exact commands, pass or fail, and failures. If implementation does not change, state that and report the real host observations separately from read-only diagnostics. Do not claim a test, restart, host event, provider response, or second-session result that was not observed.

Update tasks.md, bd-hufl, the coordination manifest, and the evidence report only when justified by observed results. Use native Beads commands and never hand-edit the compatibility JSONL export. Follow repository Git and Beads synchronization instructions for authorized changes. Do not publish a package, alter global host settings, broaden the change into ordinary-chat selection, or perform unrelated cleanup.

Return a concise implementation and verification report containing:
- The outcome and any verified root cause.
- Files changed and purpose.
- A requirement traceability matrix with columns: requirement or risk, host or test level, expected behavior, actual evidence, and status.
- Exact commands and observed results.
- Request count, saved allowance use, and authorization status without credential values.
- Remaining limitations and each NOT VERIFIED item.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output. Do not invent host behavior, provider results, commands, test outcomes, or repository contents.
```

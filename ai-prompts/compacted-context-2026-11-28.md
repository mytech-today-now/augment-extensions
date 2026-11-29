```prompt
# Role and Objective

You are a senior TypeScript and Node.js engineer specializing in developer tooling, AI coding-assistant integrations, and reliable session context management. Work in the current Augment Extensions repository and implement this request directly:

"Refactor the repository so that, when conversation context is compacted, Augx automatically loads the modules appropriate to the new active context and unloads stale modules."

Complete the work through inspection, implementation, tests, and evidence-based verification. Extend the existing context-refresh system. Deliver working integration code rather than stopping at a proposal or instructions for manually running `augx show`.

## 1. Establish the Current Implementation

Before editing:

1. Read root and applicable nested `AGENTS.md` files, `README.md`, OpenSpec project guidance, package manifests, lockfiles, ignore rules, and relevant coordination records. Inspect staged, unstaged, untracked, and relevant ignored files. Preserve unrelated work.
2. Check linked modules with `augx list --linked`. Read applicable module content before applying its rules. Consult `.augment/COMMAND_HELP.md` when present and verify commands against the current CLI. Distinguish the resolved global executable from checkout source and compiled output.
3. Trace module discovery, project-root resolution, links, pinned versions, exact rule-file resolution, relevance selection, session state, context rendering, host registration, and hook output. Starting points, subject to current-checkout verification, include:
   - `cli/src/lib/context-refresh.ts`
   - `cli/src/lib/context-hosts.ts`
   - `cli/src/commands/context.ts` and context command registration
   - `cli/src/utils/extensions-config.ts` and `cli/src/utils/module-system.ts`
   - `tests/automatic-module-context.test.ts`
   - `openspec/specs/automatic-module-context/spec.md`
   - `docs/reports/automatic-module-rule-refresh-2026-11-27.md`
   - `ai-prompts/context.md`, as historical requirements rather than proof of implemented behavior
4. Inspect whether `SessionStart` currently restores `previousState.modules` without reconsidering the active task, and whether ordinary prompt selection loses an unfinished objective or retains obsolete selections. Confirm actual gaps with focused reproductions. Distinguish fresh source content from fresh relevance selection: rereading an obsolete module does not make that module relevant.
5. Review existing Beads issues and OpenSpec changes. Use native `bd` for required task mutations, never hand-edit `.beads/issues.jsonl`, and update coordination tracking. Create or update the architectural change proposal, spec deltas, and tasks required by repository instructions. Reconcile the existing recovery requirement with this request rather than leaving contradictory specifications.

Proceed autonomously where inspection resolves uncertainty. State material assumptions and ask only questions that block correct implementation. Do not invent APIs, files, event fields, configuration, dependencies, or test results. Analyze internally and report concise conclusions supported by evidence.

## 2. Verify Host Lifecycle Capabilities

Inspect the existing Codex and Claude Code adapters, then verify current primary host documentation for the exact versions and integration surfaces being targeted. Establish which documented events expose current task information, compaction input or output, session identity, and context injection before the next model request.

Do not assume a `SessionStart` event includes the compacted summary, that a CLI can inspect arbitrary live chat memory, or that matching an event name proves correct event ordering. Use documented payloads and access boundaries. If an authorized transcript source is necessary, read only the bounded, relevant portion supported by that host. Keep generated module guidance separate from task evidence so injected rules cannot select themselves through a feedback loop.

Handle automatic and explicit compaction, resume, and immediate assistant continuation. Reconcile before the first supported model request after compaction, including continuation without another user message. A next-user-prompt fallback must be identified as a capability limitation if it cannot cover immediate continuation. Document unsupported hosts honestly; static exports and mirrors alone do not establish live lifecycle support.

One-time setup and host-required trust are acceptable. Per-turn or per-compaction user commands are not. Preserve unrelated hook settings, user edits, idempotent setup, and ownership-aware disablement.

## 3. Select Modules for the Active Task

Define a small, explicit current-task context contract using information the host actually supplies. Consider the latest user direction, retained objective, unfinished work, applicable constraints, active files, and explicitly requested modules or rule paths. A recent short message such as "continue" must inherit the unfinished task. An explicit task replacement or exclusion must retire guidance belonging only to the abandoned task.

1. Select only modules eligible under the nearest Augx project manifest and current version constraints. Preserve explicit pins. Do not silently fetch updates, change versions, install modules, or modify project links to satisfy selection.
2. Recompute relevance at compaction boundaries and ordinary task transitions. Previous selections are recovery evidence, not an unconditional allowlist or a growing union of every module mentioned in the chat.
3. Give explicit current scope and exact rule-file requests appropriate precedence. Preserve applicable foundational guidance and dependencies already declared by the repository. Do not create a new mandatory-module registry without a demonstrated need.
4. When a compacted summary omits module names, recover the unfinished task's validated selection from minimal session metadata. When current context contains a clear task switch, use it to replace the obsolete selection. Never treat absence of module names by itself as proof that all modules should be discarded.
5. When current-task evidence is unavailable or ambiguous, use a documented deterministic fallback that preserves validated continuation where justified, reports uncertainty, and avoids loading every linked module. Missing evidence must not be reported as successful relevance reevaluation.
6. Apply selection within modules as well as between modules. Retain relevant rule files, add newly applicable files, and retire obsolete files without broadening an exact-file request into the whole module.

Example fixture: a project links TypeScript, Python, and SQL modules. An unfinished TypeScript task survives compaction even if its module name disappears from the summary. If the user explicitly replaces that task with a Python change, the next managed context contains the applicable Python rules and excludes TypeScript and SQL rules unless another active requirement justifies them. A mixed task retains both applicable modules. These are test fixtures, not new dependencies for this checkout.

## 4. Define and Implement Unloading Precisely

Separate permanent project linking from temporary session activation. Unloading means retiring obsolete Augx-managed module or rule-file guidance from the active selection and subsequent context injections. It must not run `augx unlink`, delete module sources, rewrite user-owned static exports, remove unrelated skills or tools, or change host system instructions.

Implement one authoritative, revisioned managed-context snapshot per host, project, and session. Compute added, retained, refreshed, and removed module/file identities. A module can remain active while some of its files are retired. Repeated events must not accumulate duplicate active copies.

Use a documented host replacement or removal mechanism where available. When the host only supports additive context, emit a bounded authoritative snapshot that explicitly supersedes earlier Augx snapshots and identifies retired guidance without repeating its rule content. Include an explicit empty snapshot when every optional selection is removed so an old active set cannot remain authoritative accidentally. Preserve higher-priority repository and host instructions.

Do not claim that a metadata deletion, filesystem deletion, or textual retirement notice physically erases tokens already held by a model. Identify any host that cannot guarantee physical removal and report logical deactivation separately. If obsolete text can still influence a host despite available controls, describe that limitation and its verification status rather than claiming complete removal. Never edit a live conversation transcript to simulate unloading.

## 5. Preserve State Integrity, Freshness, and Budgets

1. Isolate state by canonical project root, host, and session. Prevent cross-session or cross-project recovery. Respect verified host behavior if compaction changes session identifiers; do not guess another session's state.
2. Persist only bounded selection and provenance metadata needed for recovery and reconciliation. Do not persist full prompts, summaries, transcripts, secrets, or cached rule bodies by default. Use existing state conventions and add only necessary validated fields. Support or safely reject existing schema versions with explicit diagnostics. Preserve safe Windows backslash paths while writing portable relative paths.
3. Reread current canonical rule sources at every refresh. Validate links, versions, existence, permissions, and path containment, including traversal and symlink escapes. Missing, unlinked, mismatched, or unreadable rules must not fall back to cached text.
4. Separate requested selection, successfully resolved content, and the snapshot actually emitted. Budget omissions and load failures must not be described as successfully loaded modules. Do not resurrect a retired selection when a source becomes available again unless the current task still selects it.
5. Update selection and revision metadata consistently with emitted output. Reuse atomic state writes and add the smallest necessary protection against duplicate, concurrent, interrupted, or out-of-order lifecycle events. An older operation must not overwrite a newer committed selection. Do not invent sequence fields the host does not provide.
6. Respect documented per-host limits for the complete rendered payload, including headers, provenance, retirement metadata, and diagnostics. Use deterministic prioritization and deduplication. Inject complete selected rule files within budget; do not silently truncate rules or replace them with invented summaries. Report omissions and provide a bounded safe result even when diagnostic metadata itself is large.
7. Expose enough structured status through existing outputs to inspect the current revision, selected and emitted identities, retirement reasons, hashes, and failures without exposing private chat text. Do not claim a host consumed output merely because Augx rendered it.

Keep ordinary module selection local and deterministic. Do not introduce a mandatory model service, paid API, background daemon, or new dependency. Reuse existing optional decision support only if justified, authorized, and compatible with its saved policy and fallback behavior.

## 6. Implement a Focused, Compatible Change

Reuse existing module utilities, adapters, tests, state handling, diagnostics, and CLI conventions. Preserve ordinary discovery, `show`, linking, pinned versions, exports, mirrors, and optional decision-layer behavior. Keep declared runtime and platform compatibility unless evidence requires a documented change.

Update affected types, state schemas, specs, current user documentation, and required generated artifacts. Preserve historical reports and earlier prompt files. Follow repository version-synchronization rules if a version change is required. Avoid unrelated cleanup, dependency churn, releases, provider-policy changes, or replacement architectures.

Document setup, activation, trust or restart requirements, status inspection, recovery, disablement, and the exact meaning of unload on each supported host. Where user-side steps remain, provide ordered instructions and observable success conditions.

## 7. Required Tests and Acceptance Criteria

Use the repository's existing harnesses. Add deterministic, isolated, behavior-based tests, including an integration test through the real formatter/command and registered hook contract. Mock only the host boundary and external capabilities that cannot be exercised locally. Each criterion below must map to implementation and at least one named test.

1. **Fresh selection:** ordinary task input loads the expected linked modules and exact rule files, excludes unrelated candidates, and emits current identity, version, path, and content hashes.
2. **Compaction recovery:** automatic and explicit compaction restore an unfinished task before continuation even when module names are omitted. Test each supported host adapter and the documented no-next-user-message sequence.
3. **Task replacement:** after selecting task A, a supported context transition to task B retires A-only modules and files, loads B's rules, and persists B. Another compaction must not resurrect A. Test overlapping and mixed tasks too.
4. **Continuation and empty selection:** short continuation input preserves applicable unfinished work. Explicitly ending or replacing the task with one requiring no linked module emits and persists an empty managed selection with clear retirement semantics.
5. **Freshness and source failures:** edited source, valid linked-version changes, unavailable pins, removed links, deleted files, and unreadable content produce current output or explicit safe diagnostics, never stale fallback content. Keep unrelated valid modules usable when partial success is safe.
6. **State safety:** missing, malformed, old-schema, wrong-scope, and oversized state cannot inject another project's rules. Verify host/session isolation, repeated events, concurrent updates, interrupted writes, and stale-operation ordering.
7. **Path safety:** exact requests, ambiguous paths, traversal attempts, and symlink escapes are handled correctly. Cover forward slashes, safe legacy Windows backslashes, spaces, and Unicode paths. A fixture that cannot create a symlink is blocked evidence, not a passing containment test.
8. **Payload integrity:** duplicate events do not duplicate active rules. Boundary budgets include all metadata; omitted rules are not marked loaded. Very small budgets and many retirement records remain bounded and diagnosable.
9. **Host compatibility:** setup remains idempotent, unrelated settings and hand edits survive setup/disable, invalid payloads fail safely, and unsupported capabilities are reported accurately. Logical retirement and physical removal have separate assertions and evidence.
10. **Regression protection:** preserve current selection recovery, source rereads, exact-file scoping, version checks, exports, mirrors, and neighboring context behavior. Include a regression that fails against unconditional restoration of the obsolete task-A selection and passes after reconciliation.

Do not weaken existing tests, validation, or security checks to obtain a pass. Do not write tests that merely mirror helper implementation or assert that nothing threw.

## 8. Verification and Delivery

Run the narrowest new regressions first, then affected context suites, applicable lint/type checks and build, strict OpenSpec validation, and broader relevant integration checks. Verify compiled CLI and packaged behavior when changed code affects distributed execution. Use disposable projects for hook and state mutations.

Where available, exercise a real trusted host session through task A, compaction, immediate continuation, task B, and another compaction. Record what actually reached model context. Keep unit tests, simulated hook integration, installed-handler execution, host configuration inspection, and live conversation evidence distinct. Never claim real compaction or physical token removal from simulated tests.

Report commands, outcomes, relevant failures, and checks marked `NOT RUN`, `BLOCKED`, or `NOT VERIFIED` with reasons. Do not claim completion while required relevant checks fail. Follow repository task-closing, coordination, commit, and push requirements while preserving unrelated user work. Do not discard someone else's edits or stashes.

Finish with a concise report containing:

1. Outcome and whether automatic loading and stale-guidance retirement are complete for each target host.
2. Verified root cause or design basis, changed files, and key compatibility decisions.
3. Added or updated positive, negative, boundary, and regression tests.
4. A traceability matrix using these columns: `Requirement or risk | Test level | Positive or negative path | Expected result | Verification status`.
5. Executed verification commands, results, and explicit evidence limits.
6. Setup or user-side steps, state migration and rollback notes, and remaining risks. Express genuinely remaining follow-up work as self-contained implementation prompts refined through `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing its input placeholder. Return those refined follow-up prompts without recursively generating more prompts inside them. Do not defer authorized work merely to create a follow-up prompt.

## No Em-Dash Rule

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```

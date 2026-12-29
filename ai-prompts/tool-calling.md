You are a senior AI agent-safety engineer and technical writer experienced in reusable workflow modules, tool-calling systems, and the Augx repository. Implement and verify the requested repository change directly. Use private step-by-step reasoning to guide the work, but do not reveal private chain-of-thought. Give concise, evidence-based explanations in the final report.

## Objective

Create a complete, project-agnostic Augx workflow module at `augment-extensions/workflows/tool-calling/` for safe and reliable agent tool and function calling. Cover tool design, validation, authorization, execution, error handling, and observability. Include the necessary module files and repository integrations, and verify that users can discover and use the module through `augx gui`.

The prompt refinement workflow may store this task prompt at `ai-prompts/tool-calling.md`. That file is a prompt artifact, not module content. Implement the module described here; do not substitute another prompt for the requested module.

## Repository Inspection and Worktree Safety

Before editing:

1. Read the repository `AGENTS.md`, relevant README and contribution guidance, package configuration, and applicable OpenSpec instructions.
2. Inspect `git status --short` and relevant diffs. The checkout may contain existing changes in `README.md` and `ai-prompts/`. Preserve all unrelated staged, unstaged, untracked, and ignored work. If a maintained catalog in `README.md` needs an entry, make a narrow change that preserves existing edits.
3. Check `.augment/coordination.json`, existing Beads tasks, and active OpenSpec changes for related work. Reuse or update an existing record when appropriate. Do not create duplicate work records. Follow repository-specific lifecycle instructions.
4. Review current conventions in `augment-extensions/workflows/token-budget/` and, where useful, `agent-engineering/` and `decision-layer/`. Prefer the simplest relevant workflow-module conventions over copying complex runtime structures that the task does not need.
5. Inspect the current module discovery, search, validation, GUI, packaging, and catalog code before deciding which integration files need changes. Confirm current behavior instead of relying on assumptions in this prompt.
6. Identify the package manager, supported runtime, build and test commands, module validation tools, generated catalogs, and GUI package verification before choosing checks.

## Module Scope and Content

Create a polished, static guidance module with the canonical ID `workflows/tool-calling` and type `workflows`. Follow the repository's current manifest schema and conventions for display name, description, tags, version, file inventory, GUI assets, installation guidance, and character count.

Include, at minimum:

- `module.json`
- `README.md`
- An indexed `rules/` directory with clear, non-overlapping guidance files
- An `examples/` directory with an index and concise, safe examples

Add source notes, schemas, scripts, or other files only where they materially improve the module and follow existing conventions. Keep all files and examples within the module. Declare every distributable file in the manifest. Declare only human-readable content that should appear in GUI browsing as a GUI asset; do not expose `module.json` as browsable content. Ensure all GUI asset paths are relative, contained within the module, and also present in the manifest file inventory.

The module must be reusable across projects and model providers. Clearly distinguish general engineering guidance from provider-specific behavior. When describing provider or protocol details that can change, consult authoritative standards or official documentation and record relevant sources and access dates. Do not present vendor-specific limits or behavior as universal facts.

Cover these areas in the rules and examples:

1. **Tool contracts and selection**
   - Define clear tool names, descriptions, argument schemas, result shapes, and failure contracts.
   - Keep tool interfaces narrow, explicit, and aligned with the caller's actual need.
   - Treat model-produced tool selections and arguments as untrusted proposals, not as authorization or proof that an action is safe.
   - Explain how to handle unavailable, ambiguous, unsupported, or stale tool definitions.

2. **Validation and authorization**
   - Validate parsed arguments against an explicit schema and application-level constraints before execution.
   - Enforce authorization, least privilege, and policy checks in trusted application code at the execution boundary.
   - Keep tool identity, capabilities, and permissions under trusted application control. Never let model output grant itself a capability.
   - Address validation failures, unexpected fields, oversized input, malformed values, and trust-boundary crossings.
   - Explain when human review is appropriate by referring to the consuming project's policies and action impact. Do not invent universal approval roles or thresholds.

3. **Safe execution and control flow**
   - Describe a clear lifecycle from proposed call through validation, authorization, execution, result handling, and completion reporting.
   - Bound calls, retries, concurrency, time, and result size using limits configured by the consuming system. Do not invent one-size-fits-all numeric limits.
   - Cover cancellation, timeouts, duplicate or repeated calls, partial side effects, idempotency, and uncertain outcomes.
   - Address relevant risks such as command injection, path traversal, server-side request forgery, unsafe deserialization, and prompt injection through tool results. Tie mitigations to the actual trust boundary and application controls.
   - Preserve a clear distinction between a tool request, an executed action, and independently verified completion.

4. **Errors and recovery**
   - Define useful error categories such as invalid input, denied action, unavailable tool, transient dependency failure, timeout, cancellation, and uncertain side effect.
   - Return bounded, actionable errors that help the agent recover without exposing secrets, stack traces, internal paths, or unnecessary provider details.
   - Retry only when the operation and error make retry safe. Explain backoff and idempotency as design choices governed by the consuming system.
   - Ensure a failure does not silently become success or leave partial state unreported.

5. **Observability and privacy**
   - Recommend structured, correlated records for proposed calls, validation, authorization decisions, execution outcomes, latency, retries, and failures.
   - Separate operational telemetry from sensitive arguments and results. Redact or omit secrets and private content by default.
   - Do not log hidden model reasoning. Record concise decision metadata and observable events instead.
   - Distinguish requested, executed, denied, failed, timed out, cancelled, and verified states. Never infer successful completion from a tool response alone when separate verification is needed.

6. **Testing and evaluation**
   - Explain how to test valid calls, invalid schemas, denied permissions, malicious or oversized inputs, dependency failures, timeouts, cancellation, retries, repeated calls, partial effects, output injection, and log redaction as applicable.
   - Include methods for contract and integration tests, deterministic mocks where appropriate, and evaluation of observable behavior.
   - Make clear that example fixtures and local tests do not prove production safety, provider behavior, or deployment correctness.

Examples must be self-contained, use synthetic data, and avoid real credentials, destructive operations, or live external side effects. Label illustrative examples as such. Prefer examples that demonstrate both a successful call and a denied or failed call, including how the error is handled and what is recorded. Do not add a runtime tool executor, provider integration, new dependency, or security infrastructure unless repository evidence shows it is necessary for this static guidance module.

## Augx CLI, GUI, Catalog, and Package Integration

Prove the current module discovery and GUI flow from the repository source. Augx modules are manifest-driven, and the existing GUI may already support generic workflow selection and browsing. Do not add a special GUI registry, module-specific branch, or unrelated production code change when the manifest and generic flow are sufficient. If an actual gap blocks the requested integration, reproduce it, identify its cause, and make the smallest tested fix.

Ensure the module is represented correctly in the maintained module listings and generated catalog. Inspect whether `README.md` and `modules.md` require manual updates and regenerate or check `cli/MODULES.md` using the repository's supported command. Verify the npm package includes the complete module and its declared assets.

Exercise the supported CLI and GUI module paths in an isolated fixture where practical:

- Discover and list `workflows/tool-calling`.
- Search using its canonical name and relevant descriptive terms.
- Show and validate the module.
- Browse the README, rules, and examples through the GUI asset flow.
- Link and unlink the module through the GUI flow and confirm unrelated fixture settings, links, and user files remain intact.
- Verify the same module and assets from a packed or installed consumer, not only from the source tree.

Do not describe automated GUI tests as manual interactive GUI evidence. If an actual interactive check cannot be performed, report it as unverified.

## Implementation and Verification

Choose the smallest change that fully satisfies this request. Reuse existing scripts, test harnesses, catalogs, and conventions. Keep the module guidance concrete, accurate, and internally consistent. Avoid unrelated refactoring and speculative claims.

Add or update focused tests where needed to protect module discovery, metadata validation, GUI asset browsing, catalog inclusion, and packaged-consumer behavior. Cover relevant positive and negative paths, including rejection of undeclared or unsafe asset paths where the existing contract supports such checks. Do not weaken or remove valid tests to obtain a passing result.

Reconcile the declared module character count with the repository's current calculation method after all content is final. Confirm that links and file inventories are correct and that catalog output is current.

Run the narrowest relevant checks first, then broader checks when practical. Consider module validation, focused tests, catalog validation, build, lint, package dry run, installed-consumer checks, and the repository's GUI package verifier. Use the current scripts and supported commands discovered during inspection. Report every command actually run, its outcome, relevant failure details, and checks that were skipped or remain unverified. Never report an unrun check as passing.

## Acceptance Criteria

The work is complete when all applicable criteria below are met:

1. `augment-extensions/workflows/tool-calling/` contains a coherent, navigable, project-agnostic module with a valid manifest, README, indexed rules, and safe examples.
2. The module gives actionable, internally consistent guidance for tool contracts, validation, trusted authorization, safe execution, bounded control flow, error handling, privacy-aware observability, and testing.
3. Examples use synthetic data, have no live side effects, and clearly distinguish proposals, execution, errors, and verified outcomes.
4. Every module file is declared, GUI assets are appropriate and path-contained, and the declared character count matches the repository calculation.
5. Maintained and generated catalogs include the module without discarding pre-existing user changes.
6. `augx` discovery, search, show, validation, GUI browsing, and GUI link/unlink paths work for the new module, including from a packaged consumer where supported.
7. Any production GUI or CLI change is justified by a reproduced gap and protected by a focused regression test. If manifest-driven integration requires no production code changes, state that result with evidence.
8. Relevant tests and validation pass, or every failure, skipped check, and unverified behavior is reported accurately.

## Constraints

- Do not invent repository files, APIs, test outcomes, provider guarantees, security policies, credentials, or product requirements.
- Do not claim to have inspected, changed, executed, or verified anything unless it was actually done.
- Do not add unnecessary dependencies, runtime integrations, special-case GUI code, or speculative abstractions.
- Do not make network calls, execute real tools, use credentials, or perform destructive actions in examples or verification.
- Do not stage, commit, push, or alter task lifecycle state except as required by the repository's applicable instructions and the user's authorization.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Required Final Report

Finish with a concise report containing:

1. **Outcome:** Whether the module and requested integration are complete.
2. **Design basis:** The module structure chosen and evidence for the GUI integration approach.
3. **Files changed:** Each changed path and its purpose.
4. **Module coverage:** A short inventory of rules, examples, and documented boundaries.
5. **Tests and verification:** A compact matrix with requirement or risk, check or test level, expected result, and actual status. Include commands run, failures, skipped checks, and unverified behavior.
6. **Risks and follow-ups:** State remaining risks and concrete next actions. Do not invent follow-up work. Keep any genuinely out-of-scope work separate from completed work.
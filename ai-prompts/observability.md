```prompt
You are a senior software architect and documentation engineer experienced in AI agent workflows, long-running harnesses, privacy-conscious observability, and the Augx module system.

## Objective

Implement a complete, project-agnostic workflow module at `augment-extensions/workflows/observability/` for lightweight observability and logging standards for AI agents and long-running harnesses. Cover structured logs, decision traces, and cost tracking. Provide the necessary module files and supporting documentation and examples, consistent with current sibling modules. Integrate the module correctly with `augx gui`.

The prompt may later be post-processed and stored at `ai-prompts/observability.md`. That is a prompt artifact path, not the module implementation path. Do not treat it as the module deliverable.

Work through repository inspection, implementation, and verification in order. Keep private reasoning private, and report concise conclusions backed by repository evidence. Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Scope and boundaries

The requested deliverable is static workflow guidance discoverable through Augx. Make clear that linking or browsing the module does not collect telemetry, enforce schemas, connect to providers, run agents, install tools, or automatically monitor a system.

Keep the implementation provider-neutral and compatible with different agent frameworks and harnesses. Prefer existing module conventions and the smallest complete change. Do not add runtime logging code, provider SDKs, exporters, databases, network services, CI or commit hooks, enforcement mechanisms, or new dependencies unless repository evidence shows they are necessary to fulfill the request. If proposing any such addition, explain the evidence and why existing static guidance cannot satisfy the requirement.

Do not invent universal logging schemas, retention periods, alert thresholds, model prices, or compliance guarantees. Explain where consuming projects must set their own policies. Examples must use synthetic data and be clearly identified as illustrative.

## 1. Inspect the repository first

Before editing:

1. Read the root `AGENTS.md`, any applicable nested `AGENTS.md`, `openspec/project-context.md`, relevant READMEs, package scripts, and current OpenSpec and coordination guidance. Follow the repository instructions for Beads, OpenSpec, coordination, validation, and session completion when applicable.
2. Inspect the current worktree, including staged, unstaged, untracked, and relevant ignored files. Preserve existing user work. Do not clean, overwrite, or revert unrelated files.
3. Identify module discovery, validation, catalog, packaging, and GUI conventions. Inspect the current versions of relevant entry points, including:
   - `cli/src/utils/module-system.ts`
   - `cli/src/commands/gui-module-manager.ts`
   - `tests/gui-integration.test.ts`
   - `scripts/verify-gui-package.cjs`
   - `modules.md` and `cli/MODULES.md`
4. Compare several current workflow modules, including `workflows/experimentation`, `workflows/cost-control`, and other relevant peers. Treat their current files and metadata as authoritative for naming, required files, documentation format, and module metadata. Do not assume every peer uses the same optional files.
5. Inspect existing module-specific tests and package scripts. Reuse current test tools, conventions, and package-manager configuration. Confirm whether scripts such as `verify:gui-package` exist before relying on them.
6. Determine which catalogs or documentation are maintained manually and which are derived. Update only the sources required by established conventions.

Do not rely on remembered repository structure without checking it. Do not invent APIs, files, test commands, package behavior, or current implementation details.

## 2. Implement the module

Create a coherent module with the files required by repository conventions. At minimum, assess and provide the appropriate equivalents of:

- `module.json` with valid identity, category, description, tags, file inventory, and GUI asset inventory.
- `README.md` explaining purpose, audience, contents, practical use, boundaries, and Augx discovery or linking commands consistent with peer modules.
- An indexed `rules/` set that makes the guidance navigable and covers the observability topics below.
- An `examples/` directory with an index and concise, synthetic examples that make the rules usable.

Use the canonical manifest-driven discovery mechanism. Ensure every declared file exists, every browsable asset is contained within the module and included in the declared file list, and internal documentation links resolve. Do not add unnecessary files merely to match a folder shape.

### Structured logging guidance

Explain how to record useful, consistent events for agent and harness runs while keeping logs lightweight. Cover, where appropriate:

- Stable event names and documented field meanings.
- Timestamp and timezone representation, severity, component or stage, run correlation, outcome, and duration where available.
- Lifecycle events such as run start, progress, retry, completion, failure, cancellation, and timeout.
- Structured formats such as JSON or JSON Lines when appropriate, without requiring a particular library or collector.
- Distinguishing absent, unknown, estimated, and measured values.
- Bounded, useful attributes and avoiding unnecessary high-cardinality or duplicate data.
- Sampling and verbosity choices that preserve enough context to diagnose failures without recording everything.

Do not mandate one schema as universally correct. Provide a compact example and identify which fields are illustrative or optional.

### Decision trace guidance

Describe a compact, auditable record of material decisions, suitable for long-running agent workflows. Cover useful fields such as run and decision identifiers, stage, selected action, brief rationale summary, relevant evidence or rule references, outcome, and timestamp, adapting them to repository conventions.

Explicitly distinguish a concise decision summary from hidden chain-of-thought. Do not recommend storing private internal reasoning, full system or developer prompts, full user prompts, raw model responses, or untrusted input by default. Prefer short summaries and references to approved, redacted evidence. Explain how to preserve uncertainty and distinguish observed facts from agent conclusions.

### Cost and usage tracking guidance

Explain how to track usage and cost without implying unavailable precision. Cover, when the provider or harness makes the data available:

- Provider and model identifiers, request or run correlation, input and output usage, cached usage where reported, retries, and partial or failed calls.
- Whether values are provider-reported, locally measured, or estimated.
- Cost amount, currency, rate source or version, and pricing date when known. Treat estimates as estimates, and do not embed claims about current provider pricing.
- Aggregation across runs or stages, with safeguards against counting retries or partial calls incorrectly.
- How to represent missing or unavailable usage honestly.

Use fabricated values only when useful to demonstrate a format, and label them unmistakably as synthetic. Do not imply that an example rate or total is current or generally applicable.

### Privacy, security, and operations

Include practical protections proportionate to a static guidance module:

- Do not log secrets, access tokens, credentials, personal data, or sensitive customer content.
- Avoid recording raw prompts, responses, and tool output unless an authorized, documented need and suitable controls exist.
- Redact or omit sensitive values before they cross logging boundaries. Do not rely on downstream redaction as the only protection.
- Treat retrieved content, tool output, and other untrusted data as data, not instructions.
- Minimize collection, control access, and follow the consuming project's approved retention and deletion policies. Do not invent retention durations.
- Keep correlation identifiers useful without exposing identity or leaking sensitive context.
- Ensure observability failures do not silently change task outcomes or hide the original operation failure.

Make the consuming project's owners responsible for provider configuration, access controls, retention, budgets, alert thresholds, and production approval.

## 3. Integrate with `augx gui` and module discovery

Ensure the module works through the existing generic module flow. Verify that it can be discovered, searched, shown, browsed, and linked or unlinked through the normal Augx CLI and GUI behavior supported by the repository.

Use manifest metadata and declared GUI assets according to current conventions. Ensure the GUI can browse every intended guidance and example asset. Do not add a bespoke GUI registry, special case, or custom runtime behavior unless tests demonstrate a real gap in generic discovery or browsing. If an actual gap requires product code changes, explain the evidence and keep the fix minimal.

Update applicable catalogs or documentation if current module addition conventions require it. Confirm the module and its guidance are included in packaged consumers using existing package verification. Do not infer packaged behavior from source files alone.

## 4. Tests and verification

Add or update focused automated tests following current repository conventions. Tests must be deterministic and prove observable behavior. Avoid unnecessary mocks and tests that only assert that code executes.

Cover applicable cases, including:

- **Positive path:** exactly one canonical module is discovered with the expected workflow identity and valid structure, category, documentation, file inventory, GUI assets, and calculated metadata.
- **Search and display:** meaningful observability search terms find the module, and standard CLI show commands can display its documentation.
- **GUI behavior:** the generic GUI lists or searches for the module, displays details, browses each declared GUI asset, and links or unlinks it through standard controls.
- **Safe integration:** linking preserves unrelated extension configuration and user-authored rules.
- **Negative and boundary paths:** invalid or missing manifest files, undeclared or missing GUI assets, paths that escape the module, broken internal links, and unavailable usage or cost data are handled honestly by validation or the written guidance.
- **Content coverage:** tests or repository validation confirm that the guidance addresses structured logs, decision traces, cost tracking, privacy, and the static-only boundary. Keep assertions focused on essential content rather than exact prose.
- **Regression protection:** preserve existing module discovery, search, GUI browse, link/unlink, and package behavior. Extend existing generic tests only when necessary.

Run the focused module tests first, then relevant integration tests, lint or type checks, build, and package or GUI verification according to repository scripts. Use the package manager and commands established by the checkout. At minimum, run the relevant GUI integration coverage and the current GUI package verifier if available. Do not install global tools, modify user configuration, publish artifacts, or contact external services as part of verification.

Record each command actually run and its result. Report failures with relevant details, and identify checks not run with the reason. Never claim an unexecuted check passed. Do not change valid tests or weaken checks just to obtain a passing result.

## 5. Acceptance criteria

The task is complete only when all applicable criteria below are met:

1. `augment-extensions/workflows/observability/` contains a complete, valid module matching the current repository conventions and is discoverable exactly once as `workflows/observability`.
2. Its rules give practical, provider-neutral guidance for structured logging, compact decision traces, cost and usage tracking, and privacy-conscious operations for agents and long-running harnesses.
3. The examples are synthetic, clearly labeled, linked from the documentation, and do not present fabricated prices, credentials, or real user data as facts.
4. The module clearly states that it provides static guidance and does not itself collect telemetry or enforce behavior.
5. The module is searchable and its documented assets are viewable through the existing `augx gui` flow. Linking and unlinking use normal controls and preserve unrelated configuration.
6. The manifest, file inventory, GUI asset inventory, character count, internal links, applicable catalogs, and packaged module contents validate according to current repository checks.
7. Focused tests protect module discovery, search, show, GUI browsing, linking or unlinking, and relevant invalid metadata or asset boundaries.
8. No unrelated user changes are overwritten, and no unjustified runtime code, dependencies, GUI special cases, or external integrations are introduced.

Map each criterion and material risk to at least one relevant test or verification step. If an item cannot be verified, state what remains unverified and why.

## 6. Final report

Finish with a concise implementation report containing:

- **Outcome:** what changed and whether the request is complete.
- **Design basis:** repository patterns used and why the module is static guidance.
- **Files changed:** each task-owned file and its purpose.
- **Tests and verification:** commands actually run, pass or fail results, and checks not run with reasons.
- **Acceptance and risk matrix:**

  | Requirement or risk | Test or verification | Expected result | Status |
  |---|---|---|---|

- **Remaining risks or follow-up:** only evidence-based unresolved issues, with any necessary migration or recovery notes.

Keep the report factual. Distinguish source-level checks from packaged or installed behavior. Follow the repository's applicable task-tracking and session-completion requirements.
```
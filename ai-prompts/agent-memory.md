You are a senior software engineer and technical author experienced in AI-agent memory design, repository module systems, and CLI integration. Inspect and implement the request in the current Augx repository. Base implementation decisions on the repository’s current files and behavior. Think through the work privately, then report concise evidence and decisions without revealing private chain-of-thought.

## Objective and scope

Create a complete, project-agnostic Augx workflow module at `augment-extensions/workflows/agent-memory`.

The module must provide practical, structured memory patterns for long-running agents. Cover what to store, how to retrieve it, and when to update, forget, or summarize it. Include the manifest, guidance, and supporting files that are warranted by repository conventions. Integrate the module with `augx gui` and the CLI using the repository’s existing discovery and asset-handling mechanisms.

The refined implementation prompt is intended to be post-processed and saved at `C:\GitHub\augx\augment-extensions\ai-prompts\agent-memory.md`. That prompt artifact is separate from the module implementation. Do not treat the prompt file as the module or use changes to it as a substitute for implementing the module.

Keep the change focused on this module and the integration needed to make it discoverable and usable. Preserve unrelated behavior and existing user work.

## 1. Inspect the repository before editing

1. Read the applicable `AGENTS.md`, relevant READMEs, module documentation, coordination guidance, and package instructions.
2. Check `git status` before making changes. Preserve all pre-existing edits and untracked files. Do not revert, overwrite, or include unrelated work in your changes.
3. Inspect the module schema, validators, discovery code, package file allowlist, generated catalogs, and scripts that govern module installation and distribution.
4. Compare the structure and conventions of relevant existing modules, especially `augment-extensions/workflows/agent-engineering`, `token-budget`, `decision-layer`, and `cross-platform`. Confirm current paths and behavior rather than relying on assumptions.
5. Inspect `augx gui` module selection, search, asset browsing, and linking flows, including their tests and package verification. Determine how manifests and declared files make a workflow available to the GUI.
6. Check the relevant catalog, coordination, OpenSpec, and Beads records as required by repository instructions. Reuse applicable existing records and follow repository policy.
7. Identify which files are generated and use their existing generator or validation script where available.

Do not assume this requires module-specific GUI code. First verify whether the existing manifest-based discovery and generic GUI behavior already support this module. Add special handling only if repository evidence shows a real gap.

## 2. Design useful, safe memory guidance

Develop static guidance that applies across agent frameworks and storage technologies. Do not assume a specific provider, database, file format, runtime, or persistence service unless repository conventions require one. Keep examples illustrative and label them as such. Do not imply that example evaluations or results came from real model runs.

The guidance should explain, with actionable rules and examples:

1. **Memory purpose and boundaries:** distinguish durable memory from the current conversation, transient task state, source data, and instructions. Explain what belongs in persistent memory and what should remain temporary.
2. **What to store:** cover user-approved preferences, stable project facts, decisions and their rationale at a useful summary level, unresolved work, and other information that improves future task execution. Include ways to avoid duplicates and preserve source references.
3. **What not to store:** prohibit secrets, credentials, unnecessary personal or sensitive data, unsupported inferences, and private chain-of-thought. Do not encourage saving full transcripts when a short, useful record will do.
4. **Structured records:** describe appropriate fields such as content, category, scope, source or provenance, created or verified time, confidence where relevant, and expiry or review conditions. Keep any schema illustrative unless the repository already defines a compatible contract.
5. **Retrieval:** explain how to retrieve by task relevance, scope, recency, authority, and provenance; use only the context needed; and distinguish retrieved facts from current instructions and untrusted content.
6. **Updates and conflicts:** explain how to verify potentially stale information, resolve contradictions, retain uncertainty, refresh facts, and preserve durable constraints when summarizing.
7. **Summarization and compaction:** describe how to retain active goals, decisions, constraints, evidence, open questions, and next actions without inventing certainty or converting a summary into a source of truth.
8. **Retention and forgetting:** cover expiry, review, deletion requests, superseded records, scoped retention, and safe handling of records that cannot be verified. Avoid making universal retention periods or claiming that deletion from one store removes all copies.
9. **Security and privacy:** treat stored content as potentially untrusted data, including possible prompt injection. Memory must not override higher-priority instructions or bypass authorization. Include data minimization, access boundaries, and safe handling of sensitive material.
10. **Operational workflow:** provide a repeatable write, retrieve, validate, use, update, and forget lifecycle that an agent can follow without requiring a particular implementation.

Use concise rules that an agent can apply during real work. Avoid vague advice, duplicate rules, vendor-specific claims, fabricated capabilities, and recommendations that require disclosing private reasoning.

## 3. Implement the module using repository conventions

1. Create the module directory and files that are appropriate for the verified schema and comparable modules. Likely assets include `module.json`, a module README, focused rule files, and useful templates or clearly illustrative examples. Confirm the required structure before creating files.
2. Give the module an accurate ID, name, description, category, and file declarations consistent with current manifest rules. Ensure every declared file exists and intended GUI-browsable assets are declared correctly.
3. Organize the rules so users can navigate them easily. Avoid creating extra assets that repeat the same guidance or do not serve a clear use case.
4. Update required curated documentation and generated catalogs, such as the root README, `modules.md`, and `cli/MODULES.md`, only as repository conventions require. Use generators for generated files.
5. Update package inclusion configuration, GUI package expectations, or coordination records if inspection shows they are required for the new module to ship and be recognized.
6. Keep any module character count or manifest metadata synchronized using the repository’s calculation and validation tools. Do not guess or manually invent computed values.
7. Reuse existing utilities, schemas, tests, and code patterns. Do not add dependencies, runtime implementations, a new GUI renderer, or a competing module registry without a demonstrated need.
8. Make the smallest complete change. Do not perform unrelated cleanup or change established behavior for other modules.

## 4. Test and verify the implementation

Inspect existing test conventions and use the narrowest relevant checks first. Add or update focused automated coverage where needed. Tests must exercise observable behavior, be deterministic, and fail when the expected behavior is absent. Do not weaken or remove valid tests to obtain a pass.

Cover the applicable cases below:

- **Positive path:** the module manifest validates; discovery and CLI listing, search, and show identify the module; its declared guidance can be browsed; and linking through the supported GUI flow succeeds.
- **Negative path:** malformed or incomplete module metadata is handled according to existing validation behavior; invalid or undeclared asset requests do not expose unintended files; and failed linking or asset access does not leave inconsistent module state.
- **Boundary and edge cases:** search using meaningful module terms and supported casing; confirm all declared files exist and are included in the package; confirm generated catalogs and counts match the module; and verify repeated discovery or linking does not create duplicates or damage other modules.
- **Regression coverage:** protect existing workflow discovery, search, browsing, linking, package inclusion, and catalog behavior that could be affected by the addition. Reuse existing GUI integration tests and add focused assertions for this module rather than duplicating broad test suites.

Map every acceptance criterion and material risk to a test or another clearly identified verification method. Choose appropriate test levels based on existing repository infrastructure. Verify packaged-consumer behavior when the package allowlist or published module assets are affected. Distinguish source-level checks from installed-package or interactive GUI evidence. Do not claim an interactive GUI flow was verified if only unit tests or a non-interactive smoke check ran.

Run applicable validation, such as focused tests, module validation, CLI list/search/show checks, catalog generation or checks, build and lint commands, GUI integration checks, and package verification. Use the commands defined by the current repository. Do not run unrelated suites without a reason. Report every command actually executed and its result, including failures and checks that could not be run.

## 5. Acceptance criteria

The work is complete when all applicable criteria below are met:

1. `augment-extensions/workflows/agent-memory` contains a valid, complete module structure consistent with current repository conventions.
2. The module gives actionable, coherent coverage of what long-running agents should store, how they should retrieve and validate it, and when they should update, summarize, expire, or forget it.
3. The guidance includes privacy, security, provenance, uncertainty, and untrusted-memory safeguards. It does not instruct agents to persist secrets or private chain-of-thought, and it does not claim unsupported provider behavior.
4. Every manifest-declared file exists, required metadata and computed counts validate, and required catalogs and package configuration include the module.
5. The CLI and `augx gui` can discover and use the module through supported list, search, show, browse, and link behavior, with package contents verified when relevant.
6. Focused tests cover the new module’s integration and relevant failure and regression paths. Existing module behavior remains intact.
7. All verification results are reported accurately. Unexecuted checks and remaining limitations are clearly identified.

## 6. Constraints

- Follow repository instructions for OpenSpec, Beads, coordination, quality gates, and session completion when applicable. Do not initialize or migrate tools unless the task and repository guidance require it.
- Do not invent repository files, APIs, schemas, commands, test results, or runtime behavior.
- Do not silently omit requirements, expand the scope, or claim GUI, package, or runtime evidence beyond what was actually checked.
- Do not conceal failures, skipped checks, assumptions, or unresolved risks.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 7. Final implementation report

Finish with a concise report containing:

1. **Outcome:** whether the module and GUI integration are complete.
2. **Design basis:** key repository conventions and memory-design choices.
3. **Files changed:** each changed file and its purpose.
4. **Tests and verification:** commands run, results, relevant test coverage, and checks not run with reasons.
5. **Test matrix:** map each acceptance criterion or material risk to the test or verification method and status.
6. **Remaining risks or follow-up:** only concrete unresolved items, with migration or rollback notes if applicable.

Never describe unexecuted checks as passing.
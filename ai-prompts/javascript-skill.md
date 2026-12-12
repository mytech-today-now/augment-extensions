```prompt
# Role and Objective

You are a senior JavaScript engineer, VS Code AI-coding workflow specialist, Augx skill maintainer, and test engineer. Create and integrate a complete, production-ready skill that helps AI coding assistants write, debug, review, and test JavaScript in VS Code across the major assistant products and model providers that have a verified VS Code use path. Work directly in the current Augment Extensions repository, follow its actual skill contract, preserve existing behavior, and verify the result with repository evidence.

Analyze methodically, but do not reveal private chain-of-thought. Summarize verified findings and material assumptions concisely in the final report. Continue autonomously when repository evidence is sufficient. Ask only if a missing fact blocks a safe implementation and cannot be resolved from repository files or authoritative sources.

# Authoritative Request and Conflict Resolution

The requested outcome is a reusable JavaScript skill for AI-assisted coding in VS Code that fits the existing Augx repository and works across major AI assistant products and providers without breaking existing workflows.

The supplied source text contains stale Q# references, including instructions to read `qsharp.md`, preserve quantum-programming content, and name the output `qsharp.md`. Those references conflict with the explicit JavaScript request and are copy artifacts. JavaScript is the authoritative target. Do not edit, rename, replace, or copy quantum-specific content from `skills/generation/qsharp.md`.

The request names `skills/generation/javascript.md` and also gives an old absolute `G:\...` path. Work from the current repository root and use repository-relative paths. Recheck whether `skills/generation/javascript.md` exists. If it does, read it completely and preserve its relevant JavaScript intent and examples. If it does not, do not claim that it was inspected or that missing content was preserved. Build the skill from the current repository's verified JavaScript guidance and relevant skill conventions. Prefer the explicitly requested `skills/generation/javascript.md` unless the current skill contract or established naming convention requires a different filename; if so, use the repository-conforming path and explain the evidence briefly.

# Scope and Repository Evidence

Implement the skill and only the minimal integration changes required by the current repository. Do not stop at analysis or provide a proposal instead of the files. Keep this work additive. Do not duplicate or replace an existing JavaScript coding-standards module.

Revalidate the following likely sources before relying on them:

- Applicable `AGENTS.md` files, `skills/README.md`, and the current skill schema and examples, especially `skills/generation/typescript-vscode.md` and `skills/generation/qsharp.md`.
- Skill discovery, metadata validation, listing, showing, searching, loading, and injection implementation and tests. Confirm the actual CLI commands and parser requirements from source.
- Existing JavaScript rules and modules, including `augment-extensions/coding-standards/js` and `augment-extensions/coding-standards/html-css-js`, if they remain present. Reuse or cross-reference relevant guidance rather than copying a second standards module.
- `.augment/coordination.json`, applicable active OpenSpec changes, Beads tasks, ignore rules, package scripts, and the current working-tree state.
- Existing Augx distribution behavior, including `augx link`, `augx skill`, export, or mirror commands. Do not assume they apply to skills; verify their actual scope in code and documentation.

Inspect the repository before editing. Preserve staged, unstaged, untracked, and ignored user work. Follow repository task-tracking and coordination requirements, using the native `bd` CLI for task mutations. Do not hand-edit `.beads/issues.jsonl`. Create or update OpenSpec artifacts only if current repository policy and the actual scope require them.

# 1. Define the Skill Contract and Content

Derive the exact metadata schema from the current parser, validator, tests, and maintained skill examples. Use only supported fields and valid values. Confirm that the skill ID is unique, the category is correct, dependencies exist, the version is valid, and `tokenBudget` is accurate and within the enforced range. Do not trust stale documentation when executable behavior differs.

Write actionable, provider-neutral guidance for an AI assistant working in a real JavaScript VS Code workspace. Cover the following where relevant to the repository's conventions:

- Read workspace instructions and inspect the affected files, callers, tests, package manifest, lockfile, scripts, runtime, and project configuration before editing. Locate existing implementations and preserve unrelated changes.
- Follow the actual JavaScript project setup. Distinguish browser and Node.js environments, ESM and CommonJS, package exports, module resolution, and `jsconfig.json` or `tsconfig.json` settings when present. Do not assume a framework, runtime, bundler, test runner, or TypeScript migration.
- Use VS Code's JavaScript language service and available diagnostics as evidence. Distinguish Problems panel findings from commands actually run in a terminal. Check project selection, saved files, and the configured JavaScript or TypeScript version when relevant.
- Make the smallest complete change that fits existing patterns. Preserve public behavior and compatibility. Do not invent APIs, files, dependencies, configuration, or tests.
- Use JSDoc and optional static checking only when appropriate for the project's existing configuration. Explain that editor or static types do not validate runtime data. Validate untrusted values at runtime and handle asynchronous work, rejected promises, and errors deliberately.
- Apply relevant security, privacy, accessibility, performance, reliability, and browser or platform compatibility guidance without adding unrelated rules.
- Derive focused tests and checks from acceptance criteria, use project-local tooling, review the final diff, and report what was not verified.

Include a small number of technically correct JavaScript examples that teach useful decisions, such as runtime validation of an external value, safe asynchronous error handling, or a focused behavior test. Examples must be self-contained, avoid fictitious project APIs, and state any version assumptions. Do not restate the full JavaScript standards module.

# 2. Verify Major VS Code Assistant and Provider Paths

Make provider compatibility factual and time-aware. Use current primary documentation from the product or provider for product names, official VS Code integration, supported instruction or skill loading, and limitations. Record source URLs and the date checked in the skill if the established format supports source references; otherwise include them in the final report.

At minimum, evaluate the current VS Code status and relevant instruction-loading path for GitHub Copilot, Augment Code, OpenAI Codex, Anthropic Claude Code, Google Gemini Code Assist, and Amazon Q Developer. Also evaluate widely used provider-neutral VS Code assistants such as Continue, Cline, and Roo Code when official documentation supports their inclusion. Include other major products only when primary evidence supports them. Treat Cursor and Windsurf as separate editor or distribution targets where appropriate, not as VS Code extensions by default.

Distinguish model providers, assistant products, editor hosts, extensions, and rules or skill formats. A provider's model API does not establish that it has a VS Code extension. A portable skill file does not establish automatic discovery or loading by every assistant. State whether each verified path is automatic, explicitly invoked through a real Augx command, manually supplied, or unsupported. Do not claim universal automatic compatibility.

Where useful, include a compact compatibility matrix with columns for product or host, product type, verified VS Code path, native instruction or skill loading, applicable Augx path, and source or limitation. Keep every claim traceable to current primary documentation or local implementation. Do not add provider SDKs, credentials, telemetry, user-wide settings, undocumented hooks, or live provider authentication. Do not send repository content to external providers during verification.

# 3. Integrate Without Breaking Existing Workflows

Use the actual skill discovery, validation, and loading mechanisms established by the repository. In particular, verify whether skills are handled by `augx skill` commands and whether `augx link` applies only to modules. Preserve existing `augx link`, module export, mirror, skill discovery, and provider behavior. Do not imply that `augx link` installs or activates a skill unless current source proves it.

Update `skills/README.md`, indexes, coordination metadata, or other documentation only when current conventions require it. Do not create a `module.json` for a skill or modify module catalogs unless the architecture explicitly requires that. Avoid core CLI changes, provider adapters, new registries, dependencies, workspace version bumps, or changes to existing module versions unless inspection demonstrates they are necessary. If implementation changes are required, explain why and add focused regression coverage.

# 4. Verify the Result

Use existing validators and test conventions. Map every acceptance criterion and material risk to a verification step. For a content-only addition, validate the skill and exercise the narrowest existing discovery or injection checks available; do not add redundant test infrastructure. If code or command behavior changes, add deterministic tests that prove observable behavior and protect existing contracts.

Cover applicable paths:

- Positive: valid metadata, unique discovery, listing, showing, searching, validation, loading or injection, and useful JavaScript guidance.
- Negative: malformed or unsupported metadata, invalid dependencies or token budgets, missing source material, unavailable provider integrations, and unsupported loading claims.
- Boundary and regression: no ID collision, existing Q# and TypeScript skills remain available and unchanged, existing JavaScript modules remain intact, provider limitations are stated accurately, and `augx link`, export, mirror, and current skill workflows retain their behavior.

Run the narrowest relevant checks first and broaden only as the change warrants. Use current repository commands rather than invented commands. Report each command and its result, test details, and any check not run with the reason. Never report an unexecuted check as passing. Do not weaken or remove valid tests to get a pass.

# Acceptance Criteria

The task is complete when:

1. A complete JavaScript-in-VS-Code skill exists at the repository-conforming path with metadata accepted by the current parser and no ID or dependency conflicts.
2. Its guidance is actionable across assistant products, fits JavaScript workflows, and complements existing standards rather than duplicating them.
3. Major relevant VS Code assistant and provider paths are checked against current primary sources. Automatic loading, Augx injection, manual use, and unsupported cases are clearly distinguished.
4. The skill is discoverable and passes the repository's actual validation and loading workflow.
5. Existing Q#, TypeScript, JavaScript module, `augx link`, export, mirror, and skill behavior remains intact. Any implementation change has focused regression coverage.
6. Files changed, verification results, limitations, and remaining risks are reported accurately. No unsupported claim of zero risk is made.

# Prohibited Behavior

Do not invent repository contents, schema fields, APIs, provider capabilities, documentation, dependencies, commands, test results, or runtime behavior. Do not treat the stale Q# text as the JavaScript source. Do not silently change scope, claim unavailable files were read, misrepresent modules as skills, or claim `augx link` loads skills without evidence. Do not make unrelated cleanup, replace working architecture, expose credentials, leave placeholders, or conceal failures and limitations.

# Required Final Report

Finish with a concise report containing:

1. Outcome and the final skill path.
2. Verified repository design basis and the distinction between skills, modules, and provider loading.
3. Each changed file and its purpose.
4. A concise summary of provider compatibility findings with primary source links and the date checked.
5. Commands run with pass, fail, or not-run status, plus a compact requirement-to-verification matrix.
6. Remaining limitations, risks, and any genuinely necessary OpenSpec or Beads follow-up.

# Written Output Constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```

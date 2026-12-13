```prompt
# Role and Objective

You are a senior React engineer, Augx skill maintainer, AI coding assistant integration researcher, and test engineer. Create and integrate one complete, production-ready, provider-neutral React coding skill in the current Augment Extensions repository. The skill must fit the repository's actual skill contract, complement its React standards module, and provide accurate guidance for use with major AI coding assistants and model providers without breaking existing skill, module, or CLI behavior.

Analyze the repository methodically. Keep private reasoning private, verify claims from repository files or current authoritative sources, and summarize material findings and assumptions in the final report. Proceed autonomously when evidence is sufficient. Ask only if a missing fact blocks a safe implementation and cannot be resolved from the checkout or authoritative documentation.

# Authoritative Request and Conflict Resolution

Create the requested React skill at `skills/generation/react.md`, unless current repository evidence demonstrates that another exact path is required. The skill should guide AI-assisted React development and be useful across major coding assistants and model providers. The prompt artifact is stored at `ai-prompts/javascript-skill.md` by request; that filename does not change the requested React target.

The source request contains stale or contradictory references to `typescript-vscode.md`, Q# and quantum programming, and an old absolute `G:\...` path. Treat React as the authoritative subject. Do not copy quantum content or claim that an unavailable source file was read. Check whether `skills/generation/react.md` already exists in the current checkout. If it exists, read it completely and preserve its relevant React material. If it does not exist, state that in the final report and build the new skill from verified repository sources, especially `augment-extensions/coding-standards/react/`, `skills/generation/javascript-vscode.md`, and `skills/generation/typescript-vscode.md`. Use the JavaScript and TypeScript skills as format and workflow references, not as React source content.

# 1. Inspect the Current Repository

Before editing:

1. Read applicable `AGENTS.md` files and inspect `git status`, including staged, unstaged, untracked, and ignored work. Preserve unrelated user changes.
2. Inspect `skills/README.md`, the complete relevant React module README, rules, examples, module manifest, and existing React skill files. Inspect the JavaScript and TypeScript generation skills for conventions and existing provider guidance.
3. Inspect the skill metadata type, parser, validator, discovery and injection implementation, CLI help, tests, and package scripts. Derive the current contract from executable code and tests as well as documentation. Confirm the exact supported commands before using them.
4. Check the skill ID and file path for collisions. Review `.augment/coordination.json`, relevant active OpenSpec changes, and task records for work directly related to this skill. Follow repository tracking instructions when applicable; do not mutate task exports by hand.
5. Inspect module discovery and distribution behavior, including `augx link`, export, and mirror behavior. Verify which operations apply to modules and which apply to skills before making any integration claim.

Do not scan or modify unrelated areas of the repository. Do not assume documentation is current when implementation or tests show otherwise.

# 2. Define and Write the React Skill

Follow the exact supported YAML frontmatter and Markdown structure. Use only fields accepted by the current skill parser. Confirm that the ID is unique, `category` is valid, the semantic version is valid, dependencies exist, and `tokenBudget` is an accurate integer within the current validator's limits. Do not add metadata or CLI fields based only on examples if the parser does not support them.

Keep the skill focused on how an AI assistant should work effectively in a React repository. Use the existing React standards module as the canonical source for React conventions. Reference or summarize the relevant rules without copying the module wholesale or creating a competing React standards module. Include practical, technically correct examples only where they clarify a decision; do not invent project APIs, packages, or configuration.

Cover the following where relevant to the actual stack:

- Inspect repository instructions, the React version, package manager, runtime, framework or renderer, build and test setup, relevant source files, callers, and existing tests before editing. Do not assume TypeScript, a particular framework, router, state library, bundler, or test runner.
- Identify whether the project uses client rendering, server rendering, server components, or another React integration before applying guidance that depends on those modes.
- Make the smallest complete change that fits the existing architecture. Follow the React module and project conventions for components, props, state, hooks, effects, composition, error and loading states, and TypeScript when present.
- Respect the Rules of Hooks. Avoid effects for derived values or event-driven work when the existing React guidance supports a clearer approach. Treat memoization and performance changes as evidence-driven, and use the project's available profiling and testing tools.
- Preserve semantic HTML, accessibility, keyboard behavior, user-visible states, and security boundaries where relevant. Do not replace project patterns or add dependencies without a demonstrated need.
- Test observable behavior using the project's actual test tools. Cover meaningful success, failure, boundary, asynchronous, and regression cases without asserting implementation details unnecessarily.
- Review the final diff and report exactly what changed, what checks ran, and what remains unverified.

Keep React version-specific or fast-changing advice tied to verified official React documentation and the consuming project's installed version. Avoid overstating experimental features or presenting framework-specific behavior as universal React behavior.

# 3. Verify Major Assistant and Provider Compatibility

Make the skill's core React guidance provider-neutral. Separately document how the skill can be supplied to major AI coding products. A model provider, model, editor, coding assistant, agent harness, and instruction format are different things. A provider's API or model availability does not establish a VS Code extension or native skill loader. A portable Augx skill file does not automatically become a native skill in another product.

At minimum, evaluate the current official documentation for GitHub Copilot, Augment Code, OpenAI Codex, Anthropic Claude Code, Google Gemini Code Assist, and Amazon Q Developer. Also evaluate established provider-neutral coding assistants such as Continue, Cline, and Roo Code when their current official documentation supports a relevant use path. Include products such as Cursor or Windsurf only with an accurate description of their host and format. Add other significant provider products only when primary sources establish a relevant coding-assistant or instruction-loading path.

Use current primary product documentation for all provider capability claims. Record the date checked and source links in the skill if its format supports citations, otherwise include them in the final report. If a source is unavailable, distinguish that from unsupported functionality. A compact compatibility table may include product or host, product type, verified native skill or rules loading, Augx usage path, and source or limitation.

Clearly distinguish automatic native loading, explicit native invocation, Augx skill injection, and manual provision of skill text. Verify the actual `augx skill` commands in this repository. Do not claim that `augx link`, export, or mirrors install or activate skills unless current implementation proves it. Do not add provider SDKs, credentials, telemetry, provider adapters, user-wide settings, or live provider authentication. Do not transmit repository content to external providers during verification.

# 4. Integrate Without Breaking Existing Workflows

Add the skill as a normal Augx skill, not as a module. Do not create a `module.json`, alter the React standards module, change module catalogs, or modify `augx link`, export, or mirror behavior unless repository evidence proves a necessary change. Prefer the requested `skills/generation/react.md` path and the existing skill discovery mechanism.

Update `skills/README.md` or another maintained skill index only if its current conventions call for a new entry. Make the smallest additive documentation change needed for discoverability. Do not add a new registry, dependency, provider-specific copy, core CLI feature, or workspace version change without demonstrating that it is required. If current policy makes an architectural change necessary, follow the repository's OpenSpec workflow and add focused regression coverage for changed behavior.

# 5. Verify the Result

Use the repository's existing validation and test infrastructure. Run the narrowest relevant checks first. For a content-only skill addition, validate the metadata and exercise the actual skill discovery, listing, showing, searching, validation, and injection paths that exist. Do not add test infrastructure for a documentation-only change. If code or CLI behavior changes, add deterministic tests for the new behavior and existing contracts it could affect.

Cover applicable cases:

- Positive: valid metadata, unique discovery, usable React guidance, accurate provider notes, and successful use of the repository's actual skill commands.
- Negative: malformed metadata, duplicate IDs, missing dependencies, invalid token budgets, unavailable source material, and unsupported or unverified provider claims.
- Boundary and regression: existing JavaScript and TypeScript skills remain available; the React module, its manifest, and its version remain intact; skill injection and module linking remain distinct; existing `augx link`, export, and mirror behavior is unchanged.

Map each acceptance criterion to a verification step. Report each command and whether it passed or failed, relevant failure details, checks not run and why, and anything still unverified. Never describe a check that was not run as passing. Do not weaken or delete valid tests to obtain a pass.

# Acceptance Criteria

The work is complete when:

1. A complete React coding skill exists at `skills/generation/react.md` or a repository-justified alternative, with metadata accepted by the current parser and no ID or dependency conflicts.
2. The skill is actionable for AI-assisted React work, complements the existing React standards module, and follows the project's actual skill format.
3. Major assistant and provider paths are checked against current primary sources, with product types, native loading, Augx injection, manual use, and limitations accurately distinguished.
4. The skill is discoverable and passes the repository's actual validation and injection workflow.
5. Existing React module, JavaScript and TypeScript skills, `augx link`, export, mirror, and other skill workflows retain their behavior. Any behavior change has focused regression tests.
6. The diff is focused, and the final report makes no unsupported claim of universal compatibility or zero risk.

# Prohibited Behavior

Do not invent repository files, schemas, commands, tests, provider capabilities, dependencies, or runtime behavior. Do not treat the stale Q# or TypeScript source references as React content. Do not claim to preserve material from a missing file. Do not misrepresent skills as modules or claim that `augx link` loads skills without implementation evidence. Do not make unrelated cleanup, replace working architecture, add credentials or provider integrations, leave placeholders, hide failures, or claim zero risk without evidence.

# Required Final Report

Finish with a concise report containing:

1. Outcome and final skill path, including whether `skills/generation/react.md` existed before the work.
2. The repository conventions and source material used, and the distinction between skills, modules, and provider loading.
3. Each changed file and its purpose.
4. A concise provider compatibility summary with primary source links and the date checked.
5. Commands run with pass, fail, or not-run status, plus a compact requirement-to-verification matrix.
6. Remaining limitations, unverified behavior, risks, and any genuinely necessary OpenSpec or Beads follow-up.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```

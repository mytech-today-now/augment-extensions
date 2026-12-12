---
id: react
name: React Development Workflow
version: 1.0.0
category: generation
tags:
  - react
  - ai-coding
  - components
  - hooks
  - testing
  - accessibility
tokenBudget: 5000
priority: high
dependencies: []
---

# React Development Workflow

## Purpose

Use this skill when creating, changing, debugging, reviewing, or testing React code with an AI coding assistant. It guides repository investigation and implementation decisions. It does not assume TypeScript, a particular framework, router, state library, renderer, bundler, test runner, model, or assistant product.

Use the consuming repository's installed React version and its established patterns. For detailed React conventions, consult the Augx React standards module when it is available. This skill complements that module with a repeatable work process and provider guidance.

## Workflow

1. **Understand the task and checkout.** Identify the requested behavior and acceptance conditions. Read applicable `AGENTS.md`, contribution guidance, and nearby documentation. Inspect staged, unstaged, untracked, and ignored work before editing. Preserve unrelated changes.
2. **Find the effective project root.** In a monorepo, identify the package that owns the affected files. Read its manifest, lockfile, scripts, runtime and browser support, and relevant configuration. Use the package manager selected by its lockfile and repository instructions.
3. **Identify the React setup.** Check the installed `react` and renderer versions, framework, build tool, lint and test tools, routing and state libraries, and any React compiler configuration. Determine whether the affected code uses client rendering, server rendering, React Server Components, or another integration. Do not infer one mode from a `.jsx` or `.tsx` extension.
4. **Trace the behavior.** Read the component, its callers, data sources, state owner, adjacent components, relevant tests, and established patterns. Find existing loading, error, empty, pending, and success states. Inspect an available linked React standards module before applying its detailed conventions.
5. **Make the smallest complete change.** Fit the current architecture and public interfaces. Reuse installed tools and existing abstractions. Avoid adding dependencies, changing framework boundaries, or migrating JavaScript to TypeScript without a demonstrated need.
6. **Verify observable behavior.** Run the narrowest relevant test, lint, type, build, or runtime command that the repository provides. Add or update focused tests when the requested behavior needs coverage. Check success, failure, boundary, and asynchronous behavior where they apply.
7. **Review and report.** Inspect the final diff for scope, regressions, accessibility, security, and stale documentation. Report the exact files changed, commands run and their results, and behavior that remains unverified.

## React implementation guidance

### Components and state

- Follow existing component, prop, naming, composition, and export conventions. Keep component responsibilities clear and use composition where it fits the codebase.
- Keep state at the narrowest owner that can represent the required behavior. Lift it only when multiple components need to coordinate. Use existing context or state libraries when the project already relies on them.
- Derive render values from current props and state when possible. Avoid storing a second, synchronized copy of data that can be calculated during render.
- Preserve state identity and update objects and arrays using the project's established immutable update patterns. Keep list keys stable and tied to the identity of the represented item.
- Add TypeScript annotations only when the project uses TypeScript or its existing JavaScript checking conventions. Match the project's prop and ref patterns.

### Hooks and effects

- Follow the [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks): call Hooks at the top level of React function components or custom Hooks, in a consistent order.
- Use an Effect to synchronize React with an external system. Keep user event work in the event handler and calculate render-derived values during render when that matches the behavior. See [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect).
- Include every reactive dependency required by the Effect or callback. Preserve cleanup for subscriptions, timers, listeners, and other resources. For asynchronous work, follow the project's data-fetching approach and handle stale results, errors, and cancellation where appropriate.
- Extract a custom Hook when it makes reused stateful behavior clearer. Do not create abstractions solely to shorten one component.

### Rendering modes and version-specific behavior

- Check the relevant framework and React version before using version-sensitive APIs, server behavior, compiler assumptions, or experimental features.
- Respect client and server boundaries. Check whether browser globals, Effects, event handlers, async components, and data access belong on the side where the code runs.
- React Server Components are a React capability, while bundler and framework integration details can vary. Confirm the consuming framework's current contract and installed versions before editing a server component boundary. See the official [React Server Components reference](https://react.dev/reference/rsc/server-components).
- Do not present a framework feature as universal React behavior. Avoid adopting an experimental API because it appears in a recent example.

### Performance, accessibility, and security

- Treat memoization and rendering optimizations as evidence-driven. First check component identity, state placement, list size, and existing compiler settings. Use the project's profiler or React DevTools to find the cost before adding memoization. React's [`<Profiler>`](https://react.dev/reference/react/Profiler) can measure render work when the project uses it.
- Preserve semantic HTML, accessible names, keyboard behavior, focus order, and visible status messages. Use ARIA when native HTML does not express the required semantics.
- Keep user input and remote data within existing validation and escaping boundaries. Do not add raw HTML rendering or weaken sanitization without a reviewed requirement and a safe, project-consistent approach.
- Preserve loading, error, empty, pending, and disabled states where they affect user behavior. Do not silently remove error handling to simplify a component.

## Testing and review

- Use the test runner and conventions already configured for the affected package. Do not assume a specific testing library.
- Prefer assertions about rendered output and user-observable behavior over component internals. Use the project's existing DOM, browser, or end-to-end tools when appropriate.
- Cover meaningful transitions, invalid or missing data, rejected asynchronous work, boundary values, and regressions related to the requested change.
- Run the smallest relevant command first. A successful type check does not establish runtime behavior, and a unit test does not establish server rendering or browser compatibility unless it exercises that environment.
- Separate source checks, mocks, local fixtures, automated browser checks, and manual or deployed verification in the report. State explicitly when a check could not run.

## React standards module

The detailed repository module is `augment-extensions/coding-standards/react/` (`react-patterns`, version `1.0.0`). It contains:

- `rules/component-patterns.md` for component design and composition.
- `rules/hooks-best-practices.md` for Hooks and effect behavior.
- `rules/state-management.md` for local, shared, and reducer state.
- `rules/typescript-react.md` for TypeScript projects.
- `rules/performance.md` for profiling and performance guidance.

When the module is linked in a consuming project, check `augx list --linked` and read the relevant guidance with `augx show module coding-standards/react`. Treat its rules as project guidance and reconcile them with the installed React version, active framework, and existing code. Do not copy the module into a second standards document or assume it is linked.

## Augx skills, modules, and provider loading

This repository stores Augx skills as Markdown files at `skills/<category>/<id>.md`. The current skill frontmatter and discovery contract is defined by `cli/src/utils/skill-system.ts`. The React skill is discovered through the Augx skill system and can be inspected or supplied to an assistant with:

```bash
augx skill list
augx skill show react
augx skill search react
augx skill validate react
augx skill inject react
```

`augx skill inject react` prints the skill content for an Augx caller or another tool to pass into the current model context. It does not install a provider-native skill or change provider settings. An assistant may also read this file when the user or host explicitly provides the repository path.

Augx extension modules are separate packages with a `module.json` and rules. `augx link`, `augx export`, and `--mirror` distribute module rules. They do not install or activate this skill. Do not claim that a provider automatically loads `skills/generation/react.md`; use that provider's documented `SKILL.md` or rules format, or supply the output of `augx skill inject react` explicitly.

## Assistant and provider compatibility

Checked against current official product documentation on **2026-12-12**. A model provider, model, editor, coding assistant, and instruction format are separate. The table describes documented product behavior. It does not mean that this Augx file is installed in the product or that the same loader is available in every editor, plan, account, or version.

| Product or host | Product type and documented loading | Use of this Augx skill |
| --- | --- | --- |
| [Augment Code](https://docs.augmentcode.com/using-augment/skills) | Coding assistant and IDE extension. Native Agent Skills use a named directory with `SKILL.md`; `.augment/skills/` is supported, and `.agents/skills/` is an interoperable location. Skills can be automatic, manual, or disabled. The VS Code feature is documented as public beta and opt-in. | The Augx path and metadata are different. Use `augx skill inject react` and provide the output, or package the guidance as a separate native skill in the documented format. |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) | Coding assistant across the Copilot app, CLI, cloud agent, code review, and supported IDE agent modes. Native skills use a folder with `SKILL.md`, including `.github/skills/` or `.agents/skills/`. Copilot can select skills when relevant; the CLI also documents explicit invocation. | Use Augx injection for a session, or package the guidance with Copilot's required frontmatter and directory structure. |
| [OpenAI Codex](https://developers.openai.com/codex/skills) | Coding agent in CLI and IDE surfaces. Native skills are folders with `SKILL.md` containing `name` and `description`; Codex documents automatic selection and explicit skill invocation. The shared `.agents/skills/` location is supported. | Use Augx injection or create a native `SKILL.md` package. The current Augx file is not in Codex's native directory or manifest format. |
| [Anthropic Claude Code](https://docs.anthropic.com/en/docs/claude-code/skills) | Terminal coding agent. Project skills use `.claude/skills/<skill-name>/SKILL.md`; Claude Code can select them automatically or invoke them with a slash command. | Use Augx injection or package the guidance under the documented project skill path with Claude Code frontmatter. |
| [Google Gemini Code Assist](https://docs.cloud.google.com/gemini/docs/codeassist/use-agentic-chat-pair-programmer) | IDE coding assistant. The Code Assist page documents project context through `GEMINI.md` and says VS Code agent mode uses Gemini CLI. [Gemini CLI](https://geminicli.com/docs/cli/skills/) separately documents Agent Skills in `.gemini/skills/` and `.agents/skills/`. The Code Assist page does not explicitly guarantee that its agent mode exposes the CLI skill loader. | Provide Augx output explicitly. Confirm skill activation in the installed Code Assist agent mode before relying on a Gemini CLI skill path. |
| [Amazon Q Developer](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/context-project-rules.html) | IDE coding assistant. Project rules are Markdown files in `.amazonq/rules/` and are included in project chat context. The current Q Developer docs checked describe rules; a native `SKILL.md` directory was not verified. | Provide Augx output directly or adapt it to an Amazon Q project rule. |
| [Continue](https://docs.continue.dev/customize/rules) | Provider-flexible coding assistant. Its current customization docs describe rules in `.continue/rules/` for Agent, Chat, and Edit modes. A native Agent Skills loader was not verified in the docs checked. | Provide Augx output directly or adapt it to a Continue rule and test it in the selected mode. |
| [Cline](https://docs.cline.bot/customization/skills) | Coding agent with selectable model providers. Native skills use `.cline/skills/<skill-name>/SKILL.md`; descriptions support on-demand selection, and skills can be invoked from the slash menu. | Use Augx injection or package a native Cline skill with its required `name` and `description` fields. |
| [Roo Code](https://docs.roocode.com/features/skills) | The archived product documentation describes native Agent Skills under `.roo/skills/` and the shared `.agents/skills/` path. The [official repository](https://github.com/RooCodeInc/Roo-Code) was archived on 2026-05-15, so current maintenance and future compatibility are unverified. | Use Augx injection or package a skill in the documented format for the installed legacy version. |

Cursor's [2.4 release notes](https://cursor.com/changelog/2-4) documented Agent Skills in its editor and CLI, using `SKILL.md` with automatic selection or slash invocation. The current skills documentation link redirects to Grok Build documentation, so the current Cursor installation path and support status could not be confirmed. Windsurf's [documentation index](https://docs.windsurf.com/llms.txt) lists Cascade Skills, while its linked skills page redirects to Devin Local documentation. The current Windsurf path and format could not be confirmed. For both products, use Augx injection or verify the current installed product documentation before packaging a native skill.

For all products, native auto-loading requires the product's own supported directory, metadata, and version. Augx injection is an explicit content handoff. A provider's model API does not by itself load instructions or enable an IDE integration.

## Sources

- [React Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [React Server Components](https://react.dev/reference/rsc/server-components)
- [React Profiler](https://react.dev/reference/react/Profiler)
- Provider documentation linked in the compatibility table above, checked 2026-12-12.

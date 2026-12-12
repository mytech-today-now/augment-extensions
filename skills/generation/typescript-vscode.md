---
id: typescript-vscode
name: TypeScript in VS Code
version: 1.0.0
category: generation
tags:
  - typescript
  - vscode
  - ai-coding
  - code-review
  - testing
tokenBudget: 4500
priority: high
dependencies: []
---

# TypeScript in VS Code

## Purpose

Use this skill when creating, changing, debugging, reviewing, or testing TypeScript in a VS Code project with an AI coding assistant. It covers the shared repository workflow and safe TypeScript decisions. It does not assume a framework, runtime, package manager, test runner, or provider.

For language rules that need more depth, follow the project's existing TypeScript standards or module. Keep this skill focused on how to do the work in the repository and editor.

## Workflow

1. **Understand the task and workspace.** Restate the requested behavior and acceptance conditions. Read applicable `AGENTS.md`, contribution guidance, and nearby documentation. Inspect the relevant files and search for existing implementations, tests, and callers before editing. Check the working tree and preserve unrelated changes.
2. **Identify the actual TypeScript project.** Follow the relevant `tsconfig` and its `extends` chain. Check the package manifest, lockfile, scripts, workspace layout, TypeScript version, runtime, bundler, framework, lint configuration, and test setup that apply to the files being changed. In VS Code, confirm which TypeScript version the language service uses when that affects diagnostics. Do not assume the workspace root is the package root.
3. **Make a small complete change.** Reuse project patterns and installed tools. Preserve public behavior and contracts unless the request requires a change. Do not invent APIs, dependencies, configuration, generated files, or tests. When changing a package interface, inspect source exports, package `exports`, declaration output, module resolution, and supported consumers.
4. **Use types and runtime checks for their separate jobs.** Types help callers and the compiler reason about values. They do not validate network responses, files, environment variables, storage, plugin messages, or parsed JSON. Treat external values as `unknown`, validate their runtime shape, and narrow them before use. Avoid unjustified `any`, assertions, and non-null assertions. Use discriminated unions and generics when they clarify real relationships.
5. **Handle execution behavior deliberately.** Keep asynchronous work awaited or otherwise observed. Handle rejected promises and caught values as `unknown`. Respect the project's cancellation, timeout, retry, and error-reporting conventions. Validate user-controlled values at the boundary. Consider security, privacy, accessibility, performance, and compatibility when they are relevant to the requested change.
6. **Verify and review.** Start with the narrowest relevant check, such as the affected test, typecheck, lint target, or build script. Use the project's package manager and local tooling. Review VS Code Problems and TypeScript language-service diagnostics, but report them separately from terminal checks that were actually run. Inspect the final diff for accidental edits, secrets, generated output, missing cases, and documentation that no longer matches behavior. Report exact checks and anything not run.

## TypeScript examples

These examples use basic TypeScript syntax supported by TypeScript 5.0 and later. Check the consuming project's compiler version and conventions before adopting them.

### Narrow an external value

```ts
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readMessage(value: unknown): string | undefined {
  if (!isRecord(value) || typeof value.message !== "string") {
    return undefined;
  }

  return value.message;
}
```

The predicate checks the runtime facts required by its type. A cast such as `value as { message: string }` would only silence the compiler and would not check an API response.

### Model distinct states

```ts
type SearchState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ready"; results: string[] }
  | { kind: "error"; message: string };

function assertNever(_state: never): never {
  throw new Error("Unhandled search state");
}

function describeSearch(state: SearchState): string {
  switch (state.kind) {
    case "idle":
      return "Ready to search";
    case "loading":
      return "Searching";
    case "ready":
      return `${state.results.length} results`;
    case "error":
      return state.message;
    default:
      return assertNever(state);
  }
}
```

Adding a new state now makes the exhaustive branch fail type checking until its behavior is handled.

### Keep a test focused

If the first example is saved as `message.ts`, a project that already uses Vitest can test it like this:

```ts
import { readMessage } from "./message";
import { expect, test } from "vitest";

test("rejects a response whose message is not a string", () => {
  expect(readMessage({ message: 42 })).toBeUndefined();
});
```

Use the project's existing test framework. Cover a valid value, a malformed value, and the behavior required by the task without adding Vitest or any other dependency just for this example.

## VS Code evidence and verification

- Use the TypeScript language service for navigation, inferred types, references, and diagnostics. If its project selection or TypeScript version is unclear, inspect the workspace configuration and the language-service output before treating a diagnostic as authoritative.
- The Problems panel is editor evidence. It can include stale, unsaved, or unrelated diagnostics. Confirm relevant files are saved and diagnostics belong to the intended TypeScript project.
- A clean editor view does not prove tests, lint, a build, or runtime behavior passed. Run the corresponding repository command when the task requires it and record the exact command and result.
- Do not change `tsconfig`, install another TypeScript version, or add editor settings just to hide a diagnostic. First determine whether the code, project configuration, or selected language service is responsible.

## Augx skills, modules, and provider loading

Augx skills are discovered from `skills/<category>/*.md` and can be listed, shown, searched, validated, injected, or loaded through the `augx skill` commands. For example, `augx skill inject typescript-vscode` explicitly prints the selected skill content for an agent to use. It does not install the skill into an assistant or editor.

Augx extension modules have a separate `module.json`, rules, discovery, and link/export workflow. Existing `augx link`, `augx export`, and `--mirror` distribution paths operate on modules, not this skill file. Do not claim that linking or exporting a module loads an Augx skill.

This file uses the repository's Augx metadata and flat single-file layout. It is not directly a provider-native `SKILL.md` bundle. Where a host has a native skill or rule format, create and review a separate host-compatible file in that host's documented location. Otherwise, load the output of `augx skill inject typescript-vscode` into the current request manually. Native host loading is not established by the existence of this file.

## Provider compatibility

Checked against official product documentation on **2026-12-11**. A model provider, assistant product, editor, and instruction format are different things. The rows describe the assistant product used in VS Code, not every model that product may offer.

| Product or host | Product type | Native skill or rules loading | Existing Augx support | Supported use path | Evidence or limitation |
|---|---|---|---|---|---|
| Augment Code | VS Code coding-assistant extension | Automatic: Always or Agent Requested rules when configured. Manual: select rules for a request. Rules live in `.augment/rules/`. | Explicit `augx skill inject` only. Module linking is separate. | Inject this skill into the current request, or adapt its body into a separate Augment rule. | [VS Code extension](https://marketplace.visualstudio.com/items?itemName=augment.vscode-augment), [Augment Rules](https://www.augmentcode.com/changelog/introducing-augment-rules). No Augx skill writer or provider adapter is implemented here. |
| GitHub Copilot | VS Code agent harness and coding assistant | Automatic: the host loads a native Agent Skill when it is relevant. Explicit: a skill can be invoked from chat. Native paths include `.github/skills/<name>/SKILL.md` and `.agents/skills/<name>/SKILL.md`. | Explicit `augx skill inject` only. `export` and mirrors handle modules. | Inject and supply the content manually, or adapt it to the native `SKILL.md` format and directory. | [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills), [GitHub skills guide](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills). This flat Augx file is not a native skill bundle as-is. |
| OpenAI Codex | Coding assistant with a VS Code IDE extension | Automatic: implicit relevance matching. Explicit: `/skills` or `$` invocation in its IDE workflow. Skills use a directory containing `SKILL.md`. | Explicit `augx skill inject` only. No Augx conversion or install command. | Inject and supply the content manually, or adapt it to a Codex skill under `.agents/skills/<name>/SKILL.md`. | [Codex IDE extension](https://developers.openai.com/codex/ide/), [Codex skills](https://developers.openai.com/codex/skills/). The model alone does not load repository files; the Codex harness does. |
| Anthropic Claude Code | Coding agent with an official VS Code extension | Automatic: Claude Code can select relevant native skills. Explicit: invoke a named skill by its command. Skills use a `SKILL.md` directory, commonly under `.claude/skills/`. | Explicit `augx skill inject` only. Augx module mirrors are a different format. | Inject and supply the content manually, or adapt it into a Claude Code skill. | [Claude Code in VS Code](https://code.claude.com/docs/en/vs-code), [Claude skills](https://code.claude.com/docs/en/skills). This Augx file is not installed or invoked automatically. |
| Google Gemini Code Assist | IDE assistant extension, available for supported Google Cloud plans | Automatic: no project-local skill or rules format was documented in the official Code Assist IDE docs checked. Manual: provide instructions in chat. Do not infer Code Assist support from Gemini CLI documentation. | Explicit `augx skill inject` only. No Code Assist integration. | Inject and manually provide the content in the Code Assist chat. No automatic loading claim. | [Code Assist setup](https://docs.cloud.google.com/gemini/docs/codeassist/set-up-gemini), [IDE feature overview](https://docs.cloud.google.com/gemini/docs/codeassist/code-overview). Google ended the consumer IDE extension service on 2026-06-18; Standard and Enterprise are documented separately in the [deprecation notice](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals). |
| Amazon Q Developer | IDE assistant extension, including VS Code | Automatic: project Markdown rules in `.amazonq/rules/` become IDE chat context. Manual: rule activation can be toggled per chat. AWS documents rules, not a native skill format. | Explicit `augx skill inject` only. Augx export and mirrors do not target Amazon Q. | Inject and provide the content manually, or adapt it into a project rule. | [Amazon Q IDE guide](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-in-IDE.html), [project rules](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/context-project-rules.html). AWS lists IDE plugin support ending on 2027-04-30 in its [language support notice](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-language-ide-support.html). |

**Interpretation:** `augx skill inject typescript-vscode` is an explicit Augx CLI operation for the current agent context. Native paths above require a separate, compatible provider file and whatever host setup is documented. `augx link`, `augx export`, and `augx link --mirror` do not create those provider skill files from this skill.


Cursor and Windsurf are separate editors, not VS Code assistant extensions by default. Augx export and mirror support for those editors is module-only and does not distribute this skill.

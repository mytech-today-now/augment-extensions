---
id: javascript-vscode
name: JavaScript in VS Code
version: 1.0.0
category: generation
tags:
  - javascript
  - vscode
  - ai-coding
  - debugging
  - code-review
  - testing
tokenBudget: 4000
priority: high
dependencies: []
---

# JavaScript in VS Code

## Purpose

Use this skill when creating, changing, debugging, reviewing, or testing JavaScript in a VS Code workspace with an AI coding assistant. It guides the repository workflow and explains how editor evidence and provider-specific instruction loading work. It does not assume a framework, runtime, package manager, bundler, test runner, model, or assistant product.

For detailed JavaScript language rules, use the project's existing standards or the relevant Augx module. This skill covers the work process and VS Code context rather than duplicating a JavaScript standards module.

## Workflow

1. **Understand the request and workspace.** Identify the requested behavior and acceptance conditions. Read applicable `AGENTS.md`, contribution guidance, and nearby documentation. Inspect the working tree, affected files, callers, tests, and existing implementations before editing. Preserve staged, unstaged, untracked, and ignored user work.
2. **Identify the actual JavaScript project.** Check the package manifest, lockfile, package scripts, workspace layout, supported runtime versions, module format, exports, bundler, lint configuration, and test setup that apply to the files being changed. Determine whether the code runs in a browser, Node.js, an extension host, or more than one environment. Check `jsconfig.json`, `tsconfig.json`, and any relevant `extends` chain. Do not assume the workspace root is the package root.
3. **Use the editor with the right context.** VS Code's JavaScript language service provides completions, navigation, and diagnostics. It is based on the TypeScript language service, but that does not make the project TypeScript or run its tests. Check that relevant files are saved and belong to the intended project. Inspect `jsconfig.json` or `tsconfig.json` and the selected language-service version when they affect diagnostics. JSDoc, `checkJs`, and `// @ts-check` are optional tools; follow the project configuration rather than enabling them without a reason. See [VS Code JavaScript support](https://code.visualstudio.com/docs/nodejs/working-with-javascript).
4. **Make the smallest complete change.** Reuse the codebase's patterns and installed tools. Preserve APIs and compatibility unless the request requires a change. Do not invent dependencies, configuration, files, tests, or a TypeScript migration. Check that syntax and APIs are supported by the project's runtime and browser targets.
5. **Validate boundaries and execution.** Static analysis and JSDoc do not validate data at runtime. Treat parsed JSON, network responses, files, environment values, storage, and extension messages as untrusted. Check the shape and constraints needed before use. Await asynchronous work, observe rejections, and handle errors according to the project's conventions. Preserve cancellation, timeout, retry, and cleanup behavior where relevant. Keep secrets and sensitive values out of logs and test artifacts.
6. **Check relevant quality concerns.** Consider security, privacy, accessibility, performance, reliability, and browser or platform compatibility when they affect the task. Follow the project's existing standards and avoid adding unrelated rules.
7. **Verify and review.** Start with the narrowest relevant test, lint, build, or runtime check, using the project's package manager and local scripts. Review relevant VS Code Problems separately from commands run in a terminal. A clean Problems panel does not prove tests, lint, build, or runtime behavior passed. Inspect the final diff for accidental edits, missing cases, exposed data, and documentation that no longer matches behavior. Report the exact checks run and anything not verified.

## JavaScript examples

### Validate parsed external data

The example accepts the result of `JSON.parse`. Parsing can itself throw, and a parsed object still needs runtime checks before its properties are trusted.

```js
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readMessage(value) {
  if (!isRecord(value) || typeof value.message !== "string") {
    return undefined;
  }

  return value.message;
}
```

### Test a behavior with Node.js

This example uses the built-in test runner in Node.js 20 or later. Save the function above as `message.js` in an ES module package, or use the file extension and module format required by the project.

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readMessage } from "./message.js";

test("rejects an API message that is not a string", () => {
  assert.equal(readMessage({ message: 42 }), undefined);
});
```

Run the project's existing test command when one is configured. For a standalone ES module example, Node.js can run this test file with `node --test`.

## Augx skills, modules, and provider loading

This repository stores Augx skills as flat Markdown files under `skills/<category>/`. The current CLI supports `augx skill list`, `show`, `search`, `validate`, `inject`, and `load`. For example, `augx skill inject javascript-vscode` prints the skill content. The CLI does not install a provider-native skill file or authenticate with an assistant; whether command output is passed into a chat depends on the caller.

Augx extension modules have a separate `module.json`, rules, and `augx link`, export, and mirror workflows. Those distribution commands apply to modules, not this skill file. Do not claim that linking or exporting a module loads an Augx skill.

Provider-native skills and rules use host-specific locations and frontmatter. This Augx file is not a provider-native `SKILL.md` bundle as-is. To use its guidance through a host's native loader, create a separate file in that host's documented format and location, retaining its required frontmatter and directory structure. Otherwise, provide the output of `augx skill inject javascript-vscode` to the current assistant explicitly. Do not claim automatic discovery across products.

The existing JavaScript modules `augment-extensions/coding-standards/js` and `augment-extensions/coding-standards/html-css-js` contain language and web-development rules. Use applicable module guidance when it is linked or otherwise available. This skill complements those rules and does not replace them.

## VS Code assistant and provider compatibility

Sources below were checked on **2026-12-12**. A model provider, assistant product, editor, extension, and instruction format are different things. A provider's API does not establish that it supplies a VS Code extension. The table describes documented host behavior, not every model available inside each host.

| Product and VS Code path | Product type | Native instructions or skills | Augx use and limitation | Primary source and notes |
|---|---|---|---|---|
| Augment Code VS Code extension; Auggie CLI | Coding assistant extension and CLI | Augment's VS Code release notes say malformed skills in `.augment` appear in Settings. Auggie CLI docs specify `.augment/skills/<name>/SKILL.md`, relevance-based loading, and `/skill:<name>`. The CLI docs do not establish that every VS Code extension version has identical discovery or invocation behavior. | `augx skill inject javascript-vscode` prints this Augx file. Augx is a separate CLI from Auggie. | [Augment VS Code release notes](https://www.augmentcode.com/changelog/vscode-0-901-1-stable-release-notes), [Auggie Agent Skills](https://docs.augmentcode.com/cli/skills) |
| GitHub Copilot in VS Code | VS Code coding assistant and agent harness | Native Agent Skills use a directory containing `SKILL.md`, commonly `.github/skills/<name>/SKILL.md`. Copilot can load relevant skills automatically and supports explicit invocation. | Augx injection is explicit output for the current context. It does not create or register a Copilot skill. | [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills), [VS Code skill locations](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) |
| OpenAI Codex IDE extension in VS Code | Coding assistant IDE extension; its VS Code harness is experimental | Codex skills use `.agents/skills/<name>/SKILL.md`, with required native `name` and `description` metadata. Codex can select skills by relevance or use `/skills` and `$` invocation in its IDE extension. The VS Code Codex integration may be unavailable under enterprise-managed settings. | Augx injection prints this file. Adapt it to the Codex skill directory and metadata for native discovery. | [Codex IDE extension](https://developers.openai.com/codex/ide/), [Codex skills](https://developers.openai.com/codex/skills/), [VS Code harness reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) |
| Anthropic Claude Code in VS Code | Coding agent with an official VS Code extension | Project skills use `.claude/skills/<name>/SKILL.md`. Claude Code can select relevant skills and supports explicit slash invocation. | Augx injection is explicit output. Create a separate Claude Code skill for native loading. | [Claude Code in VS Code](https://code.claude.com/docs/en/vs-code), [Claude Code skills](https://code.claude.com/docs/en/skills) |
| Google Gemini Code Assist Standard or Enterprise in VS Code | IDE assistant extension tied to Google Cloud plans | The Code Assist IDE documentation describes rules entered through the `Geminicodeassist: Rules` VS Code setting. No native Agent Skill directory was documented in the Code Assist IDE sources checked. New Standard and Enterprise subscriptions are currently unavailable; the setup guide requires an active subscription. | Augx injection can be provided manually in chat. It does not configure Code Assist settings or install a native skill. Do not infer Gemini CLI behavior from Code Assist docs. | [Code Assist setup and availability](https://docs.cloud.google.com/gemini/docs/codeassist/set-up-gemini), [Code Assist IDE rules](https://docs.cloud.google.com/gemini/docs/codeassist/chat-gemini) |
| Amazon Q Developer in VS Code | IDE assistant extension with chat and agentic coding | Project Markdown rules in `.amazonq/rules/` are automatically used as IDE chat context. AWS documents rules rather than a native skill format. | Augx injection is explicit output that can be adapted to a project rule. AWS plans to end support for Amazon Q IDE plugins on 2027-04-30. | [Amazon Q IDE support](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-in-IDE.html), [Amazon Q project rules](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/context-project-rules.html) |
| Continue IDE extension for VS Code | Provider-neutral coding assistant extension | Continue project rules live in `.continue/rules/` and apply in Agent, Chat, and Edit modes. The official docs checked do not describe a native Agent Skills loader. | Use `augx skill inject` output explicitly, or adapt it into a Continue rule. | [Continue rules](https://docs.continue.dev/customize/rules) |
| Cline extension for VS Code | Provider-neutral coding agent extension | Workspace skills use `.cline/skills/<name>/SKILL.md`; Cline loads relevant skills and also offers slash-command invocation. | Augx injection prints the content. Adapt it to Cline's directory and native `SKILL.md` metadata for discovery. | [Cline skills](https://docs.cline.bot/customization/skills) |
| Roo Code VS Code extension | Provider-neutral coding agent extension | Project skills can use `.roo/skills/<name>/SKILL.md`. Roo also documents a cross-agent `.agents/skills/<name>/SKILL.md` location. Skills load when relevant. | Augx injection prints the content. Adapt it to a native Roo or shared Agent Skills directory for discovery. | [Roo Code skills](https://docs.roocode.com/features/skills) |

Cursor and Windsurf are separate editor products, not VS Code extensions by default. This repository's Augx export and mirror paths materialize modules only; they do not distribute this skill.

## Verification limits

- A skill file being present in this repository does not prove that an assistant loaded it. Verify the host's native discovery or provide the CLI output explicitly.
- A provider's documented skill or rule path does not convert this Augx file into that format.
- Model availability, product plans, host settings, and provider loading behavior can change. Recheck the linked primary sources when relying on this matrix later.
- Report editor diagnostics, automated tests, builds, and manual provider behavior as separate kinds of evidence.

```prompt
You are a senior software engineer and application security engineer specializing in Node.js tooling, reusable developer guidance, and the Model Context Protocol (MCP).

## Objective

Implement a complete Augx example module at `augment-extensions/examples/mcp-server` with the expected module ID `examples/mcp-server`. It must provide a lightweight MCP server skeleton and client examples for tools, resources, and prompts that demonstrate safe local and remote patterns. Integrate the module with the existing `augx` CLI and `augx gui` so users can discover, inspect, browse, link, and unlink it through established workflows.

Treat this as an implementation task. Inspect the repository, make the necessary focused changes, add or update meaningful verification, and report what you actually completed. Do not stop after producing a plan.

## Repository context and boundaries

The repository is `C:\GitHub\augx\augment-extensions`, a Node.js and TypeScript CLI with Markdown extension modules. Inspect the current worktree before editing and preserve all staged, unstaged, untracked, and ignored user work. The prompt artifact is `ai-prompts/mcp-server.md`; treat it as the implementation brief and do not edit it as part of the module implementation.

The repository already has MCP CLI functionality and OpenSpec requirements for MCP transports, process lifecycle, configuration integrity, and wrapper safety. Read the applicable current specs and code, including `openspec/specs/mcp-transport/spec.md`, `openspec/specs/mcp-process-lifecycle/spec.md`, `openspec/specs/mcp-config-integrity/spec.md`, and `openspec/specs/mcp-wrapper-safety/spec.md` when present. The new work is an educational module. Do not change or duplicate MCP CLI behavior unless investigation proves a specific gap is in scope.

The terminal GUI uses manifest-driven discovery and read-only module asset browsing. Inspect `cli/docs/GUI_ARCHITECTURE.md`, `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, the relevant tests, and `scripts/verify-gui-package.cjs`. Do not add a hard-coded MCP GUI branch or a second module registry unless evidence and a failing test show that generic discovery is insufficient.

## Required workflow

1. Read applicable `AGENTS.md` files, the project context, module-authoring guidance, package scripts, validators, active OpenSpec changes, and relevant coordination data. Check for an existing Beads task or OpenSpec change that covers this module. Reuse it when appropriate and follow repository policy for tracking. Do not hand-edit `.beads/issues.jsonl`.
2. Inspect current example modules, especially `augment-extensions/examples/design-patterns`, plus other comparable modules with server or client code. Verify the canonical module ID, directory, required metadata fields, recommended files, asset inventory rules, version conventions, character-count calculation, catalogs, and packaging behavior from current code and validators. Follow those conventions rather than copying an outdated module.
3. Trace current discovery, validation, list, search, show, link, unlink, GUI browse, and package flows. Record any demonstrated integration gap before changing shared CLI or GUI code.
4. Check current first-party MCP protocol documentation and the official SDK documentation for the selected language. Record URLs and access dates in the module's source index if the current module convention calls for one. Verify version-sensitive claims instead of relying on memory. Clearly distinguish protocol requirements from SDK, transport, host, and deployment behavior.
5. Implement the smallest complete module and integration change. Reuse existing patterns. Keep unrelated changes out of the diff, avoid unnecessary dependencies, do not bump the root workspace version, and do not perform release or publication work.
6. Review the complete diff and worktree. Run focused validation first, then broader applicable checks. Follow repository delivery instructions, stage only task-owned files, and report accurately if any required delivery step cannot be completed safely.

Think through investigation and design step by step internally. Report concise evidence and decisions without revealing private reasoning. Do not invent repository contents, protocol behavior, API names, test results, or compatibility claims.

## Module content

Create useful, complete material for developers building or consuming MCP servers. Include the files required by the current module schema and conventions. This will normally include synchronized `module.json` and `metadata.json`, a substantive `README.md`, `CHANGELOG.md`, and meaningful files under `examples/`. Add `VERSION`, `sources.md`, rules, or other assets only when current schema and peer modules support them. Include an `examples/README.md` if appropriate. Do not create empty or placeholder files. Keep manifests, inventories, categories, tags, compatibility data, GUI assets, versions, and character counts accurate wherever the current schema uses them. Calculate counts with the repository's canonical tool after content is final.

Provide a minimal server example that demonstrates registering at least one safe tool, one resource, and one prompt. Include client examples for local stdio and remote Streamable HTTP where supported by the selected official SDK. Explain setup, prerequisites, startup, shutdown, and how to exercise each example. Keep examples small enough to understand and complete enough to validate. Use one language and SDK where practical; select them from repository conventions and current official support rather than adding several languages without a demonstrated need.

Use synthetic data and harmless operations. Validate tool inputs against the SDK's current schema mechanisms, bound input and output size, handle protocol and transport errors, and avoid exposing environment values or request contents in logs. Do not include real credentials, private data, environment-specific paths, destructive tools, shell execution tools, unrestricted filesystem access, or arbitrary network access. Use obvious placeholders for any configuration values. Do not imply that linking the module installs an SDK, runtime, server, or external service.

For local stdio examples, use a fixed executable and argument list, avoid shell interpolation, keep protocol output separate from diagnostic output, and document safe process cleanup. For remote examples, use Streamable HTTP rather than deprecated HTTP+SSE. Default remote endpoints to HTTPS with normal TLS verification, keep secrets in environment variables, bound time and response size, and avoid logging credentials. Demonstrate loopback-only development defaults. If the example hosts an HTTP server, document and demonstrate appropriate authentication, Origin or Host validation, and a restrictive CORS policy. Do not present an unauthenticated public listener as safe. Do not run examples against public services or make network calls during routine tests.

Clearly label security assumptions and distinguish local development settings from production requirements. Cross-reference existing Augx MCP guidance when useful, but do not turn this examples module into a duplicate description of Augx CLI implementation details.

## Augx and GUI integration

The module must be discovered exactly once under `examples/mcp-server`, with accurate display metadata and useful search terms. Verify existing behavior for CLI list, search, show, validation, link, and unlink. Verify that `augx gui` can find the module, display its details, browse its README and declared examples as static read-only assets, and link or unlink it using the current project-scope and confirmation flow.

Update generated catalogs through their generator. Update curated catalogs, coordination data, specs, package verification, or other explicit inventories only where current repository conventions require it. Preserve unrelated entries and settings. Add focused module integration coverage and extend the packaged-consumer verifier only as needed to prove manifest discovery and availability of declared assets. Change shared discovery or GUI code only when an observed failing behavior demonstrates that the generic implementation is insufficient.

## Testing and verification

Add deterministic tests that prove observable behavior, using existing test frameworks and fixtures. Cover applicable cases:

- Positive path: valid manifests, unique discovery, search terms, show and validation behavior, module asset inventory, CLI link and unlink, GUI search and browse, GUI link and unlink, and packaged asset availability.
- Negative path: invalid metadata, missing or undeclared assets, unsafe asset paths, invalid tool input, malformed client configuration, and safely handled transport or protocol errors.
- Boundaries: repeated link and unlink, cancellation, preservation of pre-existing sibling links and unrelated project settings, bounded inputs and outputs, and cleanup after failed or interrupted local processes.
- Examples: validate code examples with available repository tooling. Where a runnable smoke test is appropriate, use an isolated temporary fixture and a local synthetic server. Do not contact public endpoints, use credentials, or require a real remote MCP service.
- Regression: confirm existing module discovery, search, browsing, package behavior, GUI behavior, and MCP CLI contracts remain unchanged.

Do not add meaningless coverage, weaken or skip valid tests, or claim manual terminal, external server, provider, or network validation unless it occurred. Map every acceptance criterion and material risk to at least one test or verification step. Run the focused module test first, then relevant CLI and GUI tests, package verification, lint, type checking, build, and broader suites as useful. Report every executed command and result. List skipped checks and why they were skipped. Never describe unexecuted checks as passing.

## Acceptance criteria

The task is complete when:

1. A complete, safe, lightweight module exists at the canonical path and ID, with substantive documentation and usable server and client examples for tools, resources, prompts, local stdio, and remote Streamable HTTP.
2. Version-sensitive MCP claims are verified against first-party protocol and SDK sources, and documented with URLs and dates when repository conventions provide a source index.
3. Example prerequisites and commands are clear, examples use synthetic data, and no routine test requires a public endpoint, real credential, or external service.
4. Module manifests and all declared files, tags, versions, counts, and catalogs are valid and synchronized according to current repository conventions.
5. CLI discovery and lifecycle commands work, and `augx gui` can search, inspect, browse, link, and unlink the module through the existing generic flow.
6. Packaged-consumer checks prove the manifest and browsable assets are included and usable after installation.
7. Positive, negative, boundary, and regression coverage passes for the changed behavior, with unverified environment-specific checks disclosed.
8. The final diff contains only task-related changes and preserves unrelated work.

## Constraints

- Follow the repository's current agent, OpenSpec, Beads, module, testing, and delivery instructions.
- Preserve all pre-existing work. Do not stage, commit, or include unrelated changes.
- Do not add a second module registry, duplicate MCP CLI behavior, unrelated refactors, speculative abstractions, or dependencies without clear evidence and need.
- Do not weaken security controls, validation, or existing tests to obtain a passing result.
- Do not claim completion, execution, or test success without evidence. State material assumptions and unresolved risks.
- Do not use em-dashes in any generated content, documentation, code comments, test descriptions, summaries, or other written output.

## Final report

Finish with a concise report containing the outcome, design basis, files changed, module contents, tests and commands with results, remaining risks or skipped checks, and tracking or delivery state. Include this verification matrix:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

Do not claim full completion if an acceptance criterion is unmet or relevant verification failed.
```

# Augment Extensions

## Give every coding assistant the same trusted project guidance.

Augment Extensions brings reusable, versioned coding standards, domain rules, workflows, and examples into one module library. Choose the guidance your project needs and manage it with the `augx` CLI.

[Get the npm package](https://www.npmjs.com/package/@mytechtoday/augment-extensions) · [Start the quickstart](#quickstart) · [Browse the module catalog](#module-catalog) · [Augx website](https://mytech.today/tools/augx/augx.html) · [Media kit](https://mytech.today/tools/augx/media-kit.html) · [See npm downloads](https://mytech.today/tools/augx.html#npm-downloads)

[![Version](https://img.shields.io/badge/version-3.10.20-blue.svg)](https://github.com/mytech-today-now/augment-extensions) [![License](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE) [![npm](https://img.shields.io/badge/npm-%40mytechtoday%2Faugment--extensions-red.svg)](https://www.npmjs.com/package/@mytechtoday/augment-extensions)

MIT licensed · Install with npm · Add modules as your project grows.

Source package version: **3.10.20**. This patch adds 17 workflow modules, linked-module list transfer commands, and expanded security incident response guidance. See the [3.10.20 changes](CHANGELOG.md#31019---2027-01-01).

**Distribution surfaces:** Augment Code · Claude Code · Cursor · Windsurf · GitHub Copilot · `AGENTS.md` · Agent Skills

See the [host integration and Ollama support matrix](docs/host-integrations.md) for current host capabilities, static export paths, live context support, and official provider sources.

## How it works

| Discover | Select | Distribute |
| --- | --- | --- |
| Find focused guidance with `augx search typescript`. | Link the modules your project needs with `augx link coding-standards/typescript`. | Export linked guidance with `augx export --target all` or mirror a module into native rule folders with `--mirror`. |

See the [cross-platform distribution guide](augment-extensions/workflows/cross-platform/README.md) for export and mirror paths. Run `augx integrations` to inspect verified host and Ollama capabilities.

## Browse the module library.

Five catalog sections follow the alphabetical module ID groups used by the CLI and GUI: coding standards, domain rules, examples, visual design, and workflows. Open any module README for its full scope and contents.

[Browse the source on GitHub](https://github.com/mytech-today-now/augment-extensions/tree/main/augment-extensions) · [Browse the complete module catalog](#module-catalog) · [Filter by module name or identifier](https://mytech.today/tools/augx.html#module-catalog)

| Category | Modules | Description |
| --- | ---: | --- |
| [Coding standards](#coding-standards) | 60 | Practical guidance for languages, frameworks, platforms, and development tools. |
| [Domain rules](#domain-rules) | 36 | Subject-focused rules for software architecture, security, data, SEO, sales, marketing, and platforms. |
| [Examples](#examples) | 8 | Reusable project examples that show how patterns and integrations can fit together. |
| [Visual design](#visual-design) | 1 | Interface design guidance, vendor palettes, design references, and responsive validation. |
| [Workflows](#workflows) | 67 | Step-by-step processes and integrations for recurring development and team tasks. |

Get the [alphabetized, two-column module names](docs/marketing/names.txt) as a plain-text list.

## Start with one module

Install Augx, initialize it in your project:

```bash
npm install --global @mytechtoday/augment-extensions
augx init
```

Then choose a module:
```bash
augx search typescript
augx link coding-standards/typescript
augx export --target all
augx context setup --host droid       # inspect the no-write preview
augx context setup --host droid --yes # apply after reviewing the preview
augx list --linked
```

Or ask your AI:

```chat
link the Augx modules that are appropriate for this repo.
Then inspect "augx export --target agents-md" and
"augx context setup --host all".
```

Then start vibe coding.

Use the [platform-specific quickstart](#quickstart), read the [CLI reference](#cli-reference), or see the [Latest release](./CHANGELOG.md#31019---2027-01-01). For questions, contact [myTech.Today](mailto:sales@mytech.today) or [open a GitHub issue](https://github.com/mytech-today-now/augment-extensions/issues). Augment Extensions is maintained by Kyle C. Rode at myTech.Today; [read Kyle's profile](https://mytech.today/tools/augx.html#about-kyle).
## Table of Contents

- [How it works](#how-it-works)
- [Browse the module library](#browse-the-module-library)
- [Start with one module](#start-with-one-module)
- [Why This Exists](#why-this-exists)
- [Quickstart](#quickstart)
  - [macOS install and first run](#macos-install-and-first-run)
  - [Linux install and first run](#linux-install-and-first-run)
  - [Windows install and first run](#windows-install-and-first-run)
  - [WSL install and first run](#wsl-install-and-first-run)
- [Changes Since npm v3.10.18](#changes-since-npm-v31018)
- [Changes Since npm v3.10.17](#changes-since-npm-v31017)
- [Changes Since npm v3.10.13](#changes-since-npm-v31013)
- [Changes Since npm v3.10.11](#changes-since-npm-v31011)
- [Changes Since npm v3.10.10](#changes-since-npm-v31010)
- [Changes Since npm v3.10.9](#changes-since-npm-v3109)
- [Changes Since npm v3.10.8](#changes-since-npm-v3108)
- [Changes Since npm v3.10.7](#changes-since-npm-v3107)
- [Changes Since npm v3.10.6](#changes-since-npm-v3106)
- [Changes Since npm v3.10.5](#changes-since-npm-v3105)
- [Changes Since npm v3.10.4](#changes-since-npm-v3104)
- [Changes Since npm v3.10.3](#changes-since-npm-v3103)
- [Changes Through npm v3.10.3](#changes-through-npm-v3103)
- [Changes Through npm v3.10.2](#changes-through-npm-v3102)
- [Changes Through npm v3.10.1](#changes-through-npm-v3101)
- [What's New in 3.10.0](#whats-new-in-3100)
- [Changes Through npm v3.9.0](#changes-through-npm-v390)
- [What's New in 3.9.0](#whats-new-in-390)
- [What's New in 3.7.5](#whats-new-in-375)
- [What's New in 3.7.4](#whats-new-in-374)
- [What's New in 3.7.3](#whats-new-in-373)
- [What's New in 3.7.2](#whats-new-in-372)
- [What's New in 3.7.1](#whats-new-in-371)
- [What's New in 3.6.1](#whats-new-in-361)
- [What's New in 3.6.0](#whats-new-in-360)
- [What's New in 3.5.1](#whats-new-in-351)
- [What's New in 3.5.0](#whats-new-in-350)
- [TypeSafe API Key Setup](#typesafe-api-key-setup)
- [Concepts](#concepts)
- [CLI Reference](#cli-reference)
- [Cross-Platform Distribution](#cross-platform-distribution)
- [Automatic Rule Refresh in Chat](#automatic-rule-refresh-in-chat)
- [Coordination Manifest Schema](#coordination-manifest-schema)
- [MCP Integration](#mcp-integration)
- [OpenSpec Integration](#openspec-integration)
- [Beads Integration](#beads-integration)
- [Authoring Modules](#authoring-modules)
- [Operability](#operability)
- [Project Layout](#project-layout)
- [Testing and Validation](#testing-and-validation)
- [Module Catalog](#module-catalog)
- [Per-Tool Consumer Notes](#per-tool-consumer-notes)
- [Contributing](#contributing)
- [About myTech.Today](#about-mytech-today)
- [License](#license)

## Why This Exists

The supported tools provide project-level instruction surfaces: Augment Code reads `.augment/`; Claude Code reads `CLAUDE.md` and `.claude/rules/`; Cursor reads `.cursor/rules/*.mdc`; Windsurf reads `.windsurfrules` and `.windsurf/rules/`; GitHub Copilot reads `.github/copilot-instructions.md` and `.github/instructions/`; and compatible coding agents can read project `AGENTS.md` files and Agent Skills.

Three problems compound as a project grows:

1. **Budget.** Augment Code limits `.augment/` to roughly 49,400 characters. Comprehensive coding standards, security rules, workflow guidance, and worked examples can exceed that budget as a project grows.
2. **Duplication.** Without a structural layer, teams maintain four or five parallel copies of the same guidelines, one per tool. Edits drift. Tools fall out of sync. A change to a TypeScript naming rule has to be made in five places by hand.
3. **Context discipline.** Rules embedded inline in a giant rules file cannot be selectively loaded, and they mix static guidance with volatile data like task state. The agent ends up parsing prose for state that should come from a live source.

Augment Extensions answers all three. Modules live in `augment-extensions/` and can be selected for each project. The `augx` CLI links the modules a project needs, then aggregates them into native static instruction or skill files (`augx export`) or materializes per-module files for its existing mirror targets (`augx link --mirror`). A coordination manifest in `.augment/coordination.json` tracks which specs are active, which tasks are in flight, which rules govern which files, and which mirror entries were materialized as symlinks versus copies. When the project declares a Beads MCP server, supported exports can inline a static instruction that directs the consuming agent to the live task source instead of embedding stale snapshots. Static export does not install hooks or configure model providers.

The result: rules are authored once in plain Markdown and JSON, versioned per module, and can be distributed to the supported tools from the same source.

## Quickstart

Choose the installation guide for the environment running your project tools: [macOS](#macos-install-and-first-run), [Windows](#windows-install-and-first-run), [Linux](#linux-install-and-first-run), or [WSL](#wsl-install-and-first-run). Keep Node.js, npm, the global Augx install, and your project commands in the same environment. In WSL, Windows npm can create an `augx` shim that cannot find Linux `node`.

Install the CLI globally and link a module:

```bash
npm install -g @mytechtoday/augment-extensions

# In the project that will consume the modules
augx init
augx link coding-standards/typescript
augx list --linked
```

Mirror the module into one or more tools' native per-module rules locations:

```bash
augx link coding-standards/typescript --mirror cursor,windsurf
```

Or aggregate every currently linked module into one tool's single-file rules artifact:

```bash
augx export --target claude-code
augx export --target all --dry-run               # paths and projected byte counts only
augx export --target agents-md --preview-content # complete planned output, no writes
```

From a clean clone to a working `CLAUDE.md`, `.cursor/rules/augx-coding-standards-typescript.mdc`, and `.windsurf/rules/augx-coding-standards-typescript.md` is four commands.

### macOS install and first run

Use macOS Terminal and install or select a macOS build of Node.js 16 or newer with npm. This is the package's declared Node.js minimum. Keep Node.js, npm, the global Augx install, and project commands in this same macOS environment.

The runtime section below documents CLI support for Linux and Windows, and the current release validation runs on those operating systems. macOS is not listed in the current support or validation matrix, so these steps describe a local install path and do not establish macOS compatibility.

Confirm that Node.js and npm resolve to macOS-native paths and that Node reports the macOS platform:

```bash
node --version
npm --version
node -p "process.platform"  # must print darwin
command -v node
command -v npm
npm config get prefix
```

The command paths and npm prefix should belong to your macOS installation, such as `/opt/homebrew`, `/usr/local`, or a path under your home directory, not a Windows or WSL environment.

If the global npm prefix is not writable or npm reports a permissions error, use a user-owned prefix instead of `sudo`. For the default macOS zsh shell, add its `bin` directory to `PATH` for this and new Terminal sessions:

```bash
npm config set prefix "$HOME/.npm-global"
printf '\nexport PATH="$HOME/.npm-global/bin:$PATH"\n' >> "$HOME/.zprofile"
source "$HOME/.zprofile"
npm config get prefix
```

If you use another shell, add `export PATH="$HOME/.npm-global/bin:$PATH"` to that shell's login startup file and open a new terminal.

Install Augx globally with npm and verify that its command resolves and starts:

```bash
npm install --global @mytechtoday/augment-extensions
command -v augx
augx --version
augx --help
```

From the macOS project where you want to use the extensions, initialize Augx and link a relevant module:

```bash
cd /path/to/your/project
augx init
augx link coding-standards/typescript
augx list --linked
```

### Linux install and first run

Augx requires Node.js 16 or newer and npm. Check that both are available, install the CLI, and verify it starts:

```bash
node --version
npm --version
npm install --global @mytechtoday/augment-extensions
augx --version
augx --v
augx version
augx -h
augx --h
augx --help
```

If npm reports a permissions error for its global package directory, use a user-owned prefix instead of running npm with `sudo`:

```bash
npm config set prefix "$HOME/.local"
export PATH="$HOME/.local/bin:$PATH"
npm install --global @mytechtoday/augment-extensions
```

Add the `PATH` export to your shell startup file so `augx` remains available in new terminals. If you use a Node version manager that already provides a user-writable global package directory, keep that configuration.

From the project where you want to use the extensions, initialize Augx and link the guidance that fits the project:

```bash
cd /path/to/your/project
augx init --no-optional-rules
augx link coding-standards/java
augx link coding-standards/spring
augx link workflows/agent-engineering
augx list --linked
```

### Windows install and first run

Use Windows PowerShell or Windows Terminal for a repository opened with Windows tools. Augx requires Node.js 16 or newer and npm. Confirm that Node.js, npm, and npm's global prefix are Windows-native before installing:

```powershell
node --version
npm --version
node -p "process.platform"  # must print win32
Get-Command node, npm | Select-Object Name, Source
npm config get prefix       # should be a Windows path
```

Install Augx with Windows npm and verify the command resolves from Windows:

```powershell
npm install --global @mytechtoday/augment-extensions
Get-Command augx | Select-Object Name, Source
augx --version
```

If PowerShell cannot find `augx`, make sure the Windows npm global directory shown by `npm config get prefix` is on your user `Path`, then open a new terminal. Do not install from WSL when you plan to run Augx from Windows tools.

From the Windows repository where you want to use the modules, initialize Augx and link the guidance you need:

```powershell
Set-Location C:\path\to\your\project
augx init --no-optional-rules
augx link coding-standards/typescript
augx list --linked
```

### WSL install and first run

Run the install from a WSL Linux terminal with Linux Node.js and npm. Windows npm can add a shell wrapper under `/mnt/c/Users/.../AppData/Roaming/npm`; that wrapper runs `node`, so it fails with `node: not found` when Linux Node is missing from the WSL `PATH`.

Check that the selected tools and npm prefix belong to Linux before installing:

```bash
node --version
node -p 'process.platform'  # must print linux
command -v npm              # must be a Linux path, not /mnt/c/...
npm config get prefix       # must be a Linux path, not /mnt/c/...
```

If `node` is missing or `process.platform` prints `win32`, install a Linux build of Node.js and npm inside WSL using your preferred Linux Node version manager. Ensure its `bin` directory is on `PATH` before the imported Windows npm directories. Then install and verify Augx from WSL:

```bash
npm install -g @mytechtoday/augment-extensions
command -v augx             # should resolve to a Linux path
augx --version
```

From a checkout of this repository, `bash scripts/check-wsl-augx.sh` checks the selected Node, npm, global prefix, and Augx command without requiring Augx itself to start. If it reports a Windows path, correct the Linux Node/npm `PATH` order, reinstall Augx from WSL, and open a new terminal.

The check is also included in the npm package. If `command -v augx` points into the Windows npm directory, run it directly from that installation:

```bash
AUGX_BIN=$(command -v augx)
bash "$(dirname "$AUGX_BIN")/node_modules/@mytechtoday/augment-extensions/scripts/check-wsl-augx.sh"
```

Link only the modules you need. Run `augx gui` to browse modules, inspect their content, and manage links interactively. See [CLI Reference](#cli-reference) for initialization, linking, exporting, and other commands.

## Changes Since npm v3.10.18

The published npm v3.10.18 package came from source commit [8e91986](https://github.com/mytech-today-now/augment-extensions/commit/8e919868052155956acb8ce42238f99cbf6e0f0c). Since that publication, this patch adds 17 workflow modules and linked-module list transfer commands.

### Added

- Add Accessibility Testing, Cloud Security Posture Management, Compliance Evidence, Coverage Enforcement, Network Security, Penetration Testing, Performance Testing, Secrets Hygiene, Secure SDLC, Security Architecture Review, Security Awareness, Security Monitoring, Software Supply-Chain Security, Test Data Management, Test Debt, Threat Modeling, and Vulnerability Management workflows.
- Add `augx linked-modules export` and `augx linked-modules import` to transfer exact-version linked-module lists in validated JSON files, with rollback of newly linked modules when an import fails.

### Changed

- Expand Security Incident Response guidance for updated triage, containment, eradication, recovery, and follow-up practices.
- Update the npm dependency `js-yaml` to `^4.3.3`.
- Extend CLI and installed-package checks for workflow discovery, metadata, asset safety, search, linking, and catalog consistency. Refresh the maintained README inventory to 169 modules.

### Repository-only

- Add implementation prompts and OpenSpec records, refresh Beads and coordination data, and update marketing pages and release materials. These repository resources are not all included in the npm package.

## Changes Since npm v3.10.17

The npm v3.10.17 package was published from source commit [9743eb7](https://github.com/mytech-today-now/augment-extensions/commit/9743eb7e433dbd2513596014ae2454a12f51d58c). Since that publication, the source has added 27 modules and expanded module validation and package checks.

### New guidance modules

- Add Access Control and OWASP coding standards, Access Control and Privacy Engineering domain rules, OWASP ASVS guidance, and vulnerable/fixed security examples.
- Add 21 workflows for access control review, accessibility design, brand consistency, component design, data protection, design critique, design debt, design systems, documentation, end-to-end test orchestration, flaky test investigation, information architecture, interaction design, migration, mutation testing, responsive design, test generation and review, test strategy, UI design review, and visual design.

### CLI and package verification

- Recognize exact official Cursor and Claude Code documentation hosts during project-agnostic validation while continuing to warn about unknown and lookalike hosts.
- Retry transient Windows rename errors when atomically replacing the Augx extensions configuration.
- Extend module integration tests and packed-package GUI checks for the added module manifests, content, and assets.
- Include CHANGELOG.md in the npm package so the release notes linked from this README are available to package users.

### Repository updates

- Refresh the maintained and generated catalogs for the 152-module library.
- Update the Augx website with an npm downloads chart, new brand and social assets, and a media kit. Add implementation prompts and OpenSpec, Beads, and coordination records for the new work.

## Changes Since npm v3.10.13

The npm v3.10.13 package was published from source commit [41c87b8](https://github.com/mytech-today-now/augment-extensions/commit/41c87b8a7d1cc1867dac0b991fada1f18f89feb5). The 3.10.16 release added those examples, 14 workflow modules, an interactive npm downloads chart, and refreshed multi-tool exports. The newer changes are summarized in [Changes Since npm v3.10.17](#changes-since-npm-v31017).

### Modules and package integration

- Add the Agent Harness example for bounded deterministic task loops, validated contracts, and stable dependency-graph execution.
- Add MCP Server examples for local stdio tools, resources, and prompts plus a bounded Streamable HTTP client.
- Add five workflow modules for local AI stacks, prompt engineering, release pipelines, security review, and token budgeting, with CLI discovery and installed GUI support.
- Add pointer and keyboard date selection to the npm downloads chart while retaining the exact daily values table and broken-axis details.
- Extend packed-package verification to browse the new workflow modules and their assets.
- Allow valid examples modules without a rules/ directory, and include the new examples in CLI discovery, catalogs, and packed-package verification.
- Update the README module inventory to 110 manifests, including six examples.

### Repository-only updates

- Add prompts for the new workflow modules and refresh the marketing page and generated native rule exports. These files are not included in the npm package.

## Changes Since npm v3.10.11

The 3.10.12 source adds a dedicated workflow selection to the Augment Extensions Module Manager.

- Add `Link / Unlink Workflow Modules` to `augx gui`, populated from discovered `workflows/` modules so new workflow modules appear in the focused selection.

## Changes Since npm v3.10.10

The 3.10.11 source adds four modules and their CLI, terminal-manager, package, and OpenSpec integration.

### Modules and package integration

- Add Appium coding standards for compatibility, sessions, locators, native and hybrid contexts, isolation, diagnostics, accessibility, and CI.
- Add React Native Testing Library standards for setup, component rendering, accessible queries, interactions, async behavior, and test boundaries.
- Restore the OpenSpec workflow and add the Beads task workflow for change planning, task tracking, dependencies, handoffs, and safe synchronization.

### Repository-only updates

- Add Appium implementation prompts, standalone pre-mortem issue prompts, a dated pre-mortem report, and archived OpenSpec records.
- Refresh the README inventory, module catalogs, marketing catalog, and alphabetized module names.
- Keep the prompts, pre-mortem report, archived OpenSpec records, and marketing assets out of the npm package.

## Changes Since npm v3.10.9

The npm package [3.10.9](https://www.npmjs.com/package/@mytechtoday/augment-extensions/v/3.10.9) was published from source commit [21362bf](https://github.com/mytech-today-now/augment-extensions/commit/21362bf91f4e27310d2f16bdc7d2e254b7ddeb50). The 3.10.10 source adds Supabase guidance and its CLI and packaged GUI integration. Repository-only documentation updates are listed separately and are not included in the npm package.

### Modules and package integration

- Add the Supabase guidance module for platform architecture, local development, Auth, authorization, Storage, Realtime, Edge Functions, testing, and compatibility.
- Include Supabase in CLI discovery and packaged GUI integration.

### Repository-only updates

- Add OpenSpec coverage for Supabase discovery, asset browsing, linking, and cancellation.
- Refactor the README overview and module library summary to follow the marketing page's product story, supported tools, category descriptions, search link, and install path. Add an alphabetized, two-column plain-text module names list; keep the full module catalog and technical references below.
- Refresh the README, marketing catalog, and module-name list to cover all 99 manifests. These documentation changes are not included in the npm package.

The main-branch workflow compares the latest stable GitHub Release source with npm's latest published `gitHead`, then plans one validated release candidate for the full unreleased main range. Documentation-only and report-only commits in that range are included. Each release includes the validated package archive, SHA-256 checksum, and source provenance. npm registry publication remains manual. See [GitHub Release Automation](docs/GITHUB_RELEASE_AUTOMATION.md) and the [npm publishing guide](docs/NPM_PUBLISHING.md).

## Changes Since npm v3.10.8

The npm v3.10.8 package was published from source commit [3dc4bce](https://github.com/mytech-today-now/augment-extensions/commit/3dc4bce8f165e53f13f1bf4ed7805e93c97d78cf). GitHub v3.10.8 was prepared from source commit [071765b](https://github.com/mytech-today-now/augment-extensions/commit/071765b29c17e8f27b67a26d171d4c3932bc07e5). This section summarizes repository changes after that npm source; repository-only items are not shipped in the npm package.

### Modules and package integration

- Add Flask, Jenkins Pipeline, and Rails coding-standards modules with rules, examples, source references, CLI and GUI discovery, and OpenSpec coverage.
- Add Elasticsearch domain rules for document modeling, mappings, lifecycle, queries, indexing, security, migrations, and operations.

### Repository-only updates

- Add implementation prompts for Elasticsearch, Flask, Jenkins, Rails, and Supabase, and refresh the Augment Extensions marketing page. These resources are not included in the npm package.

## Changes Since npm v3.10.7

The latest npm package, [3.10.7](https://www.npmjs.com/package/@mytechtoday/augment-extensions/v/3.10.7), was published from source commit [f511815](https://github.com/mytech-today-now/augment-extensions/commit/f511815579db3e6ae79324561d9997a7c76119ab). GitHub v3.10.7 was prepared from source commit [1b9c392](https://github.com/mytech-today-now/augment-extensions/commit/1b9c39225af03f1ed52e26b568b70d01524667bf). The following summarizes repository changes after the npm source; repository-only items are not shipped in the npm package.

### Documentation and repository marketing

- Expand the README module catalog with a complete guidance index and alphabetized module IDs.
- Add the repository-only X.com post in `docs/marketing/x-augment-extensions.md` with product positioning, supported tool names, and npm install/run commands. The post is not included in the npm package.
- Update the npm publishing guide to read the current version from the root `VERSION` file.

## Changes Since npm v3.10.6

The latest npm package, [3.10.6](https://www.npmjs.com/package/@mytechtoday/augment-extensions/v/3.10.6), was published from source commit [c9ac607](https://github.com/mytech-today-now/augment-extensions/commit/c9ac607471302ff8c1f164ebe4f8779179103a8f). GitHub v3.10.6 was prepared from [2658475](https://github.com/mytech-today-now/augment-extensions/commit/2658475937d0645a8005853003a039e232624ab4). This section summarizes repository changes since the npm source; items marked repository-only are not shipped in the npm package.

### Modules and package integration

- Add Docker, Kubernetes, PostgreSQL, and Redis domain-rules modules, plus Terraform, GraphQL, and NestJS coding standards, with CLI catalogs and GUI discovery, browsing, and linking.
- Add MATLAB coding standards with nine focused rules, official references, and static built-in-only examples. Integrate MATLAB in CLI and GUI discovery, browsing, linking, catalogs, package verification, and OpenSpec, while keeping GNU Octave separate.
- Match Terraform file extensions precisely and expand packed-consumer checks for module assets and linking behavior.

### Repository guidance and release support

- Update the software architecture evaluation and testing guidance.
- Add repository-only implementation prompts, dated pre-mortem reports and guidance, and archived OpenSpec records for module work, including MATLAB. These prompts, reports, and design records are excluded from the npm package.
- Continue validating release candidates against the published npm gitHead and GitHub Release source, with package archive, checksum, and source provenance attached to GitHub releases.

## Changes Since npm v3.10.5

At the time of this earlier summary, npm v3.10.5 was built from source commit [d6137fa](https://github.com/mytech-today-now/augment-extensions/commit/d6137faae127331f00c0c521f91e4a30234510eb). The following summarizes changes after that published source. Repository-only prompts and OpenSpec records are identified separately because they are not shipped in the npm package.

### New coding standards and domain guidance

- Add Docker and Kubernetes domain-rules modules with deployment, security, networking, operations, and validation guidance plus static examples.
- Add provider-neutral Terraform, GraphQL, and NestJS coding-standards modules with rules, examples, metadata, and source references.
- Add PostgreSQL and Redis domain-rules modules with version-aware guidance, examples, and operational boundaries.

### Module discovery and package verification

- Extend CLI catalogs and GUI discovery, browsing, and linking coverage for the new modules.
- Match `.tf`, `.tfvars`, `.tf.json`, and `.tfvars.json` paths to Terraform guidance without treating ordinary JSON files as Terraform.
- Expand the packed-consumer GUI verifier and module integration coverage for the added standards and domain rules.

### Repository-only prompts and specifications

- Add Terraform, GraphQL, and NestJS implementation prompts and OpenSpec design/task records. These repository resources are excluded from the npm package.

## Changes Since npm v3.10.4

The latest published npm package is [3.10.4](https://www.npmjs.com/package/@mytechtoday/augment-extensions/v/3.10.4), built from source commit [073ae1c](https://github.com/mytech-today-now/augment-extensions/commit/073ae1c924d243255cd70a129f3cc71581521b3f). The following summarizes later changes from the repository history. OpenSpec and coordination records are identified separately because they are not shipped in the npm package.

### MCP configuration and process safety

- Warn about legacy literal MCP environment values without displaying them, redact resolved secrets from failure diagnostics, and limit child-process environment inheritance to the configured boundary.
- Stop Augx-owned MCP process trees on abort or timeout while leaving unrelated processes running.

### Export, lifecycle, and mirror safety

- Validate configured export ignore patterns before use and fail early when the patterns are invalid.
- Confine lifecycle backup restoration to the selected project root.
- Keep hand-edited mirror targets during unlink while releasing their Augx ownership records.
- Resolve collection GUI version ranges to concrete local module versions.

### Compatibility and release validation

- Exercise packed consumers and `augx sync watch` on the declared Node.js 16 runtime across Windows and Linux.
- Correct Jest/Vitest inventory boundaries, GUI save-denial behavior, sync fixtures, and generated module counts; support release planning across legacy README layouts and source metadata conflicts; refresh the four cross-platform export snapshots for 3.10.5.
- Stabilize MCP process-tree tests by waiting for heartbeat readiness and handling cancellation outcomes throughout fixture startup.
- Reset process exit state after init command tests and wait for failed skill child processes to close before returning, keeping the full test run and Windows cleanup reliable.

### Repository-only specifications and task records

- Add or archive OpenSpec records for MCP configuration integrity, lifecycle restore confinement, export ignore validation, and Node.js 16 validation. These design and task records are not included in the npm package.

## Changes Since npm v3.10.3

The latest published npm package is [3.10.3](https://www.npmjs.com/package/@mytechtoday/augment-extensions/v/3.10.3), built from source commit [4b5336a](https://github.com/mytech-today-now/augment-extensions/commit/4b5336aebcd857d0b33bf4ef74140ddc006ebb96). The following summarizes changes since that source. Repository-only prompts and OpenSpec records are identified separately because they are not shipped in the npm package.

### New domain standards

- Add standalone Sales, Pricing, and Marketing domain-rule modules with dedicated topic guidance, examples, schemas, and module metadata.

### Export, mirror, and coordination reliability

- Validate configured export targets and preflight all destinations before writing; write generated guidance atomically to avoid partial files.
- Recover interrupted mirror operations safely, recover coordination locks held by dead owners, and bound OpenSpec fallback watchers.
- Scope OpenSpec migration cleanup to the project root supplied to the command.

### Lifecycle and MCP safety

- Stream lifecycle ZIP archives within safe resource limits and reject links at archive roots.
- Terminate Augx-owned MCP process trees when commands are cancelled and prevent MCP configuration paths from escaping their selected root.

### Package and repository maintenance

- Remove the package self-dependency and strengthen the packed-consumer verification path.
- Update module catalogs and archived Beads issue guidance; ignore temporary CLI smoke artifacts.
- Add regression coverage for target validation, atomic export, mirror recovery, coordination races, lifecycle archives, MCP path containment, and package behavior.

### Repository-only prompt

- Add a React coding-skill prompt under `ai-prompts/`; it is not included in the npm package.

## Changes Through npm v3.10.3

The npm v3.10.3 package was published from source commit [4b5336a](https://github.com/mytech-today-now/augment-extensions/commit/4b5336aebcd857d0b33bf4ef74140ddc006ebb96). Its changes after npm v3.10.2 are recorded here; [Changes Since npm v3.10.3](#changes-since-npm-v3103) covers later workspace work.

### Node.js coding standards

- Add a Node.js coding-standards module with runtime, module and package interface, asynchronous work, filesystem and process boundaries, testing, diagnostics, and performance guidance, plus examples and CLI/GUI catalog coverage.

### CLI and repository guidance

- Make `augx init beads` report native embedded-Dolt readiness without changing Beads files.
- Check local module content against the requested version before `augx link` writes linked configuration and serialize linked-extension and MCP configuration mutations to prevent lost updates.
- Add repository-only TypeScript and JavaScript VS Code workflow skills with implementation prompts, a provider-neutral React coding skill, and a dated repository pre-mortem report.

## Changes Through npm v3.10.2

The npm v3.10.2 package was published from source commit [5e8400c](https://github.com/mytech-today-now/augment-extensions/commit/5e8400c6dee295d0093eddc4a550454eebb0629f). This section records the changes included in that release after npm v3.10.1. Repository-only prompts and reports are identified separately; [Changes Through npm v3.10.3](#changes-through-npm-v3103) covers the next published package, and [Changes Since npm v3.10.3](#changes-since-npm-v3103) covers later workspace changes.

### Automatic module-rule refresh

- Add live refresh adapters for local GitHub Copilot sessions, Gemini CLI, and Muse Code alongside Codex and Claude Code. Adapters reread current linked rules and follow each host's documented prompt, resume, and compaction lifecycle. The detailed [host capability report](docs/reports/automatic-module-rule-refresh-2026-12-11.md) records unsupported surfaces and manual host checks that were not run.

### CLI and configuration reliability

- Centralize linked-module configuration persistence and refresh copy-based mirrors when `augx update` changes a module, while preserving hand-edited targets.
- Make module and skill scaffolding retryable, validate existing OpenSpec setup before initialization, serialize generated MCP metadata, and treat unsuccessful command-help probes as failures.
- Reject invalid pinned versions before saving or updating linked modules.

### MCP transport and file watching

- Require HTTPS for remote MCP endpoints, allow HTTP only for loopback development, and keep certificate validation enabled.
- Support `augx sync watch` on Node.js 16 Linux and handle atomic replacement of Beads JSONL exports. Release validation includes a disposable Node.js 16 watcher check on Windows and Linux.

### Release policy

- The main workflow compares the latest GitHub Release source with npm's published `gitHead` and validates one candidate for the full unreleased range, including documentation-only and report-only changes. Publication still requires exact-candidate validation and matching provenance. npm publication and deployment remain separate operations.

### Repository-only prompts and report

- Add a cross-provider context-refresh implementation prompt and update the module-loading prompt. These prompts and the host capability report are repository documentation, not files shipped in the npm package.

## Changes Through npm v3.10.1

This section preserves the previous summary of work after npm v3.10.0, published from source commit `7584d63`, through npm v3.10.1, published from source commit `e974a01`. Repository-only material is identified separately; [Changes Through npm v3.10.2](#changes-through-npm-v3102) and [Changes Through npm v3.10.3](#changes-through-npm-v3103) summarize later published packages.

### New coding standards

- [**Vue Coding Standards**](augment-extensions/coding-standards/vue/README.md) add project-agnostic guidance for Vue single-file components, reactivity, lifecycle, state, accessibility, security, rendering, and hydration.
- [**Next.js Coding Standards**](augment-extensions/coding-standards/nextjs/README.md) cover App Router and Pages Router boundaries, server and client components, rendering, data and caching, route handling, security, accessibility, and performance.

### Automatic chat context refresh

Automatic chat context refresh supports Codex, Claude Code, Droid, local Copilot sessions, Gemini CLI, and Muse Code. Each adapter selects relevant linked rules and rereads current local files. Host-specific resume and compaction limits are listed in [Automatic Rule Refresh in Chat](#automatic-rule-refresh-in-chat).

### Safer CLI and MCP behavior

- **MCP environment secrets:** stdio `--env` values can use full `${NAME}` references, which Augx resolves from the parent process environment immediately before launch. Literal values require the explicit `--allow-plaintext-env` option. Diagnostics redact resolved values, and saved MCP configuration uses owner-only permissions on POSIX systems.
- **Pinned module configuration:** pin operations validate the existing `.augment/extensions.json` and fail without replacing malformed or invalid configuration. Pin updates use an atomic file replacement.
- **Mirrors:** `augx link --mirror` validates options before changing targets and treats multiple targets as one recoverable operation. Unlink preflights targets and Claude Code include stubs, preserves hand-edited targets, and rolls back single-module or collection cleanup when filesystem, mirror-manifest, or linked-config persistence fails. Incomplete rollbacks report recovery steps.

### Coordination reliability

Coordination manifest updates are serialized and saved atomically while preserving unrelated data. Beads task updates use the same shared manifest writer. OpenSpec sync refreshes all derived fields and marks archived specs or removes stale records when their source files disappear.

### Repository report

The repository also gained a dated [reliability and security pre-mortem report](ai-prompts/pre-mortem-2026-12-10-11-38-27.html). It is a repository review artifact, separate from the installed CLI and modules.

## What's New in 3.10.0

- **Provider Hub web-page style catalog** adds typed style entries to the `visual-design` module. Each entry records pinned stylesheet sources, custom-property tokens, typography, interaction states, mode overrides, and interpreted design guidance. The API can list all entries or look them up by stable ID using strict, case-insensitive matching.
- **Catalog expansion prompt** adds [`ai-prompts/increase-styles.md`](ai-prompts/increase-styles.md) with repository-grounded instructions for adding source-backed styles and examples.

## Changes Through npm v3.9.0

This cumulative overview covers the main user-facing changes included in the npm v3.9.0 package, built from source commit `0c31cd2`. Those changes were added after the v3.7.3 tag. [What's New in 3.10.0](#whats-new-in-3100) and [Changes Through npm v3.10.3](#changes-through-npm-v3103) cover later published releases; [Changes Since npm v3.10.3](#changes-since-npm-v3103) covers subsequent workspace changes.

### New coding standards and domain guidance

- [**Angular Coding Standards**](augment-extensions/coding-standards/angular/README.md) cover components, templates, dependency injection, state, forms, routing, HTTP, security, and testing.
- [**Appium Coding Standards**](augment-extensions/coding-standards/appium/README.md) cover server and client compatibility, sessions, locators, synchronization, native and hybrid contexts, isolation, accessibility, diagnostics, and CI.
- [**React Native Testing Library Standards**](augment-extensions/coding-standards/react-native-testing-library/README.md) provide project-agnostic, version-aware guidance for RNTL setup, queries, interactions, async behavior, accessibility assertions, and component-test boundaries.
- [**Assembly Coding Standards**](augment-extensions/coding-standards/assembly/README.md) provide architecture-aware guidance for x86-64 NASM, Linux ELF64, and the System V AMD64 ABI.
- [**AWS Coding Standards**](augment-extensions/coding-standards/aws/README.md) cover identity, SDK usage, data protection, resilience, infrastructure, operations, and cost.
- [**Azure Coding Standards**](augment-extensions/coding-standards/azure/README.md) cover Entra identity, RBAC, managed identities, SDK reliability, data and network protection, infrastructure, and operations.
- [**Apache Cordova Coding Standards**](augment-extensions/coding-standards/cordova/README.md) cover project structure, platform builds, WebView bridges, plugins, security, accessibility, and releases.
- [**Dart Coding Standards**](augment-extensions/coding-standards/dart/README.md) cover language features, packages, async code, testing, and application security.
- [**F# Coding Standards**](augment-extensions/coding-standards/fsharp/README.md) cover functional design, types, computation expressions, .NET integration, testing, and performance.
- [**Google Cloud Coding Standards**](augment-extensions/coding-standards/google-cloud/README.md) cover resource hierarchy, IAM, API reliability, data protection, resilience, infrastructure, observability, and cost.
- [**GraphQL Coding Standards**](augment-extensions/coding-standards/graphql/README.md) cover schema and operation contracts, resolver boundaries, null propagation, execution limits, transport concerns, evolution, testing, and observability.
- [**Kotlin Coding Standards**](augment-extensions/coding-standards/kotlin/README.md) cover Kotlin language and JVM practices, coroutines, errors, testing, security, and build tooling.
- [**Lua Coding Standards**](augment-extensions/coding-standards/lua/README.md) cover Lua 5.4 and 5.5, LuaJIT and Luau differences, module design, testing, and secure host boundaries.
- [**Perl Coding Standards**](augment-extensions/coding-standards/perl/README.md) cover naming, formatting, modules, errors, security, testing, and tooling.
- [**Python ML and AI Coding Standards**](augment-extensions/coding-standards/python-ml-ai/README.md) cover machine learning, data pipelines, model evaluation, LLM inference, operations, security, and privacy.
- [**TensorFlow Coding Standards**](augment-extensions/coding-standards/tensorflow/README.md) cover TensorFlow and Keras compatibility, tensor contracts, model training, `tf.data`, execution, performance, serialization, and artifact safety.
- [**R Coding Standards**](augment-extensions/coding-standards/r/README.md) cover base R data types, functions, package APIs, testing, reproducibility, imports, security, and performance.
- [**Ruby Coding Standards**](augment-extensions/coding-standards/ruby/README.md) cover Ruby conventions, objects, modules, errors, tests, security, and dependency management.
- [**SQL Coding Standards**](augment-extensions/coding-standards/sql/README.md) cover dialect-aware queries, parameter binding, schema changes, performance, transactions, and testing.
- [**AI Development**](augment-extensions/domain-rules/ai-development/README.md) covers cross-language RAG and Hugging Face workflows, including embeddings, tuning, inference, evaluation, and safe AI systems.
- [**SEO Guidance**](augment-extensions/domain-rules/seo/README.md) covers search intent, useful content, crawl and index controls, canonicalization, structured data, rendering, local or regional considerations, and evidence-based verification. Search-platform behavior is dated and should be checked against the target engine's current official documentation.
- [**Sales Standards**](augment-extensions/domain-rules/sales/README.md) covers sales-only discovery, qualification, solution fit, objections, negotiation, proposals, closing, account management, CRM operations, and forecasting. Marketing guidance is out of scope.
- [**Marketing Standards**](augment-extensions/domain-rules/marketing/README.md) covers brand positioning, SEO, content, social and email marketing, paid media, conversion optimization, measurement, and compliance.

### CLI, interoperability, and reliability

- Make Beads and OpenSpec initialization selectable through `augx init`, and keep base initialization independent of optional Jev setup.
- Expand `augx gui` discovery and browsing for coding standards, with module-specific CLI and package-consumer coverage.
- Add Streamable HTTP transport to the MCP server and preserve the configured registration order.
- Expand PowerShell Pester guidance and C# examples for .NET 10 and .NET 11, and release TypeScript standards 2.1.0.
- Add ordered GitHub release candidates with exact-candidate validation and verified package assets, while keeping npm publication separate.
- Remediate audited npm dependency issues and make offline RAG guidance abstain when retrieved evidence does not support an answer.

### What's New in 3.9.0

- Add scoped Assembly coding standards for x86-64 NASM, Linux ELF64, and the System V AMD64 ABI, with generic source-context aliases and offline C interoperability examples.
- Plan ordered GitHub release candidates for unreleased main commits, validate each exact candidate across the supported Node.js and operating system matrix, and publish its validated package archive, checksum, and provenance after all candidates pass.
- Add reusable coding-standards implementation prompts for AWS, Azure, Cordova, and TypeScript.
- Retire local release scripts that stage broad working-tree changes or push release tags manually; keep npm registry publication separate from GitHub Releases.
- Refresh cross-platform export snapshots to match the current workspace version and keep Jest-only suites out of the Vitest inventory.

### What's New in 3.7.5

- Add `domain-rules/ai-development` with cross-language RAG and Hugging Face guidance and a dependency-free offline Python example.
- Cover CLI and GUI discovery and management, catalogs, package contents, exports, and mirrors for the AI Development module.

### What's New in 3.7.4

- **Patch release metadata** synchronizes the workspace and package version metadata and refreshes current-version documentation.

### What's New in 3.7.3

- **Rust Coding Standards** add ownership, API, error, safety, concurrency and testing guidance, plus a standard-library-only Rust 2021 example that declares Rust 1.70.
- **Rust integration** adds automatic source context and synchronized catalog, CLI, GUI and package checks.
- **Playwright and workflow updates** add browser testing guidance and examples, update Beads storage documentation, and stop tracking machine-specific host hook files.

### What's New in 3.7.2

- **Aggregate module update results** separate persisted updates, unchanged modules, skipped pins, and failures so scripts can distinguish full success from partial completion.
- **Safe partial update recovery** preserves successful saved changes, reports failures with safe reason codes and targeted retry guidance, and returns a nonzero status while failures remain. A failed manifest save preserves the prior manifest and reports zero committed updates.

### What's New in 3.7.1

- **Vitest 4 coverage gate** checks the configured CLI and workflow source inventory against statement, branch, function, and line thresholds, with isolated reports separate from Jest.
- **Coverage gate rehearsal** verifies that under-covered sources fail, complete coverage recovers, and an incomplete repository inventory fails closed.

### What's New in 3.6.1

- **Company information on Exit** follows `Goodbye!` with myTech.Today services, the Omaha and Lincoln service area, experience, and a sales contact.
- **Direct service and resume links** point to [mytech.today](https://mytech.today) and the [resume and experience page](https://mytech.today/tools/resume.html).

### What's New in 3.6.0

- **First-chat Jev check** completes automatic setup through owned Codex or Claude Code startup/prompt hooks and the fixed-input `verify_chat` MCP tool.
- **Understandable saved diagnostics** show when the check is waiting, completed, or failed in init and `augx decision doctor`.
- **Existing request limits** cover the one-time public sample, with no silent retry or allowance increase. A successful ordinary chat judgment can also complete the check.

### What's New in 3.5.1

- **Windows context recovery** preserves selected rule paths across compaction using portable path separators and accepts previously saved Windows paths.
- **Clearer Jev chat guidance** explains selective use for ambiguous classification and evidence ranking, and identifies the straightforward messages that are skipped.

### What's New in 3.5.0

- **Guided Jev onboarding** in interactive `augx init` offers skip, offline capability, automatic chat, a one-time live probe, or automatic chat plus a live probe. See the [Decision Layer guide](augment-extensions/workflows/decision-layer/README.md).
- **Host readiness checks** report Codex and Claude Code executable availability before host selection, then report project registration integrity and local MCP health independently.
- **Explicit consent and request ceilings** keep the automatic-chat cumulative ceiling separate from the one-time live-probe ceiling. Automatic chat requires `TYPESAFE_API_KEY` and data-class consent; including internal data requires a separate explicit choice. Secrets and restricted data are prohibited.
- **Live-probe confirmation** shows the synthetic public sample, selected model, and request ceiling before a final default-no confirmation. Offline setup makes no provider call.
- **Safe initialization defaults** keep Jev optional: `augx init --yes` and non-interactive initialization do not enable Jev or provider access. Cancellation, unavailable hosts, and missing credentials preserve base initialization.

**Jev runs selectively during chat**, when the coding agent needs help classifying an ambiguous task or ranking relevant evidence. Greetings, straightforward questions, exact lookups, and arithmetic are skipped.

When automatic chat is first configured, a separate one-time setup check confirms the Jev connection at the start of the first chat.

For optional automatic Jev judgments in normal chat, configure the native MCP integration once for Codex or Claude Code:

```bash
augx link workflows/decision-layer
augx decision setup --host codex --automatic --requests 6 --dry-run
augx decision setup --host codex --automatic --requests 6
augx decision doctor
```

Use `--host claude-code` for Claude Code. Review the plan and public-data consent before setup, then restart the host and trust or approve the project. Terminal setup makes no provider calls; live requests need `TYPESAFE_API_KEY` in the host's environment. Automatic setup schedules a **first-chat Jev connection check**. In the first trusted chat, a startup/prompt hook asks the agent to call `verify_chat` once with a fixed public sample, briefly explain the result, and continue your task. This uses at most one request from the saved automatic allowance. The result is saved and shown by `augx decision doctor`; successful ordinary chat judgments also complete the check without an extra sample request.

Run `augx init` in an interactive terminal to use the guided onboarding flow. Its summary shows `First-chat Jev connection check: WAITING FOR FIRST CHAT (scheduled automatically)` until the chat tool receives a validated Jev response, then shows the saved verification time. A failed check reports its reason and does not silently retry or increase your allowance. This guided setup check confirms the chat connection. During ordinary work, Jev remains selective: the host model chooses eligible ambiguous classification or evidence-ranking decisions. Registration, local health checks, and scripted tests are separate from real chat evidence; see the [verification follow-up](docs/followups/jev-init-host-and-provider-verification.prompt.md).

## TypeSafe API Key Setup

### Obtain a key

1. Open the [TypeSafe API Keys page](https://console.typesafe.ai/keys). This is a TypeSafe credential, separate from your Codex sign-in or any OpenAI API key.
2. Sign in or create a TypeSafe account. If you were invited to an organization, sign in with the invited email address.
3. Select the organization that will use the API, open its **API Keys** section, and create a key. Developers and administrators can create keys. The organization needs available credits. See TypeSafe's [account signup guidance](https://help.typesafe.ai/articles/4519713419-how-do-i-create-or-activate-my-account-after-an-invitation-or-waitlist-approval) and [API key access rules](https://help.typesafe.ai/articles/8310295754-who-can-create-and-manage-api-keys).
4. Copy the key and keep it private. Keys belong to the organization, and its members can see and use them. Per-key permissions and spend limits are not available.

### Make the key available to your IDE

Augx reads `TYPESAFE_API_KEY` from the process environment. Set it before starting the IDE or coding host, then restart that application so it inherits the new value. Setting a variable only in an integrated terminal after the IDE has started may not pass it to the IDE's MCP server.

#### Windows

1. Open Start and search for **Edit environment variables for your account**.
2. In **User variables**, choose **New**.
3. Set **Variable name** to `TYPESAFE_API_KEY` and **Variable value** to the key. Save the dialog.
4. Close all windows for your IDE and coding host, then open them again. If a fresh process still does not see the variable, sign out of Windows and back in.
5. In a new PowerShell terminal inside the IDE, check presence without displaying the key:

   ```powershell
   if ([string]::IsNullOrWhiteSpace($env:TYPESAFE_API_KEY)) { 'TYPESAFE_API_KEY is missing' } else { 'TYPESAFE_API_KEY is set' }
   ```

#### Linux

For a Bash login shell, add the variable to your user profile so it is available in future sessions. For Zsh, use `~/.zprofile` in steps 2 and 3.

1. Fully quit the IDE and coding host.
2. Open `~/.profile` in a text editor and add this line, replacing the placeholder with your key. Do not put the key in a shell command or project file.

   ```bash
   export TYPESAFE_API_KEY='paste-your-key-here'
   ```

3. Restrict the profile to your account, then load it in a terminal:

   ```bash
   chmod 600 ~/.profile
   source ~/.profile
   ```

4. Launch the IDE from that terminal so it inherits the variable. For VS Code, run `code .`; use your IDE's launcher command for another editor. If you launch from the desktop menu instead, sign out and back in first so the desktop session can reload its environment.
5. In the IDE's integrated Bash terminal, check presence without displaying the key:

   ```bash
   if [ -n "${TYPESAFE_API_KEY:-}" ]; then printf 'TYPESAFE_API_KEY is set\n'; else printf 'TYPESAFE_API_KEY is missing\n'; fi
   ```

The Linux profile stores the value as plain text outside the repository. Use a local secret manager if you need encrypted storage. Environment variables are available to processes running under your account, so do not share the key or commit it to source control.

After starting the host, run `augx decision doctor` to check local credential availability. Doctor does not contact TypeSafe; provider connectivity requires a separately confirmed live request. For Codex, restart the project session and check `/mcp` for `augx_decision`.

## Runtime Compatibility

The package declares Node.js `>=16` and builds the CLI as CommonJS. The CLI supports Linux and Windows, including Linux executables and Windows command wrappers for external tools. It loads Chalk synchronously for command output, so it uses Chalk 4, which supports the fluent color and bold methods used by the CLI and can be required from CommonJS on Node 16. Chalk 5 is ESM-only and fails when loaded by this CommonJS entry point on Node 16. Inquirer remains on version 9 and is loaded with native dynamic import only when an interactive prompt is needed. UUID remains unchanged because the CLI startup path does not import it.

## Concepts

### Modules

A module is a directory under `augment-extensions/` with a `module.json` manifest, a `rules/` directory of Markdown files, and optional `examples/` and `CHANGELOG.md`. Modules are versioned per semver, project-agnostic, and addressable by their canonical id (for example `coding-standards/typescript`, `workflows/cross-platform`, `domain-rules/security`).

Four module categories exist:

The [Security Architecture Review workflow](augment-extensions/workflows/security-architecture-review/README.md) guides evidence-based architecture assessment for least privilege, defense in depth, and zero trust.

- **coding-standards** - language-, framework-, or platform-specific guidance. Currently shipped: Access Control, Angular, Appium, Assembly, AWS, Azure, Bash, C, C#, C++, Cordova, CSS, Dart, Data Protection, Django, Fortran, F#, Go, Google Cloud, GraphQL, HTML, HTML+CSS+JS, Java, JavaScript, Jest, Kotlin, Lua, NestJS, Next.js, Perl, PHP, Playwright, PowerShell, Python, Python ML and AI, Q, R, React, React Native Testing Library, Ruby, Rust, MATLAB, Scala, Spring Framework and Spring Boot, SQL, Swift, TensorFlow, Terraform, TypeScript, Vue.
- **domain-rules** - subject-matter guidance independent of language. Currently shipped: API Design, Database, Data Protection and Privacy Engineering, Design (color), Docker, Kubernetes, MCP, PostgreSQL, Redis, Sales Standards, Security, SEO/Sales/Marketing, Software Architecture, WordPress, WordPress Plugin. The `visual-design/` module ships alongside as a sibling tree with vendor and domain palettes and the typed Provider Hub web-page style catalog.
- **workflows** - process integration for authorization review, spec-driven development, task tracking, incident response, code review, release notes, multi-tool distribution, local AI tooling, knowledge management, documentation authoring, observability, cost monitoring, experimentation, quality gates, design systems, responsive and visual design, and human decision gates. Currently shipped: access-control-review, accessibility-design, agent-engineering, agent-memory, agent-self-critique, ai-content-pipeline, beads, brand-consistency, code-review, component-design, cost-control, coverage-enforcement, cross-platform, data-protection-workflow, decision-layer, design-critique, design-debt, design-system, documentation, experimentation, flaky-test, human-in-the-loop, incident-response, information-architecture, interaction-design, knowledge-sync, local-ai-stack, migration, mutation-testing, network-security, observability, performance-testing, openspec, prompt-engineering, quality-gates, release-notes, release-pipeline, responsive-design, security-architecture-review, security-review, test-generation, test-review, test-strategy, token-budget, tool-calling, ui-design-review, visual-design.
- **examples** - canned working examples that illustrate the rules. Currently shipped: agent-harness, agent-loop-demo, design-patterns, gutenberg-block-plugin, mcp-server, owasp-vulnerable-fixed, rest-api-plugin, woocommerce-extension.

The [Agent Engineering workflow](augment-extensions/workflows/agent-engineering/README.md) covers scoped agents, harnesses, bounded loops, and dependency graphs with validated contracts and runnable deterministic local examples. Link it with `augx link workflows/agent-engineering` from a checkout or package that contains the module.

The [C++ Coding Standards](augment-extensions/coding-standards/cpp/README.md) module covers ownership, APIs, errors, the standard library, templates, concurrency, builds, testing, security, and performance. Link it with `augx link coding-standards/cpp`; its dependency-free examples use C++17. The C module remains independently available for C code.

The [C# Coding Standards](augment-extensions/coding-standards/csharp/README.md) module covers .NET baselines, APIs, nullability, resource ownership, async cancellation, LINQ, security and testing, with dependency-free net8.0/C# 12 examples. Link it with `augx link coding-standards/csharp`. In `augx gui`, search C#, csharp, C sharp or c-sharp; search C++ or cpp for the separate C++ module. Both support details, static source assets and independent link/unlink without a compiler or SDK. Already configured context hooks recognize .cs/.csproj and common C++ source/header paths; linking guidance does not install those hooks.

The [Rust Coding Standards](augment-extensions/coding-standards/rust/README.md) module covers editions, MSRV, ownership, APIs, errors, unsafe code, concurrency, testing, security, and performance. Its example uses Rust 2021, MSRV 1.70, and only the standard library; consuming project configuration remains authoritative. Search Rust in `augx gui` or link it with `augx link coding-standards/rust`.

The [Scala Coding Standards](augment-extensions/coding-standards/scala/README.md) module covers project baselines, typed APIs, collections, errors, resources, concurrency, testing, security, and Scala 2.13/3 compatibility. The consuming project's compiler, build, and supported versions remain authoritative. Search Scala, `scala-standards`, `Scala 2.13`, or `Scala 3` in `augx gui`, or link `coding-standards/scala`. Examples are static source and require no Scala installation to browse.

The [Haskell Coding Standards](augment-extensions/coding-standards/haskell/README.md) module covers compiler and language baselines, type-driven APIs, purity, laziness, errors, IO, resources, concurrency, testing, packaging, and security. The examples use Haskell 2010 syntax; each consuming project's compiler, extensions, package constraints, targets, and CI remain authoritative. Search Haskell, `haskell-standards`, Haskell 2010, or GHC in `augx gui`, or link `coding-standards/haskell`. GUI browsing is static and does not compile or execute the examples.

The [AWS Coding Standards](augment-extensions/coding-standards/aws/README.md) module provides cross-language guidance for AWS identity, SDKs, data protection, resilience, infrastructure changes, operations, and cost. AWS is not mapped to a source extension. Its declared metadata tags make it searchable and eligible for automatic context when linked and relevant. Search AWS or Amazon Web Services in `augx gui`, or link `coding-standards/aws`.

The [Azure Coding Standards](augment-extensions/coding-standards/azure/README.md) module provides cross-language guidance for Microsoft Entra identity, Azure RBAC, SDK reliability, data and network protection, resilience, infrastructure changes, observability, and cost. Azure is a cloud platform, not a programming language, and has no source extension mapping. Pair it with the standards for the project's actual language and framework. Search Azure, Microsoft Azure, Azure SDK, Azure RBAC, or Azure security in `augx gui`, or link `coding-standards/azure`. Its examples are static review material and require no Azure tools or credentials.

The [Access Control Coding Standards](augment-extensions/coding-standards/access-control/README.md) module provides project-agnostic application authorization guidance for RBAC, ABAC, ReBAC, policy-as-code, object and tenant checks, privileged actions, and revocation. Use it with [Security Guidelines](augment-extensions/domain-rules/security/README.md) for general secure coding. It adds no Augx enforcement, provider, or policy engine. Search Access Control or authorization in `augx gui`, or link `coding-standards/access-control`.
The [Google Cloud Coding Standards](augment-extensions/coding-standards/google-cloud/README.md) module provides cross-language Google Cloud platform guidance for resource hierarchy, IAM, workload identity, API reliability, data protection, resilience, infrastructure changes, observability, and cost. Google Cloud is not a programming language and has no source extension mapping. Search Google Cloud, Google Cloud Services, GCP, or GCS in `augx gui`, or link `coding-standards/google-cloud`. GCS is an alias for this platform module; Cloud Storage is one service-specific static example. Reading and linking require no Google account, credentials, SDK, or billable project.

The [GraphQL Coding Standards](augment-extensions/coding-standards/graphql/README.md) module provides framework-neutral guidance for SDL, operation contracts, resolver and request-context boundaries, input coercion, null propagation, execution controls, compatibility, transports, testing, and observability. It has no automatic file-extension mapping and adds no GraphQL runtime or parser dependency. Search GraphQL, graphql-standards, GraphQL schema, SDL, or gql in `augx gui`, or link `coding-standards/graphql`. Its examples are static review material and make no provider or network requests.

The [Terraform Coding Standards](augment-extensions/coding-standards/terraform/README.md) module provides provider-neutral HCL and Terraform guidance for module design, versions, state and secrets, reviewed plans, safe refactoring, testing, and operations. Terraform is an infrastructure configuration language and workflow, not a cloud provider. Search Terraform, HashiCorp Terraform, HCL, or terraform-standards in `augx gui`, or link `coding-standards/terraform`. When linked, automatic context can use exact .tf, .tfvars, .tf.json, and .tfvars.json paths; ordinary .json files do not identify Terraform. Examples are static and require no Terraform CLI, provider, credentials, or cloud access.

The [Apache Cordova Coding Standards](augment-extensions/coding-standards/cordova/README.md) module provides project-agnostic guidance for Cordova CLI workflows, platform compatibility, bridge and lifecycle behavior, plugins and permissions, WebView content security, testing and diagnostics, and signing. Cordova is a cross-platform framework, not a source language; pair it with the standards for the app's JavaScript or TypeScript code. Search Apache Cordova, Cordova, cordova-android, cordova-ios, or cordova-browser in `augx gui`, or link `coding-standards/cordova`. Static examples need no Cordova CLI, SDK, credentials, or device.

The [Node.js Coding Standards](augment-extensions/coding-standards/nodejs/README.md) module covers runtime compatibility, package module formats and exports, asynchronous lifecycle, errors, configuration, filesystem and stream boundaries, child processes, security, testing, diagnostics, and performance. It is separate from general JavaScript syntax and framework guidance. Search Node.js, nodejs, or CommonJS in `augx gui`, or link `coding-standards/nodejs`. The consumer's supported runtime remains authoritative, and examples are static source with no added package dependencies.

The [NestJS Coding Standards](augment-extensions/coding-standards/nestjs/README.md) module covers feature modules, dependency injection, the request pipeline, validation, security, adapter-sensitive behavior, persistence boundaries, lifecycle, and testing. Search NestJS, Nest.js, nest-js, or nestjs-standards in `augx gui`, or link `coding-standards/nestjs`. NestJS, TypeScript, Node.js, adapter, and test versions remain the consuming project's choice. The examples are static and require no added package dependencies.

The [MATLAB Coding Standards](augment-extensions/coding-standards/matlab/README.md) module provides project-agnostic guidance for release baselines, functions, array and data contracts, numerical correctness, resource safety, testing, performance, security, and portability. It sets no universal MATLAB release or toolbox baseline and treats GNU Octave as a separate implementation. Search MATLAB, matlab-language, or matlab-standards in `augx gui`, or link `coding-standards/matlab`. Browsing guidance and examples is static and does not run MATLAB code.

The [Django](augment-extensions/coding-standards/django/README.md), [Fortran](augment-extensions/coding-standards/fortran/README.md), [GraphQL](augment-extensions/coding-standards/graphql/README.md), [Haskell](augment-extensions/coding-standards/haskell/README.md), [Java](augment-extensions/coding-standards/java/README.md), [Jest](augment-extensions/coding-standards/jest/README.md), [Jenkins](augment-extensions/coding-standards/jenkins/README.md), [NestJS](augment-extensions/coding-standards/nestjs/README.md), [Next.js](augment-extensions/coding-standards/nextjs/README.md), [Node.js](augment-extensions/coding-standards/nodejs/README.md), [Playwright](augment-extensions/coding-standards/playwright/README.md), [Spring](augment-extensions/coding-standards/spring/README.md), [Swift](augment-extensions/coding-standards/swift/README.md), [Terraform](augment-extensions/coding-standards/terraform/README.md), [Vue](augment-extensions/coding-standards/vue/README.md), and [Scala](augment-extensions/coding-standards/scala/README.md) standards are also independently discoverable. All twenty-four (`aws`, `azure`, `cordova`, `cpp`, `csharp`, `django`, `fortran`, `google-cloud`, `graphql`, `haskell`, `java`, `jest`, `jenkins`, `matlab`, `nestjs`, `nextjs`, `nodejs`, `playwright`, `rust`, `scala`, `spring`, `swift`, `terraform`, and `vue`) can be searched, inspected, selected, and linked independently in `augx gui`; you can also link any of them with `augx link coding-standards/<name>`. Cross-language data classification, encryption, key management, retention, secure deletion, and logging guidance is available through [Data Protection Coding Standards](augment-extensions/coding-standards/data-protection/README.md).

The [Decision Layer workflow](augment-extensions/workflows/decision-layer/README.md) adds an optional TypeSafe integration with project-local software setup, eleven typed decision capabilities, bounded local workers, independent artifact verification, recovery, and labeled evaluation. Link it with `augx link workflows/decision-layer` and explicitly run setup. To enable selective native chat judgments once, use `augx decision setup --host codex --automatic --requests 6` (or `--host claude-code`) after reviewing the dry-run and public-data consent. Restart and trust/approve the project in the host. Saved runtime policy controls requests; ordinary discovery and static exports do not activate it. See the module guide for exact host support, fixtures, verification gaps, limits and removal.

### Automatic Rule Refresh in Chat

See the [host integration and Ollama matrix](docs/host-integrations.md) for requested products, provider configuration evidence, and the automated-versus-live test boundary. The [context refresh report](docs/reports/automatic-module-rule-refresh-2026-12-11.md) retains prior lifecycle research.

Augx can refresh relevant linked rule files automatically in Codex, Claude Code, Droid, GitHub Copilot local sessions, Gemini CLI, and Muse Code. Setup and disable default to a read-only preview. Review the exact Augx-owned hook entries, then pass `--yes` to apply them:

```bash
augx context setup --host all
augx context setup --host all --yes
augx context status
```

With `--yes`, setup writes `.codex/hooks.json`, `.claude/settings.json`, `.factory/settings.json`, `.github/hooks/augx-context-refresh.json`, `.gemini/settings.json`, and `.muse/hooks.json` within the selected project. Review each preview before applying it and trust the project in the host. Droid requires `augx` available on `PATH`. Codex and Claude Code keep their existing project trust steps. Copilot requires a local VS Code, Copilot app, or Copilot CLI session, a trusted workspace, `chat.useHooks` enabled, no blocking enterprise policy, and `augx` available on `PATH`. This setup does not provision the CLI into cloud jobs. Gemini CLI may prompt you to review the project hook. Muse Code requires a trusted project folder.

Codex and Claude Code refresh on each user prompt and on their documented compact or resume events. Droid refreshes on user prompt submission and its configured resume or compaction `SessionStart` events. Copilot refreshes the transformed prompt before it reaches the model and restores saved selection on session resume. Its hook does not provide a context-producing compaction event, so the next user turn is the refresh path after compaction. Gemini CLI refreshes at `BeforeAgent` and on session resume. It does not inject during compaction, so its next user turn is the recovery path. Muse Code refreshes at `UserPromptSubmit` and restores current rules after resume or compaction through `SessionStart`.

Each prompt is evaluated against linked module metadata, rule headings, referenced rule paths, and supported source paths. Current complete selected rule files are reread and injected with canonical module IDs, versions, relative file paths, and SHA-256 hashes. Context budgets are 24,000 characters for Codex, 9,000 for Claude Code, Droid, Copilot, and Gemini CLI, and 1,800 for Muse Code to stay below its hook output cap. The context matcher is separate from the optional Jev / TypeSafe Decision Layer workflow.

Codex and Claude Code hook files contain checkout-specific executable paths and remain gitignored; run setup in each checkout and repeat it after moving a checkout or changing Node.js. The Droid, Copilot, Gemini, and Muse configurations call the `augx` executable on `PATH`; review those project files before committing them for team use.

Augx stores only a schema version, host, project root, hashed session key, update time, canonical module IDs, selection modes, and relative rule paths for each session under the local user state directory. It does not store prompt text, transcripts, or rule contents. Each refresh checks current links and versions without fetching remote modules or changing pinned versions. Diagnostics identify missing links, unavailable versions, unsafe paths, unreadable files, and budget omissions. Injected context contains relative file paths and does not expose local absolute source paths.

Augment Code remains available through native rules. The Cursor desktop application was renamed Grok Build; the Augx `cursor` export and mirror targets remain available as static rules. Grok Build's `sessionStart` can add initial context, while its prompt hook only allows or blocks and `preCompact` is observational. Windsurf remains available through static export and mirrors. Its former hook documentation URL currently redirects to Devin Local documentation, so Augx does not claim a verified current Windsurf lifecycle contract. Grok Bot's enterprise inference hook uses an external endpoint for allow or deny verdicts. Gemini web chat and the Muse consumer app are distinct from Gemini CLI and Muse Code. These surfaces do not meet Augx's local per-turn rule refresh contract. OpenAI and Anthropic are provider names; their supported host adapters are Codex and Claude Code. Review removal with `augx context disable --host all`, then apply it with `--yes`; edited hooks and unrelated settings are preserved.

### Linked vs. mirrored vs. exported

These three verbs are orthogonal and stack:

- **Linked** means a module is recorded in the project's `.augment/extensions.json` as one of the rule sets this project pulls from. It does not by itself write into any tool's rules surface.
- **Mirrored** means the linked module's `rules/` content has been materialized into one or more tools' per-module rules locations, one target file (or directory) per module. `augx link --mirror` writes these.
- **Exported** means the union of all currently linked modules has been concatenated into the single aggregated rules file each tool expects (`CLAUDE.md`, `.cursor/rules/augx.mdc`, `.windsurfrules`, `.github/copilot-instructions.md`). `augx export` writes these.

A project can use export only, mirror only, both, or neither. The two surfaces never share a target path.

### Coordination manifest

`.augment/coordination.json` is the harmonizer. It stores four kinds of relationships:

- **Specs** - active OpenSpec proposals or canonical specs, each with the tasks they spawned, the rules that govern them, and the file patterns they affect.
- **Tasks** - Beads issue ids referenced from specs, with the rules they applied while running.
- **Rules** - the `.augment/rules/` files that apply to specs and tasks.
- **Files** - the working-tree files created or modified under a given spec/task pair, with the rules that were in force at the time.

Two additional blocks, `export` and `mirrors`, are populated by the CLI when cross-platform features are in use. Both are optional and forward-compatible: loaders ignore unknown keys silently and missing keys preserve prior behavior.

### Context engineering, in practice

A consequence of the linked/mirrored/exported split is that the context an agent sees before it reasons can be tuned per tool, per module, and per session. Mirrored modules let you commit one file per module to source control and selectively prune what each tool sees. Aggregated exports keep the agent's static surface lean by routing volatile data (task state, dependency graphs) to the Beads MCP server instead of inlining it in the rules file. The repo's defaults push hard in this direction: exports inline an MCP wiring snippet only when a Beads MCP server is declared, and they never embed live task data.

## CLI Reference

Every command below is implemented by the `augx` binary shipped from `cli/`. Flags marked as defaults appear when omitted.

### Project lifecycle

#### `augx init`

Initialize Augment Extensions in the current project. Creates `.augment/extensions.json`, installs the `.augment/rules/character-count-management.md` and `.augment/rules/no-em-dash.md` rules, and generates `.augment/COMMAND_HELP.md` for Augx plus the integrations detected from repository files. Beads is detected from `.beads/` and OpenSpec from `openspec/`; globally installed commands alone do not enable either integration. When local Beads files are detected, plain init also reports native embedded-Dolt readiness without changing Beads files. Interactive init also offers optional Jev setup after base initialization.

```bash
augx init                          # interactive
augx init -y                       # accept optional-rule defaults, skip Jev without consent
augx init --no-optional-rules      # skip optional-rule prompts; Jev remains separate
augx init --from-submodule         # initialize when augment-extensions/ is a git submodule
augx init beads                    # check native Beads embedded-Dolt readiness
augx init Beads                    # same Beads mode, case-insensitive
augx init openspec                 # initialize only OpenSpec
augx init OpenSpec                 # same OpenSpec mode, case-insensitive
augx init open spec                # accepted two-word OpenSpec alias
augx init Open Spec                # two-word alias, case-insensitive
augx init OPENSPEC                 # OpenSpec mode, case-insensitive
```

The explicit Beads mode runs a bounded, read-only check of the native embedded-Dolt store. It reports success only when the Beads CLI can open that store, exits with a failure status when readiness cannot be confirmed, and never creates or overwrites Beads files or compatibility exports. Initialize a new Beads project with `bd init` or follow the Beads recovery workflow for an existing clone, then rerun the check. The OpenSpec mode runs the installed `openspec init --tools none --scope project --no-animation` command only when `openspec/` is absent, then shows where to find its project guidance. Augx does not install either tool. These explicit modes do not rerun core Augx setup or the other integration.

#### `augx self-remove`

Safely unlink Augment Extensions from the project. It clears linked-module entries from `.augment/extensions.json`, prunes Augment recommendations from `.vscode/extensions.json` when present, writes `.augment-removal.log`, and preserves the `.augment/` directory plus user-generated content. Pair with `--dry-run` to preview the exact preserved and cleaned paths, or `--force` to skip confirmation.

```bash
augx self-remove --dry-run
augx self-remove --force
```

#### `augx lifecycle [action]`

Inspect and manage the project lifecycle artifact. The command supports `status`, `repair`, `rollback`, `report`, and `uninstall`. When run without an action in an interactive terminal, it opens a menu. Use `--dry-run` to preview changes, `--fix <ids>` or `--all-safe` to control repairs, and `--report <path>` to write a redacted diagnostic report.

```bash
augx lifecycle status
augx lifecycle repair --all-safe
augx lifecycle rollback --dry-run
augx lifecycle report --report .augment/lifecycle/reports/latest.json
augx lifecycle uninstall --force
```

See [docs/LIFECYCLE.md](./docs/LIFECYCLE.md) for the state model, artifact schema, repair flow, and recovery notes.

### CLI information

#### `augx version`

Print the installed Augx CLI version. The `augx --version`, `augx -V`, and `augx --v` options report the same value.

```bash
augx version
augx --version
augx --v
```

#### `augx --help`

Print application help. The `-h` and `--h` options are aliases, and all three work on Linux and Windows.

```bash
augx -h
augx --h
augx --help
```

### Module discovery

Linked-module commands resolve the nearest ancestor .augment/extensions.json within the current Git repository. Nested folders inherit that manifest, while a nested copy with its own manifest uses its own linked-module set.

#### `augx list`

List available or linked modules.

```bash
augx list                 # every module shipped by the package
augx list --linked        # only modules linked into this project
augx list --json          # machine-readable
augx list --versions      # include available versions per module
```

#### `augx show <module> [file-path]`

Display module metadata, aggregated content, or a single file inside a module. The same command surfaces three special pseudo-modules: `completed` (Beads completed tasks), `linked` (the linked-module set), `all` (every available module).

```bash
augx show coding-standards/typescript
augx show coding-standards/typescript rules/naming-conventions.md
augx show coding-standards/typescript --content --format markdown
augx show coding-standards/typescript --search "naming"
augx show coding-standards/typescript --filter "rules/*.md"
augx show coding-standards/typescript --depth 2
augx show coding-standards/typescript --page 1 --page-size 10
augx show coding-standards/typescript --secure      # redact API keys/tokens/passwords in output
augx show coding-standards/typescript --open        # open in VS Code editor
augx show linked
augx show all
augx show completed --since 2026-01-01 --priority 1
```

`--no-cache` disables the inspection cache for one call. `--preview` opens a VS Code preview pane instead of the editor.

#### `augx search <keyword>`

Search canonical IDs, manifest names, display names, descriptions, types and actual tags case-insensitively. `--type` restricts to a single category. For example, `augx search Jev` finds `workflows/decision-layer`.

```bash
augx search typescript
augx search security --type domain-rules
```

### Linking and mirroring

#### `augx link <module>`

Link a module into the current project. Records the entry in `.augment/extensions.json`. With `--mirror`, materializes the module's `rules/` content into the per-module rules location of one or more target tools.

```bash
augx link coding-standards/typescript
augx link coding-standards/typescript --version 2.1.0
augx link coding-standards/typescript --mirror cursor
augx link coding-standards/typescript --mirror cursor,windsurf
augx link coding-standards/typescript --mirror all --verbose
```

When `.augment/coordination.json.export.mirror` is `true`, `--mirror` is implied and the targets are taken from `.export.targets`.

#### `augx unlink <module>`

Unlink a module from the project. Reverses tracked mirror entries: tracked symlinks are removed and tracked copies whose content still matches the recorded source are removed. Hand-edited copies are left in place with a warning, so user edits are never silently destroyed. `--force` overrides dependency-based refusal.

```bash
augx unlink coding-standards/typescript
augx unlink coding-standards/typescript --force
```

#### `augx use <module>`

Select and load a specific module version, optionally pinning it for the project.

```bash
augx use coding-standards/typescript --version 2.1.0
augx use coding-standards/typescript --version 2.1.0 --pin
```

### Module maintenance

#### `augx update`

Update the CLI itself, linked modules, or both.

```bash
augx update                       # update linked modules
augx update --module coding-standards/typescript
augx update --cli                 # update the CLI to latest
augx update --all                 # update CLI and modules
```

The command summary distinguishes persisted updates, unchanged modules, skipped pins, and failures. When some module updates fail, successful saved updates remain in the manifest, Augx prints `Update partially completed; some modules were not changed.`, and the command exits nonzero. Retry only the failed modules with `augx update --module <module>`. If the final manifest save fails, the previous manifest remains unchanged and the summary reports zero committed updates.

#### `augx upgrade <module>`

Upgrade a specific module to its latest version, with optional dry-run and forced upgrade through compatibility errors.

```bash
augx upgrade coding-standards/typescript
augx upgrade coding-standards/typescript --dry-run
augx upgrade coding-standards/typescript --force
augx upgrade coding-standards/typescript --json
```

#### `augx version-info <module>`

Show detailed version information including changelog and compatibility.

```bash
augx version-info coding-standards/typescript
augx version-info coding-standards/typescript --json
augx version-info coding-standards/typescript --no-changelog --no-compatibility
```

#### `augx validate <module>`

Validate a module's structure and `module.json` metadata.

```bash
augx validate coding-standards/typescript
augx validate coding-standards/typescript --verbose
```

#### `augx migrate`

Migrate existing Beads and OpenSpec data into the coordination manifest. A backup is created before any write.

```bash
augx migrate
```

### Cross-platform distribution

#### `augx export`

Aggregate every currently linked module into the native single-file rules artifact of one or more target tools. See [Cross-Platform Distribution](#cross-platform-distribution) for the full path table and drift semantics.

```bash
augx export --target claude-code
augx export --target cursor,windsurf
augx export --target all
augx export --target claude-code --output build/claude-rules.md
augx export --target all --dry-run
augx export --target claude-code --force         # overwrite drift
augx export --target all --verbose
augx export                                       # uses export.targets from coordination.json
```

#### `augx linked-modules`

Move the current linked-module selection between projects with a versioned JSON file. These commands only move module identifiers and exact version pins. They do not copy module contents, download modules, or export native rule bundles. The existing `augx export --target <tool>` command continues to write native rule files.

```bash
augx linked-modules export
augx linked-modules export --directory "D:/Team Files/Augx lists"
augx linked-modules import "C:/Users/you/Downloads/augx-linked-modules-2027-01-02-03-04-05.json"
```

Export writes `augx-linked-modules-YYYY-MM-DD-HH-MM-SS.json` in the current user's Downloads folder by default, with the timestamp in UTC. Augx reads the Windows Downloads setting, uses `xdg-user-dir DOWNLOAD` or the Linux user-dirs setting, and resolves the macOS Downloads folder. `--directory <folder>` selects another destination. A missing destination folder is created when possible. Augx reports the final path and module count, and refuses to overwrite an existing file.

The schema uses format `augx-linked-modules`, schema version `1`, and a `modules` array containing canonical `{ "id", "version" }` entries. Export includes only records in `.augment/extensions.json`, in stable identifier order. Duplicate identifiers and unsupported schema versions are errors. Unknown JSON fields are ignored for forward compatibility.

```json
{
  "format": "augx-linked-modules",
  "schemaVersion": 1,
  "modules": [
    { "id": "coding-standards/typescript", "version": "2.1.0" }
  ]
}
```

Import validates the complete file before linking. Each identifier and exact version must match a module bundled with the running Augx version; import never fetches remote modules or executes file content. Import is additive: modules already linked at the requested version are counted as already linked, other listed modules are added through the ordinary link operation, and unlisted modules remain linked. An empty list is a no-op. If an existing module has a different version pin, import fails before linking anything. If a later link fails, Augx attempts to unlink only modules added by that import and reports any imported links that remain.

```bash
augx linked-modules import "./augx-linked-modules-2027-01-02-03-04-05.json"
```

### Coordination queries

#### `augx coord specs`

List all active specs from the coordination manifest.

```bash
augx coord specs
augx coord specs --json
```

#### `augx coord tasks <spec-id>`

List the tasks for a specific spec.

```bash
augx coord tasks bash-coding-standards
augx coord tasks bash-coding-standards --json
```

#### `augx coord rules <task-id>`

List the `.augment/` rules that applied while a task was in flight.

```bash
augx coord rules bd-xplat2-1
augx coord rules bd-xplat2-1 --json
```

#### `augx coord file <path>`

Show the coordination record for a specific file: which task created it, which tasks modified it, which specs govern it, and which rules applied.

```bash
augx coord file cli/src/adapters/banner.ts
augx coord file cli/src/adapters/banner.ts --json
```

### Sync

The `sync` subcommands keep the coordination manifest current with Beads and OpenSpec without manual edits.

```bash
augx sync beads          # sync Beads tasks to coordination manifest
augx sync openspec       # sync OpenSpec specs to coordination manifest
augx sync all            # sync both
augx sync watch          # watch for changes and auto-sync
```

### Catalog

The catalog command generates the CLI catalog from the on-disk module tree. This repository also maintains the curated root index in `modules.md`.

```bash
augx catalog --output cli/MODULES.md
augx catalog --output cli/MODULES.md --check  # exit 1 if out of date
augx catalog --output cli/MODULES.md --auto   # update only if out of date
```

The optional `catalog-hook` uses the default package-root `MODULES.md` path. This checkout keeps its curated root index as `modules.md`, so the hook is not installed here.

### Rule installation

`install-rules` re-installs the character-count and em-dash management rules (and any other repo-mandated rule files) into `.augment/rules/`. Use the hook flags to keep rules current across branch switches and merges.

```bash
augx install-rules
augx install-rules --force
augx install-rules --interactive
augx install-rules --setup-hooks --git-hook-type post-checkout
augx install-rules --setup-hooks --git-hook-type post-merge
augx install-rules --remove-hooks
```

### MCP server management

The `augx mcp` family configures and exercises MCP servers from the CLI.

```bash
augx mcp list                                 # list configured MCP servers
augx mcp list --json
augx mcp add beads python --args="-m beads_mcp" --transport stdio
augx mcp add private-server node server.js --env '{"API_TOKEN":"${API_TOKEN}"}'
augx mcp add profile-server node server.js --inherit-env AWS_PROFILE
augx mcp add remote-beads --transport http --url https://mcp.example.com/mcp
augx mcp remove beads
augx mcp exec beads tasks/list                # invoke a tool on a configured server
augx mcp exec beads tasks/get --args '{"id":"bd-init"}' --json
augx mcp discover beads                       # list tools the server exposes
augx mcp discover beads --json
augx mcp wrap beads tasks/list my-skill       # generate a skill wrapper for a tool
augx mcp generate-cli beads ./generated-cli   # generate a CLI from a server via mcporter
```

HTTP registrations use the MCP Streamable HTTP transport. Augx sends the current `2026-07-28` per-request metadata and supports JSON and server-sent event responses. When a server returns an unrecognized HTTP 400 response, Augx can fall back to the earlier Streamable HTTP initialization and session flow. It does not use the deprecated HTTP+SSE transport.

Remote MCP endpoints must use HTTPS. Augx rejects non-loopback HTTP URLs before sending a request because cleartext traffic can expose prompts, tool arguments, and results to network observers. For local development, HTTP is allowed only for `localhost`, IPv4 loopback addresses in `127.0.0.0/8`, and IPv6 `::1`:

```bash
augx mcp add local-beads --transport http --url http://127.0.0.1:3000/mcp
```

HTTPS certificate validation remains enabled. Configure remote servers with a certificate trusted by the Node.js runtime.

For stdio, `--env` must be a JSON object whose values are full environment references such as `"${API_TOKEN}"`. Augx stores the reference in `.augment/mcp/servers.json` and resolves it from the parent process environment immediately before starting the server. Set the variable before launching Augx or the host that invokes it. A missing variable fails before the server starts, and resolved values are not included in Augx diagnostics. References apply to the entire value; Augx does not interpolate part of a string.

Stdio children do not inherit the parent environment wholesale. The POSIX baseline contains `PATH`. The Windows baseline contains `PATH`, `SystemRoot`, `WINDIR`, `COMSPEC`, `PATHEXT`, `SystemDrive`, `TEMP`, and `TMP`. Other variables, including `HOME` and `USERPROFILE`, are omitted unless a server opts in with `--inherit-env AWS_PROFILE` or an `inheritEnv` array in `.augment/mcp/servers.json`. Only listed, currently set variables are added. Configured `env` values override baseline and allowlisted values with the same name. Augx redacts every environment value passed to the child from captured process errors. The `--inherit-env` option accepts a comma-separated list of variable names, such as `--inherit-env HOME,AWS_PROFILE`.

Literal values are rejected by default in both interactive and noninteractive use. `--allow-plaintext-env` is the explicit consent signal; it is never implied by TTY state, environment variables, or an existing config. When supplied with literal values, Augx warns before saving that the shared `.augment/mcp/servers.json` file may be committed and recommends full `${NAME}` references resolved from variables in the parent process. Treat the config as shareable and do not put secrets in it. Existing literal values still work for compatibility, but listing or starting such a server warns without displaying values. Replace each old value with a reference, provide that variable in the parent process environment, and rotate any secret that has already been committed. Values in an existing file are not rewritten automatically because Augx cannot infer the intended variable name.

For HTTP, provide an absolute `http://` or `https://` endpoint with `--url` and omit the process command, `--args`, `--env`, and `--inherit-env` options. HTTPS certificate validation stays enabled. Redirects are rejected, responses are size limited, and requests support timeouts and cancellation. Tool parameter annotations using `x-mcp-header` are sent as the protocol-defined `Mcp-Param-*` headers. Tool arguments and resolved environment values are not printed by Augx diagnostics. The CLI has no HTTP authentication-header option. Do not put credentials in a URL; URL user information and common credential query parameters are rejected, and endpoint query strings are omitted from list and wrapper output.

MCP configuration changes validate `.augment/mcp/servers.json` and save through a temporary file before replacing it. On POSIX systems, saved files use owner-only `0600` permissions, including replacements of files that previously had broader permissions. Windows ACL behavior depends on the project directory's inherited permissions. If the file is malformed, unreadable, or invalid, `augx mcp add` and `augx mcp remove` stop without saving changes. For recovery, keep a separate copy of the damaged file, restore a known-good copy to `.augment/mcp/servers.json`, and then retry the command. Adding a server may initialize a file only when it is genuinely missing. Valid changes preserve unrelated server entries and other top-level settings.

### Skills

The `augx skill` family manages discoverable skills (small, addressable units of agent capability), separate from rule modules.

```bash
augx skill list
augx skill list --category retrieval
augx skill show <skillId>
augx skill validate <skillId>
augx skill search "<query>"
augx skill exec <skillId> [args...]
augx skill inject <skillId> --max-tokens 4000
augx skill load <skillId> <skillId> --max-tokens 8000
augx skill cache-clear
augx skill cache-stats
augx skill create-mcp --name beads --description "Beads tasks" \
                     --category retrieval --token-budget 2000 \
                     --tags tasks,beads
```

`augx skill inject` and `augx skill load` honor a token budget, so the agent's static context surface stays bounded even when several skills are active.

### Code analysis

`augx code-analysis` (aliased `augx analyze`) runs quality, complexity, security, and dependency checks against the project tree.

```bash
augx analyze --dir src --type quality
augx analyze --dir src --type security --severity high
augx analyze --file src/index.ts --type complexity
augx analyze --pattern "src/**/*.ts" --type patterns --format json
augx analyze --dir src --type dependencies --fix
```

### GUI

```bash
augx gui          # launch the interactive TUI module browser
augx gui --project "path/to/project"  # choose project scope explicitly
```

The terminal manager uses keyboard-operated Inquirer menus. Search module metadata, manage links, link valid collections, browse canonical READMEs/rules/examples/templates, or browse existing skills. Java and Spring are independently selectable: Java covers language/platform practices and Spring covers framework behavior. Agent Engineering details expose its contracts, bounded-loop/graph examples and local validator guidance as static content. Linking guidance never executes these files.

Selections affect only the displayed modules. Review the project scope and proposed changes, then apply or cancel. The menu refreshes discovery and linked state after actions, preserves pinned and unavailable entries outside the selection, and reports partial failures. Up/Down navigates, Space toggles checkboxes, Enter confirms, `a` toggles all checkboxes and `i` inverts them. Use Back/Cancel choices to return. Ctrl+C exits the menu; during a decision child it requests cancellation and retains durable accounting.

Choose **Exit** to print `Goodbye!` followed by a brief myTech.Today service overview, [the company website](https://mytech.today), [the resume and experience page](https://mytech.today/tools/resume.html), and [sales@mytech.today](mailto:sales@mytech.today). The footer uses the [canonical company profile](docs/company-profile.md).

Open **Jev / TypeSafe Decision Workflow** for setup planning, explicit installation, doctor, decide, run, resume, evaluate, examples, inventory and ownership-protected removal. Installation always previews the plan first. Offline fixtures are labeled and need no provider credentials; existing valid decision configuration and a compatible optional execution runtime are still required. Live work requires explicit selection, a request budget within policy and confirmation. Credentials come from the environment. Resume accepts the exact digest from the persisted review file and keeps original budgets/deadlines. Unlinking guidance and removing software are separate actions. See [terminal workflows](cli/docs/GUI_CONFIGURATION.md) and the [Decision Layer guide](augment-extensions/workflows/decision-layer/README.md).

### Help reference

After `augx init`, `.augment/COMMAND_HELP.md` contains help text for Augx and whichever Beads or OpenSpec repository directories are present. It does not infer project integrations from globally installed commands. Augx refreshes the file only while its generated-content ownership hash is intact. An edited or unmarked existing file is preserved with a warning.

## Cross-Platform Distribution

The cross-platform feature materializes the same module set into four AI coding tools in addition to Augment Code, through two complementary surfaces. Both are opt-in. Neither touches `.augment/` or the canonical module source.

### Aggregated export (`augx export`)

`augx export --target <tool>` produces one file per target, containing the concatenated `rules/` content of every linked module, in alphabetical module-id order.

| Target | Output path | Format |
|---|---|---|
| `claude-code` | `CLAUDE.md` | Markdown |
| `cursor` | `.cursor/rules/augx.mdc` | Markdown with YAML frontmatter |
| `windsurf` | `.windsurfrules` | Markdown |
| `copilot` | `.github/copilot-instructions.md` | Markdown |
| `all` | all of the above | per format |

#### Banner anatomy

Every exported file starts with a five-line HTML-comment banner. For Cursor, the banner sits immediately below the required YAML frontmatter.

```text
<!-- GENERATED BY augx export - DO NOT EDIT -->
<!-- augx-version: 3.6.2 -->
<!-- generated-at: 2026-05-25T21:13:00Z -->
<!-- source-hash: a1b2c3d4e5f60718 -->
<!-- modules: coding-standards/typescript@2.1.0, workflows/cross-platform@1.0.0 -->
```

| Field | Meaning |
|---|---|
| `augx-version` | The version of the `augx` CLI that produced the file. |
| `generated-at` | ISO-8601 UTC timestamp, replaced only when content actually changes. |
| `source-hash` | 16 hex characters covering the canonical encoding of `{ sortedModuleIds, versions, contentDigests, ignorePatterns }`. |
| `modules` | The contributing modules in `<id>@<version>` form, alphabetical by id. |

The hash is the drift control point: the banner's recorded `source-hash` is compared against a hash recomputed from the file's current body. If they diverge, the file has been hand-edited.

#### Drift refusal (exit code 3)

If `augx export` finds the existing target file's body hash does not match the banner-recorded `source-hash`, it treats the file as hand-edited and refuses to overwrite. The export exits 3 and the file is preserved. Two resolution paths:

- Edit module sources under `augment-extensions/` and re-run `augx export`. Preferred; preserves traceability.
- Re-run with `--force`. Discards local edits.

#### `--dry-run` output

```text
[dry-run] claude-code -> CLAUDE.md (12_345 bytes, 7 modules)
[dry-run] cursor      -> .cursor/rules/augx.mdc (13_010 bytes, 7 modules)
```

No filesystem writes. Exit 0 on success.

#### Idempotency invariants

- Modules are emitted in alphabetical order of canonical id.
- All generated files use LF line endings regardless of host OS.
- All paths in generated content are forward-slash.
- Timestamps are only refreshed when content actually changes; a re-run with no upstream changes is a byte-identical no-op (exit 0, no writes).
- Glob patterns in `export.ignore` use forward slashes and are evaluated relative to each module root.

#### Exit codes

| Code | Meaning |
|---|---|
| 0 | Success (including no-op when nothing changed) |
| 1 | Usage error (missing or unknown `--target`, `--output` with multiple targets, empty `--mirror`) |
| 2 | Resolution error (no linked modules, broken module) |
| 3 | Drift refusal (re-run with `--force` to overwrite) |
| 4 | I/O error (cannot read or write, permission denied) |

#### Safety rules

- Never writes outside the project root.
- Never follows symlinks out of `augment-extensions/` during resolution.
- The Augment Code surface (`.augment/`) is never touched.

### Per-module mirror (`augx link --mirror`)

`augx link <module> --mirror <tool>` materializes a single module's `rules/` content into the per-module rules location of one or more tools. The aggregated `augx export` artifact and the per-module mirror artifacts never share a path; running both for the same project is supported and common.

| Target | Per-module path |
|---|---|
| `claude-code` | `.claude/rules/<module>/...` (directory, source layout preserved file-for-file) plus a one-line include stub appended to `CLAUDE.md` |
| `cursor` | `.cursor/rules/augx-<module>.mdc` (one file per module, frontmatter generated) |
| `windsurf` | `.windsurf/rules/augx-<module>.md` (one file per module) |
| `copilot` | `.github/instructions/augx-<module>.instructions.md` (one file per module) |

Module ids use forward slashes (`coding-standards/typescript`); the materializer collapses the slash to a dash when constructing the per-module segment (`coding-standards-typescript`).

The Claude Code include stub takes the form:

```text
<!-- augx-include: .claude/rules/coding-standards-typescript/ -->
```

#### Materialization strategy

For each rule file in the linked module:

1. Compute the destination path under the target tool's convention.
2. Try `symlink(source, destination)`.
3. If `symlink` raises `EPERM`, `EACCES`, or `ENOSYS`, fall back to `copyFile(source, destination)`.
4. Record `{ tool, sourcePath, targetPath, mode }` in `.augment/coordination.json.mirrors[<moduleId>]`, where `mode` is `"symlink"` or `"copy"`.

Subsequent invocations consult the recorded `mode` and skip the symlink attempt entirely, so there is no per-run retry storm on systems where symlink will never succeed.

#### Windows symlink-to-copy fallback

On Windows without Developer Mode, `fs.symlinkSync` raises `EPERM`. The mirror hook catches `EPERM`, `EACCES`, and `ENOSYS`, falls back to `copyFile`, records `mode: "copy"` once in `.augment/coordination.json.mirrors[<module>]`, and uses that recorded mode on every subsequent run. Users with Developer Mode enabled (or any non-Windows host) get `mode: "symlink"` recorded once and reused.

#### Idempotency and unlink reconciliation

`augx link <module> --mirror ...` is fully idempotent. On each run, the desired set of `(tool, targetPath)` tuples is reconciled against the tracked set:

- Tuples in desired AND tracked, source unchanged: left alone.
- Tuples in desired AND tracked, source changed: re-materialized.
- Tuples in desired AND not in tracked: created.
- Tuples in tracked AND not in desired (for example, a renamed source file): pruned.

`augx unlink <module>` walks the same tracked set in reverse:

1. Tracked symlinks pointing at the recorded source are deleted.
2. Tracked copies whose content still matches the recorded source hash are deleted.
3. Tracked copies whose content has been hand-edited are left in place with a warning.
4. The entire `mirrors[<module>]` entry is removed when cleanup completes.

This guarantees rename-safe, edit-preserving cleanup. User edits to mirrored files are never silently destroyed.

### Coordination block-driven defaults

When `--target` (export) or `--mirror` (link) is omitted, `augx` consults `.augment/coordination.json.export` for defaults:

- `export.targets[]` provides the default target list for `augx export`.
- `export.mirror: true` makes `augx link` run the mirror hook for every entry in `export.targets[]` without requiring `--mirror`.
- `export.ignore[]` provides glob patterns excluded from aggregation; defaults to `["**/examples/**"]`.

```bash
augx export                               # uses export.targets
augx link coding-standards/typescript     # mirrors when export.mirror is true
```

## Coordination Manifest Schema

`.augment/coordination.json` is the structural map of the repository. It is written and read by the CLI; manual edits are tolerated but the CLI may overwrite top-level blocks it owns (`mirrors`). Unknown top-level keys are preserved on round-trip.

Annotated example:

```json
{
  "version": "1.0.0",
  "lastUpdated": "2026-05-25T21:13:00Z",

  "specs": {
    "bash-coding-standards": {
      "path": "openspec/changes/bash-coding-standards/proposal.md",
      "status": "active",
      "relatedTasks": ["bd-0bqd", "bd-0bqd.2"],
      "relatedRules": [
        "module-development.md",
        "character-count-management.md"
      ],
      "affectedFiles": [
        "openspec/changes/bash-coding-standards/**/*",
        "augment-extensions/coding-standards/bash/**/*",
        ".augment/coordination.json"
      ],
      "dependencies": []
    }
  },

  "tasks": {
    "bd-xplat2-1": {
      "specs": ["cross-platform/export-command"],
      "rulesApplied": ["module-development.md", "no-em-dash.md"]
    }
  },

  "rules": {
    "no-em-dash.md": {
      "appliedBy": ["bd-xplat1-3", "bd-xplat2-1"]
    }
  },

  "files": {
    "cli/src/adapters/banner.ts": {
      "createdBy": "bd-xplat1-3",
      "modifiedBy": ["bd-xplat2-6", "bd-xplat4-2"],
      "governedBy": [
        "cross-platform/export-command",
        "cross-platform/mcp-template"
      ],
      "rulesApplied": ["module-development.md", "no-em-dash.md"]
    }
  },

  "export": {
    "targets": ["claude-code", "cursor"],
    "ignore": ["**/examples/**", "**/CHANGELOG.md"],
    "mirror": true
  },

  "mirrors": {
    "coding-standards/typescript": [
      {
        "tool": "cursor",
        "sourcePath": "augment-extensions/coding-standards/typescript/rules/naming-conventions.md",
        "targetPath": ".cursor/rules/augx-coding-standards-typescript.mdc",
        "mode": "symlink"
      }
    ]
  }
}
```

| Block | Owner | Purpose |
|---|---|---|
| `specs` | OpenSpec sync / manual | Active and archived specs with their related tasks, rules, and file globs. |
| `tasks` | Beads sync / manual | Task records keyed by Beads id, with the specs and rules each task touched. |
| `rules` | manual | `.augment/rules/*.md` files with their applying tasks. |
| `files` | manual | Working-tree files with creator/modifier task ids, governing specs, and applied rules. |
| `export` | manual | Defaults for `augx export` and `augx link --mirror`. Optional. |
| `mirrors` | CLI | Tracked materialization log for `augx link --mirror`. Do not hand-edit. Cleared by `augx unlink`. |

Loader rules per the spec:

- Loaders MUST treat missing keys as `undefined`.
- Loaders MUST preserve unknown top-level keys when round-tripping.
- Writers serialize keys in alphabetical order at each object level.
- Files end with a trailing newline, two-space indentation, LF line endings.

## MCP Integration

The repository treats live task state as something the agent should fetch from a Model Context Protocol server, not parse out of a static rules file. Two configuration surfaces are recognized:

- `.vscode/mcp.json` - the VS Code / Augment Code MCP configuration file.
- `.augment/mcp/servers.json` - the CLI-managed MCP configuration file.

Example `.vscode/mcp.json` declaring the Beads MCP server:

```json
{
  "mcpServers": {
    "beads": {
      "command": "python",
      "args": ["-m", "beads_mcp"],
      "env": {
        "BEADS_DIR": "${workspaceFolder}/.beads"
      }
    }
  }
}
```

### MCP-first task-context contract

Exported artifacts NEVER embed live task data: no `bd-` IDs, no statuses, no dependency snapshots, no endpoint URLs. This is enforced by construction. When the project declares an MCP server with id `beads` in either of the two configuration files above, `augx export` inlines a single tool-agnostic snippet (loaded from `augment-extensions/workflows/mcp/templates/beads.md`) directly after the banner. The snippet:

- Names the `beads` server and tells the consuming agent to query it for live task state.
- Lists the public operations: `tasks/list`, `tasks/get`, `dependencies/list`, `status/get`.
- References `augment-extensions/workflows/beads/` for the day-to-day command guide.
- Contains no IDs, statuses, secrets, or endpoint URLs.

When neither configuration file declares the `beads` server, the snippet is omitted entirely. Exported files remain static guidance; task state is fetched on demand.

This separation is intentional. The static surface stays small and stable. The volatile surface (open tasks, blockers, dependency graph) is queried from the server when the agent actually needs it. Stale task data never leaks into rule surfaces.

### Installing the Beads MCP server

```bash
pipx install beads-mcp
# or
pip install beads-mcp

python -m beads_mcp --version
```

Once installed and declared in `.vscode/mcp.json`, the Augment Code agent connects to the server automatically. `augx mcp list`, `augx mcp discover`, and `augx mcp exec` exercise the server from the command line.

## OpenSpec Integration

The repository uses OpenSpec for spec-driven development. The [OpenSpec workflow module](augment-extensions/workflows/openspec/README.md) covers proposals, deltas, tasks, implementation gates, verification, and closeout. Architectural changes start as a proposal, become a set of spec deltas, decompose into Beads tasks, and archive when complete.

### Workflow

1. **Draft proposal.** Create `openspec/changes/<change-name>/proposal.md` with motivation, scope, and acceptance criteria.
2. **Draft spec deltas.** Create `openspec/changes/<change-name>/specs/*.md` describing ADDED / MODIFIED / REMOVED sections relative to the source-of-truth specs in `openspec/specs/`.
3. **Break down into tasks.** Create `openspec/changes/<change-name>/tasks.md`. When repository policy requires Beads, create and link matching issues with `bd-` IDs through the native `bd` CLI. OpenSpec does not create Beads issues automatically.
4. **Implement.** Each commit references the relevant task id. `augx sync beads` and `augx sync openspec` keep `.augment/coordination.json` current.
5. **Archive.** After required work and verification are complete, run `openspec archive <change-name>`. The CLI updates canonical specifications and uses the configured archive location.

### Layout

```
openspec/
├── project-context.md         # Project overview and architecture
├── specs/                     # Source-of-truth canonical specs
│   ├── cross-platform/        # export-command, mirror-hook, ...
│   ├── beads/                 # naming-convention, ...
│   ├── coding-standards/
│   └── augment-config/
├── changes/                   # Active proposals (deltas)
│   └── archive/               # Completed proposals
```

Canonical cross-platform specs live under `openspec/specs/cross-platform/`:

- `export-command.md` - grammar, flags, exit codes, drift detection.
- `mirror-hook.md` - materialization strategy, idempotency, unlink cleanup.
- `coordination-export-block.md` - schema for the `export` and `mirrors` keys.
- `mcp-template.md` - canonical Beads MCP snippet contract.

## Beads Integration

This repository uses native Beads 1.3.1 with embedded Dolt. The database under `.beads/embeddeddolt/` is authoritative. Run `bd bootstrap` after cloning to recover the published native database.

`.beads/issues.jsonl` is a generated compatibility export for existing readers, not the task database. Do not hand-edit it or append task updates. Native Beads writes refresh the export. Use `bd export --all -o .beads/issues.jsonl` when an explicit refresh is needed. Shared Beads settings are stored in `.beads/config.yaml`; local Dolt identity and storage files are ignored by Git.

### Workflow

1. **Inspect tasks.** Use `bd list`, `bd ready`, and `bd show <id>`.
2. **Create a task.** Run `bd create "Task title" --type task --priority 2`.
3. **Track dependencies.** Run `bd dep add <task-id> <blocker-id> --type blocks`.
4. **Work on a task.** Run `bd update <id> --status in_progress` and add progress with `bd comments add <id> "Progress"`.
5. **Close a task.** Run `bd close <id> --reason "Completed work"`.
6. **Synchronize task history.** Run `bd sync` to exchange Dolt history through the configured Git remote's `refs/dolt/data` reference. Git pushes publish repository files separately.

### Status lifecycle

| Status | Meaning |
|---|---|
| `open` | Created, not yet started. |
| `in_progress` | Actively being worked on. |
| `blocked` | Waiting on another task or external dependency. |
| `closed` | Complete. |

### Issue ID naming convention

All Beads issue IDs in this project use the `bd-` prefix.

| Form | Pattern | Examples |
|---|---|---|
| Standard hash | `bd-<hash>` | `bd-a1b2`, `bd-c3d4` |
| Named | `bd-<name>` | `bd-init`, `bd-rename1` |
| Hierarchical (dot) | `bd-<hash>.<number>` | `bd-a1b2.1`, `bd-a1b2.1.1` |
| Hierarchical (dash) | `bd-<name>-<number>` | `bd-rename1-1`, `bd-prefix1-1` |

The full normative specification is `openspec/specs/beads/naming-convention.md`. Invalid prefixes are rejected by the validator at `scripts/validate-beads-prefix.ps1`.

### Sync with the coordination manifest

```bash
augx sync beads          # mirror current Beads tasks into coordination.json
augx sync openspec       # mirror current OpenSpec specs into coordination.json
augx sync all
augx sync watch          # auto-sync on change
```

`bd sync` handles the native Dolt remote. The Augx sync subcommands update the coordination map from Beads and OpenSpec data.

`augx sync beads` updates task entries in the coordination manifest from the compatibility export. Review its diff before committing because it can add historical tasks that are not currently tracked there.

## Authoring Modules

A module is the unit of distribution. Each module is self-contained, versioned, and addressable by canonical id.

The repository's `ai-prompts/` directory contains implementation briefs for future work. The [Playwright module prompt](ai-prompts/playwright.md) describes proposed guidance, examples, CLI and GUI integration, and validation for `coding-standards/playwright`.

### Anatomy

```
augment-extensions/<category>/<module-name>/
├── module.json              # Required: metadata, version, dependencies
├── README.md                # Required: module overview
├── rules/                   # Required: Markdown guidance files
│   ├── <rule-1>.md
│   └── <rule-2>.md
├── examples/                # Optional: worked code examples
└── CHANGELOG.md             # Optional but encouraged
```

### `module.json` schema

```json
{
  "id": "coding-standards/typescript",
  "name": "TypeScript Standards",
  "version": "2.1.0",
  "category": "coding-standards",
  "description": "Project-agnostic TypeScript guidance for type semantics, runtime boundaries, compiler configuration, APIs, and testing.",
  "rules": ["rules/naming-conventions.md", "rules/type-patterns.md"],
  "dependencies": [],
  "tags": ["typescript", "language"]
}
```

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Canonical id, `<category>/<name>` form, forward-slash. |
| `version` | yes | Semver. |
| `category` | yes | One of `coding-standards`, `domain-rules`, `workflows`, `examples`. |
| `rules` | yes | Ordered list of relative paths to `.md` files. |
| `dependencies` | no | Other module ids this module needs. |
| `tags` | no | Free-form search tags. |

### Authoring guidance

- Keep each rule file focused on a single concept. Smaller files compose better in aggregated exports.
- Use plain Markdown. Avoid HTML except for the comment-banner pattern.
- Reference other modules by canonical id, never by relative path. The materializer rewrites paths as needed.
- No em-dashes anywhere in module content. The `no-em-dash.md` rule applies to module sources as well as agent output.
- Run `augx validate <module>` before committing.

### Versioning

- Patch: typo fixes, formatting, non-normative edits.
- Minor: new rule files or expanded guidance that preserves prior behavior.
- Major: removed rules, renamed canonical ids, or guidance that contradicts a prior major.

This checkout keeps a curated root index at `modules.md` and a generated CLI catalog at `cli/MODULES.md`. Regenerate or check the CLI catalog with `augx catalog --output cli/MODULES.md` or `augx catalog --output cli/MODULES.md --check`. The optional `catalog-hook` uses the package-root `MODULES.md` default and is not installed here.

## Operability

### Character-count discipline

The `.augment/` directory has a hard target of 48,599 - 49,299 characters. The rule file `.augment/rules/character-count-management.md` is installed by `augx init` and pinned by `augx install-rules`. The verification command is:

```powershell
Get-ChildItem -Path ".augment" -Recurse -File |
  Get-Content -Raw |
  Measure-Object -Character |
  Select-Object -ExpandProperty Characters
```

When the total exceeds the target, the priority order is: condense examples, then remove low-value examples, then reduce redundancy, then streamline language. Core requirements and validation rules are never removed.

### No em-dashes

The repository's `no-em-dash.md` rule forbids the em-dash character in all generated text, code, and documentation, including this README. Use `-` or `--` instead. Em-dashes cause encoding and copy-paste issues in terminals and cross-platform tooling.

### Testing

The repository uses Jest, Vitest, and installed-package checks. See [Testing and Validation](#testing-and-validation) for their scope, CI matrices, and commands.

### Logging and debugging

Most commands accept `--verbose` for structured trace output. `augx export --verbose` prints per-target hash computations and the resolved module set. `augx link --verbose --mirror cursor` prints each materialization decision and the fallback mode chosen.

## Project Layout

```
augment-extensions/
├── augment-extensions/        # Module source tree (modules live here)
│   ├── coding-standards/
│   ├── domain-rules/
│   ├── workflows/
│   ├── examples/
│   ├── skills/
│   └── visual-design/
├── cli/                       # The augx CLI (TypeScript)
│   ├── src/
│   ├── config/
│   └── MODULES.md             # Generated catalog
├── ai-prompts/                # Implementation prompts for repository work
├── openspec/                  # Spec-driven development
│   ├── specs/                 # Canonical specs
│   ├── changes/               # Active proposals
│   └── archive/               # Completed proposals
├── .beads/                    # Native embedded Dolt task store and JSONL export
├── .augment/                  # Augment Code rules and coordination
│   ├── rules/
│   ├── coordination.json
│   └── extensions.json
├── .vscode/                   # VS Code / Augment Code MCP config
│   └── mcp.json
├── tests/                     # Cross-platform test suites
├── docs/                      # Operator-facing documentation
└── scripts/                   # Repository automation
```

## Testing and Validation

Augment Extensions uses complementary test layers for source behavior, code quality, runtime compatibility, and the package that users install. Jest and Vitest are separate suites with different file inventories; passing one does not replace running the other.

### Frameworks and test scope

| Layer | Command | Scope |
| --- | --- | --- |
| Jest | `npm test -- --runInBand` | TypeScript tests discovered under `cli/src`, `augment-extensions`, and root `__tests__` directories. Jest uses `ts-jest` and the Node environment. |
| Vitest | `npm run test:vitest` | Repository tests under `tests/` and selected CLI utility tests. Vitest uses the Node environment and shared setup in `tests/setup.ts`; Jest-specific fixtures are excluded from this inventory. |
| Vitest unit tests | `npm run test:unit` | The `tests/unit` subset. |
| Vitest integration tests | `npm run test:integration` | The `tests/integration` subset. |
| Installed-package verification | `npm run verify:gui-package` | Builds and exercises the packaged CLI in a disposable consumer project, including module discovery, declared assets, search, show, validation, and GUI manager behavior. |

### Coverage and quality gates

`npm run test:vitest:coverage` runs Vitest with V8 coverage against the explicit inventory in `scripts/vitest-coverage-inventory.json`. The gate checks that the report contains exactly the expected source files and valid totals. The configured minimums are 80% lines, 70% branches, 75% functions, and 80% statements. Reports are written to unique directories under `test-artifacts/vitest-coverage/` so concurrent or earlier runs do not replace one another.

The CI validation job also runs ESLint over `cli/src`, builds the TypeScript CLI, type-checks it, and verifies the packed consumer and CLI help path. `npm run verify:dist` combines linting, build, installed-package verification, and a CLI startup check. On Ubuntu with Node 22, CI also runs `npm run test:vitest:coverage:rehearsal` to check that the coverage thresholds reject an intentionally under-covered fixture.

### Test methodology

Tests are organized by boundary: unit suites cover focused behavior, integration suites exercise repository workflows, and the package verifier runs `npm pack` then installs the tarball in a disposable consumer before checking CLI commands, module files, and GUI behavior. This catches missing packaged files and installed-path issues that source-tree tests cannot detect. In CI, the build/package check, CLI type-check, Jest inventory, and Vitest coverage inventory run as separate steps after dependency installation, so a failure in one still leaves results from the other gates available. The coverage rehearsal checks both under-covered and fully covered fixtures, plus missing or unexpected inventory files.

### Continuous integration matrices

The [release-validation workflow](.github/workflows/release-validation.yml) is triggered by pushes, pull requests, manual dispatch, and a daily schedule. The source and runtime matrix jobs skip scheduled runs. On pushes, pull requests, and manual dispatch, those jobs use these matrices:

| Lane | Operating systems | Node.js versions | Checks |
| --- | --- | --- | --- |
| Minimum runtime | Ubuntu and Windows | 16.x | Installs locked dependencies on Node 24, builds on Node 24 and Node 16, then checks representative packed-consumer commands and sync watch behavior on Node 16. |
| Main validation | Ubuntu and Windows | 22.x, 24.x, and 26.x | Lint, build, packed-consumer verification, CLI type-check, Jest, and Vitest coverage gate on all six OS/version combinations. |
| Coverage-threshold rehearsal | Ubuntu | 22.x | Exercises the coverage threshold failure path once in the main matrix. |

When the workflow prepares release candidates, it repeats the main checks on each exact candidate commit across the same Ubuntu/Windows and Node 22/24/26 matrix before publishing release assets. The published npm package is a separate manual release action. macOS is not included in the current CI validation matrix.

### Recommended local sequence

Install the lockfile dependencies, then run the same core gates used by CI:

```bash
npm ci
npm run verify:dist
npm exec -- tsc --noEmit --project cli/tsconfig.json
npm test -- --runInBand
npm run test:vitest:coverage -- --maxWorkers=1 --no-file-parallelism
```

For faster iteration, run the relevant Vitest subset with `npm run test:unit` or `npm run test:integration`, and run the matching Jest test with `npm test -- --runInBand <path>`. Coverage collection and the installed-package verifier complement source tests; they do not establish manual terminal interaction, hosted-provider behavior, or macOS compatibility.

## Module Catalog

This maintained overview lists 172 module entries in the same alphabetical category and module-ID order as the CLI link list and GUI: 60 coding standards, 36 domain rules, 8 examples, 1 visual-design module, and 67 workflows. Each entry includes its manifest summary, rule headings where present, and a link to its module guide. The guide contains the full guidance, examples, prerequisites, and limitations. See [modules.md](./modules.md) for the complete generated catalog of currently discovered modules.

<a id="coding-standards"></a>
### Coding Standards (60)

- [Access Control Coding Standards](augment-extensions/coding-standards/access-control/README.md) (<code>coding-standards/access-control</code>): Project-agnostic cross-language guidance for authorization models, policy lifecycle, object and tenant access, privilege boundaries, and revocation. Rule topics: Authorization Foundations; Role-Based Access Control; Attribute-Based Access Control; Relationship-Based Access Control; Policy-as-Code; Object and Tenant Authorization; Privileged Actions; Caching, Revocation, and Operations; Review and Testing.
- [Angular Coding Standards](augment-extensions/coding-standards/angular/README.md) (<code>coding-standards/angular</code>): Version-aware Angular application guidance for components, templates, dependency injection, state, forms, HTTP, security, accessibility, testing, and rendering. Rule topics: Project structure and compatibility; Components and templates; Dependency injection and lifecycle; State, signals, and RxJS; Forms, routing, and accessibility; HTTP, validation, and errors; Security and DOM boundaries; Testing, performance, and rendering.
- [Ansible Coding Standards](augment-extensions/coding-standards/ansible/README.md) (<code>coding-standards/ansible</code>): Project-agnostic Ansible automation guidance for playbooks, roles, variables, safe execution, secrets, validation, and maintenance. Rule topics: YAML, Playbooks, and Compatibility; Content Structure and Roles; Variables and Control Flow; Idempotency and Command Tasks; Targeting, Execution, and Recovery; Secrets, Security, and Provenance; Validation, Debugging, and Maintenance.
- [Appium Coding Standards](augment-extensions/coding-standards/appium/README.md) (<code>coding-standards/appium</code>): Project-agnostic Appium guidance for compatibility, sessions, locators, waits, native and hybrid contexts, isolation, diagnostics, accessibility, and CI. Rule topics: Baseline, Compatibility, and Setup; Sessions, Capabilities, and Lifecycle; Locators, Waits, and Test Design; Contexts, Gestures, and Accessibility; Isolation and Parallel Execution; Diagnostics, Privacy, Performance, and CI.
- [Assembly Coding Standards](augment-extensions/coding-standards/assembly/README.md) (<code>coding-standards/assembly</code>): Project-agnostic low-level guidance with scoped x86-64 NASM, Linux ELF64, and System V AMD64 ABI examples. Rule topics: Portable Assembly Engineering Principles; Target Selection and NASM Baseline; x86-64 Instructions and Data; System V ABI and C Interoperability; Memory Bounds and Reliability; Testing, Debugging, and Performance; Security and Platform Boundaries.
- [AWS Coding Standards](augment-extensions/coding-standards/aws/README.md) (<code>coding-standards/aws</code>): Cross-language AWS guidance for identity, SDK usage, data protection, resilience, infrastructure changes, operations, and cost. Rule topics: Account Boundaries and Identity; SDK and API Patterns; Data, Network, and Secrets; Resilience and Recovery; Infrastructure Change Safety; Operations, Cost, and Validation.
- [Azure Coding Standards](augment-extensions/coding-standards/azure/README.md) (<code>coding-standards/azure</code>): Cross-language Azure guidance for Microsoft Entra identity, Azure RBAC, SDK reliability, data and network protection, resilience, infrastructure changes, observability, and cost. Rule topics: Identity and Authorization; Managed Identities and SDK Reliability; Data Protection and Network Boundaries; Resilience and Recovery; Infrastructure Change Safety; Observability, Cost, and Verification.
- [Bash Coding Standards](augment-extensions/coding-standards/bash/README.md) (<code>coding-standards/bash</code>): Comprehensive Bash coding standards for professional, maintainable, and secure Bash scripts across automation, CI/CD, CLI tools, configuration, data processing, system administration, and cross-platform development. Rule topics: Bash Naming Conventions; Bash Universal Standards.
- [C Coding Standards](augment-extensions/coding-standards/c/README.md) (<code>coding-standards/c</code>): Comprehensive C programming language coding standards for systems programming, embedded systems, kernel development, device drivers, real-time systems, networking, and legacy code maintenance. Rule topics: Rule: Device Drivers; Rule: Embedded Systems Programming; Rule: Kernel Development; Rule: Legacy Code Maintenance; Rule: Networking; Rule: Real-Time Systems; Rule: Systems Programming; Rule: Const Correctness; Rule: Documentation; Rule: Error Handling; Rule: Header Guards; Rule: Memory Safety; Rule: Naming Conventions.
- [Apache Cordova Coding Standards](augment-extensions/coding-standards/cordova/README.md) (<code>coding-standards/cordova</code>): Project-agnostic Apache Cordova guidance for project structure, platform builds, the WebView bridge, plugins, security, testing, accessibility, and release delivery. Rule topics: Project Structure and CLI Workflow; Platform Compatibility and Builds; Bridge Events and Lifecycle; Plugin Selection and Permissions; WebView Content Security; Testing, Accessibility, and Diagnostics; Release and Signing.
- [C++ Coding Standards](augment-extensions/coding-standards/cpp/README.md) (<code>coding-standards/cpp</code>): Version-aware C++ guidance for ownership, APIs, errors, standard-library use, templates, concurrency, builds, testing, security, and performance, with runnable C++17 examples. Rule topics: API design, errors, and safe boundaries; Concurrency and deterministic lifetime; Language baseline and portability; Standard library and generic programming; Organization, interoperability, and builds; Ownership and lifetime; Testing, tooling, security, and performance.
- [C# Coding Standards](augment-extensions/coding-standards/csharp/README.md) (<code>coding-standards/csharp</code>): Version-aware C# and .NET guidance for baselines, types, nullability, resource lifetime, async cancellation, LINQ, reliability, security, and testing, with runnable net10.0 and net11.0 examples. Rule topics: Async, cancellation and concurrency; C# baselines and project organization; Collections, LINQ and measured performance; Naming, types and API design; Nullability and input contracts; Reliability and security at language boundaries; Resource ownership and error handling; Testing, tooling and portability.
- [CSS Standards](augment-extensions/coding-standards/css/README.md) (<code>coding-standards/css</code>): Comprehensive CSS coding standards for modern web development with styling, layouts, responsiveness, and preprocessors (Sass, Less). Rule topics: CSS Modern Features; CSS Standards.
- [Dart Coding Standards](augment-extensions/coding-standards/dart/README.md) (<code>coding-standards/dart</code>): Project-agnostic Dart guidance for SDK compatibility, types, APIs, collections, asynchronous code, package security, testing, and maintenance. Rule topics: Project baseline and style; Types and API contracts; Collections and data modeling; Asynchrony and concurrency; Errors and resource boundaries; Packages and public APIs; Security and platform boundaries; Testing and maintenance.
- [Data Protection Coding Standards](augment-extensions/coding-standards/data-protection/README.md) (<code>coding-standards/data-protection</code>): Project-agnostic cross-language guidance for classification, encryption at rest and in transit, key management, tokenization, retention, secure deletion, and logging hygiene. Rule topics: Data Classification and Handling; Encryption at Rest; Encryption in Transit; Key Management; Tokenization and Derived Identifiers; Retention and Secure Deletion; Logging Hygiene.
- [Django Coding Standards](augment-extensions/coding-standards/django/README.md) (<code>coding-standards/django</code>): Django framework guidance for use across projects, covering settings, models, ORM, views, forms, security, async, testing, and deployment. Rule topics: Async, Caching, Tasks, and Locales; Models, Migrations, and ORM; Project Configuration and Routing; Security, Authentication, and Uploads; Testing, Tooling, and Deployment; Views, Forms, Templates, and Admin.
- [Flask Coding Standards](augment-extensions/coding-standards/flask/README.md) (<code>coding-standards/flask</code>): Project-agnostic Flask framework guidance for application setup, request handling, contexts, security, testing, and WSGI operations. Rule topics: Project Setup and Routing; Configuration, Contexts, and Lifecycle; Requests, Responses, and Errors; Templates and Static Assets; Security Boundaries; Optional Integrations and Async; Testing; Deployment and Operations.
- [Flutter Coding Standards](augment-extensions/coding-standards/flutter/README.md) (<code>coding-standards/flutter</code>): Project-agnostic Flutter framework guidance for widgets, application architecture, adaptive UI, accessibility, platform integration, testing, and performance. Rule topics: Project Baseline and Tooling; Widget Composition and Lifecycle; State Management and Architecture; Layout, Navigation, and Theming; Forms, Localization, and User Feedback; Asynchronous Work and Resource Lifecycle; Accessibility and Input; Rendering Performance; Platform Integration and Security; Testing and CI.
- [Fortran Coding Standards](augment-extensions/coding-standards/fortran/README.md) (<code>coding-standards/fortran</code>): Project-agnostic Fortran guidance for organization, numerical correctness, reliability, interoperability, testing, and performance. Rule topics: Language Baseline and Organization; Types, Arrays, and Numerical Correctness; Reliability, Errors, and I/O; Interoperability, Parallelism, and Performance; Testing, Tooling, and Documentation.
- [F# Coding Standards](augment-extensions/coding-standards/fsharp/README.md) (<code>coding-standards/fsharp</code>): Project-agnostic F# guidance for language and SDK baselines, functional design, state, errors, collections, asynchronous .NET interop, reliability, security, and testing. Rule topics: Baselines and Organization; Functional Design and Types; State, Collections, and Evaluation; Validation, Errors, and Resources; Async, Tasks, and Concurrency; .NET Interoperability and Security; Testing, Tooling, and Documentation.
- [Go Coding Standards](augment-extensions/coding-standards/go/README.md) (<code>coding-standards/go</code>): Professional Go coding standards for Augment Code AI covering web services, microservices, CLI tools, cloud-native applications, distributed systems, DevOps tooling, and API development. Rule topics: API Versioning Rules; Rate Limiting Rules; REST API Design Rules; Cloud Configuration Management Rules; Health Check and Readiness Rules; Kubernetes Integration Rules; DevOps Automation Rules; CI/CD Integration Rules; Infrastructure as Code Rules; Distributed Caching Rules; Consensus and Distributed Coordination Rules; Event Sourcing Rules; Go CLI Tools - Command Parsing; Go CLI Tools - Configuration Management; Go CLI Tools - Cross-Platform Compatibility; Go Microservices - Distributed Tracing; Go Microservices - gRPC Patterns; Go Microservices - Metrics and Monitoring; Go Microservices - Service Discovery; Go Code Organization Rules; Go Documentation Rules; Go Performance Rules; Go Testing Rules; Go Web Services - Graceful Shutdown; Go Web Services - HTTP Handlers; Go Web Services - Middleware Patterns; Go Web Services - Routing Patterns.
- [Google Cloud Coding Standards](augment-extensions/coding-standards/google-cloud/README.md) (<code>coding-standards/google-cloud</code>): Cross-language Google Cloud platform guidance for resource hierarchy, IAM and workload identity, API reliability, data protection, resilience, infrastructure changes, observability, and cost. Rule topics: Resource Hierarchy and IAM; Authentication and API Reliability; Data Protection and Network Boundaries; Resilience and Recovery; Infrastructure Change Safety; Operations, Observability, and Cost.
- [GraphQL Coding Standards](augment-extensions/coding-standards/graphql/README.md) (<code>coding-standards/graphql</code>): Project-agnostic GraphQL guidance for SDL, operations, resolvers, authorization, execution safety, schema evolution, transports, testing, and observability. Rule topics: Schema and Type System; Operations and Input Contracts; Pagination, Filtering, and Sorting; Resolvers, Context, and Data Access; Errors and Null Propagation; Execution Limits and Security; Compatibility and Schema Evolution; HTTP, Subscriptions, and Transports; Testing and Observability.
- [Haskell Coding Standards](augment-extensions/coding-standards/haskell/README.md) (<code>coding-standards/haskell</code>): Project-agnostic Haskell guidance for compiler baselines, type-driven APIs, laziness, errors, effects, concurrency, testing, packaging, and maintenance. Rule topics: Project Baselines and Organization; Types and API Design; Purity, Collections, and Performance; Errors, IO, and Resource Lifetimes; Concurrency and Cancellation; Testing and Verification; Packaging, Security, and Maintenance.
- [HTML Standards](augment-extensions/coding-standards/html/README.md) (<code>coding-standards/html</code>): Comprehensive HTML coding standards for modern web development with semantic HTML, accessibility guidelines, and HTML5 features. Rule topics: HTML Standards.
- [HTML/CSS/JavaScript Standards](augment-extensions/coding-standards/html-css-js/README.md) (<code>coding-standards/html-css-js</code>): Comprehensive HTML/CSS/JavaScript coding standards for modern web development with semantic HTML, modern CSS features, and ES6+ JavaScript. Rule topics: Async JavaScript Patterns; CSS Modern Features; CSS Standards; DOM Manipulation; HTML Standards; JavaScript Standards; Performance Optimization; Tooling and Code Quality.
- [Java Coding Standards](augment-extensions/coding-standards/java/README.md) (<code>coding-standards/java</code>): Version-aware Java development guidance for project structure, language features, APIs, reliability, testing, tooling, and secure coding. Rule topics: Java Language and API Design; Java Reliability and Concurrency; Java Testing, Tooling, and Documentation.
- [Jenkins Pipeline Coding Standards](augment-extensions/coding-standards/jenkins/README.md) (<code>coding-standards/jenkins</code>): Project-agnostic Jenkins Pipeline standards for secure Jenkinsfiles, agents, shared libraries, artifacts, and delivery. Rule topics: Compatibility and project context; Pipeline structure and Jenkinsfiles; Agents, workspaces, and resources; Credentials and trust boundaries; Plugins, shared libraries, and configuration; SCM, triggers, and delivery; Tools, artifacts, and provenance; Validation, diagnostics, and maintenance.
- [Jest Testing Standards](augment-extensions/coding-standards/jest/README.md) (<code>coding-standards/jest</code>): Version-aware Jest guidance for configuration, behavior tests, async work, mocks, timers, TypeScript, environments, coverage, CI and diagnosis. Rule topics: Baseline and configuration; Test design and asynchronous behavior; Mocks and time; TypeScript, ESM and environments; Coverage, snapshots, CI and diagnosis.
- [JavaScript Standards](augment-extensions/coding-standards/js/README.md) (<code>coding-standards/js</code>): Comprehensive JavaScript coding standards for modern web development with ES6+, DOM manipulation, async patterns, and framework integration. Rule topics: Async JavaScript Patterns; DOM Manipulation; JavaScript Standards; Performance Optimization; Tooling and Code Quality.
- [Kotlin Coding Standards](augment-extensions/coding-standards/kotlin/README.md) (<code>coding-standards/kotlin</code>): Project-agnostic Kotlin guidance for compatibility, type-safe APIs, data modeling, errors, concurrency, testing, security, and platform boundaries. Rule topics: Project Baselines and Structure; Types, Nullability, and APIs; Data Modeling, Collections, and Functions; Errors and Resource Ownership; Concurrency, Coroutines, and Flow; Testing, Security, and Performance; Platform Boundaries and Interoperability.
- [Lean Coding Standards](augment-extensions/coding-standards/lean/README.md) (<code>coding-standards/lean</code>): Project-agnostic Lean 4 guidance for toolchains, Lake projects, declarations, proofs, elaboration, recursion, testing, and soundness, with optional Mathlib-specific practices. Rule topics: Toolchain, Lake, and organization; Declarations, types, and namespaces; Proof structure, rewriting, and simp; Elaboration, instances, notation, and extensions; Recursion, performance, and library reuse; Testing, formatting, and diagnostics; Trust, soundness, and placeholders.
- [Lua Coding Standards](augment-extensions/coding-standards/lua/README.md) (<code>coding-standards/lua</code>): Project-agnostic standard Lua 5.4 and 5.5 guidance for scope, tables, modules, errors, coroutines, security, embedding, testing, and performance, with separate LuaJIT compatibility notes. Rule topics: Project Baselines and Organization; Scope, Functions, and APIs; Tables, Collections, and Iteration; Modules, Environments, and Metatables; Errors and Resource Lifecycle; Coroutines, Memory, and Performance; Security and Untrusted Code; Testing, C API, and Tooling.
- [MATLAB Coding Standards](augment-extensions/coding-standards/matlab/README.md) (<code>coding-standards/matlab</code>): Project-agnostic MATLAB guidance for language baselines, function and data contracts, numerical correctness, safe file handling, testing, and measured performance. Rule topics: Baseline, organization, and path; Functions, interfaces, and state; Data shapes and indexing; Numerical correctness and reproducibility; Errors, files, and resources; Classes and state ownership; Readability, performance, and optional compute; Testing and analysis; Security and portability.
- [NestJS Coding Standards](augment-extensions/coding-standards/nestjs/README.md) (<code>coding-standards/nestjs</code>): Project-agnostic NestJS guidance for modules, dependency injection, request pipelines, validation, security, persistence boundaries, lifecycle, testing, and operations. Rule topics: Project Baselines and Feature Structure; Modules, Dependency Injection, and Lifecycle; Controllers, Validation, and the Request Pipeline; Errors, Responses, and Serialization; Security, Configuration, and Files; Persistence, Asynchronous Work, and Shutdown; Testing, Health, Observability, and Performance.
- [Next.js Coding Standards](augment-extensions/coding-standards/nextjs/README.md) (<code>coding-standards/nextjs</code>): Version-aware Next.js application guidance for routing, server rendering, request security, accessibility, performance, and testing. Rule topics: Project Baselines and Routers; Server, Client, and Serialization Boundaries; Rendering, Data, and Caching; Routes, Actions, and Errors; Security and Trust Boundaries; Routing, Metadata, and Route States; Accessibility and Forms; Assets and Performance; Testing and Maintenance.
- [Node.js Coding Standards](augment-extensions/coding-standards/nodejs/README.md) (<code>coding-standards/nodejs</code>): Project-agnostic Node.js runtime and server-side guidance for packages, asynchronous work, process lifecycle, I/O, security, testing, and operations. Rule topics: Runtime baselines and compatibility; Modules and package interfaces; Asynchronous work and lifecycle; Errors, configuration, and shutdown; Filesystem, streams, and process boundaries; Testing, diagnostics, and performance.
- [OWASP Secure Coding Standards](augment-extensions/coding-standards/owasp/README.md) (<code>coding-standards/owasp</code>): Project-agnostic implementation guidance mapped to OWASP Top 10:2025 and version-qualified ASVS 5.0.0 requirements. Rule topics: Authorization; Secure configuration; Software supply chain; Cryptography and secrets; Injection and output; Secure design; Authentication and sessions; Integrity; Security logging and alerting; Exceptional conditions.
- [Perl Coding Standards](augment-extensions/coding-standards/perl/README.md) (<code>coding-standards/perl</code>): Project-agnostic Perl guidance for naming, formatting, modules, errors, security, testing, and tooling across Perl 5 codebases. Rule topics: Perl Coding Standard.
- [PHP Coding Standards](augment-extensions/coding-standards/php/README.md) (<code>coding-standards/php</code>): Comprehensive PHP coding standards following PSR standards and modern PHP best practices across various project types including web applications, APIs, CLI tools, CMS integrations, e-commerce systems, and legacy migrations. Rule topics: PHP API Development Best Practices; Category Configuration; PHP CLI Tools Best Practices; PHP CMS Integration Best Practices; Code Quality Tools; Documentation Standards; PHP E-commerce Development Best Practices; Error Handling; PHP Legacy Code Migration Best Practices; Naming Conventions; Performance Optimization; PSR Standards; Security Best Practices; Testing Standards; Type Declarations; PHP Web Applications Best Practices.
- [Playwright Testing Standards](augment-extensions/coding-standards/playwright/README.md) (<code>coding-standards/playwright</code>): Project-agnostic Playwright guidance for TypeScript and JavaScript: locators, web-first assertions, fixtures, browser projects, authentication, network/API testing, CI and debugging. Rule topics: Baseline and configuration; Locators and assertions; Isolation, fixtures, and design; Authentication, network, and API testing; CI, debugging, and reliability.
- [PowerShell Coding Standards](augment-extensions/coding-standards/powershell/README.md) (<code>coding-standards/powershell</code>): Comprehensive PowerShell coding standards for professional, maintainable, and secure PowerShell code across automation, modules, DSC, cloud orchestration, administrative tools, cross-platform scripts, and legacy migrations. Rule topics: PowerShell Administrative Tools; PowerShell Automation Scripts; PowerShell Cloud Orchestration; PowerShell Module Configuration Schema; PowerShell Cross-Platform Scripts; PowerShell DSC Configurations; PowerShell Error Handling; PowerShell Legacy Migrations; PowerShell Modules and Advanced Functions; PowerShell Naming Conventions; PowerShell Performance Optimization; PowerShell Security Practices; PowerShell Testing Guidelines; PowerShell Universal Standards.
- [Python Coding Standards](augment-extensions/coding-standards/python/README.md) (<code>coding-standards/python</code>): Comprehensive Python coding standards including naming conventions, type hints (PEP 484, 585, 604), and error handling. Rule topics: Python Async Patterns; Python Best Practices; Python Code Organization; Python Documentation Standards; Python Error Handling; Python Naming Conventions; Python Testing with pytest; Python Development Tooling; Python Type Hints.
- [Python ML and AI Coding Standards](augment-extensions/coding-standards/python-ml-ai/README.md) (<code>coding-standards/python-ml-ai</code>): Python guidance for machine learning, data pipelines, model evaluation, LLM inference, operations, security, and privacy. Rule topics: Project setup and reproducibility; Arrays, tensors, and data boundaries; Data preparation and splitting; Modeling, training, and evaluation; LLM inference and retrieval; Testing, serving, and monitoring; Security, privacy, and supply chain.
- [Q# Coding Standards](augment-extensions/coding-standards/q/README.md) (<code>coding-standards/q</code>): Q# coding standards and AI prompter rules for quantum development with the Quantum Development Kit (QDK) and Azure Quantum. Rule topics: q-error-handling; q-naming-conventions; Q# Performance and Resource Estimation; Q# Qubit Management; Q# Security and Quantum Hygiene; Q# AI Prompter Rules; Q# Testing.
- [R Coding Standards](augment-extensions/coding-standards/r/README.md) (<code>coding-standards/r</code>): Project-agnostic R guidance for data, functions, packages, testing, reproducibility, security, and performance. Rule topics: Project Baseline and Organization; Data Types and Transformations; Functions, Scoping, and Side Effects; Control Flow, Iteration, and Performance; Errors, Conditions, and Resource Cleanup; Packages, Documentation, and Dependencies; Testing, Reproducibility, and Data Import; Security and Performance.
- [Rails Coding Standards](augment-extensions/coding-standards/rails/README.md) (<code>coding-standards/rails</code>): Project-agnostic Rails guidance for application structure, routing, controllers, Active Record, views, security, testing, optional components, operations, and maintenance. It complements the Ruby standards module and uses static examples without requiring Rails to be installed.
- [React Patterns](augment-extensions/coding-standards/react/README.md) (<code>coding-standards/react</code>): Modern React patterns including component design, hooks, and state management best practices. Rule topics: React Component Patterns; React Hooks Best Practices; React Performance Optimization; React State Management; TypeScript with React.
- [React Native Testing Library Standards](augment-extensions/coding-standards/react-native-testing-library/README.md) (<code>coding-standards/react-native-testing-library</code>): Project-agnostic, version-aware guidance for RNTL setup, queries, interactions, async behavior, accessibility assertions, and component-test boundaries. Rule topics: Baseline and compatibility; Setup and isolation; Render, providers, and state; Queries and accessibility; User interactions and events; Async state and timers; Mocks, snapshots, and diagnostics; Native and device boundaries.
- [Ruby Coding Standards](augment-extensions/coding-standards/ruby/README.md) (<code>coding-standards/ruby</code>): Project-agnostic Ruby guidance for compatibility, idiomatic code, APIs, errors, security, concurrency, testing, tooling, and performance. Rule topics: Baselines and organization; Idioms and object design; Collections and resource lifecycle; Errors and boundaries; Gems and public APIs; Testing and tooling; Concurrency, performance, and observability; Security and process boundaries.
- [Rust Coding Standards](augment-extensions/coding-standards/rust/README.md) (<code>coding-standards/rust</code>): Project-agnostic Rust guidance for editions, ownership, APIs, errors, unsafe code, concurrency, testing, tooling, security, and performance. Rule topics: Project baselines and structure; Ownership, types, and APIs; Errors and safety; Concurrency and async; Testing, quality, and performance.
- [Scala Coding Standards](augment-extensions/coding-standards/scala/README.md) (<code>coding-standards/scala</code>): Project-agnostic Scala guidance for version baselines, type-safe APIs, collections, errors, concurrency, testing, security, and maintenance. Rule topics: Establish the project baseline and style; Design types and APIs around domain contracts; Choose collections and state by contract; Make absence, failure, and resource ownership explicit; Give asynchronous work an explicit owner; Keep tests, dependencies, and security maintainable; Keep Scala 2.13 and Scala 3 differences explicit.
- [Spring Framework and Spring Boot Standards](augment-extensions/coding-standards/spring/README.md) (<code>coding-standards/spring</code>): Practical Spring Framework and Spring Boot guidance for dependency injection, configuration, web APIs, transactions, testing, security, and operations. Rule topics: Spring Beans, Configuration, and Boot; Spring Persistence, Testing, and Transactions; Spring Production Operations; Spring Web APIs and Security.
- [SQL Coding Standards](augment-extensions/coding-standards/sql/README.md) (<code>coding-standards/sql</code>): Project-agnostic SQL guidance for dialect-aware query construction, secure parameter binding, schema changes, performance, transactions, and testing. Rule topics: Dialect Awareness; Error Handling and Observability; SQL Performance; Query Construction; Schema and DDL; SQL Security; SQL Style and Formatting; Testing and Tooling; Transactions and Concurrency.
- [Svelte Coding Standards](augment-extensions/coding-standards/svelte/README.md) (<code>coding-standards/svelte</code>): Project-agnostic Svelte component guidance for compiler-aware components, runes, accessibility, security, rendering, and testing. Rule topics: Project baselines and component boundaries; Component contracts and composition; Reactivity, runes, and stores; State, lifecycle, and asynchronous flows; Accessibility and interaction; Security boundaries; Rendering, SSR, and performance; Testing and maintenance.
- [Swift Coding Standards](augment-extensions/coding-standards/swift/README.md) (<code>coding-standards/swift</code>): Project-version-aware Swift guidance for APIs, values, ownership, errors, concurrency, testing, security, and performance across supported platforms. Rule topics: Baseline and API Design; Values, Collections, and Errors; Ownership and Boundaries; Concurrency and Isolation; Testing, Security, and Performance.
- [TensorFlow Coding Standards](augment-extensions/coding-standards/tensorflow/README.md) (<code>coding-standards/tensorflow</code>): Project-agnostic TensorFlow and Keras guidance for tensor contracts, model APIs, tf.data, execution, performance, testing, and artifact safety. Rule topics: Project baselines and compatibility; Tensor contracts and numerical behavior; Keras models and training; tf.data pipelines; Execution and performance; Model lifecycle and serialization; Testing, security, and supply chain.
- [Terraform Coding Standards](augment-extensions/coding-standards/terraform/README.md) (<code>coding-standards/terraform</code>): Provider-neutral Terraform and HCL guidance for module design, versions, state and secrets, reviewed plans, safe refactoring, testing, and operations. Rule topics: HCL and Module Organization; Versions, Providers, and Modules; Inputs, Outputs, and Dependencies; State, Secrets, and Environments; Plan Review and Safe Refactoring; Validation, Testing, and Operations.
- [TypeScript Standards](augment-extensions/coding-standards/typescript/README.md) (<code>coding-standards/typescript</code>): Project-agnostic TypeScript guidance for type semantics, runtime boundaries, compiler configuration, APIs, and testing. Rule topics: TypeScript Functions, Objects, Classes, and Module Boundaries; Errors and Asynchronous Control Flow; TypeScript Features by Compiler Version; TypeScript Workspaces and Project Boundaries; TypeScript Naming Conventions; Runtime Boundaries, Security, and Performance; Testing TypeScript Contracts and Runtime Behavior; TypeScript Compiler, Modules, and Package Tooling; TypeScript Type System and API Patterns.
- [Vue Coding Standards](augment-extensions/coding-standards/vue/README.md) (<code>coding-standards/vue</code>): Project-agnostic Vue framework guidance for SFCs, state tracking, component contracts, accessibility, security, rendering, and testing. Rule topics: Project baselines and SFC boundaries; Component contracts; Reactivity and lifecycle; State, routing, and async flows; Accessibility and interaction; Security boundaries; Performance, SSR, and hydration; Testing and maintenance.

<a id="domain-rules"></a>
### Domain Rules (36)

- [Access Control and Authorization Guidance](augment-extensions/domain-rules/access-control/README.md) (<code>domain-rules/access-control</code>): Project-agnostic authorization policy design, threat modeling, zero-trust access, session and token security, enforcement, testing, and operations. Rule topics: Authorization Foundations and Policy Design; Authorization Threat Modeling; Zero-Trust Access Patterns; Session Lifecycle and Context Binding; Token Security and Binding; Enforcement, Testing, and Operations.
- [AI Development](augment-extensions/domain-rules/ai-development/README.md) (<code>domain-rules/ai-development</code>): Cross-language RAG and Hugging Face model guidance for embeddings, tuning, inference, evaluation, and safe AI systems. Rule topics: Data Loading and Chunking; Embeddings and Indexes; Retrieval, Prompting, and Grounded Generation; Hugging Face Ecosystem; Fine-Tuning and Adaptation; Inference, Serving, and Evaluation; Security, Privacy, and Reliability; Project Organization, Testing, and Observability.
- [API Design Guidelines](augment-extensions/domain-rules/api-design/README.md) (<code>domain-rules/api-design</code>): Comprehensive API design guidelines including REST, GraphQL, versioning, and best practices. Rule topics: API Authentication & Authorization; API Documentation; API Error Handling; GraphQL API Design; RESTful API Design; API Versioning.
- [Privacy Engineering and Data Protection](augment-extensions/domain-rules/data-protection/README.md) (<code>domain-rules/data-protection</code>): Project-agnostic privacy engineering and data-governance guidance for purpose, data flows, minimization, personal-data handling, retention, third-party and cross-border review, rights workflows, breach readiness, and evidence. Rule topics: Purpose, Ownership, and Privacy by Design; Data Inventory, Purpose, and Minimization; Classification, Identifiability, and Access; Retention and Defensible Deletion; Sharing, Transfers, and Data-Subject Requests; Breach Readiness and Coordination; Governance, Evidence, and Periodic Review.
- [Database Design Guidelines](augment-extensions/domain-rules/database/README.md) (<code>domain-rules/database</code>): Comprehensive database design guidelines including schema design, normalization, indexing, and best practices. Rule topics: Flat Database Guidelines; NoSQL Databases; NoSQL Document Stores; NoSQL Graph Databases; NoSQL Key-Value Stores; Database Performance Optimization; Relational Databases; Relational Database Indexing; Relational Query Optimization; Relational Schema Design; Relational Transactions; Database Security Standards; Universal Database Best Practices; Vector Databases; Vector Embeddings; Vector Indexing.
- [Catppuccin Latte Theme](augment-extensions/domain-rules/design/color/themes/catppuccin-latte/README.md) (<code>domain-rules/design/color/themes/catppuccin-latte</code>): Soothing light theme with pastel colors (Latte variant).
- [Catppuccin Mocha Theme](augment-extensions/domain-rules/design/color/themes/catppuccin-mocha/README.md) (<code>domain-rules/design/color/themes/catppuccin-mocha</code>): Soothing dark theme with pastel colors (Mocha variant).
- [Dracula Theme](augment-extensions/domain-rules/design/color/themes/dracula/README.md) (<code>domain-rules/design/color/themes/dracula</code>): Dark theme with purple and pink accents inspired by the popular Dracula color scheme.
- [Gruvbox Dark Theme](augment-extensions/domain-rules/design/color/themes/gruvbox-dark/README.md) (<code>domain-rules/design/color/themes/gruvbox-dark</code>): Retro-inspired dark theme with warm earthy tones.
- [Gruvbox Light Theme](augment-extensions/domain-rules/design/color/themes/gruvbox-light/README.md) (<code>domain-rules/design/color/themes/gruvbox-light</code>): Retro-inspired light theme with warm earthy tones.
- [High Contrast Theme](augment-extensions/domain-rules/design/color/themes/high-contrast/README.md) (<code>domain-rules/design/color/themes/high-contrast</code>): Accessibility-focused theme with maximum contrast for better readability.
- [Monokai Theme](augment-extensions/domain-rules/design/color/themes/monokai/README.md) (<code>domain-rules/design/color/themes/monokai</code>): Dark theme with vibrant colors inspired by the classic Monokai editor theme.
- [Nord Theme](augment-extensions/domain-rules/design/color/themes/nord/README.md) (<code>domain-rules/design/color/themes/nord</code>): Arctic-inspired dark theme with cool blue tones.
- [One Dark Theme](augment-extensions/domain-rules/design/color/themes/one-dark/README.md) (<code>domain-rules/design/color/themes/one-dark</code>): Popular dark theme inspired by Atom's One Dark.
- [One Light Theme](augment-extensions/domain-rules/design/color/themes/one-light/README.md) (<code>domain-rules/design/color/themes/one-light</code>): Popular light theme inspired by Atom's One Light.
- [Solarized Dark Theme](augment-extensions/domain-rules/design/color/themes/solarized-dark/README.md) (<code>domain-rules/design/color/themes/solarized-dark</code>): Dark theme with warm tones based on the Solarized color palette.
- [Solarized Light Theme](augment-extensions/domain-rules/design/color/themes/solarized-light/README.md) (<code>domain-rules/design/color/themes/solarized-light</code>): Light theme with warm tones based on the Solarized color palette.
- [Tokyo Night Theme](augment-extensions/domain-rules/design/color/themes/tokyo-night/README.md) (<code>domain-rules/design/color/themes/tokyo-night</code>): Dark theme inspired by Tokyo's neon-lit nights.
- [Docker and Compose Guidance](augment-extensions/domain-rules/docker/README.md) (<code>domain-rules/docker</code>): Project-agnostic guidance for Dockerfiles, image builds, runtime security, process lifecycle, and Docker Compose, scoped to the consuming project's configured versions and platform. Rule topics: Baselines and Dockerfiles; Build Context, Cache, and Reproducibility; Image Trust and Build Security; Process, Runtime, and Health; Compose Configuration and State; Validation and Operations.
- [Elasticsearch Guidance](augment-extensions/domain-rules/elasticsearch/README.md) (<code>domain-rules/elasticsearch</code>): Project-agnostic Elasticsearch guidance for document modeling, text analysis, mappings, indices, data streams, Query DSL, indexing, security, migrations, reliability, and operations. Rule topics: Product, version, and document modeling; Text analysis and mapping evolution; Indices, aliases, and lifecycle; Query design and pagination; Indexing, bulk operations, and concurrency; Shards, topology, and capacity; Security and client lifecycle; Reindexing, migrations, and upgrades; Snapshots, monitoring, and testing; Optional vector and hybrid search.
- [Kubernetes Guidance](augment-extensions/domain-rules/kubernetes/README.md) (<code>domain-rules/kubernetes</code>): Project-agnostic guidance for Kubernetes APIs, workloads, networking, security, storage, validation, and operations, scoped to the consuming project's cluster versions and policies. Rule topics: API and Manifest Baselines; Workload Controllers and Rollouts; Health, Resources, and Disruptions; Scheduling and Scaling; Services and Networking; Identity, Configuration, and Secrets; Workload Security and Image Trust; Storage; Validation, Observability, and Operations.
- [Marketing Standards](augment-extensions/domain-rules/marketing/README.md) (<code>domain-rules/marketing</code>): Marketing-only guidance for brand, discovery, content, social, email, paid media, conversion optimization, measurement, and compliance. Sales guidance is out of scope. Rule topics: Universal Marketing Standards; Brand Voice and Positioning; SEO and Content Discovery; Content Marketing; Social Media Marketing; Email Marketing; Paid Media and PPC; Conversion Optimization; Analytics and Measurement; Legal Compliance and Ethics; Asset and Campaign Management.
- [Model Context Protocol (MCP) Guidelines](augment-extensions/domain-rules/mcp/README.md) (<code>domain-rules/mcp</code>): Comprehensive guidelines for designing and implementing Model Context Protocol systems including token-based, state-based, vector-based, hybrid, graph-augmented, and compressed MCP. Rule topics: Compressed MCP Guidelines; MCP Configuration System; Graph-Augmented MCP Guidelines; Hybrid MCP Guidelines; State-Based MCP Guidelines; MCP Testing and Validation; Token-Based MCP Guidelines; Universal MCP Rules; Vector-Based MCP Guidelines.
- [MongoDB Guidance](augment-extensions/domain-rules/mongodb/README.md) (<code>domain-rules/mongodb</code>): Project-agnostic MongoDB Server guidance for BSON modeling, schema validation, queries, indexes, concurrency, security, migrations, topology, recovery, and operations. Rule topics: Version Scope, BSON, and Document Design; Schema Validation and Compatible Changes; Queries, Aggregation, Indexes, and Plans; Atomicity, Transactions, Concerns, and Retries; Security, Drivers, and Connections; Replication, Sharding, and Topology; Backups, Recovery, and Migration; Monitoring, Diagnostics, and Testing.
- [OWASP ASVS Review Guidance](augment-extensions/domain-rules/owasp-asvs/README.md) (<code>domain-rules/owasp-asvs</code>): Version-pinned guidance for scoped, evidence-based application security reviews using the OWASP Application Security Verification Standard. Rule topics: Scope the review; Select release, level, and applicability; Map evidence and record results; Navigate ASVS v5 control areas; Write findings and report limits.
- [PostgreSQL Guidance](augment-extensions/domain-rules/postgresql/README.md) (<code>domain-rules/postgresql</code>): Project-agnostic PostgreSQL guidance for version-aware schema design, security, concurrency, query planning, migrations, connections, recovery, and operations. Rule topics: Versioned Schema and Types; Roles, Privileges, and Row Security; Transactions, MVCC, and Locking; Query Plans, Indexes, and Vacuum; Connections and Failure Handling; Migrations and Compatibility; Backup, Replication, and Recovery; JSON, Search, Partitioning, and Extensions; Monitoring, Testing, and Diagnostics.
- [Pricing Standards](augment-extensions/domain-rules/pricing/README.md) (<code>domain-rules/pricing</code>): Pricing-only guidance for strategy, models, value metrics, packaging, discounts, experiments, governance, measurement, and transparency. Marketing and sales are out of scope. Rule topics: Universal Pricing Standards; Pricing Strategy and Philosophy; Pricing Models and Structures; Value Metrics and Packaging; Competitive and Market Pricing; Discounting and Promotional Pricing Rules; Pricing Psychology and Perception; Price Experimentation and Testing; Pricing Operations and Governance; Metrics and Performance Measurement; Pricing Ethics, Compliance, and Transparency.
- [Redis Guidance](augment-extensions/domain-rules/redis/README.md) (<code>domain-rules/redis</code>): Project-agnostic Redis Open Source guidance for data modeling, expiry, atomicity, clients, security, persistence, topology, and operations. Rule topics: Version scope, data types, and key design; Expiration, cache behavior, and eviction; Atomicity, transactions, scripts, and retries; Clients, connections, and timeouts; Security and access control; Persistence, backups, and recovery; Topology, replication, and clustering; Application patterns and delivery guarantees; Performance, observability, and testing.
- [Sales Standards](augment-extensions/domain-rules/sales/README.md) (<code>domain-rules/sales</code>): Sales-only guidance for discovery, qualification, objections, negotiation, closing, account management, CRM, forecasting, and ethical conduct. No marketing guidance. Rule topics: Universal Sales Standards; Sales Process and Methodology; Discovery and Qualification; Needs Analysis and Solution Selling; Objection Handling; Negotiation and Closing; Proposal and Pitch Structure; Account Management and Expansion; Sales Operations and CRM; Sales Metrics and Forecasting; Ethics, Compliance, and Professional Standards.
- [Security Guidelines](augment-extensions/domain-rules/security/README.md) (<code>domain-rules/security</code>): Comprehensive security guidelines including OWASP best practices, authentication, encryption, and secure coding. Rule topics: Authentication Security; Encryption and Data Protection; Input Validation and Sanitization; OWASP Top 10 Vulnerabilities; Secure Coding Practices; Web Security.
- [SEO Guidance](augment-extensions/domain-rules/seo/README.md) (<code>domain-rules/seo</code>): Project-agnostic guidance for useful search content, crawlability, indexing, canonicalization, structured data, rendering, and evidence-based SEO verification. Rule topics: SEO Workflow and Scope; Content and Search Intent; Crawl Discovery and Indexing; URLs, Canonicalization, and Status Codes; Structured Data and Search Result Appearance; Rendering, Performance, and Accessibility; Local and Regional Search; Measurement and Reporting.
- [SEO, Sales, and Marketing Content Standards](augment-extensions/domain-rules/seo-sales-marketing/README.md) (<code>domain-rules/seo-sales-marketing</code>): Comprehensive marketing and sales content standards for AI-driven content creation. Rule topics: Affiliate and Influencer Marketing Standards; Asset Management; Brand Consistency Standards; Content Marketing Standards; Conversion Optimization; Direct Sales; Email Marketing Standards; Legal Compliance Standards; PPC and Advertising Standards; SEO Optimization Standards; Social Media Marketing Standards; Universal Marketing Standards.
- [Software Architecture Design](augment-extensions/domain-rules/software-architecture/README.md) (<code>domain-rules/software-architecture</code>): Comprehensive software architecture design patterns, principles, and best practices covering monolithic, microservices, event-driven, serverless, and industry-specific architectures. Rule topics: Architecture Challenges and Solutions; Software Architecture Definitions and Terminology; Design Principles; Architecture Evaluation and Testing; Event-Driven Architecture; Software Architecture Fundamentals; Industry-Specific Architectures; Layered Architecture; Microservices Architecture; Modeling and Documentation; Monolithic Architecture; Software Architecture Principles; Quality Attributes; Scalability and Performance; Security Architecture; Serverless Architecture; Skills Development for Software Architects; Tools and Methodologies.
- [Supabase Guidance](augment-extensions/domain-rules/supabase/README.md) (<code>domain-rules/supabase</code>): Project-agnostic guidance for Supabase platform services, local development, authentication, authorization, Storage, Realtime, Edge Functions, testing, and compatibility. Rule topics: Platform Architecture and Scope; Local Development and Migrations; Authentication and JWT Claims; Data API Grants and Row Security; Client Keys and Runtime Boundaries; Storage Access and Signed URLs; Realtime Authorization and Delivery; Edge Functions and Secrets; Testing, Observability, and Compatibility.
- [WordPress Development Standards](augment-extensions/domain-rules/wordpress/README.md) (<code>domain-rules/wordpress</code>): Comprehensive WordPress development guidelines including themes, plugins, blocks, and best practices. Rule topics: WordPress Coding Standards (WPCS); WordPress Directory Structure Patterns; WordPress File Patterns; Gutenberg Block Development Workflow; WordPress Performance Optimization; WordPress Plugin Development Workflow; WordPress Project Detection; WordPress REST API Development Workflow; WordPress Security Best Practices; WordPress Theme Development Workflow; WooCommerce Customization Workflow.
- [WordPress Plugin Development](augment-extensions/domain-rules/wordpress-plugin/README.md) (<code>domain-rules/wordpress-plugin</code>): Comprehensive WordPress plugin development guidelines covering plugin structure, architecture patterns, admin interfaces, frontend functionality, Gutenberg blocks, REST API, AJAX, database management, security, performance, WooCommerce integration, testing patterns, and WordPress.org submission. Rule topics: WordPress Plugin Activation, Deactivation, and Uninstall Hooks; WordPress Plugin Admin Interface; AJAX Handlers; Asset Management; Context Providers for WordPress Plugin Development; Cron Jobs and Scheduled Tasks; Database Management; WordPress Plugin Documentation Standards; Frontend Functionality; Gutenberg Block Development; Internationalization (i18n); Migration Workflows for WordPress Plugins; Performance Optimization; WordPress Plugin Architecture Patterns; WordPress Plugin Structure; REST API Development; WordPress Plugin Scaffolding Workflow; Security Best Practices; Testing Patterns for WordPress Plugins; Testing Guidelines for WordPress Plugins; VS Code Integration for WordPress Plugin Development; WooCommerce Integration for WordPress Plugins; WordPress.org Plugin Submission Guidelines.

<a id="examples"></a>
### Examples (8)

- [Agent Harness Example](augment-extensions/examples/agent-harness/README.md) (<code>examples/agent-harness</code>): Local deterministic reference for validated task contracts, bounded attempts, and stable dependency graphs. Pairs with the broader [Agent Engineering Workflow](augment-extensions/workflows/agent-engineering/README.md).
- [Agent Loop Demo](augment-extensions/examples/agent-loop-demo/README.md) (<code>examples/agent-loop-demo</code>): Small deterministic local agent loop with explicit input and response contracts, a five-iteration maximum, and structured graceful failures.
- [Design Patterns Examples](augment-extensions/examples/design-patterns/README.md) (<code>examples/design-patterns</code>): Common design patterns with TypeScript/JavaScript implementations and use cases.
- [Gutenberg Block Plugin Examples](augment-extensions/examples/gutenberg-block-plugin/README.md) (<code>examples/gutenberg-block-plugin</code>): Complete Gutenberg block plugin examples with block.json, React components, InspectorControls, RichText, MediaUpload, and build process.
- [MCP Server Examples](augment-extensions/examples/mcp-server/README.md) (<code>examples/mcp-server</code>): Safe local stdio and remote Streamable HTTP examples for tools, resources, prompts, bounded inputs, and transport handling.
- [OWASP Vulnerable and Fixed Examples](augment-extensions/examples/owasp-vulnerable-fixed/README.md) (<code>examples/owasp-vulnerable-fixed</code>): Static, source-backed comparisons for SQL injection, OS command injection, broken object-level access control, and cross-site scripting, with synthetic verification cases.
- [REST API Plugin Examples](augment-extensions/examples/rest-api-plugin/README.md) (<code>examples/rest-api-plugin</code>): Complete REST API plugin examples with custom endpoints (GET, POST, PUT, DELETE), authentication, validation, error handling, and JavaScript client examples.
- [WooCommerce Extension Examples](augment-extensions/examples/woocommerce-extension/README.md) (<code>examples/woocommerce-extension</code>): Complete WooCommerce extension examples with custom product fields, checkout customization, payment gateway, order hooks, and WooCommerce best practices.

<a id="visual-design"></a>
### Visual Design (1)

- [Visual Design System](augment-extensions/visual-design/README.md) (<code>visual-design</code>): Design guidance, vendor palettes, source-based web-page style references, and responsive validation for interfaces across web, mobile, desktop, print, film, and image generation. Rule topics: Accessibility, Color, Typography, and Motion Rules; Design Practice Rules; Visual Design Guidance Index; Platform and Layout Guidance.

<a id="workflows"></a>
### Workflows (67)

- [Access Control Review Workflow](augment-extensions/workflows/access-control-review/README.md) (<code>workflows/access-control-review</code>): Project-agnostic guidance for authorization design, implementation review, automated and manual assessment, monitoring, and reassessment. Rule topics: Scope and Authorization Design; Implementation Review; Automated Review and Testing; Manual Review; Monitoring and Reassessment.
- [Accessibility Design Workflow](augment-extensions/workflows/accessibility-design/README.md) (<code>workflows/accessibility-design</code>): Project-agnostic guidance for integrating access needs into discovery, requirements, interface design, handoff, and evidence-based review without selecting project policy or claiming conformance. Rule topics: Project Scope and People; Requirements and Acceptance Criteria; Accessible Design Decisions; Specification and Handoff; Review Evidence and Follow-up.
- [Accessibility Testing Workflow](augment-extensions/workflows/accessibility-testing/README.md) (<code>workflows/accessibility-testing</code>): Project-agnostic guidance for planning and reporting risk-based automated and manual accessibility checks for user interface changes. Rule topics: Accessibility Testing Rule Index; Project Authority and Criteria; Plan by Flow and Risk; Automated Checks; Manual Evaluation; Results and Issue Handling; Safe and Platform-Aware Testing.
- [ADR Support Module](augment-extensions/workflows/adr-support/README.md) (<code>workflows/adr-support</code>): Automatic Architecture Decision Record (ADR) management with decision detection, lifecycle tracking, templates, and integration with OpenSpec and Beads workflows. Rule topics: ADR Creation Guidelines; Beads Integration Rules; Conflict Detection Rules; Decision Detection Rules; ADR Lifecycle Management; OpenSpec Integration Rules; Template Selection Rules; ADR Validation Rules.
- [Agent Engineering Workflow](augment-extensions/workflows/agent-engineering/README.md) (<code>workflows/agent-engineering</code>): Create scoped agents, protected harnesses, bounded loops, and durable dependency graphs with validated contracts and deterministic local examples. Rule topics: Responsibilities and Adoption; Agent Creation, Delegation, and Ownership; Contracts, Tools, Evidence, and Trust; Bounded Execution and Recovery; Graphs, Checkpoints, and Effects; Controlled Improvement and Evaluation.
- [Agent Memory Workflow](augment-extensions/workflows/agent-memory/README.md) (<code>workflows/agent-memory</code>): Project-agnostic guidance for durable agent memory: what to store, how to retrieve and verify it, and when to update, summarize, expire, or forget it. Rule topics: Purpose and Boundaries; Records and Provenance; Retrieval and Conflicts; Summarization and Compaction; Retention and Forgetting.
- [Agent Self-Critique Workflow](augment-extensions/workflows/agent-self-critique/README.md) (<code>workflows/agent-self-critique</code>): Structured self-review for checking an agent result against the active request, project rules, and observable evidence before presenting it. Rule topics: Define the Review Contract; Check Evidence and Findings; Correct, Stop, and Report.
- [AI Content Pipeline Workflow](augment-extensions/workflows/ai-content-pipeline/README.md) (<code>workflows/ai-content-pipeline</code>): Standalone workflow for evidence-backed content from approved brief through independent review, bounded revision, and human-approved handoff. Rule topics: Workflow Stages and Transitions; Brief Intake and Authorization; Sources, Evidence, and Planning; Drafting and Handoff Contracts; Independent Review and Bounded Revision; Approval, Privacy, and Recovery.
- [Beads Workflow](augment-extensions/workflows/beads/README.md) (<code>workflows/beads</code>): Project-agnostic guidance for durable Beads task tracking, dependency-aware work, agent handoffs, and safe synchronization. Rule topics: Inspect the Tracker and Create Actionable Issues; Represent Dependencies and Choose Ready Work; Record Progress and Hand Off Work; Synchronize and Recover Task State Safely.
- [Brand Consistency Workflow](augment-extensions/workflows/brand-consistency/README.md) (<code>workflows/brand-consistency</code>): Project-agnostic guidance for applying documented project voice and visual identity across interfaces and content, reviewing AI-assisted work, and recording evidence, exceptions, and approvals.
- [Cloud Security Posture Management Workflow](augment-extensions/workflows/cloud-security-posture/README.md) (<code>workflows/cloud-security-posture</code>): Project-agnostic guidance for discovering cloud assets, assessing versioned policy evidence, prioritizing configuration and access risks, routing approved remediation, and verifying correction and drift. Rule topics: Scope and Authorization; Policy and Evidence; Detection and Prioritization; Owners and Exceptions; Remediation and Verification; Continuous Review and Audit.
- [Code Review Workflow](augment-extensions/workflows/code-review/README.md) (<code>workflows/code-review</code>): Project-agnostic guidance for evidence-based AI-assisted and human code review against repository requirements and applicable rules. Rule topics: Scope and Preparation; Applicable Rules; Safe AI Review; Risk-Based Review; Findings and Evidence; Human Validation and Disposition; Follow-up and Review Freshness.
- [Compliance Evidence Workflow](augment-extensions/workflows/compliance-evidence/README.md) (<code>workflows/compliance-evidence</code>): Project-agnostic static guidance for scoping, planning, collecting, reviewing, protecting, and reporting security-control evidence while preserving provenance, uncertainty, and follow-up. Rule topics: Workflow Index; Scope and Authority; Plan and Select Evidence; Collect and Record Provenance; Review Quality and Freshness; Classify, Protect, and Retain; Gaps, Exceptions, and Reassessment; Audit Requests and Handoff.
- [Component Design Workflow](augment-extensions/workflows/component-design/README.md) (<code>workflows/component-design</code>): Project-agnostic guidance for reusable component boundaries, public APIs, variants, applicable states, accessibility behavior, and implementation handoff. Rule topics: Component Design Workflow Index; Component Purpose and Boundaries; Public API and Variants; States and Transitions; Accessibility and Interaction; Documentation and Implementation Handoff.
- [AI Workload Cost Control Workflow](augment-extensions/workflows/cost-control/README.md) (<code>workflows/cost-control</code>): Project-agnostic guidance for monitoring AI workload costs, investigating anomalies, and applying explicitly authorized throttling or model-routing policies. Rule topics: AI Workload Cost Control Rules Index; Measurement and Data Quality; Budgets and Anomaly Detection; Policy Design and Authorization; Throttling and Model Routing; Stale Data, Hysteresis, and Recovery; Security, Privacy, and Audit; Validation and Operations.
- [Coverage Enforcement Workflow](augment-extensions/workflows/coverage-enforcement/README.md) (<code>workflows/coverage-enforcement</code>): Project-agnostic guidance for measuring line, branch, and mutation coverage and applying project-owned thresholds with reviewable evidence. Rule topics: Measurement and Scope; Select Thresholds; Enforce and Report; Mutation Measurements; Exclusions and Metric Integrity; Policy Changes and Exceptions.
- [Cross-Platform Distribution Workflow](augment-extensions/workflows/cross-platform/README.md) (<code>workflows/cross-platform</code>): Day-to-day guide for distributing Augx extension modules into Claude Code, Cursor, Windsurf, and GitHub Copilot via 'augx export' and 'augx link --mirror'. Covers per-tool target paths, drift resolution, Windows symlink fallback, and the MCP-first task-context contract. Rule topics: Drift Resolution Playbook; `augx export` Day-to-Day Guide; MCP Snippet Inlining; `augx link --mirror` Day-to-Day Guide; Windows Symlink Fallback.
- [Data Protection Lifecycle Workflow](augment-extensions/workflows/data-protection/README.md) (<code>workflows/data-protection</code>): Project-agnostic workflow for assigning data ownership, applying an approved classification scheme, mapping data flows, selecting and verifying safeguards, and escalating suspected data leaks. Rule topics: Workflow Index; Ownership and Classification; Purpose, Minimization, and Flows; Control Selection and Exceptions; Control Verification and Review; Suspected Data Leaks.
- [Database Design and Development Workflow](augment-extensions/workflows/database/README.md) (<code>workflows/database</code>): Comprehensive workflow for database design, schema development, migration management, optimization, and testing. Covers relational, NoSQL, vector, and flat databases. Rule topics: Data Migration Workflow; Database Documentation Standards; Migration Workflow; Optimization Workflow; Schema Design Workflow; Database Testing Patterns; Database Design and Development Workflow.
- [Decision Layer Workflow](augment-extensions/workflows/decision-layer/README.md) (<code>workflows/decision-layer</code>): Optional TypeSafe judgments with isolated setup, typed contracts, deterministic policy, durable local workers, independent verification and matched evaluation. Rule topics: Decision Layer: rule index; Responsibilities and trust; Operation and adoption.
- [Design Critique Workflow](augment-extensions/workflows/design-critique/README.md) (<code>workflows/design-critique</code>): Project-agnostic guidance for facilitating critique, recording actionable findings, synthesizing decisions, and following up on revised artifacts. Rule topics: Design Critique Rules Index; Establish Purpose and Scope; Prepare Participants and Evidence; Facilitate the Session; Record Actionable Findings; Synthesize, Decide, and Follow Up.
- [Design Debt Workflow](augment-extensions/workflows/design-debt/README.md) (<code>workflows/design-debt</code>): Project-agnostic guidance for finding, assessing, prioritizing, resolving, verifying, and preventing design debt and harmful product inconsistency with evidence and local decision authority. Rule topics: Design Debt Workflow Index; Define Scope and Find Debt; Record Findings; Classify and Assess; Prioritize and Decide; Plan and Deliver Remediation; Verify, Close, and Prevent.
- [Design System Workflow](augment-extensions/workflows/design-system/README.md) (<code>workflows/design-system</code>): Project-agnostic guidance for governing shared design tokens, reusable components, interface patterns, accessibility review, and evolution. Rule topics: Workflow Index; Authority and Tokens; Components and Patterns; Accessibility and Content; Governance and Change; Guidance for AI Agents.
- [Documentation Workflow](augment-extensions/workflows/documentation/README.md) (<code>workflows/documentation</code>): Project-agnostic workflow for authoring and validating READMEs, module guides, examples, and decision records against verified evidence. Rule topics: Map Documentation Impact; Verify Claims and Authority; Author Documentation and Decisions; Validate Documentation; Review and Close.
- [End-to-End Test Orchestration Workflow](augment-extensions/workflows/e2e-orchestration/README.md) (<code>workflows/e2e-orchestration</code>): Project-agnostic guidance for planning, stabilizing, and maintaining focused end-to-end browser and API test suites. Rule topics: Plan by Journey and Risk; Browser Flows; API Flows; Test Data and Environments; Reliability and Flake Control; Maintenance and CI.
- [Experimentation Workflow](augment-extensions/workflows/experimentation/README.md) (<code>workflows/experimentation</code>): Project-agnostic guidance for comparing prompts, agent strategies, and rule sets with controlled evaluations, predefined outcomes and guardrails, privacy protections, uncertainty-aware analysis, and evidence-bounded decisions. Rule topics: Decision, Hypothesis, and Protocol; Variants and Change Control; Assignment and Execution; Outcomes, Review, and Uncertainty; Safety, Privacy, and Operations; Analysis, Decision, and Rollout.
- [Flaky Test Workflow](augment-extensions/workflows/flaky-test/README.md) (<code>workflows/flaky-test</code>): Project-agnostic guidance for confirming intermittent test failures, preserving evidence and uncertainty, using narrow visible quarantine, investigating root causes, verifying permanent fixes, and closing with follow-up. Rule topics: Confirm and Classify an Intermittent Failure; Capture Evidence and Investigate the Cause; Use a Bounded Quarantine; Fix and Close the Investigation.
- [Human-in-the-Loop Workflow](augment-extensions/workflows/human-in-the-loop/README.md) (<code>workflows/human-in-the-loop</code>): Project-agnostic guidance for proportionate risk triage, pausing for consequential or materially ambiguous actions, requesting bounded human decisions, waiting safely, and revalidating before acting. Rule topics: Risk Triage and When to Pause; Escalation Triggers; Pause and Request a Decision; Authority and Approval Scope; Safe Waiting and Response Handling; Recording and Revalidation.
- [Security Incident Response Workflow](augment-extensions/workflows/incident-response/README.md) (<code>workflows/incident-response</code>): Project-agnostic guidance for cybersecurity incidents, including phishing, account compromise, malware, data exposure, service disruption, and incidents involving AI systems and agents. Rule topics: Prepare, Recognize, Open, and Triage; Contain Ongoing Activity; Assess Impact and Preserve Evidence; Eradicate the Confirmed Cause; Recover and Validate; Communicate and Escalate; Review and Improve.
- [Information Architecture Workflow](augment-extensions/workflows/information-architecture/README.md) (<code>workflows/information-architecture</code>): Project-agnostic guidance for framing information needs, inventorying content, modeling concepts and labels, proposing navigation structures, and validating findability before substantial UI work. Rule topics: Information Architecture Workflow Index; Frame Outcomes and Evidence; Inventory Content; Model Concepts and Labels; Propose a Structure; Compare Options and Record Decisions; Validate Before UI Work; Prepare Handoff and Maintenance.
- [Interaction Design Workflow](augment-extensions/workflows/interaction-design/README.md) (<code>workflows/interaction-design</code>): Project-agnostic guidance for specifying observable user interaction states, events, guards, transitions, feedback, accessible input, asynchronous behavior, and recovery across web, desktop, and mobile interfaces. Rule topics: Workflow Index; Interaction Model and Transitions; States and Common Patterns; Feedback and Motion; Accessible Input and Focus; Asynchronous Failure and Recovery; Review and Product Decisions.
- [Knowledge Sync Workflow](augment-extensions/workflows/knowledge-sync/README.md) (<code>workflows/knowledge-sync</code>): Project-agnostic process for mapping authoritative knowledge sources, assessing change impact, reconciling facts, preserving decision history, updating generated and maintained records, reviewing linked Augment modules, and recording validation gaps. Rule topics: Establish the Knowledge Map; Assess Change Impact; Reconcile Facts Before Editing; Maintain Decision History; Update Project Knowledge; Review Linked Augment Modules; Validate and Close the Loop.
- [Local AI Stack Workflow](augment-extensions/workflows/local-ai-stack/README.md) (<code>workflows/local-ai-stack</code>): Project-agnostic guidance for selecting, configuring, maintaining, and safely removing local model tools such as Ollama, Continue.dev, and ComfyUI. Rule topics: Choose a local AI stack; Install and verify tools; Configure and use the stack; Maintain and recover; Troubleshoot; Privacy and host safety.
- [Migration Workflow](augment-extensions/workflows/migration/README.md) (<code>workflows/migration</code>): Project-agnostic guidance for planning framework migrations, language or runtime upgrades, and AI coding-tool changes with compatibility evidence, staged validation, owner decisions, and recovery gates. Includes synthetic Cursor-to-Claude-Code and Next.js router migration examples.
- [Mutation Testing Workflow](augment-extensions/workflows/mutation-testing/README.md) (<code>workflows/mutation-testing</code>): Project-agnostic guidance for assessing test effectiveness with scoped, safe mutation runs and tool-defined evidence. Rule topics: Question and Scope; Baseline; Tool Selection and Configuration; Safe Execution; Classify Outcomes; Score and Evidence; Investigate and Improve; Report and Repeat.
- [Network Security Workflow](augment-extensions/workflows/network-security/README.md) (<code>workflows/network-security</code>): Project-agnostic guidance for flow inventories, segmentation, firewall policy, service-to-service controls, bounded validation, and ongoing review. Rule topics: Scope and Authority; Network Map and Flow Inventory; Segmentation and Trust Boundaries; Firewall Policy Lifecycle; Service-to-Service Controls; Validation and Evidence; Operations and Continuous Review.
- [Agent Observability Workflow](augment-extensions/workflows/observability/README.md) (<code>workflows/observability</code>): Static, project-agnostic guidance for privacy-conscious structured logs, concise decision traces, and honest usage and cost records for agents and long-running harnesses. Rule topics: Structured Events; Decision Traces; Usage and Cost Records; Privacy and Operations.
- [OpenSpec Workflow](augment-extensions/workflows/openspec/README.md) (<code>workflows/openspec</code>): Spec-driven change planning from a scoped proposal through delta specifications, implementation gates, verification, and closeout. Rule topics: Change lifecycle and decision gates; Proposal and delta specification authoring; Task breakdown, Beads, and coordination; Implementation gates and verification; Closeout and workflow boundaries.
- [Penetration Testing Workflow](augment-extensions/workflows/penetration-testing/README.md) (<code>workflows/penetration-testing</code>): Project-agnostic guidance for planning, authorizing, conducting, reporting, remediating, and retesting internal or external penetration assessments. Rule topics: Penetration Testing Workflow Index; Intake and Objectives; Authorization, Scope, and Rules of Engagement; Readiness and Safety; Controlled Execution and Evidence; Findings, Reporting, and Prioritization; Remediation, Retesting, and Closure.
- [Performance Testing Workflow](augment-extensions/workflows/performance-testing/README.md) (<code>workflows/performance-testing</code>): Load, stress, and soak testing workflow with clear pass/fail criteria and regression detection. Rule topics: Plan the Question and Authorization; Define the Scenario and Instrumentation; Set Criteria and Dispositions; Run, Observe, and Recover; Compare a Baseline and Detect Regressions; Record, Review, and Maintain Evidence.
- [Persona and Journey Workflow](augment-extensions/workflows/persona-journey/README.md) (<code>workflows/persona-journey</code>): Project-agnostic guidance for evidence-informed personas and scoped journey maps that connect user context to experience design and product decisions. Rule topics: Persona and Journey Workflow Rule Index; Frame the Decision; Review Evidence; Synthesize Personas; Map a Journey; Connect Opportunities and Prioritize; Maintain and Share.
- [Product Discovery Workflow](augment-extensions/workflows/product-discovery/README.md) (<code>workflows/product-discovery</code>): Project-agnostic guidance for identifying user problems, opportunities, evidence, and constraints before solution design. Rule topics: Product Discovery Rule Index; Frame the Discovery Question; Plan Evidence Collection; Record Constraints and Assumptions; Synthesize Evidence into Findings; Compare Opportunities and Decide; Prepare the Handoff.
- [Prompt Engineering Workflow](augment-extensions/workflows/prompt-engineering/README.md) (<code>workflows/prompt-engineering</code>): Project-agnostic guidance for prompt contracts, evaluation and regression, version control, multi-tool rule maintenance, and evidence boundaries. Rule topics: Prompt Contracts; Evaluation and Regression; Prompt Versioning and Change Control; Multi-Tool Rule Sets; Security, Privacy, and Evidence.
- [Quality Gates Workflow](augment-extensions/workflows/quality-gates/README.md) (<code>workflows/quality-gates</code>): Project-agnostic evidence-based checks for linting, tests, type checking, security scanning, and compliance with project rules before commit or export. Rule topics: Plan and Scope; Lint; Tests; Type Checking; Security Scanning; Rule Compliance; Recording, Stops, and Exceptions.
- [Release Notes Workflow](augment-extensions/workflows/release-notes/README.md) (<code>workflows/release-notes</code>): Project-agnostic guidance for evidence-based release-note drafts, local version policy, human review, changelog consistency, and configured export artifacts. Rule topics: Release Notes Rule Index; Establish Release Evidence and Scope; Follow Version Policy; Draft and Review With the Owner; Check Changelogs and Export Artifacts.
- [Release Pipeline Workflow](augment-extensions/workflows/release-pipeline/README.md) (<code>workflows/release-pipeline</code>): Project-agnostic guidance for release readiness, CI gates, SemVer and changelog decisions, artifact verification, Augx exports, approvals, and recovery. Rule topics: Release readiness and CI gates; Versioning and changelog; Build and artifact integrity; Cross-platform exports; Approval and recovery.
- [Responsive Design Workflow](augment-extensions/workflows/responsive-design/README.md) (<code>workflows/responsive-design</code>): Project-agnostic workflow for choosing responsive layout behavior from content and interaction needs, then verifying breakpoints, variable content, accessibility, and common failures. Rule topics: Layout and Breakpoints; Components and Content; Accessibility and Interaction; Verification and Failure Modes.
- [Secrets Hygiene Workflow](augment-extensions/workflows/secrets-hygiene/README.md) (<code>workflows/secrets-hygiene</code>): Project-agnostic guidance for inventorying and detecting exposed credentials, responding safely, revoking or rotating them, removing inappropriate copies, and verifying coverage. Rule topics: Scope, Owners, and Inventory; Continuous Detection and Prevention; Triage and Exposure Response; Containment, Revocation, and Rotation; Elimination, Storage, and History; Verification and Recurrence; Records and Reporting.
- [Secure SDLC Workflow](augment-extensions/workflows/secure-sdlc/README.md) (<code>workflows/secure-sdlc</code>): Project-agnostic guidance for connecting risk-based security requirements, design, implementation, verification, release, and operational feedback. Rule topics: Secure SDLC Rules Index; Requirements and Planning; Design and Risk Analysis; Implementation; Testing and Verification; Release and Deployment; Operations and Feedback; Handoffs and Risk-Based Depth.
- [Security Architecture Review Workflow](augment-extensions/workflows/security-architecture-review/README.md) (<code>workflows/security-architecture-review</code>): Evidence-based workflow to review architecture against least privilege, defense in depth, and zero trust, documenting scope, uncertainty, findings, residual risk, and decisions. Rule topics: Security Architecture Review Rules Index; Scope and Evidence; Map Architecture Context; Assess Least Privilege; Assess Defense in Depth; Assess Zero Trust Principles; Findings, Decisions, and Follow-up.
- [Security Awareness Workflow](augment-extensions/workflows/security-awareness/README.md) (<code>workflows/security-awareness</code>): Project-agnostic guidance for ongoing security learning, safe phishing simulation planning, suspicious-activity reporting, and habit reinforcement for developers and operators. Rule topics: Purpose and scope; Audience and learning design; Simulation planning; Safe exercise operation; Privacy and fairness; Reporting and reinforcement; Measurement and improvement.
- [Security Monitoring Workflow](augment-extensions/workflows/security-monitoring/README.md) (<code>workflows/security-monitoring</code>): Project-agnostic guidance for defining, validating, tuning, and maintaining security detections, alert handling, and bounded response playbooks. Rule topics: Security Monitoring Rules Index; Scope, Objectives, and Authority; Telemetry and Data Handling; Detection Use Cases; Validation and Tuning; Alert Triage and Escalation; Response Playbooks; Measurement and Maintenance.
- [Security Review Workflow](augment-extensions/workflows/security-review/README.md) (<code>workflows/security-review</code>): Project-agnostic review guidance for threat modeling, secret-scanning gates, dependency changes, and AI-generated code. Rule topics: Scope and threat modeling; Secret-scanning review; Dependency review; Reviewing AI-generated code.
- [Software Supply-Chain Security Workflow](augment-extensions/workflows/supply-chain-security/README.md) (<code>workflows/supply-chain-security</code>): Project-agnostic guidance for trustworthy software composition, build provenance, artifact signatures, dependency risk, and supplier assessment. Rule topics: Scope, Roles, and Risk; SBOM Lifecycle; Build Provenance; Signing and Verification; Dependency Scanning and Exceptions; Vendor Risk Assessment; Release Operations and Evidence.
- [Test Data Management Workflow](augment-extensions/workflows/test-data-management/README.md) (<code>workflows/test-data-management</code>): Project-agnostic guidance for selecting, generating, isolating, transforming, validating, and cleaning up test data under the consuming project's policies. Rule topics: Test Data Management Rule Index; Authority and Environment; Synthetic Fixtures; Approved Sources and Transformation; Isolation and Controlled Use; Validation and Disclosure; Cleanup and Recovery; Review and Reporting.
- [Test Debt Workflow](augment-extensions/workflows/test-debt/README.md) (<code>workflows/test-debt</code>): Project-agnostic guidance for finding, prioritizing, and reducing evidence-backed test debt while preserving useful test signal. Rule topics: Test Debt Workflow Rules Index; Find and Record Test Debt; Classify and Prioritize Test Debt; Reduce Missing Coverage and Fragility; Investigate Flaky Tests; Improve Test Feedback Time; Verify and Revisit Test Debt.
- [Test Generation Workflow](augment-extensions/workflows/test-generation/README.md) (<code>workflows/test-generation</code>): Project-agnostic guidance for mapping requirements and material risks to observable unit, integration, and property-based test cases with explicit coverage goals. Rule topics: Scope and Coverage Goals; Unit Tests; Integration Tests; Property-Based Tests; Test Data and Isolation; Review and Report.
- [Test Review Workflow](augment-extensions/workflows/test-review/README.md) (<code>workflows/test-review</code>): Project-agnostic guidance for reviewing specific human-written and AI-generated tests for behavior coverage, assertion strength, flakiness risk, and maintainability. Rule topics: Prepare the Review; Coverage and Assertions; Determinism and Flakiness; Maintainability; Evidence and Privacy; Findings and Disposition; Follow-up and Workflow Boundaries.
- [Test Strategy Workflow](augment-extensions/workflows/test-strategy/README.md) (<code>workflows/test-strategy</code>): Project-agnostic guidance for selecting and owning a risk-based testing portfolio across unit, integration, end-to-end, contract, and exploratory testing. Rule topics: Plan and Select Evidence; Assign Lifecycle Ownership; Choose Safe Environments and Data; Review Evidence and Maintain the Strategy.
- [Threat Modeling Workflow](augment-extensions/workflows/threat-modeling/README.md) (<code>workflows/threat-modeling</code>): Project-agnostic pre-change workflow to scope system boundaries, map assets and flows, identify threats, assess uncertainty, and verify mitigations. Rule topics: Threat Modeling Rules Index; Trigger and Scope; Assets, Flows, and Boundaries; Threats and Risk; Mitigations and Evidence; Record, Review, and Maintenance.
- [Token Budget Workflow](augment-extensions/workflows/token-budget/README.md) (<code>workflows/token-budget</code>): Project-agnostic guidance for token-aware planning, usage tracking, context compaction, safe stops, scope reduction, and budget-aware review. Rule topics: Budget-aware planning; Usage tracking; Context compaction; Safe stops and handoffs.
- [Tool Calling Workflow](augment-extensions/workflows/tool-calling/README.md) (<code>workflows/tool-calling</code>): Project-agnostic guidance for tool contracts, proposal validation, trusted authorization, bounded execution, error recovery, privacy-aware observability, and testing. Rule topics: Contracts and selection; Validation and authorization; Safe execution and control flow; Errors and recovery; Observability and privacy; Testing and evaluation.
- [UI Design Review Workflow](augment-extensions/workflows/ui-design-review/README.md) (<code>workflows/ui-design-review</code>): Project-agnostic workflow for reviewing UI changes against user goals, established design systems, applicable accessibility expectations, interaction behavior, and observed evidence. Rule topics: Review Index; Scope and Evidence; Authority and Hierarchy; Accessibility and Interaction; States and Presentation Variations; Findings and Evidence; Human Validation and Follow-up.
- [User Research Workflow](augment-extensions/workflows/user-research/README.md) (<code>workflows/user-research</code>): Project-agnostic guidance for planning, conducting, synthesizing, and sharing interviews, surveys, and usability tests that inform product decisions. Rule topics: User Research Workflow Index; Frame the Decision and Plan the Study; Select a Method and Set Scope; Recruitment, Consent, Accessibility, and Privacy; Conduct Interviews, Surveys, and Usability Tests; Analyze Evidence and Synthesize; Share, Decide, and Follow Up.
- [Visual Design Workflow](augment-extensions/workflows/visual-design/README.md) (<code>workflows/visual-design</code>): Project-agnostic workflow for applying and reviewing visual design against goals, constraints, project design systems, and available evidence. Rule topics: Context and Evidence; Apply Visual Principles; Review Designs; Reporting and Limitations.
- [Vulnerability Management Workflow](augment-extensions/workflows/vulnerability-management/README.md) (<code>workflows/vulnerability-management</code>): Project-agnostic guidance for authorized vulnerability discovery, evidence-based triage, contextual prioritization, remediation, exceptions, verification, and reporting. Rule topics: Vulnerability Management Rules Index; Scope, Authorization, and Ownership; Discovery and Intake; Triage and Prioritization; Remediation, Mitigation, and Exceptions; Verification, Closure, and Reassessment; Reporting and Continuous Improvement.
- [WordPress Plugin Development Workflow](augment-extensions/workflows/wordpress-plugin/README.md) (<code>workflows/wordpress-plugin</code>): Complete workflows for WordPress plugin development including scaffolding, development, testing, and WordPress.org submission processes. Optimized for AI-assisted development with OpenSpec and Beads integration. Rule topics: WordPress Plugin Development Best Practices; WordPress Plugin Development Workflow; WordPress.org Plugin Submission Workflow; WordPress Plugin Testing Workflow.

### Agent Skills (Separate from Modules)

The `augment-extensions/skills/` and top-level `skills/` trees contain reusable agent skills, managed through `augx skill`. Skill categories include analysis, generation, integration, retrieval, transformation, and utility. See the [skills guide](./skills/README.md) for details.

Use `augx list` or `augx list --json` to see the modules bundled with the installed CLI release. This README inventory reflects all 171 module manifests maintained in this repository.

## Per-Tool Consumer Notes

How the agent in each tool actually sees the materialized rules.

### Augment Code

- Reads `.augment/` (rules, coordination, extensions).
- Source of truth for `coordination.json`.
- Subject to the character-count rule. Volume control: prefer skills and MCP for volatile or large-volume context.

### Claude Code

- Aggregated export target: `CLAUDE.md`.
- Per-module mirror target: `.claude/rules/<module>/...` plus include stubs appended to `CLAUDE.md`.
- The include-stub convention keeps `CLAUDE.md` itself small while still surfacing per-module content.

### Cursor

- Aggregated export target: `.cursor/rules/augx.mdc`.
- Per-module mirror target: `.cursor/rules/augx-<module>.mdc`.
- Frontmatter is generated. Hand-editing the body invalidates the banner hash and triggers drift refusal on next export.

### Windsurf

- Aggregated export target: `.windsurfrules`.
- Per-module mirror target: `.windsurf/rules/augx-<module>.md`.

### GitHub Copilot

- Aggregated export target: `.github/copilot-instructions.md`.
- Per-module mirror target: `.github/instructions/augx-<module>.instructions.md`.

For any of the four, the rule for agents reading exported files is identical: treat content between banner and footer as canonical static guidance, query the Beads MCP server for live task state, never hand-edit (changes are overwritten on next export).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [AGENTS.md](./AGENTS.md) for the full workflow. The short form:

1. Discuss substantial changes as an OpenSpec proposal under `openspec/changes/<change-name>/`.
2. Create and update Beads tasks with the native `bd` CLI and `bd-` issue IDs. See the [Beads guide](./.beads/README.md); `.beads/issues.jsonl` is a generated export and must not be edited by hand.
3. Implement the work, referencing the task id in each commit.
4. Run `npm test`, `augx validate <module>` for any touched modules, and `augx catalog --output cli/MODULES.md --check`.
5. Run `augx export --target all --dry-run` to confirm no unintended drift.
6. Open a PR with a description that links the proposal and the closing task ids.

Branch and commit-message conventions live in `CONTRIBUTING.md`. The `Landing the Plane` section in `AGENTS.md` describes the mandatory session-close workflow for any AI agent contributing work.

<a id="about-mytech-today"></a>
## About myTech.Today

<table role="presentation">
  <tr>
    <td width="50%" valign="top">
      <h3>🛠️ Our Services</h3>
      <ul>
        <li>IT Consulting and Support</li>
        <li>Custom PowerShell Automation and Scripting</li>
        <li>Infrastructure Optimization and System Administration</li>
        <li>Cloud Integration (Azure, AWS, GCS, Microsoft 365)</li>
        <li>Network Design and Management</li>
        <li>Cybersecurity and Compliance Solutions</li>
        <li>Database Management and Custom Development</li>
        <li>System Setup, Upgrades, and Troubleshooting</li>
        <li>Virus and Spyware Removal</li>
        <li>Hardware Procurement, Installation, and Configuration</li>
      </ul>
      <h3>📍 Service Area</h3>
      <ul>
        <li>Omaha, NE</li>
        <li>Lincoln, NE</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⭐ Why Choose myTech.Today?</h3>
      <ul>
        <li>20+ years of IT consulting and software development experience</li>
        <li>Personalized service to 190+ satisfied clients</li>
        <li>5-star review rating with consistent 24-hour solution delivery</li>
        <li>Payment-upon-success terms available</li>
        <li>Expertise in Windows automation, PowerShell scripting, and system optimization</li>
      </ul>
      <h3>📬 Contact Information</h3>
      <table>
        <tr><th scope="row">📧 Email</th><td><a href="mailto:sales@mytech.today">sales@mytech.today</a></td></tr>
        <tr><th scope="row">🌐 Website</th><td><a href="https://mytech.today">mytech.today</a></td></tr>
        <tr><th scope="row">💻 GitHub</th><td><a href="https://github.com/mytech-today-now">@mytech-today-now</a></td></tr>
        <tr><th scope="row">🔗 LinkedIn</th><td><a href="https://linkedin.com/in/kylerode">linkedin.com/in/kylerode</a></td></tr>
      </table>
    </td>
  </tr>
</table>

<table role="presentation">
  <tr>
    <td colspan="2" align="center">
      <sub><strong>myTech.Today</strong> · Professional IT Services · Serving Omaha and Lincoln · <a href="https://mytech.today">mytech.today</a></sub>
    </td>
  </tr>
</table>

The canonical company profile is maintained in [docs/company-profile.md](./docs/company-profile.md). Keep it aligned with this public profile and the npm package author metadata.

## License

MIT. See [LICENSE](./LICENSE).

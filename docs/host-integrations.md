# Host integrations and Ollama support

Checked against official documentation on 2026-12-30. These rows describe host capabilities and Augx behavior separately. Documentation checks do not mean that a host or local model was installed or tested in this checkout.

## Support matrix

| Requested target | Verified identity and category | Native instructions, skills, MCP, and hooks | Augx integration | Ollama status |
| --- | --- | --- | --- | --- |
| Claude Code | Anthropic coding agent with CLI, editor, and desktop surfaces | `CLAUDE.md`, `.claude/rules/`, `.claude/skills/`; native hooks and MCP | `claude-code` export, `claude-skills` export, existing `.claude/rules/` mirror, live context hooks, and optional TypeSafe decision setup | Not verified in official Claude Code docs checked |
| OpenClaw | Open-source personal AI agent and Gateway | Workspace `AGENTS.md`, `.agents/skills/`, MCP connections and plugins, prompt hooks | `agents-md` and `agents-skills` static exports; no Augx live hook or OpenClaw plugin | Native provider documented |
| Codex CLI | OpenAI coding agent for local terminal projects | `AGENTS.md`, `.agents/skills/`, MCP, project hooks | `agents-md` and `agents-skills` static exports, live context hooks, and optional TypeSafe decision setup | Native Ollama provider in OSS mode |
| Hermes Agent | Nous Research terminal-first agent with CLI, TUI, gateway, and API surfaces | `AGENTS.md`, `.agents/skills/`, MCP, configurable hooks | `agents-md` and `agents-skills` static exports; no Augx Hermes plugin or live hook registration | Compatible local endpoint documented |
| Droid | Factory coding agent available in terminal and desktop applications | `AGENTS.md`, `.agents/skills/`, MCP, project hooks in `.factory/settings.json` or `.factory/hooks.json` | `agents-md` and `agents-skills` static exports plus Augx live context hooks in project `.factory/settings.json` | Compatible local endpoint documented |
| Cline | Open-source coding agent for editors, terminal, and desktop | `AGENTS.md`, `.clinerules/` or `.cline/rules/`, `.agents/skills/`, `.cline/skills/`, MCP, hooks | `agents-md` and `agents-skills` static exports; no Augx Cline lifecycle adapter | Native local model provider documents Ollama |
| Oh My Pi | Open-source terminal coding-agent harness based on Pi | `AGENTS.md`, `.agents/skills/`, MCP, extension hooks | `agents-md` and `agents-skills` static exports; no Augx extension or live adapter | Native Ollama provider documented |
| Qwen Code | Open-source terminal coding agent from the Qwen Code project | `AGENTS.md` or `QWEN.md`, `.agents/skills/`, MCP, extensions | `agents-md` and `agents-skills` static exports; no Augx Qwen lifecycle adapter | Compatible OpenAI API endpoint documented with local Ollama URL |
| OpenCode | Open-source terminal coding agent with editor and desktop clients | `AGENTS.md`, `.agents/skills/`, `.opencode/skills/`, MCP, plugins | `agents-md` and `agents-skills` static exports; no Augx OpenCode live plugin | Native Ollama provider and local discovery documented |
| Hermes Desktop | Native graphical front end to Hermes Agent using the same agent configuration and skills | Hermes Agent instructions, skills, MCP, and hooks | `agents-md` and `agents-skills` static exports; no Augx Hermes plugin registration | Inherits Hermes Agent provider configuration |
| Pi | Open-source terminal coding agent from the Pi project | `AGENTS.md` or `CLAUDE.md`, `.agents/skills/`, `.pi/skills/`, MCP, extensions | `agents-md` and `agents-skills` static exports; no Augx Pi extension | Compatible endpoint documented for Ollama |
| DeepSeek Harness | Open-source DeepSeek agent harness in developer preview | `AGENTS.md`, `.agents/skills/`, MCP and runtime plugins | `agents-md` and `agents-skills` static exports; no Augx Harness plugin or live adapter | Not verified. The provider guide has generic custom OpenAI-compatible configuration but does not name Ollama |
| Terminal | Generic shell or terminal, not an AI host or provider | No generic host instruction loader, skill runtime, MCP configuration, or model selection | Run Augx commands directly; no terminal host export or lifecycle adapter | Not applicable. The application launched from the terminal owns provider selection |

### Status meanings

- **Native Ollama provider:** official host docs identify an Ollama provider or local discovery path.
- **Compatible endpoint:** official host docs show the configuration surface and Ollama endpoint or explicitly document local Ollama through that surface. The host owns its endpoint and model settings.
- **Not verified:** no explicit official Ollama configuration was verified. A generic endpoint alone is not treated as proof of Ollama support.
- **Not applicable:** the requested target is not an agent or model provider.

## What Augx configures

The thirteen requested names cover different types of applications. Augx exposes the following common module workflows independently of a selected host: discover and list modules and collections, search, inspect details and static content, initialize a consuming project, link and unlink modules, and update linked modules. The terminal GUI reads the same module manifests and linked project configuration. Browsing content does not execute it.

| Augx feature | Current behavior for the requested targets |
| --- | --- |
| Module discovery, listing, search, detail, and static browsing | Host independent. These are Augx CLI and GUI operations over the canonical module catalog. |
| Link, unlink, update, and collections | Host independent. They change Augx project linkage and module versions. They do not write host rules unless an explicit mirror option is selected. |
| Aggregated static export | Claude Code uses `claude-code` for `CLAUDE.md` and `claude-skills` for `.claude/skills/augx-guidance/SKILL.md`. Other hosts with the shared Agent Skills format use `agents-md` and/or `agents-skills`. These files contain static linked rules. |
| Managed `AGENTS.md` export | `agents-md` updates only the Augx marked block and preserves bytes outside it. Edited blocks are refused unless the user selects `--force`. Malformed or duplicate ownership markers cannot be forced because their boundary is ambiguous. |
| Skill export | `agents-skills` writes `.agents/skills/augx-guidance/SKILL.md`; `claude-skills` writes `.claude/skills/augx-guidance/SKILL.md`. Generated files include a digest and refuse unexpected edits by default. |
| Per-module mirrors | Still available only for existing `claude-code`, `cursor`, `windsurf`, and `copilot` mirror adapters. The new native instruction and skill outputs are aggregate exports, not module mirrors. |
| Live rule refresh | Among the requested targets, Claude Code, Codex CLI, and Droid have Augx project-scoped adapters. OpenClaw, Hermes Agent, Cline, Oh My Pi, Qwen Code, OpenCode, Hermes Desktop, Pi, and DeepSeek Harness may have their own hooks or plugins, but Augx does not register one for them. Terminal has no agent lifecycle. |
| MCP | Host-native MCP support is shown in the registry. Augx does not configure MCP servers in these thirteen host applications. Existing export logic can inline the static Beads MCP instruction snippet when the consuming project declares the Beads server in the supported Augx or VS Code configuration. It contains no task IDs or live task state. |
| TypeSafe decision layer | Existing optional host setup supports Codex CLI and Claude Code only. Setup and provider requests remain separate from Host Integrations browsing, static exports, and Ollama reporting. No Ollama-backed TypeSafe provider is added here. |
| Ollama | Provider selection, service control, model selection, and model downloads remain in each host. Augx does not call Ollama, start it, select a model, or pull a model. |

The new `augx integrations [host] [--json]` command and the GUI Host Integrations screen read the same typed registry. Listing or inspecting a host does not contact it or a provider.

### Preview and write behavior

`augx export --target <target> --preview-content` shows each exact planned output and writes nothing. The preview escapes terminal control characters. `--dry-run` remains a path and byte-count preview. `--project <directory>` selects the consuming project.

The GUI displays the project, target, complete output preview, and a default-no confirmation before export. Context setup and disable are also preview-first. The CLI commands `augx context setup` and `augx context disable` print the exact Augx-owned hook entries and do not mutate files unless called with `--yes`. With `--yes`, the same preview is printed before the operation applies. The default project scope is the nearest configured Augx project; `--project <directory>` selects a scope explicitly.

Hook setup preserves unrelated settings, tracks Augx-owned entries, rejects malformed configuration and edited owned handlers, checks project containment including symlinked parent directories, and uses atomic writes. Review the generated host command and trust the project in the host before hooks run. Droid's project hook invokes `augx` from `PATH` and has a 20-second timeout.

## Source notes

All product identity, instruction, skill, MCP, hook, and provider claims below were checked on 2026-12-30 against official documentation or official project sources. Ollama status in this matrix is a documentation classification, not a live connection test.

| Product | Official sources |
| --- | --- |
| Claude Code | [Features](https://code.claude.com/docs/en/features-overview), [skills](https://code.claude.com/docs/en/skills), [hooks](https://code.claude.com/docs/en/hooks), [MCP](https://code.claude.com/docs/en/mcp) |
| OpenClaw | [Agent workspace](https://docs.openclaw.ai/agent-workspace), [skills](https://docs.openclaw.ai/tools/creating-skills), [prompt hooks](https://docs.openclaw.ai/plugins/hooks/prompt-and-session), [MCP](https://docs.openclaw.ai/nodes/mcp-and-skills), [Ollama](https://docs.openclaw.ai/providers/ollama) |
| Codex CLI | [AGENTS.md](https://developers.openai.com/codex/guides/agents-md), [skills](https://developers.openai.com/codex/skills), [MCP](https://developers.openai.com/codex/mcp), [configuration](https://developers.openai.com/codex/config-reference/) |
| Hermes Agent | [skills](https://hermesagent.com/docs/user-guide/features/skills), [MCP](https://hermesagent.com/docs/user-guide/features/mcp), [hooks](https://hermesagent.com/docs/user-guide/features/hooks), [providers](https://hermesagent.com/docs/integrations/providers), [local Ollama setup](https://hermesagent.com/docs/guides/local-ollama-setup) |
| Droid | [AGENTS.md](https://docs.factory.com/harness/agents-md), [settings](https://docs.factory.com/droid-cli/settings), [skills](https://docs.factory.com/harness/skills), [hooks](https://docs.factory.com/harness/hooks), [MCP](https://docs.factory.com/harness/mcp), [BYOK and Ollama](https://docs.factory.com/model-independence/byok) |
| Cline | [Rules](https://docs.cline.bot/customization/cline-rules), [skills](https://docs.cline.bot/customization/skills), [configuration](https://docs.cline.bot/getting-started/config), [MCP](https://docs.cline.bot/mcp/mcp-overview), [local models](https://docs.cline.bot/running-models-locally/overview) |
| Oh My Pi | [Context files](https://github.com/can1357/oh-my-pi/blob/main/docs/context-files.md), [skills](https://github.com/can1357/oh-my-pi/blob/main/docs/skills.md), [MCP](https://github.com/can1357/oh-my-pi/blob/main/docs/mcp.md), [providers](https://github.com/can1357/oh-my-pi/blob/main/docs/providers.md) |
| Qwen Code | [Memory and instructions](https://qwenlm.github.io/qwen-code-docs/en/users/features/memory/), [skills](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/), [MCP](https://qwenlm.github.io/qwen-code-docs/en/users/features/mcp/), [providers](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) |
| OpenCode | [Instructions](https://opencode.ai/docs/instructions), [skills](https://opencode.ai/docs/skills), [MCP](https://opencode.ai/docs/mcp), [models and Ollama](https://opencode.ai/docs/models) |
| Hermes Desktop | [Desktop](https://hermesagent.com/docs/user-guide/desktop), [skills](https://hermesagent.com/docs/user-guide/features/skills), [MCP](https://hermesagent.com/docs/user-guide/features/mcp), [providers](https://hermesagent.com/docs/integrations/providers), [local Ollama setup](https://hermesagent.com/docs/guides/local-ollama-setup) |
| Pi | [Configuration](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/configuration.md), [Agent Skills](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md), [models and compatible endpoints](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md) |
| DeepSeek Harness | [Product and preview status](https://www.deepseek.com/en/harness/), [instructions](https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/packages/context/agent-instructions/README.md), [skills](https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/docs/user/guide/skills.md), [providers](https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/docs/user/guide/providers.md), [MCP](https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/docs/user/guide/mcp.md) |
| Terminal | No product-specific source applies. This row describes a generic shell. |

## Verification boundary

Automated local tests cover registry data, CLI formatting, generated exports, project-scope preservation, and mocked context hooks. They do not prove that each host is installed, trusts the project, loads the documented files, or can reach an Ollama service. Those live host and provider checks were not run.

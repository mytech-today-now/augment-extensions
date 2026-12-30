import type { ExportTarget, MirrorTool } from '../types/coordination-export';
import type { ContextRefreshHost } from './context-refresh';

export type HostIntegrationId =
  | 'claude-code'
  | 'openclaw'
  | 'codex-cli'
  | 'hermes-agent'
  | 'droid'
  | 'cline'
  | 'oh-my-pi'
  | 'qwen-code'
  | 'opencode'
  | 'hermes-desktop'
  | 'pi'
  | 'deepseek-harness'
  | 'terminal';

export type HostCategory =
  | 'coding-agent-cli'
  | 'agent-gateway'
  | 'desktop-agent'
  | 'editor-and-terminal-agent'
  | 'terminal-coding-agent'
  | 'generic-terminal';

export type OllamaSupport =
  | 'native-provider'
  | 'compatible-endpoint'
  | 'not-verified'
  | 'not-applicable';

export interface HostIntegrationSource {
  label: string;
  url: string;
}

export interface HostIntegration {
  id: HostIntegrationId;
  productName: string;
  category: HostCategory;
  identity: string;
  instructionSurface: string;
  skillSurface: string;
  mcpSurface: string;
  decisionLayer: string;
  exportTargets: readonly ExportTarget[];
  mirrorTargets: readonly MirrorTool[];
  contextSurface: string;
  contextHost?: ContextRefreshHost;
  ollama: {
    support: OllamaSupport;
    detail: string;
  };
  sources: readonly HostIntegrationSource[];
}

/**
 * Canonical product and capability registry used by CLI, GUI, and support docs.
 * Host-native capability claims are separate from Augx export and hook support.
 */
export const HOST_INTEGRATIONS: readonly HostIntegration[] = [
  {
    id: 'claude-code',
    productName: 'Claude Code',
    category: 'coding-agent-cli',
    identity: 'Anthropic coding agent with CLI, editor, and desktop surfaces.',
    instructionSurface: 'Project CLAUDE.md and .claude/rules/',
    skillSurface: 'Project .claude/skills/<name>/SKILL.md',
    mcpSurface: 'Native MCP server configuration is documented.',
    decisionLayer: 'Optional TypeSafe chat judgments are available through explicit augx decision setup for Claude Code.',
    exportTargets: ['claude-code', 'claude-skills'],
    mirrorTargets: ['claude-code'],
    contextSurface: 'Augx live context refresh is supported through UserPromptSubmit and SessionStart hooks.',
    contextHost: 'claude-code',
    ollama: {
      support: 'not-verified',
      detail: 'No official Claude Code documentation found here verifies local Ollama configuration. Augx does not infer Ollama support from a custom API endpoint.',
    },
    sources: [
      { label: 'Claude Code extension overview', url: 'https://code.claude.com/docs/en/features-overview' },
      { label: 'Claude Code skills', url: 'https://code.claude.com/docs/en/skills' },
      { label: 'Claude Code hooks', url: 'https://code.claude.com/docs/en/hooks' },
      { label: 'Claude Code MCP', url: 'https://code.claude.com/docs/en/mcp' },
    ],
  },
  {
    id: 'openclaw',
    productName: 'OpenClaw',
    category: 'agent-gateway',
    identity: 'Open-source personal AI agent and Gateway with workspace agents.',
    instructionSurface: 'Workspace and project AGENTS.md files.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'MCP integrations are provided through plugins and connections.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'OpenClaw has plugin prompt hooks. Augx does not install a project plugin or register a host-level hook.',
    ollama: {
      support: 'native-provider',
      detail: 'OpenClaw documents Ollama as a model provider. Provider choice and model setup remain in OpenClaw.',
    },
    sources: [
      { label: 'OpenClaw agent workspace', url: 'https://docs.openclaw.ai/agent-workspace' },
      { label: 'OpenClaw skills', url: 'https://docs.openclaw.ai/tools/creating-skills' },
      { label: 'OpenClaw prompt and session hooks', url: 'https://docs.openclaw.ai/plugins/hooks/prompt-and-session' },
      { label: 'OpenClaw MCP and skills', url: 'https://docs.openclaw.ai/nodes/mcp-and-skills' },
      { label: 'OpenClaw Ollama provider', url: 'https://docs.openclaw.ai/providers/ollama' },
    ],
  },
  {
    id: 'codex-cli',
    productName: 'Codex CLI',
    category: 'coding-agent-cli',
    identity: 'OpenAI coding agent that runs in a local terminal and reads project instructions.',
    instructionSurface: 'Project AGENTS.md files.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'Native MCP server configuration is documented.',
    decisionLayer: 'Optional TypeSafe chat judgments are available through explicit augx decision setup for Codex CLI.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Augx live context refresh is supported through UserPromptSubmit and SessionStart hooks.',
    contextHost: 'codex',
    ollama: {
      support: 'native-provider',
      detail: 'Codex documents an OSS mode with Ollama as a selectable local provider. Augx does not select or pull a model.',
    },
    sources: [
      { label: 'Codex AGENTS.md guidance', url: 'https://developers.openai.com/codex/guides/agents-md' },
      { label: 'Codex skills', url: 'https://developers.openai.com/codex/skills' },
      { label: 'Codex MCP', url: 'https://developers.openai.com/codex/mcp' },
      { label: 'Codex configuration reference', url: 'https://developers.openai.com/codex/config-reference/' },
    ],
  },
  {
    id: 'hermes-agent',
    productName: 'Hermes Agent',
    category: 'terminal-coding-agent',
    identity: 'Nous Research open-source terminal-first agent with CLI, TUI, gateway, and API surfaces.',
    instructionSurface: 'Project AGENTS.md instructions are supported by the agent runtime.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'Native MCP server support is documented.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Hermes has configurable shell and plugin hooks. Augx does not add user-level hooks or register a Hermes plugin.',
    ollama: {
      support: 'compatible-endpoint',
      detail: 'Hermes documents local Ollama through its custom OpenAI-compatible endpoint at the local /v1 URL.',
    },
    sources: [
      { label: 'Hermes Agent skills', url: 'https://hermesagent.com/docs/user-guide/features/skills' },
      { label: 'Hermes Agent MCP', url: 'https://hermesagent.com/docs/user-guide/features/mcp' },
      { label: 'Hermes Agent hooks', url: 'https://hermesagent.com/docs/user-guide/features/hooks' },
      { label: 'Hermes Agent providers', url: 'https://hermesagent.com/docs/integrations/providers' },
      { label: 'Hermes Agent local Ollama setup', url: 'https://hermesagent.com/docs/guides/local-ollama-setup' },
    ],
  },
  {
    id: 'droid',
    productName: 'Droid',
    category: 'coding-agent-cli',
    identity: 'Factory coding agent available through terminal and desktop applications.',
    instructionSurface: 'Project AGENTS.md instructions.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'Native MCP server support is documented.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Augx live context refresh is supported through project UserPromptSubmit and SessionStart hooks in .factory/settings.json; the augx command must be on PATH.',
    contextHost: 'droid',
    ollama: {
      support: 'compatible-endpoint',
      detail: 'Factory documents Ollama through a local OpenAI-compatible endpoint configured in Droid.',
    },
    sources: [
      { label: 'Factory AGENTS.md', url: 'https://docs.factory.com/harness/agents-md' },
      { label: 'Factory Droid settings', url: 'https://docs.factory.com/droid-cli/settings' },
      { label: 'Factory skills', url: 'https://docs.factory.com/harness/skills' },
      { label: 'Factory hooks', url: 'https://docs.factory.com/harness/hooks' },
      { label: 'Factory MCP', url: 'https://docs.factory.com/harness/mcp' },
      { label: 'Factory local and custom models', url: 'https://docs.factory.com/model-independence/byok' },
    ],
  },
  {
    id: 'cline',
    productName: 'Cline',
    category: 'editor-and-terminal-agent',
    identity: 'Open-source coding agent for editors, terminal, and desktop.',
    instructionSurface: 'Project AGENTS.md and .clinerules/ or .cline/rules/.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md and .cline/skills/.',
    mcpSurface: 'Native MCP server configuration is documented.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Cline has native hooks. Augx does not install a Cline lifecycle hook adapter.',
    ollama: {
      support: 'native-provider',
      detail: 'Cline documents local models through its Local Models provider flow, including Ollama.',
    },
    sources: [
      { label: 'Cline rules', url: 'https://docs.cline.bot/customization/cline-rules' },
      { label: 'Cline skills', url: 'https://docs.cline.bot/customization/skills' },
      { label: 'Cline configuration and project paths', url: 'https://docs.cline.bot/getting-started/config' },
      { label: 'Cline MCP', url: 'https://docs.cline.bot/mcp/mcp-overview' },
      { label: 'Cline local models', url: 'https://docs.cline.bot/running-models-locally/overview' },
    ],
  },
  {
    id: 'oh-my-pi',
    productName: 'Oh My Pi',
    category: 'terminal-coding-agent',
    identity: 'Open-source terminal coding-agent harness built as a Pi fork.',
    instructionSurface: 'Project AGENTS.md context files.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'MCP server discovery is supported by the coding-agent runtime.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Native extension hooks exist. Augx does not add an Oh My Pi extension or runtime adapter.',
    ollama: {
      support: 'native-provider',
      detail: 'Oh My Pi documents an Ollama model provider and local endpoint discovery.',
    },
    sources: [
      { label: 'Oh My Pi context files', url: 'https://github.com/can1357/oh-my-pi/blob/main/docs/context-files.md' },
      { label: 'Oh My Pi skills', url: 'https://github.com/can1357/oh-my-pi/blob/main/docs/skills.md' },
      { label: 'Oh My Pi MCP', url: 'https://github.com/can1357/oh-my-pi/blob/main/docs/mcp.md' },
      { label: 'Oh My Pi providers', url: 'https://github.com/can1357/oh-my-pi/blob/main/docs/providers.md' },
    ],
  },
  {
    id: 'qwen-code',
    productName: 'Qwen Code',
    category: 'coding-agent-cli',
    identity: 'Open-source terminal coding agent from the Qwen Code project.',
    instructionSurface: 'Project AGENTS.md or QWEN.md instructions.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'Native MCP server configuration is documented.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Native extension hooks are documented. Augx does not install a Qwen Code lifecycle adapter.',
    ollama: {
      support: 'compatible-endpoint',
      detail: 'Qwen Code documents Ollama through its OpenAI-compatible provider protocol and local /v1 endpoint.',
    },
    sources: [
      { label: 'Qwen Code memory and instructions', url: 'https://qwenlm.github.io/qwen-code-docs/en/users/features/memory/' },
      { label: 'Qwen Code skills', url: 'https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/' },
      { label: 'Qwen Code MCP', url: 'https://qwenlm.github.io/qwen-code-docs/en/users/features/mcp/' },
      { label: 'Qwen Code model providers', url: 'https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/' },
    ],
  },
  {
    id: 'opencode',
    productName: 'OpenCode',
    category: 'terminal-coding-agent',
    identity: 'Open-source terminal coding agent with editor and desktop clients.',
    instructionSurface: 'Project AGENTS.md and configured instructions.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md and .opencode/skills/.',
    mcpSurface: 'Native MCP server configuration is documented.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'OpenCode supports instructions and plugins. Augx does not register a live context plugin.',
    ollama: {
      support: 'native-provider',
      detail: 'OpenCode documents a native Ollama provider and local model discovery.',
    },
    sources: [
      { label: 'OpenCode instructions', url: 'https://opencode.ai/docs/instructions' },
      { label: 'OpenCode skills', url: 'https://opencode.ai/docs/skills' },
      { label: 'OpenCode MCP', url: 'https://opencode.ai/docs/mcp' },
      { label: 'OpenCode models', url: 'https://opencode.ai/docs/models' },
    ],
  },
  {
    id: 'hermes-desktop',
    productName: 'Hermes Desktop',
    category: 'desktop-agent',
    identity: 'Desktop front end for Hermes Agent that shares its core configuration and providers.',
    instructionSurface: 'Hermes Agent project instructions.',
    skillSurface: 'Hermes Agent project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'Uses Hermes Agent MCP configuration and plugins.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Hermes hooks can run in Desktop sessions. Augx does not register a Hermes plugin or user-level shell hook.',
    ollama: {
      support: 'compatible-endpoint',
      detail: 'Hermes Desktop shares Hermes Agent provider configuration, including its documented local Ollama custom endpoint.',
    },
    sources: [
      { label: 'Hermes Desktop guide', url: 'https://hermesagent.com/docs/user-guide/desktop' },
      { label: 'Hermes Agent skills', url: 'https://hermesagent.com/docs/user-guide/features/skills' },
      { label: 'Hermes Agent MCP', url: 'https://hermesagent.com/docs/user-guide/features/mcp' },
      { label: 'Hermes Agent providers', url: 'https://hermesagent.com/docs/integrations/providers' },
      { label: 'Hermes Agent local Ollama setup', url: 'https://hermesagent.com/docs/guides/local-ollama-setup' },
    ],
  },
  {
    id: 'pi',
    productName: 'Pi',
    category: 'terminal-coding-agent',
    identity: 'Open-source terminal coding agent from Mario Zechner and the pi-mono project.',
    instructionSurface: 'Project AGENTS.md and CLAUDE.md context files.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md and .pi/skills/.',
    mcpSurface: 'Project and user MCP configuration are documented.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'Pi supports extensions. Augx does not install or register a Pi extension.',
    ollama: {
      support: 'compatible-endpoint',
      detail: 'Pi documents local Ollama through a configured OpenAI-compatible model endpoint.',
    },
    sources: [
      { label: 'Pi coding-agent configuration', url: 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/configuration.md' },
      { label: 'Pi Agent Skills', url: 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md' },
      { label: 'Pi model configuration', url: 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md' },
    ],
  },
  {
    id: 'deepseek-harness',
    productName: 'DeepSeek Harness',
    category: 'terminal-coding-agent',
    identity: 'Open-source DeepSeek coding-agent harness currently described as a developer preview.',
    instructionSurface: 'Project AGENTS.md instructions.',
    skillSurface: 'Project .agents/skills/<name>/SKILL.md.',
    mcpSurface: 'Tools and external integrations are supplied through the Harness plugin system.',
    decisionLayer: 'No Augx decision-layer host adapter is registered.',
    exportTargets: ['agents-md', 'agents-skills'],
    mirrorTargets: [],
    contextSurface: 'The Harness has runtime plugins and instruction loading. Augx does not install a Harness plugin or live adapter.',
    ollama: {
      support: 'not-verified',
      detail: 'The provider guide documents generic custom OpenAI-compatible endpoints but does not name Ollama. Augx does not claim Ollama support from that generic configuration alone.',
    },
    sources: [
      { label: 'DeepSeek Harness overview', url: 'https://www.deepseek.com/en/harness/' },
      { label: 'DeepSeek Harness instructions', url: 'https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/packages/context/agent-instructions/README.md' },
      { label: 'DeepSeek Harness skills', url: 'https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/docs/user/guide/skills.md' },
      { label: 'DeepSeek Harness providers', url: 'https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/docs/user/guide/providers.md' },
      { label: 'DeepSeek Harness MCP', url: 'https://github.com/DeepSeek-ai/DeepSeek-Harness/blob/master/docs/user/guide/mcp.md' },
    ],
  },
  {
    id: 'terminal',
    productName: 'Terminal',
    category: 'generic-terminal',
    identity: 'A generic shell or terminal is a command surface, not a named AI coding host or model provider.',
    instructionSurface: 'No generic terminal instruction file or host loader is defined.',
    skillSurface: 'Skills depend on the agent application running in the terminal.',
    mcpSurface: 'MCP depends on the agent application running in the terminal.',
    decisionLayer: 'A terminal does not itself load an agent skill or decision-layer adapter.',
    exportTargets: [],
    mirrorTargets: [],
    contextSurface: 'Augx CLI commands run directly in a terminal. There is no terminal host lifecycle to configure.',
    ollama: {
      support: 'not-applicable',
      detail: 'A terminal does not itself select a model or make provider requests. Ollama use depends on the program launched from it.',
    },
    sources: [],
  },
];

const HOST_INTEGRATION_BY_ID = new Map<HostIntegrationId, HostIntegration>(
  HOST_INTEGRATIONS.map((integration) => [integration.id, integration])
);

export function getHostIntegration(id: string): HostIntegration | undefined {
  return HOST_INTEGRATION_BY_ID.get(id.trim().toLowerCase() as HostIntegrationId);
}

export function formatHostIntegration(integration: HostIntegration): string {
  const exportTargets = integration.exportTargets.length
    ? integration.exportTargets.join(', ')
    : 'none';
  const mirrorTargets = integration.mirrorTargets.length
    ? integration.mirrorTargets.join(', ')
    : 'none';
  const sourceLines = integration.sources.length
    ? integration.sources.map((source) => `  ${source.label}: ${source.url}`).join('\n')
    : '  No product-specific source. This row describes a generic terminal.';
  return [
    `${integration.productName} (${integration.id})`,
    `Category: ${integration.category}`,
    `Identity: ${integration.identity}`,
    `Instructions: ${integration.instructionSurface}`,
    `Skills: ${integration.skillSurface}`,
    `MCP: ${integration.mcpSurface}`,
    `Augx decision layer: ${integration.decisionLayer}`,
    `Augx exports: ${exportTargets}`,
    `Augx mirrors: ${mirrorTargets}`,
    `Augx live context: ${integration.contextHost ?? 'not configured'}; ${integration.contextSurface}`,
    `Ollama: ${integration.ollama.support}; ${integration.ollama.detail}`,
    `Verified: 2026-12-30`,
    `Sources:\n${sourceLines}`,
  ].join('\n');
}

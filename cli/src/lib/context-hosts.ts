import * as crypto from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import { LIVE_CONTEXT_HOSTS, type ContextHookEvent, type ContextRefreshHost } from './context-refresh';
import { assertPathWithinProject } from '../utils/path-safety';

type HostEvent = ContextHookEvent;

interface ManagedHandler {
  event: HostEvent;
  matcher?: string;
  handler: Record<string, unknown>;
  sha256: string;
}

interface HostReceipt {
  path: string;
  createdFile: boolean;
  createdHooksObject: boolean;
  handlers: ManagedHandler[];
  managedFileSha256?: string;
}

interface ContextHookReceipt {
  schemaVersion: 1;
  projectRoot: string;
  hosts: Partial<Record<ContextRefreshHost, HostReceipt>>;
}

export interface ContextHostStatus {
  host: string;
  requestedHost?: string;
  support?: 'live' | 'static-only' | 'unsupported' | 'unknown';
  supported: boolean;
  configured: boolean;
  registrationIntact?: boolean;
  error?: boolean;
  settingsPath?: string;
  trustStep?: string;
  message?: string;
}

export interface ContextHostPreview {
  host: ContextRefreshHost;
  settingsPath: string;
  action: 'create' | 'update' | 'unchanged' | 'remove' | 'preserve' | 'none';
  events: Array<{ event: ContextHookEvent; matcher?: string }>;
  summary: string;
  content?: string;
  deleteFile?: boolean;
}

const RECEIPT_PATH = path.join('.augment', 'context-refresh', 'receipt.json');
const SESSION_START_MATCHER = 'compact|resume';
const REFRESH_STATUS_MESSAGE = 'Refreshing linked Augx module rules';
const HOST_SETTINGS: Record<ContextRefreshHost, string> = {
  codex: path.join('.codex', 'hooks.json'),
  'claude-code': path.join('.claude', 'settings.json'),
  droid: path.join('.factory', 'settings.json'),
  'github-copilot': path.join('.github', 'hooks', 'augx-context-refresh.json'),
  'gemini-cli': path.join('.gemini', 'settings.json'),
  'muse-code': path.join('.muse', 'hooks.json'),
};

export const CONTEXT_HOST_ALIASES: Readonly<Record<string, ContextRefreshHost>> = {
  codex: 'codex',
  'claude-code': 'claude-code',
  claude: 'claude-code',
  droid: 'droid',
  'github-copilot': 'github-copilot',
  copilot: 'github-copilot',
  'co-pilot': 'github-copilot',
  'copilot-cli': 'github-copilot',
  'gemini-cli': 'gemini-cli',
  gemini: 'gemini-cli',
  'muse-code': 'muse-code',
  muse: 'muse-code',
};

type NonLiveHostDefinition = {
  canonicalId: string;
  aliases: string[];
  support: 'static-only' | 'unsupported';
  message: string;
};

const NON_LIVE_HOSTS: NonLiveHostDefinition[] = [
  {
    canonicalId: 'openclaw', aliases: ['openclaw'], support: 'static-only',
    message: 'OpenClaw documents plugin prompt hooks, but Augx does not install a project plugin or register a live context hook. Use the documented AGENTS.md and skill exports.',
  },
  {
    canonicalId: 'hermes-agent', aliases: ['hermes-agent', 'hermes'], support: 'static-only',
    message: 'Hermes Agent supports configurable hooks, but Augx does not add user-level hook configuration or register a Hermes plugin. Use the documented AGENTS.md and skill exports.',
  },
  {
    canonicalId: 'cline', aliases: ['cline'], support: 'static-only',
    message: 'Cline has native hook and skill surfaces, but Augx has no live Cline refresh adapter. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'oh-my-pi', aliases: ['oh-my-pi', 'omp'], support: 'static-only',
    message: 'Oh My Pi supports native extensions and context files, but Augx has no live Oh My Pi refresh adapter. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'qwen-code', aliases: ['qwen-code', 'qwen'], support: 'static-only',
    message: 'Qwen Code supports native extensions and context files, but Augx has no live Qwen Code refresh adapter. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'opencode', aliases: ['opencode'], support: 'static-only',
    message: 'OpenCode supports native instructions and plugins, but Augx has no live OpenCode refresh adapter. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'hermes-desktop', aliases: ['hermes-desktop'], support: 'static-only',
    message: 'Hermes Desktop shares Hermes Agent hooks, but Augx does not register a Hermes plugin or user-level hook. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'pi', aliases: ['pi'], support: 'static-only',
    message: 'Pi supports project instructions and extensions, but Augx has no live Pi refresh adapter. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'deepseek-harness', aliases: ['deepseek-harness', 'dsh'], support: 'static-only',
    message: 'DeepSeek Harness supports instructions and plugins, but Augx has no live Harness refresh adapter. Use AGENTS.md and project skill exports.',
  },
  {
    canonicalId: 'terminal', aliases: ['terminal'], support: 'unsupported',
    message: 'A generic terminal has no AI host lifecycle. Augx commands remain usable directly in the shell.',
  },
  {
    canonicalId: 'augment-code', aliases: ['augment', 'augment-code'], support: 'static-only',
    message: 'Augment Code uses linked .augment rules; this repository has no documented per-turn project hook for live refresh.',
  },
  {
    canonicalId: 'windsurf', aliases: ['windsurf', 'cascade'], support: 'static-only',
    message: 'Windsurf remains available through static export and mirror. Its former hook documentation URL now redirects to Devin Local documentation, so Augx has no verified current Windsurf pre-response context contract.',
  },
  {
    canonicalId: 'grok', aliases: ['grok', 'xai', 'x-ai'], support: 'unsupported',
    message: 'Grok is a model/provider name, not a local project hook host. The hosted Grok chat surface has no documented per-turn local context injection adapter.',
  },
  {
    canonicalId: 'grok-bot', aliases: ['grok-bot', 'grokbot'], support: 'unsupported',
    message: 'Grok Bot enterprise inference hooks send requests to an external policy endpoint for allow or deny verdicts; the documented contract does not add current project rules to model input.',
  },
  {
    canonicalId: 'grok-build', aliases: ['grok-build', 'cursor'], support: 'unsupported',
    message: 'Cursor desktop was renamed Grok Build. Grok Build sessionStart can add initial context, but its per-prompt hook only allows or blocks submission and preCompact is observational. Augx keeps the cursor export and mirror targets as static rules.',
  },
  {
    canonicalId: 'gemini-web', aliases: ['gemini-web', 'gemini-chat'], support: 'unsupported',
    message: 'Gemini web chat is a hosted application. The live adapter supports Gemini CLI only; no project-local lifecycle hook is documented for the web chat.',
  },
  {
    canonicalId: 'muse-chat', aliases: ['muse-chat', 'meta-muse'], support: 'unsupported',
    message: 'The Muse consumer chat surface is not Muse Code. Only Muse Code documents project hooks that can inject context before a model turn.',
  },
  {
    canonicalId: 'openai-provider', aliases: ['openai', 'openai-api'], support: 'unsupported',
    message: 'OpenAI is a model/API provider, not a local chat host. Codex is the supported OpenAI-owned host integration.',
  },
  {
    canonicalId: 'anthropic-provider', aliases: ['anthropic', 'anthropic-api'], support: 'unsupported',
    message: 'Anthropic is a model/API provider, not a local chat host. Claude Code is the supported Anthropic-owned host integration.',
  },
];

export const ALL_CONTEXT_HOST_IDS: readonly string[] = [
  ...LIVE_CONTEXT_HOSTS,
  ...NON_LIVE_HOSTS.map((item) => item.canonicalId),
];

export type HostResolution =
  | { kind: 'live'; host: ContextRefreshHost; requestedHost: string }
  | { kind: 'non-live'; host: NonLiveHostDefinition; requestedHost: string }
  | { kind: 'unknown'; host: string; requestedHost: string };

export function resolveContextHost(host: string): HostResolution {
  const requestedHost = host.trim();
  const normalized = requestedHost.toLowerCase();
  const liveHost = CONTEXT_HOST_ALIASES[normalized];
  if (liveHost) return { kind: 'live', host: liveHost, requestedHost };
  const nonLiveHost = NON_LIVE_HOSTS.find((item) => item.aliases.includes(normalized));
  if (nonLiveHost) return { kind: 'non-live', host: nonLiveHost, requestedHost };
  return { kind: 'unknown', host: requestedHost, requestedHost };
}

function hash(value: unknown): string {
  const stable = (input: unknown): unknown => {
    if (Array.isArray(input)) return input.map(stable);
    if (input && typeof input === 'object') {
      return Object.fromEntries(Object.entries(input as Record<string, unknown>)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, child]) => [key, stable(child)]));
    }
    return input;
  };
  return crypto.createHash('sha256').update(JSON.stringify(stable(value)), 'utf8').digest('hex');
}

function hashText(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

const HOST_EVENTS: Record<ContextRefreshHost, { prompt: HostEvent; sessionStart: HostEvent }> = {
  codex: { prompt: 'UserPromptSubmit', sessionStart: 'SessionStart' },
  'claude-code': { prompt: 'UserPromptSubmit', sessionStart: 'SessionStart' },
  droid: { prompt: 'UserPromptSubmit', sessionStart: 'SessionStart' },
  'github-copilot': { prompt: 'userPromptTransformed', sessionStart: 'sessionStart' },
  'gemini-cli': { prompt: 'BeforeAgent', sessionStart: 'SessionStart' },
  'muse-code': { prompt: 'UserPromptSubmit', sessionStart: 'SessionStart' },
};

const COPILOT_HOOK_RELATIVE_PATH = HOST_SETTINGS['github-copilot'];
const COPILOT_COMMAND = 'augx context refresh --host github-copilot';

function inside(projectRoot: string, relativePath: string): string {
  const absolute = path.resolve(projectRoot, relativePath);
  const relative = path.relative(path.resolve(projectRoot), absolute);
  if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Host settings path escaped the project root.');
  assertPathWithinProject(projectRoot, absolute);
  return absolute;
}

function atomicWrite(filePath: string, content: string, mode?: number): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const existingMode = fs.existsSync(filePath) ? fs.statSync(filePath).mode : undefined;
  const temporary = `${filePath}.${crypto.randomBytes(8).toString('hex')}.tmp`;
  try {
    fs.writeFileSync(temporary, content, { flag: 'wx', mode: mode ?? existingMode ?? 0o600 });
    fs.renameSync(temporary, filePath);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}

function atomicJson(filePath: string, value: unknown, mode?: number): void {
  atomicWrite(filePath, `${JSON.stringify(value, null, 2)}\n`, mode);
}

function isObject(value: unknown): value is Record<string, any> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function readJsonObject(filePath: string): Record<string, any> {
  if (!fs.existsSync(filePath)) return {};
  let value: unknown;
  try {
    value = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    throw new Error(`Invalid JSON in ${path.relative(process.cwd(), filePath)}. Host settings were preserved.`);
  }
  if (!isObject(value)) throw new Error(`Invalid host settings object in ${path.relative(process.cwd(), filePath)}.`);
  return value;
}

function readReceipt(projectRoot: string): ContextHookReceipt {
  const filePath = inside(projectRoot, RECEIPT_PATH);
  if (!fs.existsSync(filePath)) return { schemaVersion: 1, projectRoot: path.resolve(projectRoot), hosts: {} };
  const receipt = readJsonObject(filePath) as unknown as ContextHookReceipt;
  if (receipt.schemaVersion !== 1 || receipt.projectRoot !== path.resolve(projectRoot) || !isObject(receipt.hosts)) {
    throw new Error('The Augx context hook ownership receipt is invalid for this project. Host settings were preserved.');
  }
  for (const host of LIVE_CONTEXT_HOSTS) {
    const item = receipt.hosts[host];
    if (!item) continue;
    if (item.path !== HOST_SETTINGS[host] || typeof item.createdFile !== 'boolean' ||
        typeof item.createdHooksObject !== 'boolean' || !Array.isArray(item.handlers)) {
      throw new Error('The Augx context hook ownership receipt contains an unsupported host path.');
    }
    if (host === 'github-copilot') {
      if (item.handlers.length !== 0 || typeof item.managedFileSha256 !== 'string' || !/^[a-f0-9]{64}$/.test(item.managedFileSha256)) {
        throw new Error('The Augx context hook ownership receipt contains an invalid Copilot file record.');
      }
      continue;
    }
    for (const handler of item.handlers) {
      if (!isObject(handler) || !Object.values(HOST_EVENTS[host]).includes(handler.event) ||
          (handler.matcher !== undefined && typeof handler.matcher !== 'string') ||
          !/^[a-f0-9]{64}$/.test(handler.sha256) || !isObject(handler.handler)) {
        throw new Error('The Augx context hook ownership receipt contains an invalid handler.');
      }
    }
  }
  return receipt;
}

function writeReceipt(projectRoot: string, receipt: ContextHookReceipt): void {
  const filePath = inside(projectRoot, RECEIPT_PATH);
  if (Object.keys(receipt.hosts).length === 0) {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    return;
  }
  atomicJson(filePath, receipt, 0o600);
}

function shellQuote(value: string): string {
  if (process.platform === 'win32') return `"${value.replace(/"/g, '\\"')}"`;
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

function cliEntrypoint(): string {
  return path.resolve(__dirname, '..', 'cli.js');
}

function expectedHandlers(host: ContextRefreshHost): ManagedHandler[] {
  if (host === 'github-copilot') return [];
  const entrypoint = cliEntrypoint();
  if (host === 'droid') {
    const makeHandler = (event: HostEvent) => ({
      type: 'command',
      command: `augx context refresh --host ${host} --event ${event}`,
      timeout: 20,
    });
    const promptHandler = makeHandler(HOST_EVENTS[host].prompt);
    const startHandler = makeHandler(HOST_EVENTS[host].sessionStart);
    return [
      { event: HOST_EVENTS[host].prompt, handler: promptHandler, sha256: hash(promptHandler) },
      { event: HOST_EVENTS[host].sessionStart, matcher: SESSION_START_MATCHER, handler: startHandler, sha256: hash(startHandler) },
    ];
  }
  if (host === 'codex' || host === 'claude-code') {
    const command = host === 'codex'
      ? `${shellQuote(process.execPath)} ${shellQuote(entrypoint)} context refresh --host ${host}`
      : process.execPath;
    const common = {
      type: 'command',
      command,
      statusMessage: REFRESH_STATUS_MESSAGE,
      timeout: 20,
    };
    const promptHandler = host === 'claude-code'
      ? { ...common, command: process.execPath, args: [entrypoint, 'context', 'refresh', '--host', host] }
      : { ...common, additionalContextLimit: 0 };
    const startHandler = host === 'claude-code'
      ? { ...common, command: process.execPath, args: [entrypoint, 'context', 'refresh', '--host', host] }
      : { ...common, additionalContextLimit: 0 };
    return [
      { event: HOST_EVENTS[host].prompt, handler: promptHandler, sha256: hash(promptHandler) },
      { event: HOST_EVENTS[host].sessionStart, matcher: SESSION_START_MATCHER, handler: startHandler, sha256: hash(startHandler) },
    ];
  }

  const events = HOST_EVENTS[host];
  const timeout = host === 'gemini-cli' ? 20000 : 20;
  const makeHandler = (event: HostEvent) => ({
    type: 'command',
    name: 'augx-context-refresh',
    command: `${shellQuote('augx')} context refresh --host ${host} --event ${event}`,
    timeout,
    ...(host === 'muse-code' ? { statusMessage: REFRESH_STATUS_MESSAGE } : {}),
    ...(host === 'gemini-cli' ? { description: 'Refresh current linked Augx module rules for this session.' } : {}),
  });
  const promptHandler = makeHandler(events.prompt);
  const startHandler = makeHandler(events.sessionStart);
  return [
    { event: events.prompt, handler: promptHandler, sha256: hash(promptHandler) },
    { event: events.sessionStart, handler: startHandler, sha256: hash(startHandler) },
  ];
}

function renderManagedHooksPreview(handlers: ManagedHandler[]): string {
  const hooks: Record<string, Array<Record<string, unknown>>> = {};
  for (const item of handlers) {
    const groups = hooks[item.event] ?? [];
    const group = groups.find((candidate) => candidate.matcher === item.matcher);
    if (group) {
      (group.hooks as unknown[]).push(item.handler);
    } else {
      groups.push({ ...(item.matcher ? { matcher: item.matcher } : {}), hooks: [item.handler] });
    }
    hooks[item.event] = groups;
  }
  return `${JSON.stringify({ hooks }, null, 2)}\n`;
}

function copilotHookConfiguration(): Record<string, unknown> {
  const makeCommandHook = (event: string) => {
    const command = `${COPILOT_COMMAND} --event ${event}`;
    return { type: 'command', command, bash: command, powershell: command, timeoutSec: 30 };
  };
  return {
    version: 1,
    hooks: {
      userPromptTransformed: [makeCommandHook('userPromptTransformed')],
      sessionStart: [makeCommandHook('sessionStart')],
    },
  };
}

function copilotHookContent(): string {
  return `${JSON.stringify(copilotHookConfiguration(), null, 2)}\n`;
}

function setupCopilotContextHost(projectRoot: string): ContextHostStatus {
  const root = path.resolve(projectRoot);
  const receipt = readReceipt(root);
  const filePath = inside(root, COPILOT_HOOK_RELATIVE_PATH);
  const prior = receipt.hosts['github-copilot'];
  const exists = fs.existsSync(filePath);
  if (prior && exists && hashText(fs.readFileSync(filePath, 'utf8')) !== prior.managedFileSha256) {
    throw new Error('The Augx Copilot hook file was edited. Host settings were preserved.');
  }
  if (!prior && exists) {
    throw new Error('An unowned Copilot hook file already exists at the Augx path. Host settings were preserved.');
  }

  const content = copilotHookContent();
  const managedFileSha256 = hashText(content);
  receipt.hosts['github-copilot'] = {
    path: COPILOT_HOOK_RELATIVE_PATH,
    createdFile: prior?.createdFile ?? true,
    createdHooksObject: false,
    handlers: [],
    managedFileSha256,
  };
  writeReceipt(root, receipt);
  atomicWrite(filePath, content, exists ? fs.statSync(filePath).mode : 0o600);
  writeReceipt(root, receipt);

  return {
    host: 'github-copilot',
    support: 'live',
    supported: true,
    configured: true,
    registrationIntact: true,
    settingsPath: COPILOT_HOOK_RELATIVE_PATH,
    trustStep: 'Use the Copilot session target in VS Code, the Copilot app, or Copilot CLI with augx available on PATH. Trust the workspace, keep chat.useHooks enabled, and confirm enterprise policy permits hooks. This setup does not provision augx into cloud jobs.',
  };
}

function disableCopilotContextHost(projectRoot: string): ContextHostStatus {
  const root = path.resolve(projectRoot);
  const receipt = readReceipt(root);
  const prior = receipt.hosts['github-copilot'];
  if (!prior) {
    return {
      host: 'github-copilot', support: 'live', supported: true, configured: false,
      registrationIntact: false, settingsPath: COPILOT_HOOK_RELATIVE_PATH,
    };
  }
  const filePath = inside(root, prior.path);
  const unchanged = fs.existsSync(filePath) && hashText(fs.readFileSync(filePath, 'utf8')) === prior.managedFileSha256;
  if (unchanged) fs.unlinkSync(filePath);
  if (unchanged || !fs.existsSync(filePath)) delete receipt.hosts['github-copilot'];
  writeReceipt(root, receipt);
  return {
    host: 'github-copilot', support: 'live', supported: true,
    configured: !unchanged && fs.existsSync(filePath),
    registrationIntact: false,
    settingsPath: prior.path,
    message: unchanged
      ? 'Removed the unchanged Augx Copilot hook file.'
      : fs.existsSync(filePath) ? 'Preserved the edited Augx Copilot hook file.' : 'The Augx Copilot hook file was already absent.',
  };
}

function groupsFor(settings: Record<string, any>, event: HostEvent, create: boolean): any[] {
  if (settings.hooks === undefined && create) settings.hooks = {};
  if (settings.hooks === undefined) return [];
  if (!isObject(settings.hooks)) throw new Error('Invalid host hooks configuration. Augx preserved it.');
  if (settings.hooks[event] === undefined && create) settings.hooks[event] = [];
  if (settings.hooks[event] === undefined) return [];
  if (!Array.isArray(settings.hooks[event]) || settings.hooks[event].some((group: unknown) => !isObject(group))) {
    throw new Error(`Invalid ${event} hook configuration. Augx preserved it.`);
  }
  return settings.hooks[event];
}

function matcherMatches(group: Record<string, any>, matcher: string | undefined): boolean {
  return matcher === undefined ? group.matcher === undefined : group.matcher === matcher;
}

function allHandlers(settings: Record<string, any>, event: HostEvent): Array<{ group: any; index: number; handler: any }> {
  const output: Array<{ group: any; index: number; handler: any }> = [];
  for (const group of groupsFor(settings, event, false)) {
    if (group.hooks === undefined) continue;
    if (!Array.isArray(group.hooks) || group.hooks.some((handler: unknown) => !isObject(handler))) {
      throw new Error(`Invalid ${event} hook handler list. Augx preserved it.`);
    }
    group.hooks.forEach((handler: any, index: number) => output.push({ group, index, handler }));
  }
  return output;
}

function hasRefreshMarker(handler: Record<string, any>, host: ContextRefreshHost): boolean {
  if (handler.statusMessage === REFRESH_STATUS_MESSAGE) return true;
  const command = String(handler.command ?? '');
  return command.includes('context refresh --host') && command.includes(host);
}

function removeOwnedHandler(settings: Record<string, any>, item: ManagedHandler, host: ContextRefreshHost): boolean {
  const entries = allHandlers(settings, item.event);
  const matches = entries.filter(({ handler }) => hash(handler) === item.sha256);
  if (matches.length > 1) throw new Error(`Multiple copies of an Augx-owned ${item.event} hook were found. Host settings were preserved.`);
  if (matches.length === 0) {
    if (entries.some(({ handler }) => hasRefreshMarker(handler, host))) {
      throw new Error(`An Augx ${item.event} hook was edited. Host settings were preserved.`);
    }
    return false;
  }
  const match = matches[0];
  match.group.hooks.splice(match.index, 1);
  const isEmptyGroup = match.group.hooks.length === 0 &&
    Object.keys(match.group).every((key) => key === 'hooks' || key === 'matcher');
  if (isEmptyGroup) {
    const groups = groupsFor(settings, item.event, false);
    const index = groups.indexOf(match.group);
    if (index >= 0) groups.splice(index, 1);
  }
  if (Array.isArray(settings.hooks[item.event]) && settings.hooks[item.event].length === 0) delete settings.hooks[item.event];
  return true;
}

function addHandler(settings: Record<string, any>, item: ManagedHandler, host: ContextRefreshHost): void {
  const entries = allHandlers(settings, item.event);
  if (entries.some(({ handler }) => hasRefreshMarker(handler, host))) {
    throw new Error(`An unowned or edited Augx ${item.event} hook already exists. Host settings were preserved.`);
  }
  const groups = groupsFor(settings, item.event, true);
  let group = groups.find((candidate: Record<string, any>) => matcherMatches(candidate, item.matcher));
  if (!group) {
    group = item.matcher === undefined ? { hooks: [] } : { matcher: item.matcher, hooks: [] };
    groups.push(group);
  }
  if (group.hooks === undefined) group.hooks = [];
  if (!Array.isArray(group.hooks)) throw new Error(`Invalid ${item.event} hook group. Host settings were preserved.`);
  group.hooks.push(item.handler);
}

function mergeExpectedHandlers(
  settings: Record<string, any>,
  host: ContextRefreshHost,
  previous: ManagedHandler[]
): ManagedHandler[] {
  const expected = expectedHandlers(host);
  for (const old of previous) removeOwnedHandler(settings, old, host);
  for (const item of expected) addHandler(settings, item, host);
  return expected;
}

export function setupContextHost(projectRoot: string, host: ContextRefreshHost): ContextHostStatus {
  if (!LIVE_CONTEXT_HOSTS.includes(host)) throw new Error(`Automatic context refresh does not support live setup for ${host}.`);
  if (host === 'github-copilot') return setupCopilotContextHost(projectRoot);
  const root = path.resolve(projectRoot);
  const receipt = readReceipt(root);
  const settingsPath = inside(root, HOST_SETTINGS[host]);
  const existedBefore = fs.existsSync(settingsPath);
  const settings = readJsonObject(settingsPath);
  const priorHost = receipt.hosts[host];
  if (priorHost && priorHost.path !== HOST_SETTINGS[host]) throw new Error('The recorded host settings path is unsupported.');

  const createdHooksObject = priorHost?.createdHooksObject ?? !isObject(settings.hooks);
  const previous = priorHost?.handlers ?? [];
  const finalHandlers = mergeExpectedHandlers(settings, host, previous);
  const newHandlers = expectedHandlers(host);
  const interimHandlers = [...new Map([...previous, ...newHandlers].map((item) => [item.sha256, item])).values()];
  receipt.hosts[host] = {
    path: HOST_SETTINGS[host],
    createdFile: priorHost?.createdFile ?? !existedBefore,
    createdHooksObject,
    handlers: interimHandlers,
  };
  writeReceipt(root, receipt);

  atomicJson(settingsPath, settings, fs.existsSync(settingsPath) ? fs.statSync(settingsPath).mode : 0o600);
  receipt.hosts[host] = {
    path: HOST_SETTINGS[host],
    createdFile: priorHost?.createdFile ?? !existedBefore,
    createdHooksObject,
    handlers: finalHandlers,
  };
  writeReceipt(root, receipt);

  return {
    host,
    support: 'live',
    supported: true,
    configured: true,
    registrationIntact: true,
    settingsPath: HOST_SETTINGS[host],
    trustStep: trustStepFor(host),
  };
}

/** Build a read-only setup preview and run the same conflict checks as setup. */
export function previewContextHostSetup(projectRoot: string, host: ContextRefreshHost): ContextHostPreview {
  if (!LIVE_CONTEXT_HOSTS.includes(host)) throw new Error(`Automatic context refresh does not support live setup for ${host}.`);
  if (host === 'github-copilot') {
    const root = path.resolve(projectRoot);
    const receipt = readReceipt(root);
    const settingsPath = inside(root, COPILOT_HOOK_RELATIVE_PATH);
    const prior = receipt.hosts['github-copilot'];
    const exists = fs.existsSync(settingsPath);
    if (prior && exists && hashText(fs.readFileSync(settingsPath, 'utf8')) !== prior.managedFileSha256) {
      throw new Error('The Augx Copilot hook file was edited. Host settings were preserved.');
    }
    if (!prior && exists) throw new Error('An unowned Copilot hook file already exists at the Augx path. Host settings were preserved.');
    const content = copilotHookContent();
    return {
      host,
      settingsPath: COPILOT_HOOK_RELATIVE_PATH,
      action: exists && fs.readFileSync(settingsPath, 'utf8') === content ? 'unchanged' : exists ? 'update' : 'create',
      events: [{ event: 'userPromptTransformed' }, { event: 'sessionStart' }],
      summary: `The dedicated Copilot hook file will ${exists ? 'be updated' : 'be created'} with Augx-owned prompt and session handlers.`,
      content,
    };
  }
  const root = path.resolve(projectRoot);
  const receipt = readReceipt(root);
  const settingsPath = inside(root, HOST_SETTINGS[host]);
  const existedBefore = fs.existsSync(settingsPath);
  const settings = readJsonObject(settingsPath);
  const priorHost = receipt.hosts[host];
  if (priorHost && priorHost.path !== HOST_SETTINGS[host]) throw new Error('The recorded host settings path is unsupported.');
  const before = JSON.stringify(settings);
  const expected = expectedHandlers(host);
  mergeExpectedHandlers(settings, host, priorHost?.handlers ?? []);
  const after = JSON.stringify(settings);
  return {
    host,
    settingsPath: HOST_SETTINGS[host],
    action: !existedBefore ? 'create' : before === after ? 'unchanged' : 'update',
    events: expected.map(({ event, matcher }) => ({ event, ...(matcher ? { matcher } : {}) })),
    summary: `Project settings will ${!existedBefore ? 'be created' : before === after ? 'remain unchanged' : 'be updated'} with ${expected.length} Augx-owned hook handlers.`,
    content: renderManagedHooksPreview(expected),
  };
}

/** Build a read-only disable preview for a project-scoped live context host. */
export function previewContextHostDisable(projectRoot: string, host: ContextRefreshHost): ContextHostPreview {
  if (!LIVE_CONTEXT_HOSTS.includes(host)) throw new Error(`Automatic context refresh does not support live disable for ${host}.`);
  if (host === 'github-copilot') {
    const root = path.resolve(projectRoot);
    const receipt = readReceipt(root);
    const prior = receipt.hosts['github-copilot'];
    if (!prior) {
      return { host, settingsPath: COPILOT_HOOK_RELATIVE_PATH, action: 'none', events: [], summary: 'No Augx ownership record exists for this Copilot hook file.' };
    }
    const settingsPath = inside(root, prior.path);
    if (!fs.existsSync(settingsPath)) {
      return { host, settingsPath: prior.path, action: 'none', events: [], summary: 'The Augx Copilot hook file is already absent; disable will clear its ownership record.' };
    }
    const content = fs.readFileSync(settingsPath, 'utf8');
    const unchanged = hashText(content) === prior.managedFileSha256;
    return {
      host,
      settingsPath: prior.path,
      action: unchanged ? 'remove' : 'preserve',
      events: unchanged ? [{ event: 'userPromptTransformed' }, { event: 'sessionStart' }] : [],
      summary: unchanged ? 'Augx will remove its unchanged dedicated Copilot hook file.' : 'The Augx Copilot hook file was edited and will be preserved.',
      ...(unchanged ? { deleteFile: true } : { content }),
    };
  }
  const root = path.resolve(projectRoot);
  const receipt = readReceipt(root);
  const priorHost = receipt.hosts[host];
  if (!priorHost) {
    return {
      host,
      settingsPath: HOST_SETTINGS[host],
      action: 'none',
      events: [],
      summary: 'No Augx ownership record exists for this project host.',
    };
  }
  const settingsPath = inside(root, priorHost.path);
  const settings = readJsonObject(settingsPath);
  const before = JSON.stringify(settings);
  let preserved = 0;
  const removed: ManagedHandler[] = [];
  for (const item of priorHost.handlers) {
    try {
      if (removeOwnedHandler(settings, item, host)) removed.push(item);
    } catch {
      preserved += 1;
    }
  }
  if (priorHost.createdHooksObject && isObject(settings.hooks) && Object.keys(settings.hooks).length === 0) {
    delete settings.hooks;
  }
  const deleteFile = priorHost.createdFile && Object.keys(settings).length === 0;
  const after = JSON.stringify(settings);
  const events = priorHost.handlers.map(({ event, matcher }) => ({ event, ...(matcher ? { matcher } : {}) }));
  return {
    host,
    settingsPath: priorHost.path,
    action: preserved > 0 ? 'preserve' : deleteFile ? 'remove' : before === after ? 'unchanged' : 'update',
    events,
    summary: preserved > 0
      ? `Augx will remove unchanged handlers and preserve ${preserved} edited handler(s).`
      : deleteFile
        ? `Augx will remove the settings file it created with ${priorHost.handlers.length} owned hook handler(s).`
        : `Augx will remove ${priorHost.handlers.length} owned hook handler(s) and preserve unrelated host settings.`,
    ...(deleteFile ? { deleteFile: true } : removed.length > 0 ? { content: renderManagedHooksPreview(removed) } : {}),
  };
}

export function disableContextHost(projectRoot: string, host: ContextRefreshHost): ContextHostStatus {
  if (!LIVE_CONTEXT_HOSTS.includes(host)) throw new Error(`Automatic context refresh does not support live setup for ${host}.`);
  if (host === 'github-copilot') return disableCopilotContextHost(projectRoot);
  const root = path.resolve(projectRoot);
  const receipt = readReceipt(root);
  const priorHost = receipt.hosts[host];
  if (!priorHost) {
    return { host, support: 'live', supported: true, configured: false, registrationIntact: false, settingsPath: HOST_SETTINGS[host] };
  }
  const settingsPath = inside(root, priorHost.path);
  const settings = readJsonObject(settingsPath);
  const preserved: ManagedHandler[] = [];
  for (const item of priorHost.handlers) {
    try {
      removeOwnedHandler(settings, item, host);
    } catch {
      preserved.push(item);
    }
  }
  if (priorHost.createdHooksObject && isObject(settings.hooks) && Object.keys(settings.hooks).length === 0) {
    delete settings.hooks;
  }
  if (fs.existsSync(settingsPath)) {
    if (priorHost.createdFile && Object.keys(settings).length === 0) fs.unlinkSync(settingsPath);
    else atomicJson(settingsPath, settings, fs.statSync(settingsPath).mode);
  }
  if (preserved.length > 0) receipt.hosts[host] = { ...priorHost, handlers: preserved };
  else delete receipt.hosts[host];
  writeReceipt(root, receipt);
  return {
    host,
    support: 'live',
    supported: true,
    configured: preserved.length > 0,
    registrationIntact: false,
    settingsPath: priorHost.path,
    message: preserved.length > 0
      ? `Preserved ${preserved.length} edited Augx hook handler(s).`
      : 'Removed unchanged Augx hook handlers and retained unrelated settings.',
  };
}

export function contextHostStatus(projectRoot: string, host: string): ContextHostStatus {
  const resolution = resolveContextHost(host);
  if (resolution.kind === 'non-live') {
    return {
      host: resolution.host.canonicalId,
      requestedHost: resolution.requestedHost === resolution.host.canonicalId ? undefined : resolution.requestedHost,
      support: resolution.host.support,
      supported: false,
      configured: false,
      message: resolution.host.message,
    };
  }
  if (resolution.kind === 'unknown') {
    return {
      host: resolution.host,
      requestedHost: resolution.requestedHost,
      support: 'unknown',
      supported: false,
      configured: false,
      message: `Unknown context host "${resolution.requestedHost}". Live hosts: ${LIVE_CONTEXT_HOSTS.join(', ')}. Known static-only or unsupported products: ${NON_LIVE_HOSTS.map((item) => item.canonicalId).join(', ')}.`,
    };
  }
  const liveHost = resolution.host;
  if (liveHost === 'github-copilot') return copilotContextHostStatus(projectRoot, resolution.requestedHost);
  const root = path.resolve(projectRoot);
  const settingsPath = inside(root, HOST_SETTINGS[liveHost]);
  const expected = expectedHandlers(liveHost);
  try {
    const settings = readJsonObject(settingsPath);
    const intact = expected.every((item) => allHandlers(settings, item.event).some(({ handler }) => hash(handler) === item.sha256));
    return {
      host: liveHost,
      requestedHost: resolution.requestedHost === liveHost ? undefined : resolution.requestedHost,
      support: 'live',
      supported: true,
      configured: intact,
      registrationIntact: intact,
      settingsPath: HOST_SETTINGS[liveHost],
      trustStep: trustStepFor(liveHost),
    };
  } catch (error) {
    return {
      host: liveHost,
      requestedHost: resolution.requestedHost === liveHost ? undefined : resolution.requestedHost,
      support: 'live',
      supported: true,
      configured: false,
      registrationIntact: false,
      settingsPath: HOST_SETTINGS[liveHost],
      message: error instanceof Error ? error.message : String(error),
    };
  }
}

function copilotContextHostStatus(projectRoot: string, requestedHost: string): ContextHostStatus {
  const root = path.resolve(projectRoot);
  const filePath = inside(root, COPILOT_HOOK_RELATIVE_PATH);
  const hasFile = fs.existsSync(filePath);
  const requestedAlias = requestedHost === 'github-copilot' ? undefined : requestedHost;
  try {
    const receipt = readReceipt(root);
    const owned = receipt.hosts['github-copilot'];
    if (!hasFile) {
      return {
        host: 'github-copilot', requestedHost: requestedAlias, support: 'live', supported: true,
        configured: false, registrationIntact: false, settingsPath: COPILOT_HOOK_RELATIVE_PATH,
        trustStep: trustStepFor('github-copilot'),
      };
    }
    const content = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(content) as unknown;
    const configurationMatches = isObject(parsed) && hash(parsed) === hash(copilotHookConfiguration());
    const receiptMatches = Boolean(owned && hashText(content) === owned.managedFileSha256);
    return {
      host: 'github-copilot', requestedHost: requestedAlias, support: 'live', supported: true,
      configured: configurationMatches && (!owned || receiptMatches),
      registrationIntact: receiptMatches,
      settingsPath: COPILOT_HOOK_RELATIVE_PATH,
      trustStep: trustStepFor('github-copilot'),
      ...(!owned && configurationMatches ? { message: 'The hook file matches Augx output but has no Augx ownership receipt.' } : {}),
      ...(owned && !receiptMatches ? { message: 'The Augx Copilot hook file changed after setup and needs review.' } : {}),
      ...(!configurationMatches && !owned ? { message: 'A hook file exists at the Augx path but does not match the expected configuration.' } : {}),
    };
  } catch {
    return {
      host: 'github-copilot', requestedHost: requestedAlias, support: 'live', supported: true,
      configured: false, registrationIntact: false, settingsPath: COPILOT_HOOK_RELATIVE_PATH,
      trustStep: trustStepFor('github-copilot'),
      message: 'The Copilot hook file is malformed or unreadable. Augx did not treat it as configured.',
    };
  }
}

function trustStepFor(host: ContextRefreshHost): string {
  switch (host) {
    case 'codex':
      return 'Trust the project .codex configuration and review the hook before use.';
    case 'claude-code':
      return 'Review and approve the project hook when Claude Code asks to trust its settings.';
    case 'droid':
      return 'Review the project .factory/settings.json hook commands and ensure augx is available on Droid\'s PATH before hooks run.';
    case 'github-copilot':
      return 'Use the Copilot session target in VS Code, the Copilot app, or Copilot CLI with augx available on PATH. Trust the workspace, keep chat.useHooks enabled, and confirm enterprise policy permits hooks. Cloud execution is not verified.';
    case 'gemini-cli':
      return 'Review the project .gemini/settings.json hook and approve its command if Gemini CLI requests trust.';
    case 'muse-code':
      return 'Trust the project folder in Muse Code before its .muse/hooks.json handlers can run.';
  }
}

export function setupSupportedContextHosts(projectRoot: string, host: string): ContextHostStatus[] {
  if (host.trim().toLowerCase() === 'all') {
    return LIVE_CONTEXT_HOSTS.map((item) => {
      try {
        return setupContextHost(projectRoot, item);
      } catch (error) {
        return {
          host: item, support: 'live', supported: true, configured: false,
          registrationIntact: false, settingsPath: HOST_SETTINGS[item], error: true,
          message: error instanceof Error ? error.message : 'Host setup failed safely.',
        };
      }
    });
  }
  const resolution = resolveContextHost(host);
  if (resolution.kind !== 'live') {
    const status = contextHostStatus(projectRoot, host);
    throw new Error(status.message ?? `Automatic context refresh cannot be set up for "${host}".`);
  }
  const status = setupContextHost(projectRoot, resolution.host);
  if (resolution.requestedHost.toLowerCase() !== resolution.host) status.requestedHost = resolution.requestedHost;
  return [status];
}

export function disableSupportedContextHosts(projectRoot: string, host: string): ContextHostStatus[] {
  if (host.trim().toLowerCase() === 'all') {
    return LIVE_CONTEXT_HOSTS.map((item) => {
      try {
        return disableContextHost(projectRoot, item);
      } catch (error) {
        return {
          host: item, support: 'live', supported: true, configured: false,
          registrationIntact: false, settingsPath: HOST_SETTINGS[item], error: true,
          message: error instanceof Error ? error.message : 'Host disablement failed safely.',
        };
      }
    });
  }
  const resolution = resolveContextHost(host);
  if (resolution.kind !== 'live') return [contextHostStatus(projectRoot, host)];
  const status = disableContextHost(projectRoot, resolution.host);
  if (resolution.requestedHost.toLowerCase() !== resolution.host) status.requestedHost = resolution.requestedHost;
  return [status];
}

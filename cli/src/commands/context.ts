import * as fs from 'fs';
import chalk from 'chalk';
import {
  contextHostStatus,
  disableSupportedContextHosts,
  ALL_CONTEXT_HOST_IDS,
  previewContextHostDisable,
  previewContextHostSetup,
  resolveContextHost,
  setupSupportedContextHosts,
} from '../lib/context-hosts';
import {
  formatHostHookOutput,
  LIVE_CONTEXT_HOSTS,
  type ContextRefreshHost,
  type ContextHookInput,
} from '../lib/context-refresh';
import { resolveExtensionsProjectRoot } from '../utils/extensions-config';

export interface ContextHostOptions {
  host?: string;
  event?: string;
  project?: string;
  yes?: boolean;
}

function projectRoot(options: ContextHostOptions = {}): string {
  return resolveExtensionsProjectRoot(options.project ?? process.cwd());
}

function liveHostsFor(project: string, host: string): ContextRefreshHost[] {
  if (host.trim().toLowerCase() === 'all') return [...LIVE_CONTEXT_HOSTS];
  const resolution = resolveContextHost(host);
  if (resolution.kind !== 'live') {
    const status = contextHostStatus(project, host);
    throw new Error(status.message ?? `Automatic context refresh does not support "${host}".`);
  }
  return [resolution.host];
}

export function contextSetupCommand(options: ContextHostOptions = {}): void {
  try {
    const root = projectRoot(options);
    const host = options.host ?? 'all';
    const previews = liveHostsFor(root, host).map((item) => previewContextHostSetup(root, item));
    console.log(JSON.stringify({ action: options.yes ? 'setup-preview-and-apply' : 'setup-preview', project: root, previews }, null, 2));
    if (!options.yes) return;
    const results = setupSupportedContextHosts(root, host);
    console.log(JSON.stringify({ action: 'setup', results }, null, 2));
    if (results.some((result) => !result.configured || result.error)) process.exitCode = 1;
  } catch (error) {
    console.error(chalk.red(error instanceof Error ? error.message : String(error)));
    process.exitCode = 1;
  }
}

export function contextDisableCommand(options: ContextHostOptions = {}): void {
  try {
    const root = projectRoot(options);
    const host = options.host ?? 'all';
    const previews = liveHostsFor(root, host).map((item) => previewContextHostDisable(root, item));
    console.log(JSON.stringify({ action: options.yes ? 'disable-preview-and-apply' : 'disable-preview', project: root, previews }, null, 2));
    if (!options.yes) return;
    const results = disableSupportedContextHosts(root, host);
    console.log(JSON.stringify({ action: 'disable', results }, null, 2));
    if (results.some((result) => !result.supported || result.configured || result.error)) process.exitCode = 1;
  } catch (error) {
    console.error(chalk.red(error instanceof Error ? error.message : String(error)));
    process.exitCode = 1;
  }
}

export function contextStatusCommand(options: ContextHostOptions = {}): void {
  const targetHost = options.host ?? 'all';
  const hosts = targetHost.toLowerCase() === 'all' ? ALL_CONTEXT_HOST_IDS : [targetHost];
  console.log(JSON.stringify({
    action: 'status',
    project: projectRoot(options),
    results: hosts.map((host) => contextHostStatus(projectRoot(options), host)),
  }, null, 2));
}

export function contextRefreshCommand(options: ContextHostOptions = {}): void {
  const resolution = resolveContextHost(options.host ?? '');
  if (resolution.kind !== 'live') {
    console.error(resolution.kind === 'unknown'
      ? `Unknown context host "${options.host ?? ''}". Supported live hosts: ${LIVE_CONTEXT_HOSTS.join(', ')}.`
      : resolution.host.message);
    process.exitCode = 1;
    return;
  }
  const host = resolution.host;
  const event = options.event;
  const defaultEvent = host === 'github-copilot'
    ? 'userPromptTransformed'
    : host === 'gemini-cli' ? 'BeforeAgent' : 'UserPromptSubmit';

  let input: ContextHookInput;
  try {
    const raw = fs.readFileSync(0, 'utf8');
    input = raw.trim() ? JSON.parse(raw) as ContextHookInput : {};
  } catch {
    console.error('Augx automatic rule refresh could not parse host hook input. No cached rule content was used.');
    process.stdout.write(`${JSON.stringify(safeFailureOutput(host, event ?? defaultEvent))}\n`);
    return;
  }

  try {
    const output = formatHostHookOutput(host as ContextRefreshHost, input, {}, event);
    process.stdout.write(`${JSON.stringify(output)}\n`);
  } catch {
    console.error('Augx automatic rule refresh failed safely. No cached rule content was used.');
    process.stdout.write(`${JSON.stringify(safeFailureOutput(host, event ?? getInputEvent(input) ?? defaultEvent))}\n`);
  }
}

function getInputEvent(input: ContextHookInput): string | undefined {
  return typeof input.hook_event_name === 'string'
    ? input.hook_event_name
    : typeof input.hookEventName === 'string' ? input.hookEventName : undefined;
}

function safeFailureOutput(host: ContextRefreshHost, event: string): Record<string, unknown> {
  if (host === 'github-copilot') return {};
  const supportedEvent = host === 'gemini-cli'
    ? event === 'SessionStart' ? 'SessionStart' : 'BeforeAgent'
    : event === 'SessionStart' ? 'SessionStart' : 'UserPromptSubmit';
  return {
    hookSpecificOutput: {
      hookEventName: supportedEvent,
      additionalContext: 'Augx could not refresh linked rules safely. No cached rule content was used.',
    },
  };
}

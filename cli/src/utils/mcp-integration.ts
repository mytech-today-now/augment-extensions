/**
 * MCP Integration Utilities
 * 
 * Provides integration with Model Context Protocol (MCP) servers
 * using mcporter-inspired patterns for CLI wrapping.
 */

import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import * as yaml from 'js-yaml';
import { type ChildProcess } from 'child_process';
import { spawnCommand, spawnCommandSync, terminateProcessTree } from './process';
import { parseSkillCliCommand, parseSkillContent, validateSkillMetadata } from './skill-system';
import {
  discoverMCPHttpTools,
  executeMCPHttpTool,
  formatMCPHttpEndpoint,
  MCP_HTTP_ENDPOINT_INVALID_MESSAGE,
  MCP_HTTP_PROCESS_OPTIONS_MESSAGE,
  parseMCPHttpEndpoint,
} from './mcp-http';

export const SUPPORTED_MCP_TRANSPORT = 'stdio' as const;
export type MCPTransport = 'stdio' | 'http';
export const UNSUPPORTED_MCP_TRANSPORT_MESSAGE =
  'MCP transport must be stdio or http.';
export const MCP_LEGACY_ENV_WARNING_MESSAGE =
  'MCP stdio configuration contains legacy literal environment values; they remain supported for compatibility, but shared .augment/mcp/servers.json may be committed. Replace them with full "${NAME}" references and set those variables in the parent process environment. Values are not displayed.';

const MCP_ENVIRONMENT_REFERENCE_PATTERN = /^\$\{([A-Za-z_][A-Za-z0-9_]*)\}$/;
const MCP_ENVIRONMENT_VARIABLE_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const MCP_POSIX_CHILD_ENVIRONMENT_BASELINE = ['PATH'];
const MCP_WINDOWS_CHILD_ENVIRONMENT_BASELINE = [
  'PATH',
  'SystemRoot',
  'WINDIR',
  'COMSPEC',
  'PATHEXT',
  'SystemDrive',
  'TEMP',
  'TMP',
];

export function isMCPEnvironmentReference(value: string): boolean {
  return MCP_ENVIRONMENT_REFERENCE_PATTERN.test(value);
}

export function hasLegacyMCPEnvironmentValues(config: MCPServerConfig): boolean {
  return config.transport === 'stdio'
    && Object.values(config.env ?? {}).some(value => !isMCPEnvironmentReference(value));
}

interface ResolvedMCPEnvironment {
  values: Record<string, string>;
  hasLegacyValues: boolean;
}

function resolveMCPEnvironment(env: Record<string, string> | undefined): ResolvedMCPEnvironment {
  const values = Object.create(null) as Record<string, string>;
  let hasLegacyValues = false;

  for (const [key, configuredValue] of Object.entries(env ?? {})) {
    const reference = configuredValue.match(MCP_ENVIRONMENT_REFERENCE_PATTERN);
    if (reference) {
      const resolvedValue = process.env[reference[1]];
      if (resolvedValue === undefined) {
        const variableName = reference[1];
        throw new Error(
          `MCP environment variable "${variableName}" is not set in the parent process. ` +
          `Set it before launching Augx (PowerShell: $env:${variableName} = '<value>'; ` +
          `POSIX shell: export ${variableName}='<value>'), or remove the reference from .augment/mcp/servers.json.`
        );
      }
      values[key] = resolvedValue;
      continue;
    }

    values[key] = configuredValue;
    hasLegacyValues = true;
  }

  return { values, hasLegacyValues };
}

function isMCPEnvironmentVariableName(value: unknown): value is string {
  return typeof value === 'string' && MCP_ENVIRONMENT_VARIABLE_NAME_PATTERN.test(value);
}

function readParentEnvironmentValue(variableName: string): string | undefined {
  const exactValue = process.env[variableName];
  if (exactValue !== undefined || process.platform !== 'win32') {
    return exactValue;
  }

  const normalizedName = variableName.toUpperCase();
  const matchingName = Object.keys(process.env).find(name => name.toUpperCase() === normalizedName);
  return matchingName === undefined ? undefined : process.env[matchingName];
}

function setChildEnvironmentValue(
  environment: Record<string, string>,
  variableName: string,
  value: string
): void {
  if (process.platform === 'win32') {
    const normalizedName = variableName.toUpperCase();
    const existingName = Object.keys(environment).find(name => name.toUpperCase() === normalizedName);
    if (existingName !== undefined && existingName !== variableName) {
      delete environment[existingName];
    }
  }
  environment[variableName] = value;
}

function createMCPChildEnvironment(
  config: MCPStdioServerConfig,
  configuredValues: Record<string, string>
): Record<string, string> {
  const environment = Object.create(null) as Record<string, string>;
  const platformBaseline = process.platform === 'win32'
    ? MCP_WINDOWS_CHILD_ENVIRONMENT_BASELINE
    : MCP_POSIX_CHILD_ENVIRONMENT_BASELINE;

  for (const variableName of [...platformBaseline, ...(config.inheritEnv ?? [])]) {
    const value = readParentEnvironmentValue(variableName);
    if (value !== undefined) {
      setChildEnvironmentValue(environment, variableName, value);
    }
  }

  for (const [variableName, value] of Object.entries(configuredValues)) {
    setChildEnvironmentValue(environment, variableName, value);
  }

  return environment;
}

function redactMCPDiagnosticText(value: string, sensitiveValues: string[]): string {
  let redacted = value;
  const uniqueValues = [...new Set(sensitiveValues)].sort((left, right) => right.length - left.length);
  for (const sensitiveValue of uniqueValues) {
    if (sensitiveValue.length > 0) {
      redacted = redacted.split(sensitiveValue).join('[REDACTED]');
    }
  }
  return redacted;
}

export interface MCPStdioServerConfig {
  name: string;
  command: string;
  args?: string[];
  transport: 'stdio';
  url?: string;
  env?: Record<string, string>;
  inheritEnv?: string[];
}

export interface MCPHttpServerConfig {
  name: string;
  transport: 'http';
  url: string;
  command?: never;
  args?: never;
  env?: never;
  inheritEnv?: never;
}

export type MCPServerConfig = MCPStdioServerConfig | MCPHttpServerConfig;

export interface MCPTool {
  name: string;
  description: string;
  inputSchema: any;
}

export interface MCPServerInfo {
  config: MCPServerConfig;
  tools: MCPTool[];
  connected: boolean;
}

export interface MCPWrapperTarget {
  category: string;
  skillId: string;
  skillsDir: string;
  outputPath: string;
}

export interface MCPProcessOptions {
  timeoutMs?: number;
  outputLimitChars?: number;
  killGraceMs?: number;
  signal?: AbortSignal;
}

const DEFAULT_MCP_PROCESS_TIMEOUT_MS = 10_000;
const DEFAULT_MCP_OUTPUT_LIMIT_CHARS = 64 * 1024;
const DEFAULT_MCP_KILL_GRACE_MS = 1_000;
const MCP_CONFIG_LOCK_TIMEOUT_MS = 10_000;
const MCP_CONFIG_LOCK_RETRY_MS = 20;
const MCP_CONFIG_LOCK_WAIT = new Int32Array(new SharedArrayBuffer(4));
const MCP_JSONRPC_VERSION = '2.0';
const MCP_JSONRPC_REQUEST_ID = 1;
export const MCP_CONFIG_READ_FAILURE_MESSAGE =
  'MCP configuration could not be read; no changes were saved.';
export const MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE =
  'Wrapper not created: server or tool name cannot be represented safely.';
export const MCP_WRAPPER_ALREADY_EXISTS_MESSAGE =
  'Wrapper not created: skill already exists.';
export const MCP_WRAPPER_SAVE_FAILURE_MESSAGE =
  'Wrapper not created: skill could not be saved safely.';
const MCP_WRAPPER_VALIDATION_FAILURE_MESSAGE =
  'Wrapper not created: generated skill could not be validated safely.';

interface MCPConfigDocument {
  [key: string]: unknown;
  servers: MCPServerConfig[];
}

interface MCPConfigPaths {
  projectRoot: string;
  projectRootRealPath: string;
  configDir: string;
  configFile: string;
  displayConfigFile: string;
}

export class MCPConfigReadError extends Error {
  constructor(configFile?: string) {
    super(configFile
      ? `${MCP_CONFIG_READ_FAILURE_MESSAGE} Check that ${configFile} is readable, valid JSON, and contains a servers array, then retry.`
      : MCP_CONFIG_READ_FAILURE_MESSAGE);
    this.name = 'MCPConfigReadError';
  }
}

export class MCPConfigWriteError extends Error {
  constructor(stage: string, configFile?: string) {
    const location = configFile ? ` at ${configFile}` : '';
    const recovery = configFile
      ? stage === 'configuration path validation'
        ? ` Inspect ${configFile} and ensure its parent directories resolve within the selected project. Remove or retarget escaping symlinks or junctions, and use a regular file for servers.json before retrying.`
        : ` Check the file and directory permissions and available storage at ${configFile}, then retry.`
      : '';
    super(`MCP configuration could not be saved during ${stage}${location}; no changes were saved.${recovery}`);
    this.name = 'MCPConfigWriteError';
  }
}

export class MCPConfigLockError extends Error {
  readonly committed: boolean;

  constructor(message: string, committed = false) {
    super(message);
    this.name = 'MCPConfigLockError';
    this.committed = committed;
  }
}

interface CapturedStream {
  text: string;
  totalChars: number;
  truncated: boolean;
}

interface ResolvedMCPProcessOptions {
  timeoutMs: number;
  outputLimitChars: number;
  killGraceMs: number;
}

type MCPLineInterpretation<T> =
  | {
      kind: 'ignore';
    }
  | {
      kind: 'match';
      value: T;
    }
  | {
      kind: 'error';
      message: string;
    };

const MCP_WRAPPER_SEGMENT_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

function normalizeMCPWrapperSegment(
  segment: string,
  fieldName: 'category' | 'skill id'
): string {
  const normalized = segment.trim();

  if (normalized.length === 0) {
    throw new Error(`Invalid MCP wrapper ${fieldName}: value is empty`);
  }

  if (!MCP_WRAPPER_SEGMENT_PATTERN.test(normalized)) {
    throw new Error(
      `Invalid MCP wrapper ${fieldName}: "${segment}" must be a simple slug without path separators or whitespace`
    );
  }

  return normalized;
}

function assertRepresentableMCPIdentifier(value: string): void {
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE);
  }

  // Reject controls and line separators so an identifier cannot span output fields.
  // eslint-disable-next-line no-control-regex
  const containsControlCharacter = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(value);

  if (containsControlCharacter) {
    throw new Error(MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE);
  }
}

function serializeSkillCliArgument(value: string): string {
  assertRepresentableMCPIdentifier(value);
  return JSON.stringify(value);
}

function markdownCodeSpan(value: string): string {
  const runs = value.match(/`+/g) ?? [];
  const delimiter = '`'.repeat(Math.max(1, ...runs.map(run => run.length + 1)));
  const needsPadding = /^\s|\s$/.test(value) || value.startsWith('`') || value.endsWith('`');
  const padding = needsPadding ? ' ' : '';
  return `${delimiter}${padding}${value}${padding}${delimiter}`;
}

function validateGeneratedMCPWrapper(
  content: string,
  expectedMetadata: Record<string, unknown>,
  serverName: string,
  toolName: string
): void {
  try {
    const parsedSkill = parseSkillContent(content);
    const metadata = parsedSkill.metadata;
    const validation = validateSkillMetadata(metadata);

    if (!validation.valid || JSON.stringify(metadata) !== JSON.stringify(expectedMetadata)) {
      throw new Error(MCP_WRAPPER_VALIDATION_FAILURE_MESSAGE);
    }

    if (typeof metadata.cliCommand !== 'string') {
      throw new Error(MCP_WRAPPER_VALIDATION_FAILURE_MESSAGE);
    }

    const parsedCommand = parseSkillCliCommand(metadata.cliCommand);
    if (
      parsedCommand.command !== 'augx' ||
      JSON.stringify(parsedCommand.args) !==
        JSON.stringify(['mcp', 'exec', serverName, toolName])
    ) {
      throw new Error(MCP_WRAPPER_VALIDATION_FAILURE_MESSAGE);
    }
  } catch {
    throw new Error(MCP_WRAPPER_VALIDATION_FAILURE_MESSAGE);
  }
}

function isPathWithinRoot(rootPath: string, candidatePath: string): boolean {
  const relativePath = path.relative(rootPath, candidatePath);
  return (
    relativePath.length === 0 ||
    (!relativePath.startsWith('..') && !path.isAbsolute(relativePath))
  );
}

function resolveMCPProcessOptions(options: MCPProcessOptions = {}): ResolvedMCPProcessOptions {
  return {
    timeoutMs: Math.max(0, options.timeoutMs ?? DEFAULT_MCP_PROCESS_TIMEOUT_MS),
    outputLimitChars: Math.max(0, options.outputLimitChars ?? DEFAULT_MCP_OUTPUT_LIMIT_CHARS),
    killGraceMs: Math.max(0, options.killGraceMs ?? DEFAULT_MCP_KILL_GRACE_MS)
  };
}

function createCapturedStream(): CapturedStream {
  return {
    text: '',
    totalChars: 0,
    truncated: false
  };
}

function appendCapturedStream(
  capture: CapturedStream,
  chunk: string,
  limitChars: number
): void {
  capture.totalChars += chunk.length;

  if (limitChars <= 0) {
    capture.text = '';
    capture.truncated = capture.totalChars > 0;
    return;
  }

  if (capture.text.length + chunk.length <= limitChars) {
    capture.text += chunk;
    return;
  }

  capture.truncated = true;
  capture.text = (capture.text + chunk).slice(-limitChars);
}

function formatCapturedStream(
  label: string,
  capture: CapturedStream,
  limitChars: number
): string {
  if (capture.totalChars === 0) {
    return `${label}: <empty>`;
  }

  if (!capture.truncated) {
    return `${label}: ${capture.text}`;
  }

  return `${label} (truncated to last ${Math.min(capture.text.length, limitChars)} chars of ${capture.totalChars}): ${capture.text}`;
}

function formatMCPCommandTarget(serverName: string, toolName: string): string {
  return `${serverName}/${toolName}`;
}

function createMCPProcessError(
  serverName: string,
  toolName: string,
  summary: string,
  details: string[] = []
): Error {
  const lines = [`MCP ${formatMCPCommandTarget(serverName, toolName)} ${summary}`];

  for (const detail of details) {
    if (detail) {
      lines.push(detail);
    }
  }

  return new Error(lines.join('\n'));
}

function parseJsonLine(line: string): any | null {
  const trimmed = line.trim();

  if (trimmed.length === 0) {
    return null;
  }

  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

function buildStdoutStderrDetails(
  stdout: CapturedStream,
  stderr: CapturedStream,
  outputLimitChars: number
): string[] {
  return [
    formatCapturedStream('Stdout', stdout, outputLimitChars),
    formatCapturedStream('Stderr', stderr, outputLimitChars)
  ];
}

function interpretMCPExecLine(
  parsed: any
): MCPLineInterpretation<any> {
  if (parsed?.jsonrpc !== MCP_JSONRPC_VERSION || parsed?.id !== MCP_JSONRPC_REQUEST_ID) {
    return { kind: 'ignore' };
  }

  if (parsed.error) {
    return {
      kind: 'error',
      message: `returned a JSON-RPC error: ${parsed.error.message || JSON.stringify(parsed.error)}`
    };
  }

  if (parsed.result === undefined) {
    return {
      kind: 'error',
      message: 'returned malformed JSON-RPC output: expected a result payload'
    };
  }

  return {
    kind: 'match',
    value: parsed.result || parsed
  };
}

function interpretMCPDiscoverLine(
  parsed: any
): MCPLineInterpretation<MCPTool[]> {
  if (parsed?.jsonrpc !== MCP_JSONRPC_VERSION || parsed?.id !== MCP_JSONRPC_REQUEST_ID) {
    return { kind: 'ignore' };
  }

  if (parsed.error) {
    return {
      kind: 'error',
      message: `returned a JSON-RPC error: ${parsed.error.message || JSON.stringify(parsed.error)}`
    };
  }

  const tools = parsed.result?.tools;

  if (!Array.isArray(tools)) {
    return {
      kind: 'error',
      message: 'returned malformed JSON-RPC output: expected a tools array'
    };
  }

  return {
    kind: 'match',
    value: tools.map((tool: any) => ({
      name: tool.name,
      description: tool.description || '',
      inputSchema: tool.inputSchema || {}
    }))
  };
}

async function runMCPJSONRPCRequest<T>(
  serverName: string,
  toolName: string,
  request: Record<string, unknown>,
  repoRoot: string | undefined,
  interpretLine: (parsed: any) => MCPLineInterpretation<T>,
  processOptions: MCPProcessOptions = {},
  resolveMissingResponse?: () => T
): Promise<T> {
  const configs = loadMCPConfigs(repoRoot);
  const config = configs.find(c => c.name === serverName);

  if (!config) {
    throw new Error(`MCP server not found: ${serverName}`);
  }

  const limits = resolveMCPProcessOptions(processOptions);

  if (config.transport === 'http') {
    if (request.method === 'tools/list') {
      return await discoverMCPHttpTools(config.url, {
        timeoutMs: limits.timeoutMs,
        outputLimitChars: limits.outputLimitChars,
        signal: processOptions.signal,
      }) as T;
    }

    return await executeMCPHttpTool(config.url, toolName, request.params, {
      timeoutMs: limits.timeoutMs,
      outputLimitChars: limits.outputLimitChars,
      signal: processOptions.signal,
    }) as T;
  }

  if (config.transport !== SUPPORTED_MCP_TRANSPORT) {
    throw new Error(UNSUPPORTED_MCP_TRANSPORT_MESSAGE);
  }
  if (processOptions.signal?.aborted) {
    throw new Error('MCP request was cancelled.');
  }

  const configuredEnvironment = resolveMCPEnvironment(config.env);
  const childEnvironment = createMCPChildEnvironment(config, configuredEnvironment.values);
  const sensitiveValues = Object.values(childEnvironment).filter(value => value.length > 0);
  if (configuredEnvironment.hasLegacyValues) {
    process.emitWarning(MCP_LEGACY_ENV_WARNING_MESSAGE, {
      code: 'AUGX_MCP_LEGACY_ENV',
    });
  }

  return new Promise((resolve, reject) => {
    const createSafeProcessError = (summary: string, details: string[] = []): Error =>
      createMCPProcessError(
        serverName,
        toolName,
        redactMCPDiagnosticText(summary, sensitiveValues),
        details.map(detail => redactMCPDiagnosticText(detail, sensitiveValues))
      );
    const capturedOutputDetails = (): string[] => buildStdoutStderrDetails(
      stdout,
      stderr,
      limits.outputLimitChars
    ).map(detail => redactMCPDiagnosticText(detail, sensitiveValues));
    let child: ChildProcess;

    try {
      child = spawnCommand(config.command, config.args || [], {
        stdio: ['pipe', 'pipe', 'pipe'],
        detached: process.platform !== 'win32',
        env: childEnvironment
      });
    } catch (error) {
      reject(createSafeProcessError(
        `Failed to spawn MCP server: ${error instanceof Error ? error.message : String(error)}`
      ));
      return;
    }

    let stdout = createCapturedStream();
    let stderr = createCapturedStream();
    let stdoutLineBuffer = '';
    let settled = false;
    let exited = false;
    let terminationStarted = false;
    let cleanupCompleted = false;
    let timeoutTimer: NodeJS.Timeout | null = null;
    let forceKillTimer: NodeJS.Timeout | null = null;
    let matchedValue: T | null = null;

    const absorbLateChildError = (): void => {};

    const cleanup = (): void => {
      if (cleanupCompleted) {
        return;
      }
      cleanupCompleted = true;

      if (timeoutTimer) {
        clearTimeout(timeoutTimer);
        timeoutTimer = null;
      }

      if (forceKillTimer) {
        clearTimeout(forceKillTimer);
        forceKillTimer = null;
      }

      child.stdout?.off('data', onStdoutData);
      child.stderr?.off('data', onStderrData);
      child.off('error', onError);
      child.on('error', absorbLateChildError);
      child.off('close', onClose);
      processOptions.signal?.removeEventListener('abort', onAbort);
    };

    const settleResolve = (value: T): void => {
      if (settled) {
        return;
      }

      settled = true;
      cleanup();
      resolve(value);
    };

    const settleReject = (error: Error): void => {
      if (settled) {
        return;
      }

      settled = true;
      if (timeoutTimer) {
        clearTimeout(timeoutTimer);
        timeoutTimer = null;
      }
      processOptions.signal?.removeEventListener('abort', onAbort);
      reject(error);
    };

    const requestTermination = (): void => {
      if (terminationStarted) {
        return;
      }
      terminationStarted = true;

      terminateProcessTree(child, 'SIGTERM');

      forceKillTimer = setTimeout(() => {
        forceKillTimer = null;
        terminateProcessTree(child, 'SIGKILL');
        cleanup();
      }, limits.killGraceMs);
    };

    const onAbort = (): void => {
      if (settled || exited) {
        return;
      }
      requestTermination();
      settleReject(createMCPProcessError(serverName, toolName, 'was cancelled'));
    };

    const onStdoutLine = (line: string): void => {
      if (settled || matchedValue !== null) {
        return;
      }

      const parsed = parseJsonLine(line);

      if (parsed === null) {
        return;
      }

      const interpretation = interpretLine(parsed);

      if (interpretation.kind === 'ignore') {
        return;
      }

      if (interpretation.kind === 'match') {
        matchedValue = interpretation.value;
        return;
      }

      requestTermination();
      settleReject(
        createSafeProcessError(
          interpretation.message,
          capturedOutputDetails()
        )
      );
    };

    const onStdoutData = (data: Buffer | string): void => {
      const chunk = Buffer.isBuffer(data) ? data.toString('utf8') : data;

      appendCapturedStream(stdout, chunk, limits.outputLimitChars);

      stdoutLineBuffer += chunk;
      if (stdoutLineBuffer.length > limits.outputLimitChars) {
        stdoutLineBuffer = stdoutLineBuffer.slice(-limits.outputLimitChars);
      }

      let newlineIndex = stdoutLineBuffer.indexOf('\n');
      while (newlineIndex !== -1 && !settled) {
        const line = stdoutLineBuffer.slice(0, newlineIndex);
        stdoutLineBuffer = stdoutLineBuffer.slice(newlineIndex + 1);
        onStdoutLine(line);
        newlineIndex = stdoutLineBuffer.indexOf('\n');
      }
    };

    const onStderrData = (data: Buffer | string): void => {
      const chunk = Buffer.isBuffer(data) ? data.toString('utf8') : data;
      appendCapturedStream(stderr, chunk, limits.outputLimitChars);
    };

    const onError = (error: Error): void => {
      if (settled) {
        if (!terminationStarted || child.pid === undefined) {
          cleanup();
        }
        return;
      }

      cleanup();
      settleReject(createSafeProcessError(`Failed to spawn MCP server: ${error.message}`));
    };

    const onClose = (code: number | null, signal: NodeJS.Signals | null): void => {
      exited = true;

      if (settled) {
        if (!terminationStarted || child.pid === undefined) {
          cleanup();
        }
        return;
      }

      if (timeoutTimer) {
        clearTimeout(timeoutTimer);
        timeoutTimer = null;
      }

      if (forceKillTimer) {
        clearTimeout(forceKillTimer);
        forceKillTimer = null;
      }

      if (signal) {
        settleReject(
          createSafeProcessError(
            `terminated by signal ${signal}`,
            capturedOutputDetails()
          )
        );
        cleanup();
        return;
      }

      if (code !== 0) {
        settleReject(
          createSafeProcessError(
            `exited with code ${code ?? 'unknown'}`,
            capturedOutputDetails()
          )
        );
        cleanup();
        return;
      }

      if (matchedValue !== null) {
        settleResolve(matchedValue);
        return;
      }

      if (resolveMissingResponse) {
        settleResolve(resolveMissingResponse());
        return;
      }

      settleReject(
        createSafeProcessError(
          'completed without a valid JSON-RPC response',
          capturedOutputDetails()
        )
      );
      cleanup();
    };

    timeoutTimer = setTimeout(() => {
      if (settled || exited) {
        return;
      }

      requestTermination();
      settleReject(
        createSafeProcessError(
          `timed out after ${limits.timeoutMs}ms`,
          capturedOutputDetails()
        )
      );
    }, limits.timeoutMs);

    child.stdout?.on('data', onStdoutData);
    child.stderr?.on('data', onStderrData);
    child.on('error', onError);
    child.on('close', onClose);
    processOptions.signal?.addEventListener('abort', onAbort, { once: true });
    if (processOptions.signal?.aborted) {
      onAbort();
      return;
    }

    try {
      child.stdin?.write(JSON.stringify(request) + '\n');
      child.stdin?.end();
    } catch (error) {
      cleanup();
      reject(
        createSafeProcessError(
          `Failed to write MCP request for ${formatMCPCommandTarget(serverName, toolName)}: ${
            error instanceof Error ? error.message : String(error)
          }`,
          capturedOutputDetails()
        )
      );
    }
  });
}

/**
 * Resolve the target path for an MCP skill wrapper.
 *
 * The category and skill ID must be simple slugs. The returned path is always
 * anchored beneath `skills/<category>`.
 */
export function resolveMCPWrapperTarget(
  category: string,
  skillId: string,
  repoRoot: string = process.cwd()
): MCPWrapperTarget {
  const rootPath = path.resolve(repoRoot);
  const safeCategory = normalizeMCPWrapperSegment(category, 'category');
  const safeSkillId = normalizeMCPWrapperSegment(skillId, 'skill id');
  const skillsDir = path.join(rootPath, 'skills', safeCategory);
  const outputPath = path.join(skillsDir, `${safeSkillId}.md`);

  if (!isPathWithinRoot(skillsDir, outputPath)) {
    throw new Error(
      `Invalid MCP wrapper path: ${outputPath} escapes the skills/${safeCategory} directory`
    );
  }

  return {
    category: safeCategory,
    skillId: safeSkillId,
    skillsDir,
    outputPath
  };
}

/**
 * Get MCP configuration directory
 */
export function getMCPConfigDir(repoRoot?: string): string {
  const root = repoRoot || process.cwd();
  return path.join(root, '.augment', 'mcp');
}

/**
 * Load MCP server configurations
 */
export function loadMCPConfigs(repoRoot?: string): MCPServerConfig[] {
  return readMCPConfigDocument(repoRoot).servers;
}

function hasErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as NodeJS.ErrnoException).code === code
  );
}

function prepareMCPConfigPaths(repoRoot?: string): MCPConfigPaths {
  const projectRoot = path.resolve(repoRoot ?? process.cwd());
  const displayConfigFile = path.resolve(getMCPConfigDir(repoRoot), 'servers.json');

  try {
    const projectRootRealPath = fs.realpathSync(projectRoot);
    if (!fs.statSync(projectRootRealPath).isDirectory()) {
      throw new Error('Selected project root is not a directory');
    }

    let configDir = projectRootRealPath;
    for (const segment of ['.augment', 'mcp']) {
      const componentPath = path.join(configDir, segment);
      let componentStats: fs.Stats;

      try {
        componentStats = fs.lstatSync(componentPath);
      } catch (error) {
        if (!hasErrorCode(error, 'ENOENT')) throw error;
        try {
          fs.mkdirSync(componentPath);
        } catch (mkdirError) {
          if (!hasErrorCode(mkdirError, 'EEXIST')) throw mkdirError;
        }
        componentStats = fs.lstatSync(componentPath);
      }

      const resolvedComponentPath = fs.realpathSync(componentPath);
      const targetStats = componentStats.isSymbolicLink()
        ? fs.statSync(componentPath)
        : componentStats;
      if (
        !targetStats.isDirectory()
        || !isPathWithinRoot(projectRootRealPath, resolvedComponentPath)
      ) {
        throw new Error('MCP configuration directory escapes the selected project');
      }

      configDir = resolvedComponentPath;
    }

    return {
      projectRoot,
      projectRootRealPath,
      configDir,
      configFile: path.join(configDir, 'servers.json'),
      displayConfigFile,
    };
  } catch {
    throw new MCPConfigWriteError('configuration path validation', displayConfigFile);
  }
}

function validateMCPConfigPaths(paths: MCPConfigPaths): MCPConfigPaths {
  try {
    const projectRootRealPath = fs.realpathSync(paths.projectRoot);
    const configDir = fs.realpathSync(paths.configDir);
    if (
      !fs.statSync(projectRootRealPath).isDirectory()
      || !fs.statSync(configDir).isDirectory()
      || !isPathWithinRoot(projectRootRealPath, configDir)
    ) {
      throw new Error('MCP configuration directory escapes the selected project');
    }

    const configFile = path.join(configDir, 'servers.json');
    try {
      if (fs.lstatSync(configFile).isSymbolicLink()) {
        throw new Error('MCP configuration destination is a symbolic link');
      }
    } catch (error) {
      if (!hasErrorCode(error, 'ENOENT')) throw error;
    }

    return { ...paths, projectRootRealPath, configDir, configFile };
  } catch {
    throw new MCPConfigWriteError('configuration path validation', paths.displayConfigFile);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringMap(value: unknown): value is Record<string, string> {
  return isRecord(value)
    && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)
    && Object.values(value).every((entry) => typeof entry === 'string');
}

function assertMCPServerConfig(value: unknown): asserts value is MCPServerConfig {
  if (!isRecord(value) || typeof value.name !== 'string' || value.name.trim().length === 0) {
    throw new Error('MCP server name must be a non-empty string.');
  }

  if (value.transport !== 'stdio' && value.transport !== 'http') {
    throw new Error(UNSUPPORTED_MCP_TRANSPORT_MESSAGE);
  }

  if (value.transport === 'stdio') {
    if (typeof value.command !== 'string' || value.command.trim().length === 0) {
      throw new Error('stdio transport requires a non-empty process command.');
    }
    if (
      value.args !== undefined
      && (!Array.isArray(value.args) || value.args.some((argument) => typeof argument !== 'string'))
    ) {
      throw new Error('stdio transport arguments must be a string array.');
    }
    if (value.env !== undefined && !isStringMap(value.env)) {
      throw new Error('stdio transport environment must be an object with string values.');
    }
    if (
      value.inheritEnv !== undefined
      && (!Array.isArray(value.inheritEnv) || value.inheritEnv.some(name => !isMCPEnvironmentVariableName(name)))
    ) {
      throw new Error('stdio transport inherited environment allowlist must be an array of valid variable names.');
    }
    if (value.url !== undefined && typeof value.url !== 'string') {
      throw new Error('MCP server URL must be a string.');
    }
    return;
  }

  if (
    Object.prototype.hasOwnProperty.call(value, 'command')
    || Object.prototype.hasOwnProperty.call(value, 'args')
    || Object.prototype.hasOwnProperty.call(value, 'env')
    || Object.prototype.hasOwnProperty.call(value, 'inheritEnv')
  ) {
    throw new Error(MCP_HTTP_PROCESS_OPTIONS_MESSAGE);
  }
  parseMCPHttpEndpoint(value.url);
}

function isMCPServerConfig(value: unknown): value is MCPServerConfig {
  try {
    assertMCPServerConfig(value);
    return true;
  } catch {
    return false;
  }
}

function isMCPConfigDocument(value: unknown): value is MCPConfigDocument {
  return (
    isRecord(value) &&
    Array.isArray(value.servers) &&
    value.servers.every((server) => isMCPServerConfig(server))
  );
}

function readMCPConfigDocument(repoRoot?: string, configDir = getMCPConfigDir(repoRoot)): MCPConfigDocument {
  const configFile = path.join(configDir, 'servers.json');
  let content: string;

  try {
    content = fs.readFileSync(configFile, 'utf-8');
  } catch (error) {
    if (hasErrorCode(error, 'ENOENT')) {
      try {
        // A dangling symlink is present but unreadable, not a missing configuration.
        fs.lstatSync(configFile);
      } catch (statError) {
        if (hasErrorCode(statError, 'ENOENT')) {
          return { servers: [] };
        }
      }
    }

    throw new MCPConfigReadError(configFile);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new MCPConfigReadError(configFile);
  }

  if (!isMCPConfigDocument(parsed)) {
    throw new MCPConfigReadError(configFile);
  }

  return parsed;
}

/**
 * Save MCP server configurations
 */
export function saveMCPConfigs(
  configs: MCPServerConfig[],
  repoRoot?: string,
  existingDocument?: MCPConfigDocument
): void {
  const paths = validateMCPConfigPaths(prepareMCPConfigPaths(repoRoot));
  const document = existingDocument ?? readMCPConfigDocument(repoRoot, paths.configDir);
  saveMCPConfigsAtPath(configs, paths, document);
}

function saveMCPConfigsAtPath(
  configs: MCPServerConfig[],
  initialPaths: MCPConfigPaths,
  document: MCPConfigDocument
): void {
  const paths = validateMCPConfigPaths(initialPaths);
  if (
    !isPathWithinRoot(initialPaths.configDir, paths.configDir)
    || !isPathWithinRoot(paths.configDir, initialPaths.configDir)
  ) {
    throw new MCPConfigWriteError('configuration path validation', paths.displayConfigFile);
  }

  const { configDir, configFile, displayConfigFile } = paths;
  const nextDocument = { ...document, servers: configs };
  if (!isMCPConfigDocument(nextDocument)) {
    throw new MCPConfigWriteError('configuration validation', displayConfigFile);
  }

  let serialized: string;
  try {
    serialized = JSON.stringify(nextDocument, null, 2);
  } catch {
    throw new MCPConfigWriteError('configuration serialization', displayConfigFile);
  }

  // MCP configuration may contain legacy literal values, so every replacement
  // is written with owner-only POSIX permissions instead of inheriting a broad
  // mode from an existing project file.
  const fileMode = 0o600;

  const temporaryFile = path.join(
    configDir,
    `.servers.json.${process.pid}.${crypto.randomBytes(8).toString('hex')}.tmp`
  );
  let failureStage = 'temporary file write';

  try {
    fs.writeFileSync(temporaryFile, serialized, {
      encoding: 'utf-8',
      flag: 'wx',
      mode: fileMode,
    });

    failureStage = 'configuration path validation';
    const pathsBeforeRename = validateMCPConfigPaths(paths);
    if (
      !isPathWithinRoot(configDir, pathsBeforeRename.configDir)
      || !isPathWithinRoot(pathsBeforeRename.configDir, configDir)
    ) {
      throw new MCPConfigWriteError('configuration path validation', displayConfigFile);
    }

    failureStage = 'atomic rename';
    fs.renameSync(temporaryFile, pathsBeforeRename.configFile);
  } catch (error) {
    try {
      fs.unlinkSync(temporaryFile);
    } catch {
      // Best-effort cleanup; the original configuration has not been replaced.
    }
    if (error instanceof MCPConfigWriteError) throw error;
    throw new MCPConfigWriteError(failureStage, displayConfigFile);
  }
}

interface MCPConfigLockOwner {
  pid: number;
  token: string;
  startedAt: string;
}

function readMCPConfigLockOwner(lockPath: string): MCPConfigLockOwner | undefined {
  try {
    const owner: unknown = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));
    if (
      isRecord(owner)
      && typeof owner.pid === 'number'
      && typeof owner.token === 'string'
    ) {
      return owner as unknown as MCPConfigLockOwner;
    }
  } catch {
    // The owner record can be read while another process is creating it.
  }
  return undefined;
}

function mcpConfigLockRecoveryMessage(configFile: string, lockPath: string, ownerPid?: number): string {
  const owner = ownerPid ? ` The recorded owner process is ${ownerPid}.` : '';
  return `Timed out waiting for the MCP configuration lock for ${configFile} at ${lockPath}.${owner} Confirm no process is using the lock, inspect this exact file, remove it only if stale, then retry.`;
}

function tryCreateMCPConfigLock(
  configFile: string,
  lockPath: string,
  owner: MCPConfigLockOwner
): (() => void) | undefined {
  let descriptor: number | undefined;
  try {
    descriptor = fs.openSync(lockPath, 'wx', 0o600);
    fs.writeSync(descriptor, `${JSON.stringify(owner)}\n`, undefined, 'utf-8');
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;

    return () => {
      const currentOwner = readMCPConfigLockOwner(lockPath);
      if (currentOwner?.token !== owner.token) {
        throw new MCPConfigLockError(
          `MCP configuration at ${configFile} was saved, but lock ownership changed at ${lockPath}. Inspect that exact lock file before retrying.`,
          true
        );
      }

      try {
        fs.unlinkSync(lockPath);
      } catch (error) {
        if (!hasErrorCode(error, 'ENOENT')) {
          throw new MCPConfigLockError(
            `MCP configuration at ${configFile} was saved, but its lock at ${lockPath} could not be removed. Confirm no command is using that exact file before removing it.`,
            true
          );
        }
      }
    };
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Preserve the sanitized lock error below.
      }
      if (readMCPConfigLockOwner(lockPath)?.token === owner.token) {
        try {
          fs.unlinkSync(lockPath);
        } catch {
          // Keep the config untouched and report the exact recovery path below.
        }
      }
    }

    if (hasErrorCode(error, 'EEXIST')) return undefined;
    throw new MCPConfigLockError(
      `Could not create the MCP configuration lock for ${configFile} at ${lockPath}. Check the project directory permissions. If this exact lock file remains, confirm no process is using it before removing it and retrying.`
    );
  }
}

function acquireMCPConfigLock(initialPaths: MCPConfigPaths): { release: () => void; paths: MCPConfigPaths } {
  const paths = validateMCPConfigPaths(initialPaths);
  if (
    !isPathWithinRoot(initialPaths.configDir, paths.configDir)
    || !isPathWithinRoot(paths.configDir, initialPaths.configDir)
  ) {
    throw new MCPConfigWriteError('configuration path validation', paths.displayConfigFile);
  }

  const { configFile } = paths;
  const lockPath = `${configFile}.lock`;

  const owner: MCPConfigLockOwner = {
    pid: process.pid,
    token: crypto.randomBytes(16).toString('hex'),
    startedAt: new Date().toISOString(),
  };
  const deadline = Date.now() + MCP_CONFIG_LOCK_TIMEOUT_MS;
  const maxAttempts = Math.ceil(MCP_CONFIG_LOCK_TIMEOUT_MS / MCP_CONFIG_LOCK_RETRY_MS) + 1;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const release = tryCreateMCPConfigLock(configFile, lockPath, owner);
    if (release) return { release, paths };
    if (Date.now() >= deadline) break;
    Atomics.wait(MCP_CONFIG_LOCK_WAIT, 0, 0, MCP_CONFIG_LOCK_RETRY_MS);
  }

  throw new MCPConfigLockError(mcpConfigLockRecoveryMessage(
    configFile,
    lockPath,
    readMCPConfigLockOwner(lockPath)?.pid
  ));
}

function mutateMCPConfig<T>(
  repoRoot: string | undefined,
  mutate: (document: MCPConfigDocument) => { changed: boolean; result: T }
): T {
  const initialPaths = prepareMCPConfigPaths(repoRoot);
  const { release, paths } = acquireMCPConfigLock(initialPaths);
  try {
    const document = readMCPConfigDocument(repoRoot, paths.configDir);
    const mutation = mutate(document);
    if (mutation.changed) {
      saveMCPConfigsAtPath(document.servers, paths, document);
    }
    return mutation.result;
  } finally {
    release();
  }
}

/**
 * Add MCP server configuration
 */
export function addMCPServer(config: MCPServerConfig, repoRoot?: string): void {
  assertMCPServerConfig(config);
  mutateMCPConfig(repoRoot, document => {
    const existing = document.servers.findIndex(server => server.name === config.name);
    if (existing >= 0) {
      document.servers[existing] = config;
    } else {
      document.servers.push(config);
    }
    return { changed: true, result: undefined };
  });
}

/**
 * Remove MCP server configuration
 */
export function removeMCPServer(name: string, repoRoot?: string): boolean {
  return mutateMCPConfig(repoRoot, document => {
    const filtered = document.servers.filter(server => server.name !== name);
    if (filtered.length === document.servers.length) {
      return { changed: false, result: false };
    }
    document.servers = filtered;
    return { changed: true, result: true };
  });
}

/**
 * Execute MCP server command (stdio transport)
 */
export function executeMCPCommand(
  serverName: string,
  toolName: string,
  args: any,
  repoRoot?: string,
  options: MCPProcessOptions = {}
): Promise<any> {
  const request = {
    jsonrpc: MCP_JSONRPC_VERSION,
    id: MCP_JSONRPC_REQUEST_ID,
    method: `tools/${toolName}`,
    params: args
  };

  return runMCPJSONRPCRequest(
    serverName,
    toolName,
    request,
    repoRoot,
    interpretMCPExecLine,
    options
  );
}

/**
 * Generate CLI wrapper for MCP server
 *
 * This creates a skill file that wraps an MCP server tool as a CLI command.
 */
export function generateMCPSkillWrapper(
  serverName: string,
  toolName: string,
  skillId: string,
  category: string,
  repoRoot?: string
): string {
  assertRepresentableMCPIdentifier(serverName);
  assertRepresentableMCPIdentifier(toolName);

  const configs = loadMCPConfigs(repoRoot);
  const config = configs.find(c => c.name === serverName);

  if (!config) {
    throw new Error('MCP server not found.');
  }

  const cliCommand = [
    'augx',
    'mcp',
    'exec',
    serializeSkillCliArgument(serverName),
    serializeSkillCliArgument(toolName)
  ].join(' ');
  const metadata = {
    id: skillId,
    name: `${toolName} (MCP)`,
    version: '1.0.0',
    category,
    tags: ['mcp', serverName, toolName],
    tokenBudget: 1500,
    priority: 'medium',
    dependencies: [],
    cliCommand,
    mcpServer: serverName,
    autoLoad: false
  };

  const connectionDetails = config.transport === 'stdio'
    ? `- **Command**: ${markdownCodeSpan(JSON.stringify(config.command) ?? '""')}`
    : `- **Endpoint**: ${markdownCodeSpan(formatMCPHttpEndpoint(config.url))}`;

  let serializedMetadata: string;
  try {
    serializedMetadata = yaml.dump(metadata, {
      forceQuotes: true,
      noRefs: true,
      quotingType: '"',
      lineWidth: -1
    });
  } catch {
    throw new Error(MCP_WRAPPER_VALIDATION_FAILURE_MESSAGE);
  }

  const skillContent = `---\n${serializedMetadata.trimEnd()}\n---\n\n# ${markdownCodeSpan(toolName)} (MCP Tool)

## Purpose

This skill wraps the ${markdownCodeSpan(toolName)} tool from the ${markdownCodeSpan(serverName)} MCP server.

## Usage

Run this wrapper through the skill runner. It parses the generated command into literal arguments and does not invoke a shell.

For direct invocation, use \`augx mcp exec <server-name> <tool-name>\`.

Or inject into context: ${markdownCodeSpan(`augx skill inject ${skillId}`)}.

## MCP Server Configuration

- **Server**: ${markdownCodeSpan(serverName)}
- **Transport**: ${config.transport}
${connectionDetails}

## Notes

This is an auto-generated skill wrapper for an MCP server tool.
The actual tool execution is handled by the MCP integration layer.
`;

  validateGeneratedMCPWrapper(skillContent, metadata, serverName, toolName);
  return skillContent;
}

/**
 * Discover available MCP tools from a server
 *
 * Connects to the MCP server and retrieves the list of available tools.
 */
export async function discoverMCPTools(
  serverName: string,
  repoRoot?: string,
  options: MCPProcessOptions = {}
): Promise<MCPTool[]> {
  const request = {
    jsonrpc: MCP_JSONRPC_VERSION,
    id: MCP_JSONRPC_REQUEST_ID,
    method: 'tools/list',
    params: {}
  };

  return runMCPJSONRPCRequest(
    serverName,
    'tools/list',
    request,
    repoRoot,
    interpretMCPDiscoverLine,
    options,
    () => []
  );
}

/**
 * Check if mcporter is available
 */
export function isMCPorterAvailable(): boolean {
  try {
    const result = spawnCommandSync('npx', ['mcporter', '--version'], { stdio: 'ignore' });
    return !result.error && result.status === 0;
  } catch {
    return false;
  }
}

/**
 * Generate CLI using mcporter (if available)
 */
export async function generateCLIWithMCPorter(
  serverCommand: string,
  outputPath: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawnCommand('npx', [
      'mcporter',
      'generate-cli',
      '--command',
      serverCommand,
      '--bundle',
      outputPath
    ], {
      stdio: 'inherit'
    });

    child.on('error', (error: Error) => {
      reject(new Error(`Failed to run mcporter: ${error.message}`));
    });

    child.on('exit', (code: number) => {
      if (code !== 0) {
        reject(new Error(`mcporter exited with code ${code}`));
        return;
      }
      resolve();
    });
  });
}


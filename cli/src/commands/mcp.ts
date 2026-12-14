/**
 * MCP Commands
 * 
 * Commands for managing and using MCP server integrations.
 */

import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import {
  loadMCPConfigs,
  addMCPServer,
  removeMCPServer,
  executeMCPCommand,
  generateMCPSkillWrapper,
  discoverMCPTools,
  isMCPorterAvailable,
  generateCLIWithMCPorter,
  resolveMCPWrapperTarget,
  MCP_CONFIG_READ_FAILURE_MESSAGE,
  MCP_WRAPPER_ALREADY_EXISTS_MESSAGE,
  MCP_WRAPPER_SAVE_FAILURE_MESSAGE,
  MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE,
  UNSUPPORTED_MCP_TRANSPORT_MESSAGE,
  MCPServerConfig,
  hasLegacyMCPEnvironmentValues,
  isMCPEnvironmentReference,
  MCP_LEGACY_ENV_WARNING_MESSAGE
} from '../utils/mcp-integration';
import {
  MCP_HTTP_ENDPOINT_INVALID_MESSAGE,
  MCP_HTTP_PROCESS_OPTIONS_MESSAGE,
  formatMCPHttpEndpoint,
  parseMCPHttpEndpoint
} from '../utils/mcp-http';
import { parseSkillCliArguments } from '../utils/skill-system';

const MCP_ADD_UNTERMINATED_QUOTE_MESSAGE =
  'MCP server not added: arguments contain an unterminated quote.';
const MCP_ADD_INVALID_ENV_MESSAGE =
  'MCP server not added: --env must be a JSON object with string values.';
const MCP_ADD_INVALID_INHERIT_ENV_MESSAGE =
  'MCP server not added: --inherit-env must be a comma-separated list of valid environment variable names.';
const MCP_ADD_ENVIRONMENT_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const MCP_ADD_PLAINTEXT_ENV_MESSAGE =
  'MCP server not added: each --env value must be a full ${NAME} environment reference. Set the named variable in the parent process; use --allow-plaintext-env only when plaintext storage in .augment/mcp/servers.json is intentional.';
const MCP_ADD_PLAINTEXT_ENV_WARNING =
  'Warning: --allow-plaintext-env explicitly consents to storing literal MCP environment values as plaintext in shared .augment/mcp/servers.json, which may be committed. Safer option: use full ${NAME} references and set those variables in the parent process. Values are not displayed.';
const MCP_ADD_NOT_SAVED_MESSAGE =
  'MCP server was not saved; the existing configuration was retained.';
const MCP_EXEC_INVALID_ARGS_MESSAGE =
  'MCP tool arguments must be valid JSON.';

function formatError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function hasErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as NodeJS.ErrnoException).code === code
  );
}

function isMCPConfigLockFailure(error: unknown, message: string): boolean {
  const errorName = error instanceof Error ? error.name : '';
  return errorName === 'MCPConfigLockError'
    || message.startsWith('Timed out waiting for the MCP configuration lock')
    || message.startsWith('Could not create the MCP configuration lock')
    || message.startsWith('Could not prepare the MCP configuration lock')
    || (message.startsWith('MCP configuration at ') && message.includes('was saved, but'));
}

function isCommittedMCPConfigLockFailure(error: unknown): boolean {
  return typeof error === 'object'
    && error !== null
    && 'name' in error
    && (error as Error).name === 'MCPConfigLockError'
    && 'committed' in error
    && (error as { committed?: unknown }).committed === true;
}

function parseMCPAddArguments(value: string | undefined): string[] | undefined {
  if (value === undefined) {
    return undefined;
  }

  try {
    return parseSkillCliArguments(value);
  } catch {
    throw new Error(MCP_ADD_UNTERMINATED_QUOTE_MESSAGE);
  }
}

function isStringMap(value: unknown): value is Record<string, string> {
  return typeof value === 'object'
    && value !== null
    && !Array.isArray(value)
    && Object.getPrototypeOf(value) === Object.prototype
    && Object.values(value).every(entry => typeof entry === 'string');
}

function parseMCPAddEnvironment(
  value: string | undefined,
  allowPlaintext: boolean
): Record<string, string> | undefined {
  if (value === undefined) {
    return undefined;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    throw new Error(MCP_ADD_INVALID_ENV_MESSAGE);
  }

  if (!isStringMap(parsed)) {
    throw new Error(MCP_ADD_INVALID_ENV_MESSAGE);
  }

  if (!allowPlaintext && Object.values(parsed).some(environmentValue => !isMCPEnvironmentReference(environmentValue))) {
    throw new Error(MCP_ADD_PLAINTEXT_ENV_MESSAGE);
  }

  return parsed;
}

function parseMCPAddInheritedEnvironment(value: string | undefined): string[] | undefined {
  if (value === undefined) {
    return undefined;
  }

  const names = value.split(',').map(name => name.trim());
  if (names.some(name => !MCP_ADD_ENVIRONMENT_NAME_PATTERN.test(name))) {
    throw new Error(MCP_ADD_INVALID_INHERIT_ENV_MESSAGE);
  }

  return [...new Set(names)];
}

function safeMCPAddFailure(error: unknown): string {
  const message = formatError(error);

  if (message.startsWith(MCP_CONFIG_READ_FAILURE_MESSAGE)) {
    return `${message} ${MCP_ADD_NOT_SAVED_MESSAGE}`;
  }
  if (message.startsWith('MCP configuration could not be saved during ')) {
    return `${message} ${MCP_ADD_NOT_SAVED_MESSAGE}`;
  }
  if (isMCPConfigLockFailure(error, message)) {
    return isCommittedMCPConfigLockFailure(error) ? message : `${message} ${MCP_ADD_NOT_SAVED_MESSAGE}`;
  }

  if (message === UNSUPPORTED_MCP_TRANSPORT_MESSAGE) {
    return message;
  }

  const knownWriteFailure = [
    'configuration validation',
    'configuration serialization',
    'configuration directory creation',
    'destination metadata read',
    'temporary file write',
    'atomic rename'
  ].some(stage => message === `MCP configuration could not be saved during ${stage}; no changes were saved.`);

  if (knownWriteFailure) {
    return `${message} ${MCP_ADD_NOT_SAVED_MESSAGE}`;
  }

  return MCP_ADD_NOT_SAVED_MESSAGE;
}

function safeMCPRemoveFailure(error: unknown): string {
  const message = formatError(error);

  if (
    message.startsWith(MCP_CONFIG_READ_FAILURE_MESSAGE)
    || message.startsWith('MCP configuration could not be saved during ')
  ) {
    return `${message} MCP server was not removed; the existing configuration was retained.`;
  }
  if (isMCPConfigLockFailure(error, message)) {
    return isCommittedMCPConfigLockFailure(error)
      ? message
      : `${message} MCP server was not removed; the existing configuration was retained.`;
  }
  return 'MCP server could not be removed safely; the existing configuration was retained.';
}

function safeMCPWrapperError(error: unknown): string {
  const message = error instanceof Error ? error.message : '';

  if (
    message === MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE ||
    message === MCP_WRAPPER_ALREADY_EXISTS_MESSAGE ||
    message === MCP_WRAPPER_SAVE_FAILURE_MESSAGE ||
    message === MCP_CONFIG_READ_FAILURE_MESSAGE ||
    message === 'MCP server not found.'
  ) {
    return message;
  }

  if (message.startsWith('Invalid MCP wrapper')) {
    return 'Invalid MCP wrapper target.';
  }

  return MCP_WRAPPER_SAVE_FAILURE_MESSAGE;
}

function cleanupMCPWrapperTemporaryFiles(tempFile: string | undefined, tempDirectory: string | undefined): void {
  if (tempFile) {
    try {
      fs.unlinkSync(tempFile);
    } catch {
      // Cleanup is best effort and only targets the unique temporary file.
    }
  }

  if (tempDirectory) {
    try {
      fs.rmdirSync(tempDirectory);
    } catch {
      // Do not recursively remove anything from a user-controlled directory.
    }
  }
}

function writeMCPWrapperWithoutOverwrite(
  outputPath: string,
  skillsDir: string,
  content: string
): void {
  if (fs.existsSync(outputPath)) {
    throw new Error(MCP_WRAPPER_ALREADY_EXISTS_MESSAGE);
  }

  let tempDirectory: string | undefined;
  let tempFile: string | undefined;
  let stage: 'prepare' | 'commit' = 'prepare';

  try {
    fs.mkdirSync(skillsDir, { recursive: true });
    tempDirectory = fs.mkdtempSync(path.join(skillsDir, '.augx-mcp-wrapper-'));
    tempFile = path.join(tempDirectory, 'wrapper.md');
    fs.writeFileSync(tempFile, content, 'utf-8');
    stage = 'commit';
    // A hard link publishes the complete validated file and fails if a target appeared meanwhile.
    fs.linkSync(tempFile, outputPath);
  } catch (error) {
    cleanupMCPWrapperTemporaryFiles(tempFile, tempDirectory);

    if (stage === 'commit' && hasErrorCode(error, 'EEXIST')) {
      throw new Error(MCP_WRAPPER_ALREADY_EXISTS_MESSAGE);
    }

    throw new Error(MCP_WRAPPER_SAVE_FAILURE_MESSAGE);
  }

  cleanupMCPWrapperTemporaryFiles(tempFile, tempDirectory);
}

/**
 * List all configured MCP servers
 */
export async function mcpListCommand(options: { json?: boolean } = {}): Promise<void> {
  try {
    const configs = loadMCPConfigs();
    if (configs.some(hasLegacyMCPEnvironmentValues)) {
      console.error(chalk.yellow(MCP_LEGACY_ENV_WARNING_MESSAGE));
    }

    if (configs.length === 0) {
      console.log(chalk.yellow('No MCP servers configured'));
      console.log(chalk.gray('\nAdd a server with: augx mcp add <name> [command]'));
      return;
    }

    if (options.json) {
      const summaries = configs.map((config) => config.transport === 'http'
        ? { name: config.name, transport: config.transport, url: formatMCPHttpEndpoint(config.url) }
        : { name: config.name, transport: config.transport });
      console.log(JSON.stringify(summaries, null, 2));
      return;
    }

    console.log(chalk.blue('\n🔌 Configured MCP Servers\n'));
    console.log(chalk.gray('─'.repeat(50)));

    for (const config of configs) {
      console.log(chalk.green(`  ${config.name}`));
      console.log(chalk.gray(`    Transport: ${config.transport}`));
      if (config.transport === 'http') {
        console.log(chalk.gray(`    Endpoint: ${formatMCPHttpEndpoint(config.url)}`));
      } else {
        console.log(chalk.gray('    Process: configured'));
      }
    }

    console.log(chalk.gray('\n' + '─'.repeat(50)));
    console.log(chalk.blue(`Total: ${configs.length} servers\n`));
  } catch (error) {
    console.error(chalk.red(`Error listing MCP servers: ${formatError(error)}`));
    process.exit(1);
  }
}

/**
 * Add MCP server configuration
 */
export async function mcpAddCommand(
  name: string,
  command?: string,
  options: {
    args?: string;
    transport?: string;
    env?: string;
    inheritEnv?: string;
    allowPlaintextEnv?: boolean;
    url?: string;
  } = {}
): Promise<void> {
  try {
    const transport = options.transport ?? 'stdio';
    let config: MCPServerConfig;

    if (transport === 'http') {
      if (
        command !== undefined
        || options.args !== undefined
        || options.env !== undefined
        || options.inheritEnv !== undefined
      ) {
        throw new Error(MCP_HTTP_PROCESS_OPTIONS_MESSAGE);
      }
      if (!options.url) {
        throw new Error(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);
      }
      const endpoint = parseMCPHttpEndpoint(options.url);
      config = { name, transport: 'http', url: endpoint.toString() };
    } else if (transport === 'stdio') {
      if (!command || command.trim().length === 0) {
        throw new Error('stdio transport requires a non-empty process command.');
      }
      if (options.url !== undefined) {
        throw new Error('The --url option requires --transport http.');
      }
      const inheritEnv = parseMCPAddInheritedEnvironment(options.inheritEnv);
      config = {
        name,
        command,
        transport: 'stdio',
        args: parseMCPAddArguments(options.args),
        env: parseMCPAddEnvironment(options.env, options.allowPlaintextEnv === true),
        ...(inheritEnv === undefined ? {} : { inheritEnv }),
      };
    } else {
      throw new Error(UNSUPPORTED_MCP_TRANSPORT_MESSAGE);
    }

    if (options.allowPlaintextEnv && config.transport === 'stdio' && hasLegacyMCPEnvironmentValues(config)) {
      console.error(chalk.yellow(MCP_ADD_PLAINTEXT_ENV_WARNING));
    }

    addMCPServer(config);

    console.log(chalk.green(`✓ Added MCP server: ${name}`));
    console.log(chalk.gray(`  Transport: ${config.transport}`));
    if (config.transport === 'http') {
      console.log(chalk.gray(`  Endpoint: ${formatMCPHttpEndpoint(config.url)}`));
    }
  } catch (error) {
    const message = formatError(error);
    if (
      message === MCP_ADD_UNTERMINATED_QUOTE_MESSAGE
      || message === MCP_ADD_INVALID_ENV_MESSAGE
      || message === MCP_ADD_INVALID_INHERIT_ENV_MESSAGE
      || message === MCP_ADD_PLAINTEXT_ENV_MESSAGE
      || message === MCP_HTTP_ENDPOINT_INVALID_MESSAGE
      || message === MCP_HTTP_PROCESS_OPTIONS_MESSAGE
      || message === 'stdio transport requires a non-empty process command.'
      || message === 'The --url option requires --transport http.'
      || message === UNSUPPORTED_MCP_TRANSPORT_MESSAGE
    ) {
      console.error(chalk.red(message));
    } else {
      console.error(chalk.red(`Error adding MCP server: ${safeMCPAddFailure(error)}`));
    }
    process.exit(1);
  }
}

/**
 * Remove MCP server configuration
 */
export async function mcpRemoveCommand(name: string): Promise<void> {
  try {
    const removed = removeMCPServer(name);

    if (!removed) {
      console.error(chalk.red(`MCP server not found: ${name}`));
      process.exit(1);
    }

    console.log(chalk.green(`✓ Removed MCP server: ${name}`));
  } catch (error) {
    console.error(chalk.red(`Error removing MCP server: ${safeMCPRemoveFailure(error)}`));
    process.exit(1);
  }
}

/**
 * Execute MCP tool
 */
export async function mcpExecCommand(
  serverName: string,
  toolName: string,
  options: {
    args?: string;
    json?: boolean;
  } = {}
): Promise<void> {
  try {
    let args: unknown = {};
    if (options.args) {
      try {
        args = JSON.parse(options.args);
      } catch {
        throw new Error(MCP_EXEC_INVALID_ARGS_MESSAGE);
      }
    }

    if (!options.json) {
      console.log(chalk.blue(`Executing MCP tool: ${serverName}/${toolName}`));
    }

    const result = await executeMCPCommand(serverName, toolName, args);

    if (options.json) {
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.log(chalk.green('\n✓ Result:'));
      console.log(JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.error(chalk.red(`Error executing MCP tool: ${formatError(error)}`));
    process.exit(1);
  }
}

/**
 * Generate skill wrapper for MCP tool
 */
export async function mcpWrapCommand(
  serverName: string,
  toolName: string,
  skillId: string,
  options: {
    category?: string;
  } = {}
): Promise<void> {
  try {
    const category = options.category ?? 'integration';
    const wrapperTarget = resolveMCPWrapperTarget(category, skillId, process.cwd());
    const skillContent = generateMCPSkillWrapper(
      serverName,
      toolName,
      wrapperTarget.skillId,
      wrapperTarget.category
    );

    writeMCPWrapperWithoutOverwrite(
      wrapperTarget.outputPath,
      wrapperTarget.skillsDir,
      skillContent
    );

    console.log(chalk.green(`✓ Generated skill wrapper: ${wrapperTarget.skillId}`));
    console.log(chalk.gray(`  Server: ${serverName}`));
    console.log(chalk.gray(`  Tool: ${toolName}`));
    console.log(chalk.gray(`  Category: ${wrapperTarget.category}`));
    console.log(chalk.gray(`  Output: ${wrapperTarget.outputPath}`));
  } catch (error) {
    console.error(chalk.red(`Error generating skill wrapper: ${safeMCPWrapperError(error)}`));
    process.exit(1);
  }
}

/**
 * Discover tools from MCP server
 */
export async function mcpDiscoverCommand(
  serverName: string,
  options: { json?: boolean } = {}
): Promise<void> {
  try {
    if (!options.json) {
      console.log(chalk.blue(`Discovering tools from MCP server: ${serverName}...`));
    }

    const tools = await discoverMCPTools(serverName);

    if (options.json) {
      console.log(JSON.stringify(tools, null, 2));
      return;
    }

    if (tools.length === 0) {
      console.log(chalk.yellow('\nNo tools discovered'));
      return;
    }

    console.log(chalk.blue(`\n🔍 Discovered Tools from ${serverName}\n`));
    console.log(chalk.gray('─'.repeat(50)));

    for (const tool of tools) {
      console.log(chalk.green(`  ${tool.name}`));
      console.log(chalk.gray(`    ${tool.description}`));
    }

    console.log(chalk.gray('\n' + '─'.repeat(50)));
    console.log(chalk.blue(`Total: ${tools.length} tools\n`));
  } catch (error) {
    console.error(chalk.red(`Error discovering tools: ${formatError(error)}`));
    process.exit(1);
  }
}

/**
 * Generate CLI using mcporter
 */
export async function mcpGenerateCLICommand(
  serverCommand: string,
  outputPath: string
): Promise<void> {
  try {
    if (!isMCPorterAvailable()) {
      console.error(chalk.red('mcporter is not available'));
      console.log(chalk.yellow('\nInstall mcporter with: npm install -g mcporter'));
      process.exit(1);
    }

    console.log(chalk.blue(`Generating CLI with mcporter...`));
    console.log(chalk.gray(`  Server: ${serverCommand}`));
    console.log(chalk.gray(`  Output: ${outputPath}\n`));

    await generateCLIWithMCPorter(serverCommand, outputPath);

    console.log(chalk.green(`\n✓ CLI generated successfully`));
    console.log(chalk.gray(`  Output: ${outputPath}`));
  } catch (error) {
    console.error(chalk.red(`Error generating CLI: ${formatError(error)}`));
    process.exit(1);
  }
}


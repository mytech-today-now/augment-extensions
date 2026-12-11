/**
 * Command Help Extraction Utility
 * 
 * Automatically extracts and formats command-line help documentation from workflow tools.
 */

import * as fs from 'fs';
import * as path from 'path';
import { createHash } from 'crypto';
import {
  captureCommand,
  CommandCaptureError,
  DEFAULT_CAPTURE_MAX_OUTPUT_BYTES
} from './process';

/**
 * Tool configuration
 */
export interface Tool {
  name: string;        // Display name (e.g., "Beads")
  command: string;     // CLI command (e.g., "bd")
  directory: string;   // Detection directory (e.g., ".beads")
  helpFlag?: string;   // Help flag (default: "--help")
}

/**
 * Help extraction result
 */
export interface HelpNode {
  command: string;
  help: string;
  children: HelpNode[];
}

/**
 * Default tools to extract help from
 */
const DEFAULT_TOOLS: Tool[] = [
  { name: 'Beads', command: 'bd', directory: '.beads' },
  { name: 'OpenSpec', command: 'openspec', directory: 'openspec' },
  { name: 'Augx', command: 'augx', directory: '.augment' }
];

const GENERATED_HELP_MARKER = '<!-- augx-generated:command-help sha256:';

function renderOwnedCommandHelp(markdown: string): string {
  const body = markdown.replace(/\r\n?/g, '\n');
  const hash = createHash('sha256').update(body, 'utf8').digest('hex');
  return `${GENERATED_HELP_MARKER}${hash} -->\n${body}`;
}

function hasIntactCommandHelpMarker(content: string): boolean {
  const normalized = content.replace(/\r\n?/g, '\n');
  const match = normalized.match(/^<!-- augx-generated:command-help sha256:([0-9a-f]{64}) -->\n/);
  if (!match) return false;

  const body = normalized.slice(match[0].length);
  const actualHash = createHash('sha256').update(body, 'utf8').digest('hex');
  return actualHash === match[1];
}

/**
 * Subcommand detection patterns
 */
const SUBCOMMAND_PATTERNS = [
  /Commands?:\s*\n((?:\s+\w+.*\n)+)/g,           // "Commands:" / "Additional Commands:" sections (Cobra)
  /Available commands?:\s*\n((?:\s+\w+.*\n)+)/g, // "Available commands:" section
  /Usage:.*\{(\w+(?:\|\w+)*)\}/,                 // Usage: cmd {subcmd1|subcmd2}
];

/**
 * Detect available tools in the repository
 */
export function detectTools(repoRoot: string, tools: Tool[] = DEFAULT_TOOLS): Tool[] {
  const availableTools: Tool[] = [];
  
  for (const tool of tools) {
    const toolPath = path.join(repoRoot, tool.directory);
    if (fs.existsSync(toolPath)) {
      availableTools.push(tool);
    }
  }
  
  return availableTools;
}

/**
 * Execute help command and capture output.
 * Tries the primary help flag first, then falls back to alternative strategies.
 */
export async function executeHelp(
  command: string,
  helpFlag: string = '--help',
  timeout: number = 5000,
  maxOutputBytes: number = DEFAULT_CAPTURE_MAX_OUTPUT_BYTES
): Promise<string> {
  const commandParts = tokenizeCommand(command);
  if (commandParts.length === 0) {
    throw new Error('The command must include an executable');
  }

  // Strategy 1: `command --help`
  const executable = commandParts[0];
  const commandArgs = commandParts.slice(1);
  let failedProbe: CommandCaptureError | undefined;
  const tryProbe = async (args: string[]): Promise<string | null> => {
    try {
      return await tryExec(executable, args, timeout, maxOutputBytes);
    } catch (error: unknown) {
      if (
        error instanceof CommandCaptureError &&
        (error.stage === 'exit' || error.stage === 'empty-output')
      ) {
        failedProbe = error;
        return null;
      }
      throw error;
    }
  };

  const result = await tryProbe([...commandArgs, helpFlag]);
  if (result !== null) return result;

  // Strategy 2: For Cobra-style CLIs, try `<root> help <subcommand...>`
  // e.g., "bd blocked --help" → "bd help blocked"
  if (commandArgs.length > 0) {
    const fallback = await tryProbe(['help', ...commandArgs]);
    if (fallback !== null) return fallback;
  }

  if (failedProbe) throw failedProbe;
  throw new CommandCaptureError('spawn', executable);
}

/**
 * Try executing a command and return its output, or null when it cannot be launched.
 * Nonzero, signaled, empty, timed out, and over-limit probes remain failures.
 */
async function tryExec(
  command: string,
  args: string[],
  timeout: number,
  maxOutputBytes: number
): Promise<string | null> {
  try {
    const { stdout, stderr, status, signal } = await captureCommand(command, args, { timeout, maxOutputBytes });

    // None of the supported help tools has a declared nonzero-exit exception.
    if (status !== 0 || signal !== null) {
      throw new CommandCaptureError('exit', command, undefined, { status, signal });
    }

    const output = stdout || stderr || '';
    if (!output.trim()) {
      throw new CommandCaptureError('empty-output', command);
    }

    return output;
  } catch (error) {
    if (error instanceof CommandCaptureError && error.stage === 'spawn') return null;
    throw error;
  }
}

function tokenizeCommand(command: string): string[] {
  const tokens: string[] = [];
  let token = '';
  let quote: '"' | "'" | null = null;

  for (let index = 0; index < command.length; index++) {
    const character = command[index];

    if (quote) {
      if (character === quote) {
        quote = null;
      } else if (character === '\\' && (command[index + 1] === quote || command[index + 1] === '\\')) {
        token += command[++index];
      } else {
        token += character;
      }
      continue;
    }

    if (character === '"' || character === "'") {
      quote = character;
    } else if (/\s/.test(character)) {
      if (token) {
        tokens.push(token);
        token = '';
      }
    } else {
      token += character;
    }
  }

  if (quote) throw new Error('The command contains an unmatched quote');
  if (token) tokens.push(token);
  return tokens;
}

/**
 * Detect subcommands from help text
 */
export function detectSubcommands(helpText: string): string[] {
  const subcommands: Set<string> = new Set();

  // Try each pattern (some are global to match multiple sections)
  for (const pattern of SUBCOMMAND_PATTERNS) {
    // Reset lastIndex for global regexes
    pattern.lastIndex = 0;

    if (pattern.global) {
      let match;
      while ((match = pattern.exec(helpText)) !== null) {
        const commands = extractCommandNames(match[1]);
        commands.forEach(cmd => subcommands.add(cmd));
      }
    } else {
      const match = helpText.match(pattern);
      if (match) {
        const commands = extractCommandNames(match[1]);
        commands.forEach(cmd => subcommands.add(cmd));
      }
    }
  }

  // Filter out noise: "Flags", "Use", section headers that aren't commands
  const filtered = Array.from(subcommands).filter(cmd =>
    cmd !== 'Flags' && cmd !== 'Use' && cmd !== 'Global'
  );

  return filtered.sort();
}

/**
 * Extract command names from matched text
 */
function extractCommandNames(text: string): string[] {
  if (text.includes('|') && !text.includes('\n')) {
    return text
      .split('|')
      .map(command => command.trim())
      .filter(Boolean);
  }

  const lines = text.split('\n');
  const commands: string[] = [];
  
  for (const line of lines) {
    const match = line.match(/^\s+(\w+)/);
    if (match) {
      commands.push(match[1]);
    }
  }
  
  return commands;
}

/**
 * Tracks failures during recursive help extraction so they can be
 * summarised once instead of printed line-by-line.
 */
const extractionFailures: string[] = [];

/**
 * Reset the failure tracker (useful between tools or test runs).
 */
export function resetExtractionFailures(): void {
  extractionFailures.length = 0;
}

/**
 * Return a copy of the recorded failures.
 */
export function getExtractionFailures(): string[] {
  return [...extractionFailures];
}

/**
 * Recursively extract help for command and subcommands
 */
export async function extractHelpRecursive(
  command: string,
  subcommand: string[] = [],
  depth: number = 0,
  maxDepth: number = 3,
  helpFlag: string = '--help',
  maxOutputBytes: number = DEFAULT_CAPTURE_MAX_OUTPUT_BYTES
): Promise<HelpNode> {
  // Prevent infinite recursion
  if (depth >= maxDepth) {
    return { command, help: '', children: [] };
  }

  // Build full command
  const fullCommand = [command, ...subcommand].join(' ');

  try {
    // Extract help for this command
    const help = await executeHelp(fullCommand, helpFlag, 5000, maxOutputBytes);

    // Detect subcommands
    const subcommands = detectSubcommands(help);

    // Recursively extract help for each subcommand (in parallel)
    const children = await Promise.all(
      subcommands.map(sub =>
        extractHelpRecursive(command, [...subcommand, sub], depth + 1, maxDepth, helpFlag, maxOutputBytes)
      )
    );

    return {
      command: fullCommand,
      help,
      children
    };
  } catch (error: any) {
    if (error instanceof CommandCaptureError && error.stage !== 'spawn') {
      throw error;
    }

    // Top-level command failures are critical - warn immediately
    if (depth === 0) {
      console.warn(`⚠️  Failed to extract help for "${fullCommand}": ${error.message}`);
    } else {
      // Subcommand failures are non-critical - record for summary
      extractionFailures.push(fullCommand);
    }
    return { command: fullCommand, help: '', children: [] };
  }
}

/**
 * Extract help for all detected tools
 */
export async function extractAllHelp(
  repoRoot: string,
  configuredTools: Tool[] = DEFAULT_TOOLS,
  maxOutputBytes: number = DEFAULT_CAPTURE_MAX_OUTPUT_BYTES
): Promise<Map<Tool, HelpNode>> {
  const tools = detectTools(repoRoot, configuredTools);
  const helpMap = new Map<Tool, HelpNode>();

  for (const tool of tools) {
    // Reset failure tracker per tool
    resetExtractionFailures();

    try {
      console.log(`📖 Extracting help for ${tool.name}...`);
      const helpNode = await extractHelpRecursive(tool.command, [], 0, 3, tool.helpFlag, maxOutputBytes);
      helpMap.set(tool, helpNode);
    } catch (error: any) {
      if (error instanceof CommandCaptureError && error.stage !== 'spawn') {
        throw error;
      }

      if (error.code === 'ENOENT') {
        console.warn(`⚠️  ${tool.name} command not found - skipping`);
      } else if (error.code === 'ETIMEDOUT') {
        console.error(`❌ ${tool.name} help extraction timed out`);
      } else {
        console.error(`❌ Failed to extract ${tool.name} help: ${error.message}`);
      }
    }

    // Print a single summary for any subcommand failures
    const failures = getExtractionFailures();
    if (failures.length > 0) {
      console.warn(`⚠️  ${tool.name}: ${failures.length} subcommand(s) did not respond to --help (skipped)`);
    }
  }

  return helpMap;
}

/**
 * Generate Markdown output from help nodes
 */
export function generateMarkdown(helpMap: Map<Tool, HelpNode>): string {
  const timestamp = new Date().toISOString();
  const toolNames = Array.from(helpMap.keys()).map(t => t.name).sort().join(', ');

  let markdown = `# Command Help Reference\n\n`;
  markdown += `Auto-generated command-line help for Augment workflow tools.\n\n`;
  markdown += `**Generated**: ${timestamp}\n`;
  markdown += `**Tools**: ${toolNames}\n`;
  markdown += `**Version**: 1.0.0\n\n`;
  markdown += `---\n\n`;

  // Sort tools alphabetically
  const sortedTools = Array.from(helpMap.entries()).sort((a, b) =>
    a[0].name.localeCompare(b[0].name)
  );

  for (const [tool, helpNode] of sortedTools) {
    markdown += `## ${tool.name} Commands (${tool.command})\n\n`;
    markdown += formatHelpNode(helpNode);
    markdown += `---\n\n`;
  }

  return markdown;
}

/**
 * Format a help node and its children as Markdown
 */
function formatHelpNode(node: HelpNode, level: number = 3): string {
  let markdown = '';

  if (node.help) {
    const heading = '#'.repeat(level);
    markdown += `${heading} ${node.command} --help\n\n`;
    markdown += '```\n';
    markdown += node.help;
    markdown += '\n```\n\n';
  }

  // Format children
  for (const child of node.children) {
    markdown += formatHelpNode(child, level + 1);
  }

  return markdown;
}

/**
 * Main extraction function
 */
export async function extractCommandHelp(
  repoRoot: string,
  outputPath?: string,
  tools: Tool[] = DEFAULT_TOOLS,
  maxOutputBytes: number = DEFAULT_CAPTURE_MAX_OUTPUT_BYTES
): Promise<string> {
  console.log('🚀 Starting command help extraction...\n');

  // Extract help from all tools
  const helpMap = await extractAllHelp(repoRoot, tools, maxOutputBytes);

  if (helpMap.size === 0) {
    console.warn('⚠️  No tools detected. Skipping help extraction.');
    return '';
  }

  // Generate Markdown
  console.log('\n📝 Generating Markdown output...');
  const markdown = generateMarkdown(helpMap);
  const ownedMarkdown = renderOwnedCommandHelp(markdown);

  // Write to file if output path provided
  if (outputPath) {
    const fullPath = path.join(repoRoot, outputPath);
    const dir = path.dirname(fullPath);

    if (fs.existsSync(fullPath)) {
      const existing = fs.readFileSync(fullPath, 'utf8');
      if (!hasIntactCommandHelpMarker(existing)) {
        throw new Error(
          'Existing command help has no intact Augx ownership marker; the file was preserved. Move it or restore its generated contents before rerunning `augx init`.'
        );
      }
    }

    // Ensure directory exists
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(fullPath, ownedMarkdown, 'utf8');
    console.log(`✅ Command help reference generated: ${outputPath}`);
  }

  return ownedMarkdown;
}


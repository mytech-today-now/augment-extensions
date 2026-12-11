import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import {
  installCharacterCountRule,
  installEmDashRule,
  installAsciiOnlyCodeRule,
  installUtf8NonCodeRule,
  installNoEmojiRule,
  InstallRulesResult
} from '../utils/install-rules';
import { detectTools, extractCommandHelp } from '../utils/extractCommandHelp';
import { getInteractivePrompt, type InteractivePrompt } from '../utils/interactive-prompt';
import { runJevInitOnboarding } from '../utils/init-jev';
import { initializeOpenSpecProject } from '../utils/init-integrations';
import { CommandCaptureError } from '../utils/process';
import { writeExtensionsConfigContentsAtomically } from '../utils/extensions-config';

interface InitOptions {
  fromSubmodule?: boolean;
  yes?: boolean;
  integration?: string[];
  // Commander maps `--no-optional-rules` to `optionalRules: false`;
  // when the flag is omitted the value is `true` (default).
  optionalRules?: boolean;
}

interface OptionalRuleSpec {
  key: string;
  promptMessage: string;
  defaultAnswer: boolean;
  install: (opts: { targetDir: string; skipIfExists: boolean; verbose: boolean }) => Promise<InstallRulesResult>;
  successLabel: string;
  ruleFilename: string;
}

const INIT_PROMPT_UNAVAILABLE_MESSAGE =
  'Interactive prompts are unavailable in this terminal. Re-run `augx init` from an interactive TTY.';

export type InitIntegration = 'beads' | 'openspec';

export function parseInitIntegration(args: string[] | undefined): InitIntegration | null {
  if (!args || args.length === 0) return null;

  const normalized = args.join(' ').trim().toLowerCase().replace(/\s+/g, ' ');
  if (normalized === 'beads') return 'beads';
  if (normalized === 'openspec' || normalized === 'open spec') return 'openspec';
  return null;
}

const OPTIONAL_RULES: OptionalRuleSpec[] = [
  {
    key: 'asciiOnlyCode',
    promptMessage: 'Add a rule that forces the AI to use ASCII (not UTF-8) when generating code?',
    defaultAnswer: true,
    install: installAsciiOnlyCodeRule,
    successLabel: 'ASCII-only-in-code',
    ruleFilename: 'ascii-only-code.md'
  },
  {
    key: 'utf8NonCode',
    promptMessage: 'Add a rule that explicitly allows UTF-8 in non-code content (prose, docs, etc.)?',
    defaultAnswer: true,
    install: installUtf8NonCodeRule,
    successLabel: 'UTF-8-in-non-code-allowed',
    ruleFilename: 'utf8-non-code-allowed.md'
  },
  {
    key: 'noEmoji',
    promptMessage: 'Add a rule that tells the AI to avoid emoji in generated content?',
    defaultAnswer: true,
    install: installNoEmojiRule,
    successLabel: 'no-emoji',
    ruleFilename: 'no-emoji.md'
  }
];

async function maybeInstallOptionalRules(
  options: InitOptions,
  promptApi: InteractivePrompt | null
): Promise<void> {
  if (options.optionalRules === false) {
    console.log(chalk.gray('\nSkipping optional rule prompts (--no-optional-rules).'));
    return;
  }

  // Build answers either from --yes (accept all defaults) or interactive prompts.
  let answers: Record<string, boolean>;
  if (options.yes) {
    answers = OPTIONAL_RULES.reduce<Record<string, boolean>>((acc, rule) => {
      acc[rule.key] = true;
      return acc;
    }, {});
    console.log(chalk.gray('\nAccepting all optional rule prompts (--yes).'));
  } else {
    if (!promptApi) {
      console.log(chalk.yellow(INIT_PROMPT_UNAVAILABLE_MESSAGE));
      return;
    }

    console.log(chalk.bold.blue('\nOptional rules\n'));
    answers = await promptApi.prompt(
      OPTIONAL_RULES.map(rule => ({
        type: 'confirm',
        name: rule.key,
        message: rule.promptMessage,
        default: rule.defaultAnswer
      }))
    );
  }

  for (const rule of OPTIONAL_RULES) {
    if (!answers[rule.key]) {
      console.log(chalk.gray(`- Skipped ${rule.successLabel} rule.`));
      continue;
    }
    console.log(chalk.blue(`\nInstalling ${rule.successLabel} rule...`));
    const result = await rule.install({
      targetDir: process.cwd(),
      skipIfExists: true,
      verbose: true
    });
    if (!result.success) {
      console.log(chalk.yellow(`Warning: Could not install ${rule.successLabel} rule: ${result.error}`));
      console.log(chalk.gray(`You can manually copy the rule from .augment/rules/${rule.ruleFilename}`));
    }
  }
}

function initializeBeadsFiles(targetDir: string): void {
  const beadsDir = path.join(targetDir, '.beads');
  const beadsIssuesPath = path.join(beadsDir, 'issues.jsonl');
  const beadsConfigPath = path.join(beadsDir, 'config.json');
  const scriptsDir = path.join(targetDir, 'scripts');
  const completedPath = path.join(scriptsDir, 'completed.jsonl');

  if (!fs.existsSync(beadsDir)) {
    fs.mkdirSync(beadsDir, { recursive: true });
    console.log(chalk.green('✓ Created .beads directory'));
  }

  if (!fs.existsSync(beadsIssuesPath)) {
    fs.writeFileSync(beadsIssuesPath, '', 'utf-8');
    console.log(chalk.green('✓ Created .beads/issues.jsonl'));
  }

  if (!fs.existsSync(beadsConfigPath)) {
    const beadsConfig = {
      version: '1.0.0',
      project: path.basename(targetDir),
      created: new Date().toISOString()
    };
    fs.writeFileSync(beadsConfigPath, JSON.stringify(beadsConfig, null, 2), 'utf-8');
    console.log(chalk.green('✓ Created .beads/config.json'));
  }

  if (!fs.existsSync(scriptsDir)) {
    fs.mkdirSync(scriptsDir, { recursive: true });
    console.log(chalk.green('✓ Created scripts directory'));
  }

  if (!fs.existsSync(completedPath)) {
    fs.writeFileSync(completedPath, '', 'utf-8');
    console.log(chalk.green('✓ Created scripts/completed.jsonl'));
  }
}

async function initIntegration(integration: InitIntegration, targetDir: string): Promise<void> {
  if (integration === 'beads') {
    console.log(chalk.bold.blue('\n📋 Initializing Beads integration\n'));
    initializeBeadsFiles(targetDir);
    console.log(chalk.green('✓ Beads initialization complete. Existing files were preserved.'));
    console.log(chalk.gray('Next steps:'));
    console.log(chalk.cyan('  • Create tasks: bd create "Task title" -p 1'));
    console.log(chalk.cyan('  • List tasks: bd list'));
    console.log(chalk.cyan('  • Close tasks: bd close <task-id>'));
    console.log(chalk.cyan('  • View completed: augx show completed\n'));
    return;
  }

  const openspecDir = path.join(targetDir, 'openspec');
  if (fs.existsSync(openspecDir)) {
    if (!fs.statSync(openspecDir).isDirectory()) {
      throw new Error(
        'The openspec path exists but is not a directory. Preserve or rename it, then rerun `augx init openspec`.'
      );
    }

    const requiredMarkers: Array<{ path: string; kind: 'file' | 'directory' }> = [
      { path: 'config.yaml', kind: 'file' },
      { path: 'specs', kind: 'directory' },
      { path: 'changes', kind: 'directory' }
    ];
    const missingMarkers: string[] = [];
    const conflictingMarkers: string[] = [];

    for (const marker of requiredMarkers) {
      const markerPath = path.join(openspecDir, marker.path);
      const displayPath = `openspec/${marker.path}${marker.kind === 'directory' ? '/' : ''}`;
      if (!fs.existsSync(markerPath)) {
        missingMarkers.push(displayPath);
        continue;
      }

      const markerStats = fs.statSync(markerPath);
      if (marker.kind === 'file' ? !markerStats.isFile() : !markerStats.isDirectory()) {
        conflictingMarkers.push(`${displayPath} must be a ${marker.kind}`);
      }
    }

    const configPath = path.join(openspecDir, 'config.yaml');
    if (fs.existsSync(configPath) && fs.statSync(configPath).isFile()) {
      const configContents = fs.readFileSync(configPath, 'utf8');
      const schemaMatch = configContents.match(/^\s*schema\s*:\s*(?:'([^']*)'|"([^"]*)"|([^\s#]+))/m);
      const schemaValue = schemaMatch?.[1] ?? schemaMatch?.[2] ?? schemaMatch?.[3] ?? '';
      if (schemaValue.trim().length === 0) {
        conflictingMarkers.push('openspec/config.yaml must declare a schema');
      }
    }

    if (missingMarkers.length > 0 || conflictingMarkers.length > 0) {
      const problems = [...missingMarkers, ...conflictingMarkers].join(', ');
      throw new Error(
        `OpenSpec setup at openspec/ is incomplete: ${problems}. Existing content was preserved. ` +
        'Back up or rename openspec/, then rerun `augx init openspec` to create the standard structure; ' +
        'merge any files you need from the backup.'
      );
    }

    console.log(chalk.gray('OpenSpec is already present. Existing OpenSpec files were preserved.'));
    console.log(chalk.gray('OpenSpec project guidance is in openspec/. Run `openspec --help` for available commands.'));
    return;
  }

  console.log(chalk.bold.blue('\n📋 Initializing OpenSpec integration\n'));
  await initializeOpenSpecProject(targetDir);
  console.log(chalk.green('✓ OpenSpec initialization complete.'));
  console.log(chalk.gray('OpenSpec project guidance is in openspec/. Run `openspec --help` for available commands.'));
}

export async function initCommand(options: InitOptions, integrationArgs = options.integration): Promise<void> {
  const targetDir = process.cwd();
  if (integrationArgs && integrationArgs.length > 0) {
    const integration = parseInitIntegration(integrationArgs);
    if (!integration) {
      console.error(chalk.red('Unknown init integration. Use `augx init beads`, `augx init openspec`, or `augx init open spec`.'));
      process.exitCode = 1;
      return;
    }

    try {
      await initIntegration(integration, targetDir);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(chalk.red(message));
      process.exitCode = 1;
    }
    return;
  }

  console.log(chalk.bold.blue('\n🚀 Initializing Augment Extensions\n'));

  try {
    // Check if already initialized
    const augmentDir = path.join(process.cwd(), '.augment');
    const extensionsConfig = path.join(augmentDir, 'extensions.json');
    const hasExistingConfig = fs.existsSync(extensionsConfig);
    const promptApi = options.yes ? null : await getInteractivePrompt();

    let overwriteExistingConfig = false;
    if (hasExistingConfig && !options.yes) {
      if (!promptApi) {
        console.log(chalk.gray('Existing extensions.json was retained because overwrite confirmation is unavailable.'));
      } else {
        const { overwrite } = await promptApi.prompt([
          {
            type: 'confirm',
            name: 'overwrite',
            message: 'Augment Extensions already initialized. Overwrite?',
            default: false
          }
        ]);

        if (!overwrite) {
          console.log(chalk.yellow('Initialization cancelled.'));
          return;
        }
        overwriteExistingConfig = true;
      }
    } else if (hasExistingConfig) {
      console.log(chalk.gray('Existing extensions.json was retained (--yes does not overwrite project configuration).'));
    }

    // Create .augment directory if it doesn't exist
    if (!fs.existsSync(augmentDir)) {
      fs.mkdirSync(augmentDir, { recursive: true });
      console.log(chalk.green('✓ Created .augment directory'));
    }

    // Create extensions.json
    const config = {
      version: '0.1.0',
      modules: [],
      settings: {
        autoUpdate: false,
        checkUpdatesOnInit: true
      }
    };

    if (!hasExistingConfig || overwriteExistingConfig) {
      writeExtensionsConfigContentsAtomically(extensionsConfig, JSON.stringify(config, null, 2));
      console.log(chalk.green(hasExistingConfig ? '✓ Recreated extensions.json' : '✓ Created extensions.json'));
    }

    // Update or create AGENTS.md
    const agentsPath = path.join(process.cwd(), 'AGENTS.md');
    const agentsContent = `
# Augment Extensions Integration

This project uses Augment Extensions for additional AI coding guidelines.

## For AI Agents

Use the \`augx\` CLI to discover and apply extension modules:

\`\`\`bash
# List linked modules
augx list --linked

# Show module details
augx show <module-name>

# Search for modules
augx search <keyword>
\`\`\`

## Linked Modules

Check \`.augment/extensions.json\` for currently linked modules.
`;

    if (fs.existsSync(agentsPath)) {
      const existing = fs.readFileSync(agentsPath, 'utf-8');
      if (!existing.includes('Augment Extensions')) {
        fs.appendFileSync(agentsPath, '\n' + agentsContent);
        console.log(chalk.green('✓ Updated AGENTS.md'));
      }
    } else {
      fs.writeFileSync(agentsPath, agentsContent.trim());
      console.log(chalk.green('✓ Created AGENTS.md'));
    }

    // Create .gitignore entry if needed
    const gitignorePath = path.join(process.cwd(), '.gitignore');
    if (fs.existsSync(gitignorePath)) {
      const gitignore = fs.readFileSync(gitignorePath, 'utf-8');
      if (!gitignore.includes('.augment/extensions.json')) {
        fs.appendFileSync(gitignorePath, '\n# Augment Extensions\n.augment/extensions.json\n');
        console.log(chalk.green('✓ Updated .gitignore'));
      }
    }

    // Install character count management rule
    console.log(chalk.blue('\n📏 Installing character count management rule...\n'));
    const ruleResult = await installCharacterCountRule({
      targetDir: process.cwd(),
      skipIfExists: true,
      verbose: true
    });

    if (!ruleResult.success) {
      console.log(chalk.yellow(`⚠ Warning: Could not install character count rule: ${ruleResult.error}`));
      console.log(chalk.gray('You can manually copy the rule from .augment/rules/character-count-management.md'));
    }

    // Install no-em-dash rule
    console.log(chalk.blue('\n🚫 Installing no-em-dash rule...\n'));
    const emDashResult = await installEmDashRule({
      targetDir: process.cwd(),
      skipIfExists: true,
      verbose: true
    });

    if (!emDashResult.success) {
      console.log(chalk.yellow(`⚠ Warning: Could not install no-em-dash rule: ${emDashResult.error}`));
      console.log(chalk.gray('You can manually copy the rule from .augment/rules/no-em-dash.md'));
    }

    // Prompt for and conditionally install the optional rules
    // (ASCII-only-code, UTF-8 in non-code, no-emoji)
    await maybeInstallOptionalRules(options, promptApi);

    // Extract command help for workflow tools
    console.log(chalk.blue('\n📖 Extracting command help for workflow tools...\n'));
    try {
      const helpOutputPath = '.augment/COMMAND_HELP.md';
      await extractCommandHelp(process.cwd(), helpOutputPath, detectTools(process.cwd()));
      console.log(chalk.green('✓ Command help reference generated'));
    } catch (error: any) {
      const message = error instanceof CommandCaptureError
        ? error.message
        : `Could not extract command help: ${error.message}`;
      console.log(chalk.yellow(`⚠ Warning: ${message}`));
      console.log(chalk.gray('You can manually run: augx extract-help'));
    }

    // Configure Beads only when this project already contains Beads artifacts.
    const beadsDir = path.join(process.cwd(), '.beads');
    const beadsIssuesPath = path.join(beadsDir, 'issues.jsonl');

    const shouldInitBeads = fs.existsSync(beadsDir) || fs.existsSync(beadsIssuesPath);

    if (shouldInitBeads) {
      console.log(chalk.blue('\n📋 Initializing Beads integration...\n'));
      initializeBeadsFiles(process.cwd());
    }

    // Optional Jev gates run after base initialization and cannot block it.
    if (options.yes) {
      console.log(chalk.gray('\nSkipping Jev setup because --yes does not grant provider consent or choose a request budget.'));
    }
    await runJevInitOnboarding(options.yes ? null : promptApi, process.cwd());

    console.log(chalk.bold.green('\n✨ Augment Extensions initialized successfully!\n'));
    console.log(chalk.gray('Next steps:'));
    console.log(chalk.gray('  1. Link modules: augx link coding-standards/typescript'));
    console.log(chalk.gray('  2. View modules: augx list'));
    console.log(chalk.gray('  3. Show details: augx show <module-name>\n'));

  } catch (error) {
    console.error(chalk.red('Error during initialization:'), error);
    process.exit(1);
  }
}


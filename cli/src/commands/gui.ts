import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import {
  discoverSkillsWithDiagnostics,
  formatSkillDiscoveryDiagnostic,
  formatSkillDiscoverySummary,
  validateSkillMetadata,
  loadSkillDynamic,
  SkillDependencyResolutionError, SkillContextBudgetError, SkillFileError,
  getSkillContentForInjection, type Skill, type SkillDiscoveryResult, SKILL_CATEGORIES
} from '../utils/skill-system';
import type { InteractivePrompt } from '../utils/interactive-prompt';
import { runModuleManager, type GuiOptions } from './gui-module-manager';
export { filterModulesForGui, filterLinkedModulesToRepoModules, filterCollectionsToRepoModules } from './gui-module-manager';

export async function guiCommand(options: GuiOptions = {}, promptApi?: InteractivePrompt): Promise<void> {
  await runModuleManager(options, promptApi, browseSkillsInteractive);
}

/** Discover skills and their safe parse diagnostics for the interactive menu. */
function discoverSkillsQuiet(): SkillDiscoveryResult {
  return discoverSkillsWithDiagnostics();
}

function withSkillWarningsSuppressed<T>(operation: () => T): T {
  const originalWarn = console.warn;
  console.warn = () => { /* silenced for GUI */ };
  try {
    return operation();
  } finally {
    console.warn = originalWarn;
  }
}

function isInvalidSkillMetadataError(error: unknown): error is SkillFileError {
  return error instanceof Error
    && error.name === 'SkillFileError'
    && (error as SkillFileError).category === 'invalid-metadata'
    && Array.isArray((error as SkillFileError).details);
}

interface SkillBrowseSelection {
  category?: string;
  skillId?: string;
}

export async function browseSkillsInteractive(
  promptApi: InteractivePrompt,
  selection: SkillBrowseSelection = {}
): Promise<void> {
  const discovery = discoverSkillsQuiet();
  const { skills, diagnostics } = discovery;

  if (diagnostics.length > 0) {
    console.log(chalk.yellow(formatSkillDiscoverySummary(diagnostics.length)));
    for (const diagnostic of diagnostics) {
      console.log(chalk.gray(`  ${formatSkillDiscoveryDiagnostic(diagnostic)}`));
    }
  }

  if (skills.length === 0) {
    if (diagnostics.length > 0) {
      console.log(chalk.yellow(
        `No skills could be loaded; ${diagnostics.length} skill file(s) were rejected.`
      ));
      console.log(chalk.gray('Inspect the reported paths or run augx skill validate for details.'));
    } else {
      console.log(chalk.yellow('\nNo skill files found in skills/<category>/*.md.'));
      console.log(chalk.gray('Add skill files with valid YAML frontmatter under one of: '
        + SKILL_CATEGORIES.join(', ')));
    }
    return;
  }

  const presentCategories = Array.from(new Set(skills.map(s => s.metadata.category))).sort();
  const categoryChoices = [
    { name: `All categories (${skills.length})`, value: '__all__' },
    ...presentCategories.map(cat => {
      const count = skills.filter(s => s.metadata.category === cat).length;
      return { name: `${cat} (${count})`, value: cat };
    }),
    { name: 'Back', value: '__back__' }
  ];

  const { category } = await promptApi.prompt([
    {
      type: 'list',
      name: 'category',
      message: 'Filter skills by category:',
      choices: categoryChoices,
      pageSize: 10,
      prefix: '\u{1F9E0}',
      default: Math.max(0, categoryChoices.findIndex(choice =>
        choice.value === (selection.category || '__all__')
      ))
    }
  ]);

  if (category === '__back__') {
    return;
  }

  const selectedCategory = category === '__all__' ? undefined : category;

  const filtered = category === '__all__'
    ? skills
    : skills.filter(s => s.metadata.category === category);

  if (filtered.length === 0) {
    console.log(chalk.yellow(`\nNo skills in category: ${category}`));
    return;
  }

  const sortedSkills = filtered.slice().sort((a, b) => a.metadata.id.localeCompare(b.metadata.id));
  const skillChoices = sortedSkills.map(skill => {
      const { id, name, tokenBudget, version } = skill.metadata;
      return {
        name: `${id}  ${chalk.gray(`v${version}`)}  -  ${name} ${chalk.gray(`[${tokenBudget} tok]`)}`,
        value: id
      };
    });
  skillChoices.push({ name: 'Back', value: '__back__' });
  const selectedSkillIndex = sortedSkills.findIndex(skill => skill.metadata.id === selection.skillId);

  const { skillId } = await promptApi.prompt([
    {
      type: 'list',
      name: 'skillId',
      message: 'Select a skill:',
      choices: skillChoices,
      pageSize: 15,
      default: selectedSkillIndex >= 0 ? selectedSkillIndex : 0
    }
  ]);

  if (skillId === '__back__') {
    return await browseSkillsInteractive(promptApi, { category: selectedCategory });
  }

  const skill = filtered.find(s => s.metadata.id === skillId);
  if (!skill) {
    console.log(chalk.red(`Skill not found: ${skillId}`));
    return;
  }

  await skillActionInteractive(skill, promptApi, { category: selectedCategory, skillId });
}

async function skillActionInteractive(
  skill: Skill,
  promptApi: InteractivePrompt,
  selection: SkillBrowseSelection
): Promise<void> {
  const { id, name } = skill.metadata;
  console.log(chalk.blue(`\n\u{1F9E0} ${name} (${id})`));

  const { action } = await promptApi.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        { name: 'View details and content', value: 'view' },
        { name: 'Validate metadata', value: 'validate' },
        { name: 'Inject content (print or save to file)', value: 'inject' },
        { name: 'Back to skill list', value: 'back' }
      ]
    }
  ]);

  if (action === 'back') {
    return await browseSkillsInteractive(promptApi, selection);
  }

  if (action === 'view') {
    showSkillDetails(skill);
  } else if (action === 'validate') {
    validateSkillInGui(skill);
  } else if (action === 'inject') {
    await injectSkillInGui(skill, promptApi);
  }

  const { again } = await promptApi.prompt([
    {
      type: 'confirm',
      name: 'again',
      message: 'Perform another action on this skill?',
      default: false
    }
  ]);

  if (again) {
    await skillActionInteractive(skill, promptApi, selection);
  } else {
    await browseSkillsInteractive(promptApi, selection);
  }
}

function showSkillDetails(skill: Skill): void {
  const { metadata, content, filePath } = skill;
  console.log(chalk.gray('\n' + '-'.repeat(60)));
  console.log(`Id:           ${metadata.id}`);
  console.log(`Name:         ${metadata.name}`);
  console.log(`Version:      ${metadata.version}`);
  console.log(`Category:     ${metadata.category}`);
  console.log(`Token Budget: ${metadata.tokenBudget}`);
  console.log(`Priority:     ${metadata.priority || 'medium'}`);
  if (metadata.tags && metadata.tags.length > 0) {
    console.log(`Tags:         ${metadata.tags.join(', ')}`);
  }
  if (metadata.dependencies && metadata.dependencies.length > 0) {
    console.log(`Dependencies: ${metadata.dependencies.join(', ')}`);
  }
  if (metadata.cliCommand) {
    console.log(`CLI Command:  ${metadata.cliCommand}`);
  }
  if (metadata.mcpServer) {
    console.log(`MCP Server:   ${metadata.mcpServer}`);
  }
  console.log(`Path:         ${path.relative(process.cwd(), filePath)}`);
  console.log(chalk.gray('-'.repeat(60)));
  console.log(chalk.cyan('\nContent:\n'));
  console.log(content);
  console.log();
}

function validateSkillInGui(skill: Skill): void {
  const result = validateSkillMetadata(skill.metadata);
  if (result.valid) {
    console.log(chalk.green(`\n\u{2713} Skill ${skill.metadata.id} is valid.`));
  } else {
    console.log(chalk.red(`\n\u{2717} Skill ${skill.metadata.id} has validation errors:`));
    for (const err of result.errors) {
      console.log(chalk.red(`  - ${err}`));
    }
  }
}

async function injectSkillInGui(skill: Skill, promptApi: InteractivePrompt): Promise<void> {
  try {
    const loaded = withSkillWarningsSuppressed(() => loadSkillDynamic(skill.metadata.id, {
      resolveDependencies: true,
      maxTokens: 50000,
      cache: true
    }));

    if (!loaded) {
      console.log(chalk.red(
        'Skill injection stopped: the selected skill or one of its files could not be loaded. '
        + 'Check skill metadata and files, then retry.'
      ));
      return;
    }

    const injectionContent = getSkillContentForInjection(loaded);
    const depIds = loaded.dependencies.map(d => d.skill.metadata.id);

    console.log(chalk.gray('\n' + '-'.repeat(60)));
    console.log(`Total tokens:  ${loaded.totalTokens}`);
    console.log(`Dependencies:  ${depIds.length === 0 ? '(none)' : depIds.join(', ')}`);
    console.log(chalk.gray('-'.repeat(60)));

    const { destination } = await promptApi.prompt([
      {
        type: 'list',
        name: 'destination',
        message: 'Where do you want to send the injection content?',
        choices: [
          { name: 'Print to terminal', value: 'stdout' },
          { name: 'Save to file', value: 'file' },
          { name: 'Cancel', value: 'cancel' }
        ]
      }
    ]);

    if (destination === 'cancel') {
      return;
    }

    if (destination === 'stdout') {
      console.log(chalk.cyan('\n--- Injection Content ---\n'));
      console.log(injectionContent);
      console.log(chalk.cyan('\n--- End Injection Content ---\n'));
      return;
    }

    const defaultPath = path.join('.augment', 'injections', `${skill.metadata.id}.md`);
    const { outPath } = await promptApi.prompt([
      {
        type: 'input',
        name: 'outPath',
        message: 'Output file path (relative to cwd):',
        default: defaultPath,
        validate: (value: string) => value.trim().length > 0 || 'Path required'
      }
    ]);

    const absPath = path.isAbsolute(outPath) ? outPath : path.join(process.cwd(), outPath);
    const dir = path.dirname(absPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(absPath, injectionContent, 'utf-8');
    console.log(chalk.green(`\n\u{2713} Wrote ${injectionContent.length} chars to ${path.relative(process.cwd(), absPath)}`));
  } catch (error) {
    if (isInvalidSkillMetadataError(error)) {
      console.log(chalk.red(error.message));
      for (const detail of error.details) {
        console.log(chalk.red(`  - ${detail}`));
      }
      return;
    }

    if (error instanceof SkillContextBudgetError) {
      console.log(chalk.red(error.message));
      return;
    }

    if (error instanceof SkillDependencyResolutionError && error.code === 'cycle') {
      console.log(chalk.red('Skill injection stopped: cyclic dependency detected.'));
      if (error.cycleChain) {
        console.log(chalk.gray(`Dependency chain: ${error.cycleChain}`));
      }
      return;
    }

    if (error instanceof SkillDependencyResolutionError && error.code === 'depth-limit') {
      console.log(chalk.red('Skill injection stopped: dependency depth limit exceeded.'));
      return;
    }

    if (error instanceof SkillDependencyResolutionError && error.code === 'visit-limit') {
      console.log(chalk.red('Skill injection stopped: dependency visit limit exceeded.'));
      return;
    }

    console.log(chalk.red(
      'Skill injection stopped: unable to load or write skill content. '
      + 'Check skill metadata and files, then retry.'
    ));
  }
}


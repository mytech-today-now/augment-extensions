import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { searchCommand } from '../search';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  discoverModules
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  const bold = Object.assign(identity, { cyan: identity });
  const chalk = Object.assign(identity, {
    blue: identity,
    cyan: identity,
    gray: identity,
    green: identity,
    red: identity,
    yellow: identity,
    bold
  });
  return { __esModule: true, default: chalk };
});

const MODULE_ID = 'coding-standards/fortran';
const MODULE_PATH = path.join(process.cwd(), 'augment-extensions', 'coding-standards', 'fortran');

describe('Fortran coding standards module integration', () => {
  let projectPath: string;
  let consoleLogSpy: jest.SpyInstance;

  beforeEach(() => {
    projectPath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-fortran-gui-'));
    fs.mkdirSync(path.join(projectPath, '.augment'), { recursive: true });
    fs.writeFileSync(path.join(projectPath, '.augment', 'extensions.json'), JSON.stringify({
      version: '1.0.0',
      modules: [{ name: 'custom/sibling', version: '0.4.0', keep: true }],
      unrelated: { preserve: 'this value' }
    }, null, 2));
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    fs.rmSync(projectPath, { recursive: true, force: true });
  });

  function findFortranModule() {
    const module = discoverModules().find(candidate => candidate.fullName === MODULE_ID);
    if (!module) throw new Error(`Module was not discovered: ${MODULE_ID}`);
    return module;
  }

  function makePrompt(answers: unknown[], calls: unknown[][]): InteractivePrompt {
    return {
      prompt: jest.fn(async (questions: readonly unknown[]) => {
        calls.push(questions as unknown[]);
        const answer = answers.shift();
        if (answer === undefined) throw new Error('No scripted GUI answer remains');
        return answer as any;
      })
    };
  }

  it('discovers the canonical ID and validates synchronized module metadata and documentation', () => {
    const module = findFortranModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'metadata.json'), 'utf8'));
    const actualCount = calculateModuleCharacterCount(MODULE_PATH);

    expect(module.fullName).toBe(MODULE_ID);
    expect(module.metadata).toMatchObject({
      name: 'fortran-standards',
      displayName: 'Fortran Coding Standards',
      type: 'coding-standards',
      language: 'fortran',
      augment: { category: 'coding-standards', priority: 'high', language: 'fortran' }
    });
    expect(validateModuleMetadata(manifest).valid).toBe(true);
    expect(validateModuleStructure(MODULE_PATH)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(manifest.augment.characterCount).toBe(actualCount);
    expect(metadata.characterCount).toBe(actualCount);
    expect(metadata).toMatchObject({
      version: manifest.version,
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      type: manifest.type,
      language: manifest.augment.language,
      tags: manifest.tags
    });
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(module.examples.slice().sort());
    expect(manifest.files.slice().sort()).toEqual([
      ...module.rules.map(file => `rules/${file}`),
      ...module.examples.map(file => `examples/${file}`)
    ].sort());
  });

  it('finds the module through CLI search by language, manifest name, and useful tags', async () => {
    const queries = ['Fortran', 'fortran-standards', 'scientific-computing', 'iso_fortran_env', 'hpc'];

    for (const query of queries) {
      await searchCommand(query, {});
    }

    const output = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
    expect(output).toContain('Fortran Coding Standards');
    expect(output.match(new RegExp(`Module: ${MODULE_ID}`, 'g'))).toHaveLength(queries.length);
  });

  it('includes the module in generated and curated catalogs', () => {
    const generatedCatalog = generateModulesCatalog();
    const curatedCatalog = fs.readFileSync(path.join(process.cwd(), 'modules.md'), 'utf8');

    expect(generatedCatalog).toContain(`### Fortran Coding Standards`);
    expect(generatedCatalog).toContain(`\`${MODULE_ID}\``);
    expect(curatedCatalog).toContain(`\`${MODULE_ID}\``);
    expect(curatedCatalog).toContain('Fortran Coding Standards');
  });

  it('exposes module details and links through the GUI search flow while preserving sibling configuration', async () => {
    const calls: unknown[][] = [];
    const prompt = makePrompt([
      { action: 'search' },
      { searchTerm: 'fortran-standards' },
      { linkNow: true },
      { selectedModules: [MODULE_ID] },
      { confirm: true },
      { action: 'exit' }
    ], calls);

    await guiCommand({ project: projectPath }, prompt);

    const actionQuestions = calls
      .map(call => (call[0] as { name?: string; choices?: Array<{ name: string; value: string }> }))
      .filter(question => question?.name === 'action');
    expect(actionQuestions[0].choices).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'Link / Unlink Modules', value: 'link-modules' }),
      expect.objectContaining({ name: 'Search Modules', value: 'search' }),
      expect.objectContaining({ name: 'Browse Module Details and Usage', value: 'browse-modules' })
    ]));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Fortran Coding Standards'));

    const config = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(config.modules).toContainEqual(expect.objectContaining({
      name: MODULE_ID,
      version: '1.0.0',
      type: 'coding-standards'
    }));
    expect(config.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(config.unrelated).toEqual({ preserve: 'this value' });
  });

  it('browses the README, a rule, and an example as static GUI assets', async () => {
    const module = findFortranModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(expect.arrayContaining([
      'README.md',
      'rules/01-language-baseline-and-organization.md',
      'examples/array_transform.f90'
    ]));

    const calls: unknown[][] = [];
    const prompt = makePrompt([
      { action: 'browse-modules' },
      { moduleId: MODULE_ID },
      { asset: 'README.md' },
      { asset: 'rules/01-language-baseline-and-organization.md' },
      { asset: 'examples/array_transform.f90' },
      { asset: 'back' },
      { action: 'exit' }
    ], calls);

    await guiCommand({ project: projectPath }, prompt);

    const output = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
    expect(output).toContain(`ID: ${MODULE_ID}`);
    expect(output).toContain('Manifest name: fortran-standards');
    expect(output).toContain('Available version: 1.0.0');
    expect(output).toContain('Purpose: Project-agnostic Fortran guidance');
    expect(output).toContain('Type: coding-standards');
    expect(output).toContain('Category: coding-standards');
    expect(output).toContain(`Usage: augx show ${MODULE_ID} README.md`);
    expect(output).toContain('# Fortran Coding Standards');
    expect(output).toContain('# Language Baseline and Organization');
    expect(output).toContain('program array_transform');

    const assetQuestions = calls
      .map(call => (call[0] as { name?: string; choices?: Array<{ value: string }> }))
      .filter(question => question?.name === 'asset');
    expect(assetQuestions[0].choices?.map(choice => choice.value)).toEqual(expect.arrayContaining([
      'README.md',
      'rules/01-language-baseline-and-organization.md',
      'examples/array_transform.f90'
    ]));
  });
});

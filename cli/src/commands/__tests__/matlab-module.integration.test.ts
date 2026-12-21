import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { unlinkModule } from '../unlink';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  listModuleFiles,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateProjectAgnostic,
  validateModuleStructure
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

const MODULE_ID = 'coding-standards/matlab';
const MODULE_PATH = path.join(process.cwd(), 'augment-extensions', 'coding-standards', 'matlab');

describe('MATLAB coding standards module integration', () => {
  let projectPath: string;
  let consoleLogSpy: jest.SpyInstance;

  beforeEach(() => {
    projectPath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-matlab-gui-'));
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

  function findMatlabModule() {
    const module = discoverModules().find(candidate => candidate.fullName === MODULE_ID);
    if (!module) throw new Error('Module was not discovered: ' + MODULE_ID);
    return module;
  }

  async function runGui(answers: unknown[]) {
    const calls: unknown[][] = [];
    const prompt: InteractivePrompt = {
      prompt: jest.fn(async (questions: readonly unknown[]) => {
        calls.push(questions as unknown[]);
        const answer = answers.shift();
        if (answer === undefined) throw new Error('No scripted GUI answer remains');
        return answer as any;
      })
    };
    await guiCommand({ project: projectPath }, prompt);
    expect(answers).toHaveLength(0);
    return calls;
  }

  it('discovers one canonical module with synchronized manifests and a complete safe inventory', () => {
    const module = findMatlabModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'metadata.json'), 'utf8'));
    const actualFiles = listModuleFiles(MODULE_PATH).map(file => file.relativePath.replace(/\\/g, '/')).sort();
    const actualCount = calculateModuleCharacterCount(MODULE_PATH);

    expect(discoverModules().filter(candidate => candidate.fullName === MODULE_ID)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'matlab-standards',
      displayName: 'MATLAB Coding Standards',
      type: 'coding-standards',
      language: 'matlab',
      augment: { category: 'coding-standards', priority: 'high', language: 'matlab' }
    });
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(manifest.files.every((file: string) =>
      !path.isAbsolute(file) && !path.win32.isAbsolute(file) &&
      !file.replace(/\\/g, '/').split('/').includes('..') &&
      fs.statSync(path.join(MODULE_PATH, file)).isFile()
    )).toBe(true);
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(MODULE_PATH)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [], warnings: [] });
    const projectAgnostic = validateProjectAgnostic(MODULE_PATH);
    expect(projectAgnostic).toMatchObject({ valid: true, errors: [] });
    expect(projectAgnostic.warnings).toEqual([
      'Potential project-specific URL in sources.md: https://www.mathworks.com'
    ]);
    expect(resolveModuleFilePath(MODULE_PATH, '../outside.txt').path).toBeNull();
    expect(manifest.augment.characterCount).toBe(actualCount);
    expect(metadata.characterCount).toBe(actualCount);
    expect(fs.readFileSync(path.join(MODULE_PATH, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(metadata).toMatchObject({
      version: manifest.version,
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      type: manifest.type,
      language: manifest.language,
      tags: manifest.tags,
      compatibility: manifest.compatibility,
      guiAssets: manifest.guiAssets
    });
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(
      manifest.files.filter((file: string) => file.startsWith('examples/')).map((file: string) => path.posix.basename(file)).sort()
    );
  });

  it('searches MATLAB by distinct names and tags without selecting neighboring languages', async () => {
    for (const query of ['MATLAB', 'matlab-language', 'matlab-standards', MODULE_ID]) {
      consoleLogSpy.mockClear();
      await searchCommand(query, {});
      const output = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
      expect(output.match(new RegExp('Module: ' + MODULE_ID, 'g'))).toHaveLength(1);
      for (const otherId of [
        'coding-standards/python',
        'coding-standards/python-ml-ai',
        'coding-standards/r',
        'coding-standards/fortran'
      ]) {
        expect(output).not.toContain('Module: ' + otherId);
      }
    }

    consoleLogSpy.mockClear();
    await searchCommand('Octave', {});
    const octaveOutput = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
    expect(octaveOutput).not.toContain('Module: ' + MODULE_ID);
  });

  it('appears in generated and curated catalogs', () => {
    const generatedCatalog = generateModulesCatalog();
    const curatedCatalog = fs.readFileSync(path.join(process.cwd(), 'modules.md'), 'utf8');

    expect(generatedCatalog).toContain('### MATLAB Coding Standards');
    expect(generatedCatalog).toContain(MODULE_ID);
    expect(curatedCatalog).toContain(MODULE_ID);
    expect(curatedCatalog).toContain('MATLAB Coding Standards');
  });

  it('browses every declared document and example as static GUI text', async () => {
    const module = findMatlabModule();
    const assets = getGuiModuleAssets(module);
    const expectedAssets = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'))
      .files.filter((file: string) =>
        file === 'README.md' || file === 'sources.md' || /^(rules|examples)\//.test(file)
      ).sort();
    expect(assets).toEqual(expectedAssets);

    const before = fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8');
    const calls = await runGui([
      { action: 'browse-coding-standards' },
      { moduleId: MODULE_ID },
      ...assets.map((asset: string) => ({ asset })),
      { asset: 'back' },
      { action: 'exit' }
    ]);
    const output = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');

    expect(output).toContain('ID: ' + MODULE_ID);
    expect(output).toContain('Manifest name: matlab-standards');
    expect(output).toContain('Purpose: Project-agnostic MATLAB guidance');
    expect(output).toContain('# MATLAB Coding Standards');
    expect(output).toContain('# MATLAB source references');
    expect(output).toContain('# 04. Numerical correctness and reproducibility');
    expect(output).toContain('function result = scale_rows(values, weights)');
    expect(output).toContain('results = runtests');
    expect(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8')).toBe(before);

    const assetQuestions = calls
      .map(call => (call[0] as { name?: string; choices?: Array<{ value: string }> }))
      .filter(question => question?.name === 'asset');
    expect(assetQuestions[0].choices?.map(choice => choice.value)).toEqual(expect.arrayContaining(assets));
  });

  it('searches, links, browses, and unlinks through the normal GUI flow while retaining sibling settings', async () => {
    await runGui([
      { action: 'search' },
      { searchTerm: 'matlab-standards' },
      { linkNow: true },
      { selectedModules: [MODULE_ID] },
      { confirm: true },
      { action: 'exit' }
    ]);

    const afterLink = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(afterLink.modules.filter((record: { name: string }) => record.name === MODULE_ID)).toHaveLength(1);
    expect(afterLink.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(afterLink.unrelated).toEqual({ preserve: 'this value' });

    await runGui([
      { action: 'browse-modules' },
      { moduleId: MODULE_ID },
      { asset: 'manage' },
      { selectedModules: [] },
      { confirm: true },
      { asset: 'back' },
      { action: 'exit' }
    ]);

    const afterUnlink = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(afterUnlink.modules.some((record: { name: string }) => record.name === MODULE_ID)).toBe(false);
    expect(afterUnlink.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(afterUnlink.unrelated).toEqual({ preserve: 'this value' });
  });

  it('links repeatedly and unlinks through the shared CLI lifecycle service without duplicate records', async () => {
    await linkModule(MODULE_ID, {}, projectPath);
    await linkModule(MODULE_ID, {}, projectPath);
    let config = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(config.modules.filter((record: { name: string }) => record.name === MODULE_ID)).toHaveLength(1);
    expect(config.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });

    await unlinkModule(MODULE_ID, {}, projectPath);
    config = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(config.modules.some((record: { name: string }) => record.name === MODULE_ID)).toBe(false);
    expect(config.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(config.unrelated).toEqual({ preserve: 'this value' });
  });
});

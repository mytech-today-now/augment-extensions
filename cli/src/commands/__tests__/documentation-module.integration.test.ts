import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { validateCommand } from '../validate';
import { getGuiModuleAssets } from '../gui-module-manager';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import * as moduleSystem from '../../utils/module-system';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  type Module,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const childProcess = require('child_process') as typeof import('child_process');
const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/documentation';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/typescript', version: '2.1.0', pinnedAt: 'preserved', custom: 7 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

function localMarkdownLinksExist(file: string): boolean {
  const content = fs.readFileSync(file, 'utf8');
  const links = content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g);
  for (const [, href] of links) {
    const destination = href.split('#')[0];
    if (!destination || /^[a-z][a-z0-9+.-]*:/i.test(destination) || destination.startsWith('//')) continue;
    if (!fs.existsSync(path.resolve(path.dirname(file), decodeURIComponent(destination)))) return false;
  }
  return true;
}

describe('Documentation workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx documentation '));
    fs.mkdirSync(path.join(project, '.augment'));
    fs.mkdirSync(path.join(project, '.git'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
    }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module and validates guidance, links, inventories, and catalogs', () => {
    const module = discoverModules().find(candidate => candidate.fullName === id);
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    if (!module) throw new Error(`Missing module: ${id}`);

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'documentation', displayName: 'Documentation Workflow', version: '1.0.0', type: 'workflows',
    });
    for (const query of [id, 'module guides', 'decision records', 'readme']) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
    }

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(manifest.guiAssets.every((asset: string) => localMarkdownLinksExist(path.join(modulePath, asset)))).toBe(true);

    const readme = fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8');
    const knowledgeSyncReadme = fs.readFileSync(
      path.join(repository, 'augment-extensions/workflows/knowledge-sync/README.md'), 'utf8'
    );
    const example = fs.readFileSync(path.join(modulePath, 'examples/documentation-change-review.md'), 'utf8');
    expect(readme).toContain('does not scan, generate, synchronize, approve, or enforce documentation');
    expect(readme).toContain('../knowledge-sync/README.md');
    expect(knowledgeSyncReadme).toContain('../documentation/README.md');
    expect(example).toContain('No commands were run for this example');
    expect(example).toContain('The implementation test demonstrates behavior only');

    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8'))
      .toContain('[Documentation Workflow](augment-extensions/workflows/documentation/README.md)');
    expect(fs.readFileSync(path.join(repository, 'docs', 'marketing', 'names.txt'), 'utf8'))
      .toContain('documentation');

    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it('lists, searches, shows, and validates the module through the built CLI', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => childProcess.execFileSync(process.execPath, [cli, ...args], {
      cwd: project,
      encoding: 'utf8',
    });

    const listed = run('list');
    expect(listed).toContain(id);
    expect(listed.split(id).length - 1).toBe(1);

    const searched = run('search', 'module guides');
    expect(searched).toContain(`Module: ${id}`);
    expect(searched.split(`Module: ${id}`).length - 1).toBe(1);

    expect(run('show', id, 'README.md', '--format', 'text')).toContain('# Documentation Workflow');
    expect(run('validate', id, '--verbose')).toContain('Character count matches declaration');
  });

  it('detects unsafe assets, missing inventory files, and a declared count mismatch', async () => {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx documentation invalid '));
    const fixtureModulePath = path.join(fixture, 'module');
    fs.mkdirSync(path.join(fixtureModulePath, 'rules'), { recursive: true });
    fs.writeFileSync(path.join(fixtureModulePath, 'README.md'), '# Fixture\n\n## Overview\nFixture.\n\n## Usage\n```sh\naugx show fixture\n```\n\n## Contents\n- Rule\n\n## Character Count\n1\n');
    fs.writeFileSync(path.join(fixtureModulePath, 'rules', 'guide.md'), '# Guide\n\n- Review.\n\n```text\nreview\n```\n');
    const invalidManifest = {
      ...manifest,
      files: ['README.md', 'module.json', 'rules/guide.md', 'rules/missing.md'],
      guiAssets: ['README.md', '../outside.md'],
      augment: { ...manifest.augment, characterCount: 0 },
    };
    fs.writeFileSync(path.join(fixtureModulePath, 'module.json'), JSON.stringify(invalidManifest));

    try {
      expect(validateModuleMetadata(invalidManifest).errors).toContain('guiAssets[1] must stay within the module: ../outside.md');
      expect(validateModuleStructure(fixtureModulePath).errors)
        .toContain('Declared file is missing or resolves outside the module: rules/missing.md');

      const actualModule = discoverModules().find(candidate => candidate.fullName === id);
      if (!actualModule) throw new Error(`Missing module: ${id}`);
      const mismatchManifest = {
        ...manifest,
        files: ['README.md', 'module.json', 'rules/guide.md'],
        guiAssets: ['README.md', 'rules/guide.md'],
        augment: { ...manifest.augment, characterCount: 0 },
      };
      fs.writeFileSync(path.join(fixtureModulePath, 'module.json'), JSON.stringify(mismatchManifest));
      const fixtureModule = {
        ...actualModule, path: fixtureModulePath, metadata: mismatchManifest, rules: ['guide.md'], examples: [],
      } as Module;
      const findModuleSpy = jest.spyOn(moduleSystem, 'findModule').mockReturnValue(fixtureModule);
      const categorySpy = jest.spyOn(moduleSystem, 'validateModuleCategory').mockReturnValue({ valid: true, errors: [], warnings: [] });
      const exitSpy = jest.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
      try {
        await validateCommand(id);
        expect(output()).toContain('Character count mismatch');
        expect(exitSpy).not.toHaveBeenCalled();
      } finally {
        exitSpy.mockRestore();
        findModuleSpy.mockRestore();
        categorySpy.mockRestore();
      }
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('searches and browses GUI assets, then links and unlinks without changing sibling state', async () => {
    const module = discoverModules().find(candidate => candidate.fullName === id);
    if (!module) throw new Error(`Missing module: ${id}`);
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'documentation' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
      });

      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain(`Purpose: ${manifest.description}`);
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(module.path, asset), 'utf8');
        expect(log.mock.calls.some(([line]) => line === content)).toBe(true);
      }

      const authoredFile = path.join(project, 'project-notes.md');
      fs.writeFileSync(authoredFile, 'Keep this locally authored note.\n');
      await session([
        { action: 'link-modules' }, { selectedModules: [id, sibling.name] }, { confirm: true }, { action: 'exit' },
      ]);
      expect(read().modules).toEqual([sibling, expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows' })]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      expect(fs.readFileSync(authoredFile, 'utf8')).toBe('Keep this locally authored note.\n');

      await session([
        { action: 'link-modules' }, { selectedModules: [sibling.name] }, { confirm: true }, { action: 'exit' },
      ]);
      expect(read().modules).toEqual([sibling]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      expect(fs.readFileSync(authoredFile, 'utf8')).toBe('Keep this locally authored note.\n');
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });
});

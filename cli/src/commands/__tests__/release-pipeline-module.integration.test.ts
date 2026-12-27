import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation, extractCharacterCountFromReadme } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const childProcess = require('child_process') as typeof import('child_process');

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/release-pipeline';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function releasePipelineModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Release Pipeline workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx release pipeline '));
    fs.mkdirSync(path.join(project, '.augment'));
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

  it('discovers the canonical ID and validates metadata, complete inventories, documentation, and count', () => {
    const module = releasePipelineModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const tick = String.fromCharCode(96);

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'release-pipeline', displayName: 'Release Pipeline Workflow', version: '1.0.0', type: 'workflows',
    });
    for (const query of [id, 'semantic versioning', 'changelog', 'dry-run safety', 'release readiness', 'copilot']) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
    }

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const releaseRules = ['01-release-readiness-and-ci-gates.md', '02-versioning-and-changelog.md',
      '03-build-and-artifact-integrity.md', '04-cross-platform-exports.md',
      '05-approval-recovery-and-post-release.md']
      .map(file => fs.readFileSync(path.join(modulePath, 'rules', file), 'utf8')).join('\n');
    for (const requirement of ['CI quality gates', 'AI-generated', 'Semantic Versioning', 'changelog generator',
      'clean-build process', 'provenance', 'CLAUDE.md', '.cursor/rules/augx.mdc', '.windsurfrules',
      '.github/copilot-instructions.md', '--dry-run', 'exits with code 3', '--force',
      'credentials', 'cancellation', 'forward fix', 'Post-Release']) {
      expect(releaseRules).toContain(requirement);
    }

    const safeExample = fs.readFileSync(path.join(modulePath, 'examples', 'pre-release-readiness-check.md'), 'utf8');
    const blockedExample = fs.readFileSync(path.join(modulePath, 'examples', 'blocked-release.md'), 'utf8');
    expect(safeExample).toContain('NOT RUN');
    expect(safeExample).toContain('No command has been run');
    expect(blockedExample).toContain('Gate result | ' + tick + 'FAIL' + tick);
    expect(blockedExample).toContain('Publication: not started');

    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain('\u2014');
    }

    expect(generateModulesCatalog()).toContain('- **Module**: ' + tick + id + tick);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    const maintainedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    expect(maintainedCatalog).toContain(tick + id + tick);
    expect(maintainedCatalog).toContain(manifest.augment.characterCount.toLocaleString('en-US'));
  });

  it('lists, searches, shows, and validates the module through CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    await searchCommand('semantic versioning', {});
    expect(output()).toContain('Module: ' + id);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'examples/blocked-release.md', { format: 'text' } as any);
    expect(output()).toContain('# Release Blocked by a Failed Gate');
    log.mockClear();

    await validateCommand(id, {});
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('keeps malformed inventories blocked before they can be browsed', () => {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx release-pipeline invalid '));
    try {
      fs.mkdirSync(path.join(fixture, 'rules'));
      fs.writeFileSync(path.join(fixture, 'README.md'), '# Fixture\n');
      fs.writeFileSync(path.join(fixture, 'rules', 'overview.md'), '# Overview\n');
      const invalid = {
        ...manifest,
        files: ['README.md', 'module.json', 'rules/overview.md', 'examples/missing.md'],
        guiAssets: ['../outside.md'],
      };
      fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify(invalid));

      expect(validateModuleMetadata(invalid).errors).toContain('guiAssets[0] must stay within the module: ../outside.md');
      expect(validateModuleStructure(fixture).errors)
        .toContain('Declared file is missing or resolves outside the module: examples/missing.md');
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('searches and browses static GUI assets, cancels safely, then links the canonical ID', async () => {
    const module = releasePipelineModule();
    const assets = getGuiModuleAssets(module);
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: id }, { linkNow: true }, { selectedModules: [id] }, { confirm: false },
        { action: 'exit' },
      ]);
      expect(output()).toContain('Cancelled.');
      expect(read().modules).toEqual([sibling]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      log.mockClear();

      await session([
        { action: 'search' }, { searchTerm: 'semantic versioning' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      });

      expect(output()).toContain('ID: ' + id);
      expect(output()).toContain('Manifest name: release-pipeline');
      expect(output()).toContain('Available version: 1.0.0');
      expect(output()).toContain('Purpose: ' + manifest.description);
      expect(output()).toContain('Tags: ' + manifest.tags.join(', '));
      for (const asset of assets) {
        const assetText = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        expect(log.mock.calls.some(([line]) => line === assetText)).toBe(true);
      }
      expect(read().modules).toEqual([
        sibling,
        expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows' }),
      ]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });

  it('preserves a linked module after canceling unlink and removes only this module after confirmation', async () => {
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [sibling, { name: id, version: '1.0.0', type: 'workflows', pinnedAt: 'keep-until-unlink' }],
      settings: { preserve: true },
      custom: { source: 'fixture' },
    }));

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(output()).toContain('Cancelled.');
    expect(read().modules.some((entry: any) => entry.name === id)).toBe(true);
    expect(read().modules.find((entry: any) => entry.name === sibling.name)).toEqual(sibling);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });

    log.mockClear();
    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });
  });
});

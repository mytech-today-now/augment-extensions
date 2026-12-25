import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/nestjs';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/typescript', version: '2.1.0', pinnedAt: 'preserved', custom: 7 };
const requiredAssets = [
  'README.md',
  'rules/01-project-baselines-and-feature-structure.md',
  'rules/03-controllers-validation-and-request-pipeline.md',
  'rules/05-security-configuration-and-files.md',
  'rules/07-testing-health-observability-and-performance.md',
  'examples/README.md',
  'examples/app.module.ts',
  'examples/main.ts',
  'examples/orders/create-order.dto.ts',
  'examples/orders/orders.controller.ts',
  'examples/orders/orders.e2e-spec.ts',
  'examples/orders/orders.module.ts',
  'examples/orders/orders.repository.ts',
  'examples/orders/orders.service.ts',
];

function selectedModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('NestJS coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nestjs standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [sibling], settings: { keep: true }, custom: { preserve: true },
    }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(
    answers: Record<string, unknown>[],
    allowErrors = false,
    inspect?: (questions: any[]) => void,
  ) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async questions => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected extra GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module with synchronized metadata, complete inventory, and exact recursive count', () => {
    const module = selectedModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'nestjs-standards',
      displayName: 'NestJS Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      framework: 'nestjs',
      augment: { category: 'coding-standards', framework: 'nestjs', autoLoad: false },
    });
    expect(metadata.framework).toBe('nestjs');
    expect(manifest.language).toBeUndefined();
    expect(metadata.language).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.compatibility.consumerBaselinePolicy).toContain('imposes no NestJS');
    expect(manifest.tags).toEqual(expect.arrayContaining([
      'nestjs', 'nest.js', 'nest-js', 'nestjs-standards', 'nestjs-framework', 'nest-js-framework',
    ]));
    expect(metadata.tags).toEqual(manifest.tags);
    expect(metadata.compatibility).toEqual(manifest.compatibility);
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect([
      ...metadata.files.rules.map((file: string) => `rules/${file}`),
      ...metadata.files.examples.map((file: string) => `examples/${file}`),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ].sort()).toEqual(expectedFiles);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);
    expect(manifest.augment.characterCount).toBeLessThan(50000);

    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
      validateProjectAgnostic(modulePath),
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }

    for (const file of manifest.files as string[]) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toContain(String.fromCharCode(0x2014));
      for (const [, destination] of content.matchAll(/\]\(([^)]+)\)/g)) {
        if (/^(?:https?:|mailto:|#)/i.test(destination)) continue;
        const target = destination.split('#')[0];
        expect(target).not.toMatch(/^[A-Za-z]:|^[/\\]/);
        const resolvedReference = path.resolve(path.dirname(path.join(modulePath, file)), target);
        if (!fs.existsSync(resolvedReference)) {
          throw new Error(`Broken local reference in ${file}: ${destination}`);
        }
      }
    }
  });

  it('lists NestJS once and keeps its aliases distinct from Node.js and Next.js', async () => {
    const module = selectedModule();
    const discovered = discoverModules();
    for (const term of [id, 'NestJS', 'Nest.js', 'nest-js', 'nestjs-standards']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      log.mockClear();
      await searchCommand(term, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output().split(`Module: ${id}`)).toHaveLength(2);
      expect(output()).not.toContain('Module: coding-standards/nodejs');
      expect(output()).not.toContain('Module: coding-standards/nextjs');
    }
    expect(moduleMatchesSearch(module, 'unlisted-nest-alias')).toBe(false);
    expect(moduleMatchesSearch(module, 'nodejs')).toBe(false);
    expect(moduleMatchesSearch(module, 'nextjs')).toBe(false);

    log.mockClear();
    await listCommand({ json: true });
    expect(output()).toContain(id);
    expect(discovered.filter(candidate => candidate.fullName === id)).toHaveLength(1);
  });

  it('shows README, a rule, and the feature example, then validates the module', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# NestJS Coding Standards');
    await showModuleCommand(id, 'rules/02-modules-dependency-injection-and-lifecycle.md', { format: 'text' } as any);
    expect(output()).toContain('Avoid routine cycles');
    await showModuleCommand(id, 'examples/orders/orders.service.ts', { format: 'text' } as any);
    expect(output()).toContain('class OrdersService');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata, missing and undeclared assets, and unsafe paths', () => {
    expect(validateModuleMetadata({ ...manifest, name: '', files: '../outside.md' }).errors.join('\n'))
      .toContain('files must be an array');
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors.join('\n'))
      .toContain('must stay within the module');
    expect(resolveModuleFilePath(modulePath, '../typescript/README.md').path).toBeNull();

    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'examples/orders/orders.service.ts'));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain('examples/orders/orders.service.ts');

    fs.writeFileSync(path.join(fixture, 'undeclared.txt'), 'not listed by the module');
    expect(filesUnder(fixture).sort()).not.toEqual(manifest.files.slice().sort());
    expect(calculateModuleCharacterCount(fixture)).not.toBe(manifest.augment.characterCount);
  });

  it('browses declared source assets and cancels before modifying project configuration', async () => {
    const module = selectedModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(expect.arrayContaining(requiredAssets));
    const questions: any[] = [];
    const initialText = fs.readFileSync(configPath, 'utf8');

    await session([
      { action: 'search' }, { searchTerm: 'nest-js' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id },
      ...requiredAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
      { asset: 'back' }, { action: 'exit' },
    ], false, prompts => questions.push(...prompts));

    const shown = output();
    expect(shown).toContain('Manifest name: nestjs-standards');
    expect(shown).toContain(`Purpose: ${manifest.description}`);
    expect(shown).toContain('Cancelled.');
    for (const asset of requiredAssets) {
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
      expect(content.length).toBeGreaterThan(0);
      expect(shown).toContain(content.slice(0, Math.min(content.length, 80)));
      expect(assets).toContain(asset);
    }
    const moduleChoices = questions.find(question => question.name === 'moduleId')?.choices || [];
    expect(moduleChoices.filter((choice: any) => choice.value === id)).toHaveLength(1);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(initialText);
  });

  it('links, repeats, cancels unlink, and unlinks through the generic GUI without changing siblings', async () => {
    const initial = read();
    await session([
      { action: 'search' }, { searchTerm: 'NestJS' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(read().modules.find((record: any) => record.name === sibling.name)).toEqual(sibling);
    expect(read().settings).toEqual(initial.settings);
    expect(read().custom).toEqual(initial.custom);

    const linked = read();
    await session([
      { action: 'search' }, { searchTerm: 'nestjs-standards' }, { linkNow: true },
      { selectedModules: [id] }, { action: 'exit' },
    ]);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(read().modules.find((record: any) => record.name === sibling.name)).toEqual(sibling);

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read()).toEqual(linked);
    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);
  });

  it('fails closed for unsafe GUI assets and malformed project configuration', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../typescript/README.md' }, { action: 'exit' },
    ], true);
    expect(errors.mock.calls.flat().join('\n')).toContain('Asset is unavailable');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);

    const malformed = '{invalid-json';
    fs.writeFileSync(configPath, malformed);
    const previousExitCode = process.exitCode;
    try {
      await guiCommand({ project }, { prompt: jest.fn() });
      expect(process.exitCode).toBe(1);
      expect(errors.mock.calls.flat().join('\n')).toContain('Invalid extensions configuration');
      expect(fs.readFileSync(configPath, 'utf8')).toBe(malformed);
    } finally {
      process.exitCode = previousExitCode;
    }
  });
});

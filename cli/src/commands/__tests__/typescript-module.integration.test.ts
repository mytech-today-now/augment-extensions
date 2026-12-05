import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets, filterModulesForGui } from '../gui-module-manager';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, findModule, listModuleFiles,
  moduleMatchesSearch, resolveModuleFilePath, validateModuleCategory,
  validateModuleMetadata, validateModuleStructure
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { parseMessage, parseMessageJson } from '../../../../augment-extensions/coding-standards/typescript/examples/runtime-boundary';

jest.mock('chalk', () => {
  const identity = (value: string) => value;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity })
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/typescript';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.1.0', pinnedAt: 'preserved', custom: 7 };

function typescriptModule() {
  const module = findModule(id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string, prefix = ''): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => {
    const relative = path.posix.join(prefix, entry.name);
    const fullPath = path.join(root, entry.name);
    return entry.isDirectory() ? filesUnder(fullPath, relative) : [relative];
  });
}

function markdownAnchors(contents: string): Set<string> {
  return new Set(contents.split(/\r?\n/).flatMap(line => {
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/)?.[1];
    if (!heading) return [];
    const slug = heading.toLowerCase()
      .replace(/[`~!@#$%^&*()=+\[\]{}|\\:;"'<>,.?/]/g, '')
      .trim().replace(/\s+/g, '-');
    return [slug];
  }));
}

describe('TypeScript coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const readConfig = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx typescript '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({ version: 'legacy', modules: [sibling], custom: { preserve: true } }));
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
    inspect?: (questions: any[]) => void,
    expectedError?: string,
  ) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async questions => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (expectedError) expect(errors.mock.calls.flat().join('\n')).toContain(expectedError);
    else expect(errors).not.toHaveBeenCalled();
  }

  it('discovers exactly one canonical module with synchronized complete inventories and counts', () => {
    const module = typescriptModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'typescript-standards',
      displayName: 'TypeScript Standards',
      version: '2.1.0',
      type: 'coding-standards',
      language: 'typescript',
      augment: { priority: 'high', category: 'coding-standards', language: 'typescript' }
    });
    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module)
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'typescript' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name', 'tags must be an array'
    ]));

    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'language', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility).toMatchObject({ augmentMinVersion: '1.0.0', typescriptMinVersion: '5.0.0' });

    const files = filesUnder(modulePath).sort();
    expect(manifest.files.slice().sort()).toEqual(files);
    const listedFiles = listModuleFiles(modulePath).map(file => file.relativePath.replace(/\\/g, '/')).sort();
    expect(listedFiles).toEqual(expect.arrayContaining(['README.md', 'rules/type-patterns.md', 'examples/runtime-boundary.ts']));
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    const exampleFiles = files.filter(file => file.startsWith('examples/'))
      .map(file => file.slice('examples/'.length)).sort();
    expect(metadata.files.examples.slice().sort()).toEqual(exampleFiles);
    expect(metadata.files.documentation.slice().sort()).toEqual(['CHANGELOG.md', 'README.md']);

    const actualCount = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(actualCount);
    expect(metadata.characterCount).toBe(actualCount);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive count is ${actualCount.toLocaleString('en-US')} UTF-16 code units`);

    for (const file of manifest.files) {
      const contents = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(contents).not.toContain(String.fromCharCode(0x2014));
      if (file.endsWith('.md')) {
        const prose = contents.replace(/```[\s\S]*?```/g, '');
        const anchors = markdownAnchors(prose);
        for (const match of prose.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
          const [relativeTarget, fragment] = match[1].split('#');
          if (/^https?:/.test(relativeTarget)) continue;
          const targetFile = relativeTarget
            ? path.resolve(modulePath, path.dirname(file), decodeURIComponent(relativeTarget))
            : path.join(modulePath, file);
          expect(fs.existsSync(targetFile)).toBe(true);
          if (fragment) {
            const targetContents = fs.readFileSync(targetFile, 'utf8').replace(/```[\s\S]*?```/g, '');
            expect(markdownAnchors(targetContents)).toContain(decodeURIComponent(fragment));
          }
        }
      }
    }
    expect(resolveModuleFilePath(modulePath, '../rust/module.json').path).toBeNull();
  });

  it.each(['TypeScript', 'typescript-standards', id, 'type-system', 'runtime-validation'])(
    'finds the canonical module through search for %s',
    async query => {
      expect(moduleMatchesSearch(typescriptModule(), query)).toBe(true);
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('TypeScript Standards');
    }
  );

  it('shows the current module version and static TypeScript content through CLI commands', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '2.1.0', type: 'coding-standards' });
    expect(shown.rules).toContain('type-patterns.md');

    await showModuleCommand(id, 'rules/tooling.md', { format: 'text', noCache: true });
    expect(output()).toContain('# TypeScript Compiler, Modules, and Package Tooling');
    await showModuleCommand(id, 'examples/type-system.ts', { format: 'text', noCache: true });
    expect(output()).toContain('export function getProperty');
    await validateCommand(id, {});
    expect(output()).toContain('Character count matches declaration');
  });

  it('searches and browses canonical details and assets as static content without changing project configuration', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    const childProcess = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFile = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });

    try {
      expect(getGuiModuleAssets(typescriptModule())).toEqual(expect.arrayContaining([
        'README.md',
        'rules/type-patterns.md',
        'rules/tooling.md',
        'examples/README.md',
        'examples/runtime-boundary.ts',
        'examples/type-system.ts',
        'examples/monorepo-config/packages/app/index.ts',
        'examples/monorepo-config/packages/core/index.ts',
        'examples/monorepo-config/tsconfig.solution.json'
      ]));

      await session([
        { action: 'search' },
        { searchTerm: 'TypeScript' },
        { linkNow: false },
        { viewDetails: true },
        { moduleId: id },
        { asset: 'README.md' },
        { asset: 'rules/type-patterns.md' },
        { asset: 'examples/runtime-boundary.ts' },
        { asset: 'back' },
        { action: 'exit' }
      ], questions => {
        const selector = questions.find(question => question.name === 'moduleId');
        if (selector) {
          const choices = selector.choices.filter((choice: any) => choice.value === id);
          expect(choices).toHaveLength(1);
          expect(choices[0].name).toContain('TypeScript Standards');
          expect(choices[0].name).toContain('(coding-standards/typescript)');
          expect(choices[0].name).toContain('v2.1.0');
        }
      });

      for (const expected of [
        `ID: ${id}`,
        'Manifest name: typescript-standards',
        'Available version: 2.1.0',
        'Category: coding-standards',
        '# TypeScript Coding Standards',
        '# TypeScript Type System and API Patterns',
        'export function parseMessage'
      ]) expect(output()).toContain(expected);

      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFile).not.toHaveBeenCalled();
      expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFile.mockRestore();
    }
  });

  it('rejects an unavailable GUI asset without changing linked modules', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'browse-modules' },
      { moduleId: id },
      { asset: 'examples/missing.ts' },
      { action: 'exit' }
    ], undefined, 'Asset is unavailable in this module');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    expect(readConfig().modules).toEqual([sibling]);
    expect(readConfig().custom).toEqual({ preserve: true });
  });

  it('keeps an isolated GUI link scoped to the canonical module and preserves sibling settings', async () => {
    await session([
      { action: 'search' },
      { searchTerm: 'TypeScript' },
      { linkNow: true },
      { selectedModules: [id] },
      { confirm: true },
      { action: 'exit' }
    ], questions => {
      const checkbox = questions.find(question => question.name === 'selectedModules');
      if (!checkbox) return;
      expect(checkbox.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
      expect(readConfig().modules).toContainEqual(sibling);
      expect(readConfig().custom).toEqual({ preserve: true });
    });
    expect(readConfig().modules).toEqual([sibling, expect.objectContaining({
      name: id, version: '2.1.0', type: 'coding-standards'
    })]);
    expect(path.dirname(configPath)).toBe(path.join(project, '.augment'));
  });

  it('handles empty and unmatched GUI searches and a declined link without changing state', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: '   ' },
      { action: 'search' }, { searchTerm: 'no-such-typescript-module' },
      { action: 'search' }, { searchTerm: 'typescript-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' }
    ]);
    expect(output()).toContain('Cancelled.');
    expect(output()).toContain('No modules found matching "no-such-typescript-module"');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('validates runtime input independently from TypeScript declarations', () => {
    expect(parseMessageJson('{"kind":"message","text":"hello"}'))
      .toEqual({ kind: 'message', text: 'hello' });
    expect(parseMessage({ kind: 'message', text: 'hello', sentAt: 'today' }))
      .toEqual({ kind: 'message', text: 'hello', sentAt: 'today' });
    expect(() => parseMessage({ kind: 'message', text: 42 })).toThrow(TypeError);
    expect(() => parseMessage(null)).toThrow(TypeError);
    expect(() => parseMessageJson('{')).toThrow(SyntaxError);
  });
});

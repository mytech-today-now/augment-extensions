import { Command } from 'commander';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import {
  exportLinkedModules,
  importLinkedModules,
  importLinkedModulesCommand,
  LINKED_MODULE_LIST_FORMAT,
  LINKED_MODULE_LIST_SCHEMA_VERSION,
  parseLinkedModuleList,
  registerLinkedModulesCommands,
  serializeLinkedModuleList,
} from '../linked-modules';
import { resolveLinkTarget } from '../link';
import type { LinkedModuleRecord } from '../../utils/extensions-config';

interface ProjectFixture {
  root: string;
  configPath: string;
  listPath: string;
}

const TYPESCRIPT_MODULE = 'coding-standards/typescript';
const SECURITY_MODULE = 'domain-rules/security';
const EXPORT_TIME = new Date('2027-01-02T03:04:05.000Z');
const EXPORT_FILENAME = 'augx-linked-modules-2027-01-02-03-04-05.json';

function makeProject(modules: LinkedModuleRecord[] = []): ProjectFixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-linked-modules-'));
  const augmentDirectory = path.join(root, '.augment');
  fs.mkdirSync(augmentDirectory, { recursive: true });
  const configPath = path.join(augmentDirectory, 'extensions.json');
  fs.writeFileSync(configPath, JSON.stringify({ version: '1.0.0', modules }, null, 2));
  return { root, configPath, listPath: path.join(root, 'linked-list.json') };
}

function writeList(project: ProjectFixture, modules: Array<{ id: string; version: string }>, extra: object = {}): void {
  fs.writeFileSync(project.listPath, JSON.stringify({
    format: LINKED_MODULE_LIST_FORMAT,
    schemaVersion: LINKED_MODULE_LIST_SCHEMA_VERSION,
    modules,
    ...extra,
  }));
}

function localEntry(id: string): { id: string; version: string } {
  const target = resolveLinkTarget(id);
  return { id, version: target.version };
}

function readModules(project: ProjectFixture): LinkedModuleRecord[] {
  return JSON.parse(fs.readFileSync(project.configPath, 'utf8')).modules;
}

function cleanup(projects: ProjectFixture[]): void {
  for (const project of projects) fs.rmSync(project.root, { recursive: true, force: true });
}

describe('linked-module list export', () => {
  const projects: ProjectFixture[] = [];
  afterEach(() => cleanup(projects.splice(0)));

  it('serializes only linked modules with exact pins in stable order', () => {
    const serialized = serializeLinkedModuleList([
      { name: SECURITY_MODULE, version: '1.0.0' },
      { name: TYPESCRIPT_MODULE, version: '2.1.0' },
    ]);

    expect(JSON.parse(serialized)).toEqual({
      format: LINKED_MODULE_LIST_FORMAT,
      schemaVersion: 1,
      modules: [
        { id: TYPESCRIPT_MODULE, version: '2.1.0' },
        { id: SECURITY_MODULE, version: '1.0.0' },
      ],
    });
    expect(serialized.endsWith('\n')).toBe(true);
  });

  it('writes to a custom Unicode path and reports canonical linked entries', () => {
    const project = makeProject([
      { name: SECURITY_MODULE, version: '1.0.0' },
      { name: TYPESCRIPT_MODULE, version: '2.1.0' },
    ]);
    projects.push(project);
    const destination = path.join(project.root, 'Downloads folder ü');

    const result = exportLinkedModules({
      projectRoot: project.root,
      directory: destination,
      now: () => EXPORT_TIME,
    });
    const document = JSON.parse(fs.readFileSync(result.outputPath, 'utf8'));

    expect(result).toEqual({ outputPath: path.join(destination, EXPORT_FILENAME), moduleCount: 2 });
    expect(document.modules).toEqual([
      { id: TYPESCRIPT_MODULE, version: '2.1.0' },
      { id: SECURITY_MODULE, version: '1.0.0' },
    ]);
  });

  it('uses the injected Downloads path when no destination is supplied', () => {
    const project = makeProject([]);
    projects.push(project);
    const destination = path.join(project.root, 'OS Downloads');
    const resolver = jest.fn(() => destination);

    const result = exportLinkedModules({
      projectRoot: project.root,
      downloadsDirectoryResolver: resolver,
      now: () => EXPORT_TIME,
    });

    expect(resolver).toHaveBeenCalledTimes(1);
    expect(result.outputPath).toBe(path.join(destination, EXPORT_FILENAME));
    expect(result.moduleCount).toBe(0);
  });

  it('preserves an existing list and does not overwrite it', () => {
    const project = makeProject([]);
    projects.push(project);
    const destination = path.join(project.root, 'Downloads');
    fs.mkdirSync(destination);
    const outputPath = path.join(destination, EXPORT_FILENAME);
    fs.writeFileSync(outputPath, 'keep my file');

    expect(() => exportLinkedModules({
      projectRoot: project.root,
      directory: destination,
      now: () => EXPORT_TIME,
    }))
      .toThrow('Output file already exists');
    expect(fs.readFileSync(outputPath, 'utf8')).toBe('keep my file');
  });

  it('removes a partial output after a write failure', () => {
    const project = makeProject([]);
    projects.push(project);
    const destination = path.join(project.root, 'Downloads');
    const outputPath = path.join(destination, EXPORT_FILENAME);

    expect(() => exportLinkedModules({
      projectRoot: project.root,
      directory: destination,
      now: () => EXPORT_TIME,
      writeContents: () => { throw new Error('simulated disk failure'); },
    })).toThrow('simulated disk failure');
    expect(fs.existsSync(outputPath)).toBe(false);
  });
});

describe('linked-module list import', () => {
  const projects: ProjectFixture[] = [];
  const originalCwd = process.cwd();
  afterEach(() => {
    process.chdir(originalCwd);
    cleanup(projects.splice(0));
  });

  it('ignores unknown fields and adds only missing links idempotently', async () => {
    const unrelated = { name: 'workflows/beads', version: '1.0.0', custom: 'preserve' };
    const project = makeProject([unrelated]);
    projects.push(project);
    const requested = [localEntry(TYPESCRIPT_MODULE), localEntry(SECURITY_MODULE)];
    fs.writeFileSync(project.listPath, JSON.stringify({
      format: LINKED_MODULE_LIST_FORMAT,
      schemaVersion: LINKED_MODULE_LIST_SCHEMA_VERSION,
      modules: requested.map((entry) => ({ ...entry, futureEntryField: 'ignored' })),
      futureField: { ignored: true },
    }));
    const link = jest.fn(async (moduleId: string, _options: { version?: string }, root: string) => {
      const configPath = path.join(root, '.augment', 'extensions.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config.modules.push({ name: moduleId, version: requested.find((entry) => entry.id === moduleId)!.version });
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    });

    const first = await importLinkedModules(project.listPath, project.root, { link });
    const second = await importLinkedModules(project.listPath, project.root, { link });

    expect(first).toEqual({ newlyLinked: [TYPESCRIPT_MODULE, SECURITY_MODULE], alreadyLinked: 0 });
    expect(second).toEqual({ newlyLinked: [], alreadyLinked: 2 });
    expect(link).toHaveBeenCalledTimes(2);
    expect(readModules(project)).toEqual([
      unrelated,
      { name: TYPESCRIPT_MODULE, version: requested[0].version },
      { name: SECURITY_MODULE, version: requested[1].version },
    ]);
  });

  it('uses the ordinary local linker by default', async () => {
    const project = makeProject([]);
    projects.push(project);
    writeList(project, [localEntry(TYPESCRIPT_MODULE)]);

    const result = await importLinkedModules(project.listPath, project.root);

    expect(result).toEqual({ newlyLinked: [TYPESCRIPT_MODULE], alreadyLinked: 0 });
    expect(readModules(project).map((record) => record.name)).toEqual([TYPESCRIPT_MODULE]);
  });

  it('treats an empty list as a no-op without requiring initialization', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-linked-modules-empty-'));
    const project = { root, configPath: path.join(root, '.augment', 'extensions.json'), listPath: path.join(root, 'empty.json') };
    projects.push(project);
    writeList(project, []);
    fs.rmSync(path.join(root, '.augment'), { recursive: true, force: true });
    const link = jest.fn();

    await expect(importLinkedModules(project.listPath, root, { link })).resolves.toEqual({
      newlyLinked: [],
      alreadyLinked: 0,
    });
    expect(link).not.toHaveBeenCalled();
    expect(fs.existsSync(project.configPath)).toBe(false);
  });

  it('validates the complete file before any link operation', async () => {
    const project = makeProject([]);
    projects.push(project);
    const original = fs.readFileSync(project.configPath, 'utf8');
    const valid = localEntry(TYPESCRIPT_MODULE);
    const invalidDocuments = [
      '{not json',
      JSON.stringify({ format: 'other', schemaVersion: 1, modules: [valid] }),
      JSON.stringify({ format: LINKED_MODULE_LIST_FORMAT, schemaVersion: 99, modules: [valid] }),
      JSON.stringify({ format: LINKED_MODULE_LIST_FORMAT, schemaVersion: 1, modules: [{ id: 'unknown/module', version: '1.0.0' }] }),
      JSON.stringify({ format: LINKED_MODULE_LIST_FORMAT, schemaVersion: 1, modules: [{ id: 'bad id', version: '1.0.0' }] }),
      JSON.stringify({ format: LINKED_MODULE_LIST_FORMAT, schemaVersion: 1, modules: [{ id: TYPESCRIPT_MODULE, version: '1.0.0' }] }),
      JSON.stringify({ format: LINKED_MODULE_LIST_FORMAT, schemaVersion: 1, modules: [valid, valid] }),
      JSON.stringify({ format: LINKED_MODULE_LIST_FORMAT, schemaVersion: 1, modules: [{ id: TYPESCRIPT_MODULE }] }),
    ];

    for (const contents of invalidDocuments) {
      fs.writeFileSync(project.listPath, contents);
      const link = jest.fn();
      await expect(importLinkedModules(project.listPath, project.root, { link })).rejects.toThrow();
      expect(link).not.toHaveBeenCalled();
      expect(fs.readFileSync(project.configPath, 'utf8')).toBe(original);
    }
  });

  it('rejects directories and missing import files without mutation', async () => {
    const project = makeProject([]);
    projects.push(project);
    const original = fs.readFileSync(project.configPath, 'utf8');

    await expect(importLinkedModules(project.root, project.root)).rejects.toThrow('not a regular file');
    await expect(importLinkedModules(path.join(project.root, 'missing.json'), project.root)).rejects.toThrow('Could not access');
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(original);
  });

  it('reports unreadable list files before linking', async () => {
    const project = makeProject([]);
    projects.push(project);
    writeList(project, [localEntry(TYPESCRIPT_MODULE)]);
    const original = fs.readFileSync(project.configPath, 'utf8');
    const link = jest.fn();

    await expect(importLinkedModules(project.listPath, project.root, {
      link,
      readFile: () => { throw new Error('permission denied'); },
    })).rejects.toThrow('Could not read linked-module list');

    expect(link).not.toHaveBeenCalled();
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(original);
  });

  it('returns a nonzero command status for invalid input', async () => {
    const project = makeProject([]);
    projects.push(project);
    fs.writeFileSync(project.listPath, '{broken');
    process.chdir(project.root);
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    try {
      await expect(importLinkedModulesCommand(project.listPath)).resolves.toBe(1);
      expect(errorSpy.mock.calls.flat().map(String).join('\n')).toContain('not valid JSON');
      expect(readModules(project)).toEqual([]);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('rejects an existing pin conflict before linking any missing entry', async () => {
    const project = makeProject([{ name: SECURITY_MODULE, version: '9.9.9' }]);
    projects.push(project);
    writeList(project, [localEntry(TYPESCRIPT_MODULE), localEntry(SECURITY_MODULE)]);
    const link = jest.fn();

    await expect(importLinkedModules(project.listPath, project.root, { link })).rejects.toThrow('Import conflict');

    expect(link).not.toHaveBeenCalled();
    expect(readModules(project)).toEqual([{ name: SECURITY_MODULE, version: '9.9.9' }]);
  });

  it('preserves a different pin that appears after preflight instead of updating or unlinking it', async () => {
    const project = makeProject([]);
    projects.push(project);
    const requested = localEntry(TYPESCRIPT_MODULE);
    writeList(project, [requested]);
    const link = jest.fn(async (moduleId: string, options: { version?: string }, root: string) => {
      expect(options).toEqual({});
      const configPath = path.join(root, '.augment', 'extensions.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config.modules.push({ name: moduleId, version: '9.9.9' });
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    });
    const unlink = jest.fn();

    let failure: unknown;
    try {
      await importLinkedModules(project.listPath, project.root, { link, unlink });
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toContain('has a different version and was preserved');
    expect((failure as Error).message).toContain(`${TYPESCRIPT_MODULE} (v9.9.9)`);
    expect(unlink).not.toHaveBeenCalled();
    expect(readModules(project)).toEqual([{ name: TYPESCRIPT_MODULE, version: '9.9.9' }]);
  });

  it('rolls back new links after a later link failure and preserves pre-existing records', async () => {
    const original = { name: 'workflows/beads', version: '1.0.0', custom: 'preserve' };
    const project = makeProject([original]);
    projects.push(project);
    const requested = [localEntry(TYPESCRIPT_MODULE), localEntry(SECURITY_MODULE)];
    writeList(project, requested);
    const link = jest.fn(async (moduleId: string, _options: { version?: string }, root: string) => {
      if (moduleId === SECURITY_MODULE) throw new Error('simulated later link failure');
      const configPath = path.join(root, '.augment', 'extensions.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config.modules.push({ name: moduleId, version: requested[0].version });
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    });
    const unlink = jest.fn(async (moduleId: string, _options: { force?: boolean }, root: string) => {
      const configPath = path.join(root, '.augment', 'extensions.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config.modules = config.modules.filter((record: LinkedModuleRecord) => record.name !== moduleId);
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    });

    await expect(importLinkedModules(project.listPath, project.root, { link, unlink }))
      .rejects.toThrow(`Failed while linking ${SECURITY_MODULE}: simulated later link failure. Rolled back: ${TYPESCRIPT_MODULE}. No newly linked modules remain.`);

    expect(unlink).toHaveBeenCalledTimes(1);
    expect(readModules(project)).toEqual([original]);
  });

  it('reports new links that remain when rollback fails', async () => {
    const original = { name: 'workflows/beads', version: '1.0.0' };
    const project = makeProject([original]);
    projects.push(project);
    const requested = [localEntry(TYPESCRIPT_MODULE), localEntry(SECURITY_MODULE)];
    writeList(project, requested);
    const link = jest.fn(async (moduleId: string, _options: { version?: string }, root: string) => {
      const configPath = path.join(root, '.augment', 'extensions.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config.modules.push({ name: moduleId, version: requested.find((entry) => entry.id === moduleId)!.version });
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
      if (moduleId === SECURITY_MODULE) throw new Error('simulated later link failure');
    });
    const unlink = jest.fn(async (moduleId: string, _options: { force?: boolean }, root: string) => {
      if (moduleId === SECURITY_MODULE) throw new Error('simulated unlink failure');
      const configPath = path.join(root, '.augment', 'extensions.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config.modules = config.modules.filter((record: LinkedModuleRecord) => record.name !== moduleId);
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    });

    await expect(importLinkedModules(project.listPath, project.root, { link, unlink }))
      .rejects.toThrow(`Still linked from this import: ${SECURITY_MODULE} (v${requested[1].version})`);
    expect(unlink.mock.calls.map(([id]) => id)).toEqual([SECURITY_MODULE, TYPESCRIPT_MODULE]);
    expect(readModules(project)).toEqual([original, { name: SECURITY_MODULE, version: requested[1].version }]);
  });
});

describe('linked-module list CLI help', () => {
  it('registers distinct export and import commands with required options', () => {
    const program = new Command();
    registerLinkedModulesCommands(program);
    const group = program.commands.find((command) => command.name() === 'linked-modules');
    const help = group?.helpInformation() ?? '';
    const exportHelp = group?.commands.find((command) => command.name() === 'export')?.helpInformation() ?? '';

    expect(help).toContain('export');
    expect(help).toContain('import <file>');
    expect(exportHelp).toContain('--directory <folder>');
    expect(exportHelp).toContain('Downloads');
    expect(exportHelp).toContain('YYYY-MM-DD-HH-MM-SS');
    expect(exportHelp).toContain('never overwrites');
  });
});

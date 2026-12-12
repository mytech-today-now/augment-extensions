import * as fs from 'fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TestEnvironment } from '../../helpers/test-env';
import {
  loadExtensionsConfig,
  pinModuleVersion,
  withExtensionsConfigTransaction,
  writeExtensionsConfig
} from '@cli/utils/extensions-config';

const fsFailureState = vi.hoisted(() => ({
  failReadPath: null as string | null,
  failTemporaryWrite: false,
  failConfigWritePath: null as string | null,
  failRename: false
}));

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');

  return {
    ...actual,
    readFileSync: ((filePath: any, ...args: any[]) => {
      if (fsFailureState.failReadPath && String(filePath) === fsFailureState.failReadPath) {
        throw new Error('EACCES: simulated read failure');
      }
      return actual.readFileSync(filePath, ...args);
    }) as typeof actual.readFileSync,
    writeFileSync: ((filePath: any, ...args: any[]) => {
      const resolvedPath = String(filePath).replace(/\\/g, '/');
      const pathParts = resolvedPath.split('/');
      const parentDirectoryName = pathParts[pathParts.length - 2] ?? '';
      const isExtensionsConfigTemporary =
        pathParts[pathParts.length - 1] === 'extensions.json' && parentDirectoryName.startsWith('.extensions-');
      const targetPath = isExtensionsConfigTemporary
        ? `${pathParts.slice(0, -2).join('/')}/extensions.json`
        : resolvedPath;
      const configuredTarget = fsFailureState.failConfigWritePath?.replace(/\\/g, '/');
      if (
        (fsFailureState.failTemporaryWrite && isExtensionsConfigTemporary) ||
        (fsFailureState.failConfigWritePath !== null &&
          configuredTarget === targetPath)
      ) {
        actual.writeFileSync(filePath, '{"partial":', 'utf-8');
        throw new Error('simulated temporary write failure');
      }
      return actual.writeFileSync(filePath, ...args);
    }) as typeof actual.writeFileSync,
    renameSync: ((oldPath: any, newPath: any, ...args: any[]) => {
      if (fsFailureState.failRename) throw new Error('simulated atomic save failure');
      return actual.renameSync(oldPath, newPath, ...args);
    }) as typeof actual.renameSync
  };
});

describe('extensions config pin persistence', () => {
  let testEnv: TestEnvironment;

  beforeEach(async () => {
    fsFailureState.failReadPath = null;
    fsFailureState.failTemporaryWrite = false;
    fsFailureState.failConfigWritePath = null;
    fsFailureState.failRename = false;
    testEnv = new TestEnvironment();
    await testEnv.setup();
  });

  afterEach(async () => {
    fsFailureState.failReadPath = null;
    fsFailureState.failTemporaryWrite = false;
    fsFailureState.failConfigWritePath = null;
    fsFailureState.failRename = false;
    await testEnv.cleanup();
  });

  it('preserves the original bytes when the existing config is malformed JSON', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[broken';
    await fs.promises.writeFile(project.configPath, originalBytes);

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow('invalid JSON in .augment/extensions.json');
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
  });

  it.each([
    ['non-object root', '[]'],
    ['non-string config version', '{"version":1,"modules":[]}'],
    ['non-object settings', '{"modules":[],"settings":[]}'],
    ['missing modules array', '{"version":"1.0.0"}'],
    ['non-array modules', '{"modules":{}}'],
    ['null module record', '{"modules":[null]}'],
    ['module record without a name', '{"modules":[{"version":"1.0.0"}]}'],
    ['module record without a version', '{"modules":[{"name":"coding-standards/other"}]}']
  ])('preserves the original bytes when the config has a %s', async (_description, originalBytes) => {
    const project = await testEnv.createProject();
    await fs.promises.writeFile(project.configPath, originalBytes);

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow();
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
  });

  it.each([
    ['malformed', 'not-a-semver'],
    ['range', '^2.2.0'],
    ['dist-tag', 'latest']
  ])('rejects a %s pin version without touching the manifest', async (_kind, version) => {
    const project = await testEnv.createProject();
    const originalBytes = JSON.stringify({
      version: '1.0.0',
      modules: [{
        name: 'coding-standards/react',
        version: '19.0.0',
        pinnedAt: 'keep-this-pin',
        custom: { retained: true }
      }]
    }, null, 2);
    await fs.promises.writeFile(project.configPath, originalBytes);

    expect(() => pinModuleVersion('coding-standards/typescript', version, project.path))
      .toThrow(/semantic version/i);
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-config-'))).toEqual([]);
  });

  it.each([
    ['stable', '2.2.0'],
    ['prerelease', '2.2.0-beta.1']
  ])('persists an exact %s semantic version', async (_kind, version) => {
    const project = await testEnv.createProject();

    pinModuleVersion('coding-standards/typescript', version, project.path);

    const saved = JSON.parse(fs.readFileSync(project.configPath, 'utf8'));
    expect(saved.modules[0]).toEqual(expect.objectContaining({
      name: 'coding-standards/typescript',
      version,
      pinnedAt: expect.any(String)
    }));
  });

  it('reports unreadable existing config without replacing its bytes', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[]}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fsFailureState.failReadPath = project.configPath;

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow('EACCES: simulated read failure');
    fsFailureState.failReadPath = null;
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
  });

  it('updates the target pin while preserving unrelated records and custom keys', async () => {
    const project = await testEnv.createProject();
    const initialConfig = {
      version: '1.0.0',
      customRoot: { retained: true },
      modules: [
        {
          name: 'coding-standards/typescript',
          version: '2.1.0',
          pinnedAt: 'old-pin',
          customModule: { retained: 'target' }
        },
        {
          name: 'coding-standards/react',
          version: '19.0.0',
          customModule: { retained: 'sibling' }
        }
      ]
    };
    await fs.promises.writeFile(project.configPath, JSON.stringify(initialConfig, null, 2));

    pinModuleVersion('coding-standards/typescript', '2.2.0', project.path);

    const saved = JSON.parse(fs.readFileSync(project.configPath, 'utf8'));
    expect(saved.customRoot).toEqual(initialConfig.customRoot);
    expect(saved.modules[0]).toEqual({
      ...initialConfig.modules[0],
      version: '2.2.0',
      pinnedAt: expect.any(String)
    });
    expect(saved.modules[1]).toEqual(initialConfig.modules[1]);
  });

  it('loads the current snapshot under the shared transaction and validates candidates before commit', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[],"customRoot":{"keep":true}}';
    await fs.promises.writeFile(project.configPath, originalBytes);

    expect(() => withExtensionsConfigTransaction(project.path, (transaction) => {
      expect(transaction.initialContents).toBe(originalBytes);
      expect(transaction.loaded.valid).toBe(true);
      expect(() => transaction.commit({ modules: [{ name: 'invalid', version: '' }] }))
        .toThrow(/Refusing to save/);
    })).not.toThrow();

    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.existsSync(`${project.configPath}.lock`)).toBe(false);
  });

  it('fails closed on a held lock and reports safe recovery paths without running the mutation', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[]}';
    const lockPath = `${project.configPath}.lock`;
    await fs.promises.writeFile(project.configPath, originalBytes);
    await fs.promises.writeFile(lockPath, JSON.stringify({
      pid: 42,
      token: 'held-by-test',
      startedAt: new Date().toISOString()
    }));
    const mutation = vi.fn();

    expect(() => withExtensionsConfigTransaction(project.path, mutation, { lockTimeoutMs: 20 }))
      .toThrow(new RegExp(`${project.configPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.*42.*${lockPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.*remove that exact lock file`));
    expect(mutation).not.toHaveBeenCalled();
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(JSON.parse(fs.readFileSync(project.configPath, 'utf8'))).toEqual({ version: '1.0.0', modules: [] });
  });

  it('preserves original bytes when the atomic save fails', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[{"name":"coding-standards/react","version":"19.0.0"}]}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fsFailureState.failRename = true;

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow(/Could not save .*previous configuration was preserved/);
    fsFailureState.failRename = false;
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-config-'))).toEqual([]);
  });

  it('preserves original bytes when writing the temporary config fails', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[{"name":"coding-standards/react","version":"19.0.0"}]}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fsFailureState.failTemporaryWrite = true;

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow(/Could not save .*previous configuration was preserved/);
    fsFailureState.failTemporaryWrite = false;
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-config-'))).toEqual([]);
  });

  it('preserves the previous manifest when the shared writer partially writes before failing', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[],"customRoot":{"keep":true}}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fsFailureState.failConfigWritePath = project.configPath;

    expect(() => writeExtensionsConfig(project.path, {
      version: '2.0.0',
      modules: [],
      customRoot: { keep: false }
    })).toThrow('simulated temporary write failure');

    fsFailureState.failConfigWritePath = null;
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-config-'))).toEqual([]);
  });

  it('atomically replaces an existing manifest on Windows and POSIX while preserving custom keys and mode', async () => {
    const project = await testEnv.createProject();
    const customConfig = {
      version: '1.0.0',
      customRoot: { keep: true },
      modules: [{ name: 'coding-standards/typescript', version: '5.0.0', customModule: 'keep' }]
    };
    await fs.promises.writeFile(project.configPath, '{"modules":[]}');
    if (process.platform !== 'win32') fs.chmodSync(project.configPath, 0o640);

    writeExtensionsConfig(project.path, customConfig);

    expect(JSON.parse(fs.readFileSync(project.configPath, 'utf8'))).toEqual(customConfig);
    if (process.platform !== 'win32') {
      expect(fs.statSync(project.configPath).mode & 0o777).toBe(0o640);
    }
  });

  it('keeps a read-only manifest intact when Windows rejects atomic replacement', async () => {
    if (process.platform !== 'win32') return;

    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[]}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fs.chmodSync(project.configPath, 0o444);

    expect(() => writeExtensionsConfig(project.path, { version: '2.0.0', modules: [] }))
      .toThrow(/EPERM|permission|operation not permitted/i);

    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.statSync(project.configPath).mode & 0o777).toBe(0o444);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-config-'))).toEqual([]);
    fs.chmodSync(project.configPath, 0o666);
  });

  it('returns invalid when a root value is not an object', async () => {
    const project = await testEnv.createProject();
    await fs.promises.writeFile(project.configPath, 'null');

    expect(loadExtensionsConfig(project.path)).toMatchObject({ exists: true, valid: false });
  });
});

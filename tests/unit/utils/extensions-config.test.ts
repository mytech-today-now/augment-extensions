import * as fs from 'fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TestEnvironment } from '../../helpers/test-env';
import {
  loadExtensionsConfig,
  pinModuleVersion
} from '@cli/utils/extensions-config';

const fsFailureState = vi.hoisted(() => ({
  failReadPath: null as string | null,
  failTemporaryWrite: false,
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
      if (fsFailureState.failTemporaryWrite && String(filePath).includes('.extensions-pin-')) {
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
    fsFailureState.failRename = false;
    testEnv = new TestEnvironment();
    await testEnv.setup();
  });

  afterEach(async () => {
    fsFailureState.failReadPath = null;
    fsFailureState.failTemporaryWrite = false;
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

  it('preserves original bytes when the atomic save fails', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[{"name":"coding-standards/react","version":"19.0.0"}]}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fsFailureState.failRename = true;

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow('simulated atomic save failure');
    fsFailureState.failRename = false;
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-pin-'))).toEqual([]);
  });

  it('preserves original bytes when writing the temporary config fails', async () => {
    const project = await testEnv.createProject();
    const originalBytes = '{"version":"1.0.0","modules":[{"name":"coding-standards/react","version":"19.0.0"}]}';
    await fs.promises.writeFile(project.configPath, originalBytes);
    fsFailureState.failTemporaryWrite = true;

    expect(() => pinModuleVersion('coding-standards/typescript', '2.2.0', project.path))
      .toThrow('simulated temporary write failure');
    fsFailureState.failTemporaryWrite = false;
    expect(fs.readFileSync(project.configPath, 'utf8')).toBe(originalBytes);
    expect(fs.readdirSync(project.augmentDir).filter((name) => name.startsWith('.extensions-pin-'))).toEqual([]);
  });

  it('returns invalid when a root value is not an object', async () => {
    const project = await testEnv.createProject();
    await fs.promises.writeFile(project.configPath, 'null');

    expect(loadExtensionsConfig(project.path)).toMatchObject({ exists: true, valid: false });
  });
});

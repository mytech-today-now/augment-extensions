import * as os from 'os';
import * as path from 'path';
import * as moduleSystem from '../../utils/module-system';
import { createCommand } from '../module-management';

const fs = require('fs') as typeof import('fs');
const moduleName = 'retryable-module';

describe('createCommand module scaffolding', () => {
  let fixtureRoot: string;
  let modulesRoot: string;
  let modulePath: string;

  function temporaryScaffolds(): string[] {
    const parentPath = path.dirname(modulePath);
    if (!fs.existsSync(parentPath)) {
      return [];
    }

    return fs.readdirSync(parentPath)
      .filter((entry: string) => entry.startsWith(`.${moduleName}.tmp-`));
  }

  function expectScaffoldIsValid(): void {
    const moduleJson = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf-8'));
    const metadataJson = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf-8'));
    const calculatedCount = moduleSystem.calculateModuleCharacterCount(modulePath);

    expect(moduleJson.augment.characterCount).toBe(calculatedCount);
    expect(metadataJson.characterCount).toBe(calculatedCount);
    expect(moduleSystem.validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(temporaryScaffolds()).toEqual([]);
  }

  async function expectCreateToFail(): Promise<void> {
    await expect(createCommand(moduleName)).rejects.toThrow('process.exit called');
  }

  beforeEach(() => {
    fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-module-create-'));
    modulesRoot = path.join(fixtureRoot, 'modules');
    modulePath = path.join(modulesRoot, 'coding-standards', moduleName);

    jest.spyOn(moduleSystem, 'getModulesDir').mockReturnValue(modulesRoot);
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    jest.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('process.exit called');
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    fs.rmSync(fixtureRoot, { recursive: true, force: true });
  });

  it('publishes a scaffold after its character count converges and validation passes', async () => {
    await createCommand(moduleName);

    expect(fs.existsSync(modulePath)).toBe(true);
    expectScaffoldIsValid();
  });

  it('cleans up and permits a retry after every scaffold write fails', async () => {
    const baselineWriteSpy = jest.spyOn(fs, 'writeFileSync');
    await createCommand(moduleName);
    const writeCount = baselineWriteSpy.mock.calls.length;
    baselineWriteSpy.mockRestore();
    expect(writeCount).toBeGreaterThan(0);

    fs.rmSync(modulePath, { recursive: true, force: true });

    for (let failedWrite = 1; failedWrite <= writeCount; failedWrite++) {
      let observedWrites = 0;
      const writeFile = fs.writeFileSync;
      const writeSpy = jest.spyOn(fs, 'writeFileSync').mockImplementation((filePath, data, options) => {
        observedWrites++;
        if (observedWrites === failedWrite) {
          throw new Error(`injected write failure ${failedWrite}`);
        }

        return writeFile(filePath, data, options);
      });

      await expectCreateToFail();
      expect(observedWrites).toBe(failedWrite);
      writeSpy.mockRestore();

      expect(fs.existsSync(modulePath)).toBe(false);
      expect(temporaryScaffolds()).toEqual([]);

      await createCommand(moduleName);
      expectScaffoldIsValid();
      fs.rmSync(modulePath, { recursive: true, force: true });
    }
  });

  it('cleans up after character counting fails and allows a retry', async () => {
    const countSpy = jest.spyOn(moduleSystem, 'calculateModuleCharacterCount')
      .mockImplementationOnce(() => {
        throw new Error('injected character-count failure');
      });

    await expectCreateToFail();
    countSpy.mockRestore();

    expect(fs.existsSync(modulePath)).toBe(false);
    expect(temporaryScaffolds()).toEqual([]);

    await createCommand(moduleName);
    expectScaffoldIsValid();
  });

  it('cleans up when validation rejects the staged scaffold and allows a retry', async () => {
    const validationSpy = jest.spyOn(moduleSystem, 'validateModuleStructure').mockReturnValueOnce({
      valid: false,
      errors: ['injected validation failure'],
      warnings: []
    });

    await expectCreateToFail();
    validationSpy.mockRestore();

    expect(fs.existsSync(modulePath)).toBe(false);
    expect(temporaryScaffolds()).toEqual([]);

    await createCommand(moduleName);
    expectScaffoldIsValid();
  });

  it('cleans up after the final rename fails and allows a retry', async () => {
    const renameSpy = jest.spyOn(fs, 'renameSync').mockImplementationOnce(() => {
      throw new Error('injected final rename failure');
    });

    await expectCreateToFail();
    renameSpy.mockRestore();

    expect(fs.existsSync(modulePath)).toBe(false);
    expect(temporaryScaffolds()).toEqual([]);

    await createCommand(moduleName);
    expectScaffoldIsValid();
  });

  it('preserves a destination and user file created before a failed final rename', async () => {
    const userFile = path.join(modulePath, 'user-owned.txt');
    const renameSpy = jest.spyOn(fs, 'renameSync').mockImplementationOnce(() => {
      fs.mkdirSync(modulePath, { recursive: true });
      fs.writeFileSync(userFile, 'preserve this file', 'utf-8');
      throw new Error('injected destination conflict at final rename');
    });

    await expectCreateToFail();
    renameSpy.mockRestore();

    expect(fs.readFileSync(userFile, 'utf-8')).toBe('preserve this file');
    expect(temporaryScaffolds()).toEqual([]);
    await expectCreateToFail();
    expect(fs.readFileSync(userFile, 'utf-8')).toBe('preserve this file');
  });

  it('does not remove a module directory or user file that existed before creation', async () => {
    const userFile = path.join(modulePath, 'user-owned.txt');
    fs.mkdirSync(modulePath, { recursive: true });
    fs.writeFileSync(userFile, 'preserve this file', 'utf-8');

    await expectCreateToFail();

    expect(fs.readFileSync(userFile, 'utf-8')).toBe('preserve this file');
    expect(temporaryScaffolds()).toEqual([]);
  });
});

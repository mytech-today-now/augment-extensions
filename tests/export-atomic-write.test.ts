import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as os from 'os';
import * as path from 'path';

const faults = vi.hoisted(() => ({
  failStagedWrite: false,
  failStagedWriteAt: 0,
  stagedWriteCount: 0,
  failOpenTarget: null as string | null,
  failReplace: false,
  failPromotionTarget: null as string | null,
  failRollbackTarget: null as string | null,
  failUnlinkCount: 0,
}));

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');
  const openSync = vi.fn((...args: unknown[]) => {
    const candidatePath = String(args[0]).replace(/\\/g, '/');
    const failedPath = faults.failOpenTarget?.replace(/\\/g, '/');
    const failedBasename = failedPath?.split('/').pop();
    const failedDirectory = failedPath?.slice(0, failedPath.lastIndexOf('/'));
    if (
      failedBasename &&
      failedDirectory &&
      candidatePath.startsWith(`${failedDirectory}/.`) &&
      candidatePath.includes(`.${failedBasename}.`)
    ) {
      const error = new Error('PRIVATE_PERMISSION_FAILURE') as NodeJS.ErrnoException;
      error.code = 'EACCES';
      throw error;
    }
    return (actual.openSync as unknown as (...openArgs: unknown[]) => number)(...args);
  }) as unknown as typeof actual.openSync;
  const writeFileSync = vi.fn((...args: unknown[]) => {
    if (typeof args[0] === 'number') {
      faults.stagedWriteCount += 1;
    }
    if (
      typeof args[0] === 'number' &&
      (faults.failStagedWrite || faults.failStagedWriteAt === faults.stagedWriteCount)
    ) {
      const partial = Buffer.isBuffer(args[1])
        ? args[1].subarray(0, 8)
        : Buffer.from(String(args[1]), 'utf-8').subarray(0, 8);
      if (partial.length > 0) {
        (actual.writeSync as unknown as (
          fd: number,
          buffer: Buffer,
          offset: number,
          length: number
        ) => number)(args[0], partial, 0, partial.length);
      }
      throw new Error('PRIVATE_STAGED_WRITE_FAILURE');
    }

    return (actual.writeFileSync as unknown as (...writeArgs: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.writeFileSync;
  const renameSync = vi.fn((...args: unknown[]) => {
    const targetPath = String(args[1]);
    const stagedPath = String(args[0]);
    if (
      faults.failRollbackTarget === targetPath &&
      stagedPath.includes('.backup.')
    ) {
      throw new Error('PRIVATE_ROLLBACK_FAILURE');
    }
    if (faults.failReplace || faults.failPromotionTarget === targetPath) {
      const error = new Error('PRIVATE_REPLACE_FAILURE') as NodeJS.ErrnoException;
      error.code = 'EACCES';
      throw error;
    }
    return (actual.renameSync as unknown as (...renameArgs: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.renameSync;
  const unlinkSync = vi.fn((...args: unknown[]) => {
    if (faults.failUnlinkCount > 0) {
      faults.failUnlinkCount -= 1;
      throw new Error('PRIVATE_CLEANUP_FAILURE');
    }
    return (actual.unlinkSync as unknown as (...unlinkArgs: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.unlinkSync;

  return {
    ...actual,
    default: actual,
    openSync,
    writeFileSync,
    renameSync,
    unlinkSync,
  };
});

import * as fs from 'fs';
import { _exportInternals } from '@cli/commands/export';
import {
  AtomicFileTransactionError,
  writeFilesAtomicallySync,
} from '@cli/utils/atomic-file';

describe('atomic export output writes', () => {
  let directory: string;
  let targetPath: string;
  let previousBytes: Buffer;

  beforeEach(() => {
    faults.failStagedWrite = false;
    faults.failStagedWriteAt = 0;
    faults.stagedWriteCount = 0;
    faults.failOpenTarget = null;
    faults.failReplace = false;
    faults.failPromotionTarget = null;
    faults.failRollbackTarget = null;
    faults.failUnlinkCount = 0;
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-export-atomic-'));
    targetPath = path.join(directory, 'rules.md');
    previousBytes = Buffer.from('previous complete guidance\r\n', 'utf-8');
    fs.writeFileSync(targetPath, previousBytes);
  });

  afterEach(() => {
    faults.failStagedWrite = false;
    faults.failStagedWriteAt = 0;
    faults.stagedWriteCount = 0;
    faults.failOpenTarget = null;
    faults.failReplace = false;
    faults.failPromotionTarget = null;
    faults.failRollbackTarget = null;
    faults.failUnlinkCount = 0;
    fs.rmSync(directory, { recursive: true, force: true });
  });

  it('preserves prior bytes and removes the staged file after a partial temp write', () => {
    faults.failStagedWrite = true;

    expect(() => _exportInternals.writeFileLF(targetPath, 'new guidance\n')).toThrow(
      'PRIVATE_STAGED_WRITE_FAILURE'
    );
    expect(fs.readFileSync(targetPath)).toEqual(previousBytes);
    expect(fs.readdirSync(directory)).toEqual(['rules.md']);
  });

  it('preserves prior bytes and removes the staged file when replacement fails', () => {
    faults.failReplace = true;

    expect(() => _exportInternals.writeFileLF(targetPath, 'new guidance\n')).toThrow(
      'PRIVATE_REPLACE_FAILURE'
    );
    expect(fs.readFileSync(targetPath)).toEqual(previousBytes);
    expect(fs.readdirSync(directory)).toEqual(['rules.md']);
  });

  it('writes exact LF bytes and returns the normalized byte count', () => {
    const generated = '# First\r\nSecond\rThird\n';
    const expected = Buffer.from('# First\nSecond\nThird\n', 'utf-8');

    const bytes = _exportInternals.writeFileLF(targetPath, generated);

    expect(fs.readFileSync(targetPath)).toEqual(expected);
    expect(bytes).toBe(expected.byteLength);
    expect(fs.readFileSync(targetPath, 'utf-8')).not.toContain('\r');
  });

  it('stages all targets, restores target one when target two promotion fails, then converges on retry', () => {
    const targets = [0, 1, 2].map((index) => path.join(directory, `target-${index}.md`));
    const previous = targets.map((filePath, index) => {
      const contents = Buffer.from(`previous ${index}\r\n`, 'utf-8');
      fs.writeFileSync(filePath, contents);
      return contents;
    });
    const unrelatedPath = path.join(directory, 'unrelated.txt');
    fs.writeFileSync(unrelatedPath, 'preserve me\n', 'utf-8');
    const generated = targets.map((_, index) => Buffer.from(`generated ${index}\n`, 'utf-8'));
    const changes = targets.map((filePath, index) => ({
      targetPath: filePath,
      contents: generated[index],
    }));

    faults.failPromotionTarget = targets[1];
    const transactionError = expectTransactionError(() => writeFilesAtomicallySync(changes));

    expect(transactionError.report.phase).toBe('promotion');
    expect(transactionError.report.errorCode).toBe('EACCES');
    expect(transactionError.report.failedTargetPath).toBe(targets[1]);
    expect(transactionError.report.entries.map((entry) => entry.state)).toEqual([
      'old',
      'old',
      'old',
    ]);
    expect(transactionError.report.entries[0].operation).toBe('restored');
    expect(fs.readFileSync(targets[0])).toEqual(previous[0]);
    expect(fs.readFileSync(targets[1])).toEqual(previous[1]);
    expect(fs.readFileSync(targets[2])).toEqual(previous[2]);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
    expect(fs.readdirSync(directory)).toHaveLength(5);

    faults.failPromotionTarget = null;
    writeFilesAtomicallySync(changes);

    expect(targets.map((filePath) => fs.readFileSync(filePath))).toEqual(generated);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
    expect(fs.readdirSync(directory)).toHaveLength(5);
  });

  it('leaves every destination unchanged when first-target promotion fails, then converges on retry', () => {
    const targets = [0, 1, 2].map((index) => path.join(directory, `first-${index}.md`));
    const previous = targets.map((filePath, index) => {
      const contents = Buffer.from(`old ${index}\r\n`, 'utf-8');
      fs.writeFileSync(filePath, contents);
      return contents;
    });
    const unrelatedPath = path.join(directory, 'unrelated.txt');
    fs.writeFileSync(unrelatedPath, 'preserve me\n', 'utf-8');
    const generated = targets.map((_, index) => Buffer.from(`new ${index}\n`, 'utf-8'));
    const changes = targets.map((filePath, index) => ({
      targetPath: filePath,
      contents: generated[index],
    }));
    faults.failPromotionTarget = targets[0];

    const transactionError = expectTransactionError(() => writeFilesAtomicallySync(changes));

    expect(transactionError.report.phase).toBe('promotion');
    expect(transactionError.report.errorCode).toBe('EACCES');
    expect(transactionError.report.failedTargetPath).toBe(targets[0]);
    expect(transactionError.report.entries.map((entry) => entry.state)).toEqual([
      'old',
      'old',
      'old',
    ]);
    expect(transactionError.report.recoveryPaths).toEqual([]);
    expect(targets.map((filePath) => fs.readFileSync(filePath))).toEqual(previous);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
    expect(fs.readdirSync(directory)).toHaveLength(5);

    faults.failPromotionTarget = null;
    writeFilesAtomicallySync(changes);

    expect(targets.map((filePath) => fs.readFileSync(filePath))).toEqual(generated);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
    expect(fs.readdirSync(directory)).toHaveLength(5);
  });

  it('leaves every destination untouched when staging a later target fails', () => {
    const targets = [0, 1, 2].map((index) => path.join(directory, `stage-${index}.md`));
    const previous = targets.map((filePath, index) => {
      const contents = Buffer.from(`old ${index}\n`, 'utf-8');
      fs.writeFileSync(filePath, contents);
      return contents;
    });
    const unrelatedPath = path.join(directory, 'unrelated.txt');
    fs.writeFileSync(unrelatedPath, 'preserve me\n', 'utf-8');
    faults.failStagedWriteAt = 4;

    const transactionError = expectTransactionError(() => writeFilesAtomicallySync(
      targets.map((filePath, index) => ({ targetPath: filePath, contents: `new ${index}\n` }))
    ));

    expect(transactionError.report.phase).toBe('staging');
    expect(transactionError.report.failedTargetPath).toBe(targets[1]);
    expect(targets.map((filePath) => fs.readFileSync(filePath))).toEqual(previous);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
    expect(transactionError.report.recoveryPaths).toEqual([]);
    expect(fs.readdirSync(directory)).toHaveLength(5);
  });

  it('keeps all targets unchanged when a permission error prevents staging', () => {
    const firstTarget = targetPath;
    const previousFirst = fs.readFileSync(firstTarget);
    const unrelatedPath = path.join(directory, 'unrelated.txt');
    fs.writeFileSync(unrelatedPath, 'preserve me\n', 'utf-8');

    let secondTarget: string;
    let restrictedDirectory: string | undefined;
    if (process.platform === 'win32') {
      secondTarget = path.join(directory, 'permission-blocked.md');
      fs.writeFileSync(secondTarget, 'previous second\n', 'utf-8');
      faults.failOpenTarget = secondTarget;
    } else {
      restrictedDirectory = path.join(directory, 'permission-blocked');
      fs.mkdirSync(restrictedDirectory);
      secondTarget = path.join(restrictedDirectory, 'rules.md');
      fs.writeFileSync(secondTarget, 'previous second\n', 'utf-8');
      fs.chmodSync(restrictedDirectory, 0o555);
    }
    const previousSecond = fs.readFileSync(secondTarget);

    try {
      const transactionError = expectTransactionError(() => writeFilesAtomicallySync([
        { targetPath: firstTarget, contents: 'new first\n' },
        { targetPath: secondTarget, contents: 'new second\n' },
      ]));

      expect(transactionError.report.phase).toBe('staging');
      expect(transactionError.report.errorCode).toBe('EACCES');
      expect(transactionError.report.recoveryPaths).toEqual([]);
      expect(fs.readFileSync(firstTarget)).toEqual(previousFirst);
      expect(fs.readFileSync(secondTarget)).toEqual(previousSecond);
      expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
      expect(fs.readdirSync(directory).sort()).toEqual(
        restrictedDirectory
          ? ['permission-blocked', 'rules.md', 'unrelated.txt']
          : ['permission-blocked.md', 'rules.md', 'unrelated.txt']
      );
      if (restrictedDirectory) {
        expect(fs.readdirSync(restrictedDirectory)).toEqual(['rules.md']);
      }
    } finally {
      if (restrictedDirectory) fs.chmodSync(restrictedDirectory, 0o755);
      faults.failOpenTarget = null;
    }
  });

  it('reports cleanup failures only after verifying every committed target', () => {
    const targets = [0, 1].map((index) => path.join(directory, `cleanup-${index}.md`));
    const generated = targets.map((_, index) => Buffer.from(`new ${index}\n`, 'utf-8'));
    targets.forEach((filePath, index) => fs.writeFileSync(filePath, `old ${index}\n`, 'utf-8'));
    const unrelatedPath = path.join(directory, 'unrelated.txt');
    fs.writeFileSync(unrelatedPath, 'preserve me\n', 'utf-8');
    faults.failUnlinkCount = 2;

    const transactionError = expectTransactionError(() => writeFilesAtomicallySync(
      targets.map((filePath, index) => ({ targetPath: filePath, contents: generated[index] }))
    ));

    expect(transactionError.report.phase).toBe('cleanup');
    expect(transactionError.report.entries.map((entry) => entry.state)).toEqual(['new', 'new']);
    expect(transactionError.report.recoveryPaths).toHaveLength(2);
    expect(targets.map((filePath) => fs.readFileSync(filePath))).toEqual(generated);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
  });

  it('retains exact backups when rollback fails and allows a verified manual recovery and retry', () => {
    const targets = [0, 1, 2].map((index) => path.join(directory, `recovery-${index}.md`));
    const previous = targets.map((filePath, index) => {
      const contents = Buffer.from(`old ${index}\r\n`, 'utf-8');
      fs.writeFileSync(filePath, contents);
      return contents;
    });
    const unrelatedPath = path.join(directory, 'unrelated.txt');
    fs.writeFileSync(unrelatedPath, 'preserve me\n', 'utf-8');
    const generated = targets.map((_, index) => Buffer.from(`new ${index}\n`, 'utf-8'));
    const changes = targets.map((filePath, index) => ({
      targetPath: filePath,
      contents: generated[index],
    }));
    faults.failPromotionTarget = targets[1];
    faults.failRollbackTarget = targets[0];

    const transactionError = expectTransactionError(() => writeFilesAtomicallySync(changes));
    const firstEntry = transactionError.report.entries[0];

    expect(transactionError.report.phase).toBe('rollback');
    expect(firstEntry.state).toBe('new');
    expect(firstEntry.backupPath).toBeDefined();
    expect(transactionError.report.recoveryPaths).toContain(firstEntry.backupPath);
    expect(fs.readFileSync(firstEntry.backupPath!)).toEqual(previous[0]);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');

    faults.failPromotionTarget = null;
    faults.failRollbackTarget = null;
    fs.renameSync(firstEntry.backupPath!, targets[0]);
    for (const recoveryPath of transactionError.report.recoveryPaths) {
      if (recoveryPath !== firstEntry.backupPath && fs.existsSync(recoveryPath)) {
        fs.unlinkSync(recoveryPath);
      }
    }
    expect(fs.readFileSync(targets[0])).toEqual(previous[0]);

    writeFilesAtomicallySync(changes);
    expect(targets.map((filePath) => fs.readFileSync(filePath))).toEqual(generated);
    expect(fs.readFileSync(unrelatedPath, 'utf-8')).toBe('preserve me\n');
    expect(fs.readdirSync(directory)).toHaveLength(5);
  });
});

function expectTransactionError(action: () => void): AtomicFileTransactionError {
  try {
    action();
  } catch (error) {
    if (error instanceof AtomicFileTransactionError) {
      return error;
    }
    throw error;
  }
  throw new Error('Expected an atomic file transaction failure.');
}

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as os from 'os';
import * as path from 'path';

const faults = vi.hoisted(() => ({
  failStagedWrite: false,
  failReplace: false,
}));

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');
  const writeFileSync = vi.fn((...args: unknown[]) => {
    if (typeof args[0] === 'number' && faults.failStagedWrite) {
      const partial = Buffer.from(String(args[1]), 'utf-8').subarray(0, 8);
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
    if (faults.failReplace) {
      throw new Error('PRIVATE_REPLACE_FAILURE');
    }
    return (actual.renameSync as unknown as (...renameArgs: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.renameSync;

  return {
    ...actual,
    default: actual,
    writeFileSync,
    renameSync,
  };
});

import * as fs from 'fs';
import { _exportInternals } from '@cli/commands/export';

describe('atomic export output writes', () => {
  let directory: string;
  let targetPath: string;
  let previousBytes: Buffer;

  beforeEach(() => {
    faults.failStagedWrite = false;
    faults.failReplace = false;
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-export-atomic-'));
    targetPath = path.join(directory, 'rules.md');
    previousBytes = Buffer.from('previous complete guidance\r\n', 'utf-8');
    fs.writeFileSync(targetPath, previousBytes);
  });

  afterEach(() => {
    faults.failStagedWrite = false;
    faults.failReplace = false;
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
});

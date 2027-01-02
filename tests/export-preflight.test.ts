import { createHash } from 'crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as os from 'os';
import * as path from 'path';
import type { ResolvedModule } from '@cli/adapters/types';

const resolverState = vi.hoisted(() => ({ modules: [] as ResolvedModule[], calls: 0 }));
const fsState = vi.hoisted(() => ({
  failReadPath: null as string | null,
  failWritePath: null as string | null,
  failUnlinkCount: 0,
  writePaths: [] as string[],
}));

vi.mock('@cli/lib/module-resolver', async () => {
  const actual = await vi.importActual<typeof import('@cli/lib/module-resolver')>(
    '@cli/lib/module-resolver'
  );
  return {
    ...actual,
    resolveLinkedModules: () => {
      resolverState.calls += 1;
      return resolverState.modules;
    },
  };
});

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');
  const readFileSync = vi.fn((...args: unknown[]) => {
    if (String(args[0]) === fsState.failReadPath) {
      throw new Error('PRIVATE_TEST_READ_DETAIL');
    }
    return (actual.readFileSync as unknown as (...a: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.readFileSync;
  const writeFileSync = vi.fn((...args: unknown[]) => {
    return (actual.writeFileSync as unknown as (...a: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.writeFileSync;
  const renameSync = vi.fn((...args: unknown[]) => {
    const targetPath = String(args[1]);
    fsState.writePaths.push(targetPath);
    if (targetPath === fsState.failWritePath) {
      throw new Error('PRIVATE_TEST_WRITE_DETAIL');
    }
    return (actual.renameSync as unknown as (...a: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.renameSync;
  const unlinkSync = vi.fn((...args: unknown[]) => {
    if (fsState.failUnlinkCount > 0) {
      fsState.failUnlinkCount -= 1;
      throw new Error('PRIVATE_TEST_UNLINK_DETAIL');
    }
    return (actual.unlinkSync as unknown as (...a: unknown[]) => unknown)(...args);
  }) as unknown as typeof actual.unlinkSync;
  return {
    ...actual,
    default: actual,
    readFileSync,
    writeFileSync,
    renameSync,
    unlinkSync,
  };
});

import * as fs from 'fs';
import { exportCommand } from '@cli/commands/export';
import { EXIT } from '@cli/lib/export-runner';

const FIXED_TIMESTAMP = '2026-12-13T00:00:00Z';
const TARGETS = [
  { id: 'agents-md', relPath: 'AGENTS.md' },
  { id: 'agents-skills', relPath: path.join('.agents', 'skills', 'augx-guidance', 'SKILL.md') },
  { id: 'claude-code', relPath: 'CLAUDE.md' },
  { id: 'claude-skills', relPath: path.join('.claude', 'skills', 'augx-guidance', 'SKILL.md') },
  { id: 'copilot', relPath: path.join('.github', 'copilot-instructions.md') },
  { id: 'cursor', relPath: path.join('.cursor', 'rules', 'augx.mdc') },
  { id: 'windsurf', relPath: '.windsurfrules' },
] as const;

function makeModule(ruleBody: string): ResolvedModule {
  return {
    id: 'coding-standards/export-preflight-demo',
    version: '1.0.0',
    rootPath: '/virtual/coding-standards/export-preflight-demo',
    rulesFiles: [{ relativePath: 'rules/main.md', content: ruleBody }],
    examplesFiles: [],
  };
}

function fileHash(filePath: string): string {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function diagnostic(spy: ReturnType<typeof vi.spyOn>): string {
  return spy.mock.calls.flat().map(String).join('\n');
}

describe('augx export target preflight and partial-write reporting', () => {
  let tmp: string;
  let cwdSpy: ReturnType<typeof vi.spyOn>;
  const originalTimestamp = process.env.AUGX_FAKE_NOW;

  function targetPaths(): string[] {
    return TARGETS.map(({ relPath }) => path.join(tmp, relPath));
  }

  beforeEach(() => {
    fsState.failReadPath = null;
    fsState.failWritePath = null;
    fsState.failUnlinkCount = 0;
    fsState.writePaths.length = 0;
    resolverState.calls = 0;
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-export-preflight-'));
    fs.mkdirSync(path.join(tmp, '.augment'), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, '.augment', 'extensions.json'),
      JSON.stringify({ version: '1.0.0', modules: [] }),
      'utf-8'
    );
    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tmp);
    process.env.AUGX_FAKE_NOW = FIXED_TIMESTAMP;
    resolverState.modules = [makeModule('# Initial export rule\n')];
    process.exitCode = 0;
  });

  afterEach(() => {
    fsState.failReadPath = null;
    fsState.failWritePath = null;
    fsState.failUnlinkCount = 0;
    cwdSpy.mockRestore();
    if (originalTimestamp === undefined) {
      delete process.env.AUGX_FAKE_NOW;
    } else {
      process.env.AUGX_FAKE_NOW = originalTimestamp;
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    process.exitCode = 0;
  });

  it('does not write earlier targets when a later target has unforced drift', async () => {
    expect(await exportCommand({ target: 'all' })).toBe(EXIT.OK);

    const paths = targetPaths();
    fs.rmSync(paths[0]);
    fs.appendFileSync(paths[1], '\n<!-- retained user edit -->\n');
    const beforeHashes = new Map(
      paths.slice(1).map((filePath) => [filePath, fileHash(filePath)])
    );
    fsState.writePaths.length = 0;

    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const result = await exportCommand({ target: 'all' });
      const afterDiagnostic = diagnostic(errorSpy);

      expect(result).toBe(EXIT.DRIFT);
      expect(fs.existsSync(paths[0])).toBe(false);
      expect(fsState.writePaths).toEqual([]);
      for (const [filePath, hash] of beforeHashes) {
        expect(fileHash(filePath)).toBe(hash);
      }
      expect(afterDiagnostic).toContain(paths[1]);
      expect(fs.readFileSync(paths[1], 'utf-8')).toContain('retained user edit');
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('reports exact progress and restores earlier outputs after a second-target replacement failure', async () => {
    expect(await exportCommand({ target: 'all' })).toBe(EXIT.OK);
    const paths = targetPaths();
    const beforeHashes = paths.map(fileHash);
    resolverState.modules = [makeModule('# Changed export rule\n')];
    fsState.writePaths.length = 0;
    fsState.failWritePath = paths[1];

    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const result = await exportCommand({ target: 'all' });
      const afterDiagnostic = diagnostic(errorSpy);
      const transactionReport = afterDiagnostic.slice(
        afterDiagnostic.indexOf('Export transaction report:')
      );

      expect(result).toBe(EXIT.IO);
      expect(fsState.writePaths).toEqual([paths[0], paths[1], paths[0]]);
      expect(transactionReport).toContain('Committed (verified new): none');
      expect(transactionReport).toContain(`Restored (verified old): ${paths[0]}`);
      expect(transactionReport).toContain(`Failed: ${paths[1]}`);
      expect(transactionReport).toContain(`Pending: ${paths[2]}, ${paths[3]}`);
      expect(transactionReport).toContain('Recovery:');
      expect(afterDiagnostic).not.toContain('PRIVATE_TEST_WRITE_DETAIL');
      expect(paths.map(fileHash)).toEqual(beforeHashes);
      expect(fileHash(paths[1])).toBe(beforeHashes[1]);
      expect(afterDiagnostic).not.toContain('Export summary: 4 written');
    } finally {
      fsState.failWritePath = null;
      errorSpy.mockRestore();
    }
  });

  it('returns I/O failure after cleanup trouble without reporting group success', async () => {
    expect(await exportCommand({ target: 'all' })).toBe(EXIT.OK);
    const paths = targetPaths();
    const beforeHashes = paths.map(fileHash);
    resolverState.modules = [makeModule('# Updated export rule\n')];
    fsState.failUnlinkCount = 1;

    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      const result = await exportCommand({ target: 'all' });
      const afterDiagnostic = diagnostic(errorSpy);
      const summary = diagnostic(logSpy);

      expect(result).toBe(EXIT.IO);
      expect(paths.map(fileHash).every((hash, index) => hash !== beforeHashes[index])).toBe(true);
      expect(afterDiagnostic).toContain('failed during cleanup');
      expect(afterDiagnostic).toContain('Committed (verified new):');
      expect(afterDiagnostic).toContain('Failed cleanup:');
      expect(afterDiagnostic).toContain('Recovery backup:');
      expect(afterDiagnostic).not.toContain('PRIVATE_TEST_UNLINK_DETAIL');
      expect(summary).toContain('Transaction failed; see the recovery report.');
      expect(summary).not.toContain('0 written');
    } finally {
      fsState.failUnlinkCount = 0;
      errorSpy.mockRestore();
      logSpy.mockRestore();
    }
  });

  it('keeps all outputs unchanged when a later target cannot be read', async () => {
    expect(await exportCommand({ target: 'all' })).toBe(EXIT.OK);
    const paths = targetPaths();
    fs.rmSync(paths[0]);
    const afterRemovalHashes = paths.slice(1).map(fileHash);
    fsState.writePaths.length = 0;
    fsState.failReadPath = paths[1];

    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const result = await exportCommand({ target: 'all' });
      fsState.failReadPath = null;
      const afterDiagnostic = diagnostic(errorSpy);

      expect(result).toBe(EXIT.IO);
      expect(fs.existsSync(paths[0])).toBe(false);
      expect(fsState.writePaths).toEqual([]);
      expect(paths.slice(1).map(fileHash)).toEqual(afterRemovalHashes);
      expect(afterDiagnostic).toContain(paths[1]);
      expect(afterDiagnostic).not.toContain('PRIVATE_TEST_READ_DETAIL');
    } finally {
      fsState.failReadPath = null;
      errorSpy.mockRestore();
    }
  });

  it('rejects unreadable coordination configuration before resolution or output writes', async () => {
    const coordinationPath = path.join(tmp, '.augment', 'coordination.json');
    fs.writeFileSync(
      coordinationPath,
      JSON.stringify({ export: { ignore: ['rules/private/**'] } }),
      'utf-8'
    );
    const paths = targetPaths();
    const priorBytes = paths.map((filePath, index) => {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      const bytes = Buffer.from(`existing output ${index}\r\n`, 'utf-8');
      fs.writeFileSync(filePath, bytes);
      return bytes;
    });
    fsState.writePaths.length = 0;
    resolverState.calls = 0;
    fsState.failReadPath = coordinationPath;

    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const result = await exportCommand({ target: 'all', force: true });
      const afterDiagnostic = diagnostic(errorSpy);

      expect(result).toBe(EXIT.USAGE);
      expect(afterDiagnostic).toContain('.augment/coordination.json');
      expect(afterDiagnostic).toMatch(/read|access|permission/i);
      expect(afterDiagnostic).not.toContain('PRIVATE_TEST_READ_DETAIL');
      expect(resolverState.calls).toBe(0);
      expect(fsState.writePaths).toEqual([]);
      expect(paths.map((filePath) => fs.readFileSync(filePath))).toEqual(priorBytes);
    } finally {
      fsState.failReadPath = null;
      errorSpy.mockRestore();
    }
  });

  it('skips replacement when generated output is unchanged', async () => {
    expect(await exportCommand({ target: 'all' })).toBe(EXIT.OK);
    const paths = targetPaths();
    const beforeHashes = paths.map(fileHash);
    fsState.writePaths.length = 0;

    expect(await exportCommand({ target: 'all' })).toBe(EXIT.OK);

    expect(fsState.writePaths).toEqual([]);
    expect(paths.map(fileHash)).toEqual(beforeHashes);
  });

  it('writes an explicit single-target output path and rejects it for multiple targets', async () => {
    const customPath = path.join(tmp, 'custom', 'rules.md');
    expect(await exportCommand({ target: 'cursor', output: customPath })).toBe(EXIT.OK);
    expect(fs.existsSync(customPath)).toBe(true);

    const rejectedPath = path.join(tmp, 'should-not-exist.md');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      expect(
        await exportCommand({ target: 'all', output: rejectedPath })
      ).toBe(EXIT.USAGE);
      expect(fs.existsSync(rejectedPath)).toBe(false);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('refuses a hand-edited target without --force and replaces it with --force', async () => {
    const destination = path.join(tmp, 'CLAUDE.md');
    expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.OK);
    const generated = fs.readFileSync(destination, 'utf-8');
    fs.writeFileSync(
      destination,
      generated.replace(
        '<!-- AUGX MANAGED BLOCK END -->',
        'retained user edit\n<!-- AUGX MANAGED BLOCK END -->'
      ),
      'utf-8'
    );
    const handEditedBytes = fs.readFileSync(destination);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.DRIFT);
      expect(fs.readFileSync(destination)).toEqual(handEditedBytes);

      expect(await exportCommand({ target: 'claude-code', force: true })).toBe(EXIT.OK);
      expect(fs.readFileSync(destination, 'utf-8')).not.toContain('retained user edit');
      expect(fs.readFileSync(destination, 'utf-8')).toContain('# Initial export rule');
    } finally {
      errorSpy.mockRestore();
    }
  });
});

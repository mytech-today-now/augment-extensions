import { spawn, type ChildProcess } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, describe, expect, it } from 'vitest';

const roots: string[] = [];
const children: ChildProcess[] = [];

async function waitForAny(filePaths: string[], timeoutMs = 10000): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const ready = filePaths.find(filePath => fs.existsSync(filePath));
    if (ready) return ready;
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  throw new Error(`Timed out waiting for race signal: ${filePaths.map(filePath => path.basename(filePath)).join(', ')}`);
}

function waitForExit(child: ChildProcess): Promise<{ code: number | null; stderr: string }> {
  return new Promise(resolve => {
    let stderr = '';
    child.stderr?.setEncoding('utf-8');
    child.stderr?.on('data', chunk => { stderr += String(chunk); });
    if (child.exitCode !== null || child.signalCode !== null) {
      resolve({ code: child.exitCode, stderr });
      return;
    }
    child.once('exit', code => resolve({ code, stderr }));
  });
}

afterEach(() => {
  for (const child of children.splice(0)) {
    if (child.exitCode === null && child.signalCode === null) child.kill();
  }
  for (const root of roots.splice(0)) {
    const absoluteRoot = path.resolve(root);
    const tempRoot = `${path.resolve(os.tmpdir())}${path.sep}`;
    if (!absoluteRoot.startsWith(tempRoot)) {
      throw new Error('Refusing to remove a race fixture outside the temp directory');
    }
    fs.rmSync(absoluteRoot, { recursive: true, force: true });
  }
});

describe('coordination manifest concurrent updates', () => {
  it('keeps both disjoint file-tracking updates when a second process races the first', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-coordination-race-'));
    roots.push(root);
    const manifestPath = path.join(root, '.augment', 'coordination.json');
    fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
    fs.writeFileSync(manifestPath, `${JSON.stringify({
      version: '1.0.0',
      lastUpdated: '2026-12-01T00:00:00.000Z',
      specs: {},
      tasks: {},
      rules: {},
      files: {},
      extensionBlock: { preserved: true }
    }, null, 2)}\n`, 'utf-8');

    const repoRoot = process.cwd();
    const worker = String.raw`
      const fs = require('node:fs');
      const path = require('node:path');
      const [manifestPath, role, root, repoRoot] = process.argv.slice(1);
      const resolvedManifest = path.resolve(manifestPath);
      const lockPath = manifestPath + '.lock';
      const readFileSync = fs.readFileSync;
      fs.readFileSync = function (filePath, ...args) {
        const value = readFileSync.call(fs, filePath, ...args);
        if (path.resolve(String(filePath)) === resolvedManifest && role === 'holder') {
          fs.writeFileSync(path.join(root, 'holder-read'), 'yes');
          const signal = new Int32Array(new SharedArrayBuffer(4));
          while (!fs.existsSync(path.join(root, 'release-holder'))) Atomics.wait(signal, 0, 0, 10);
        }
        return value;
      };
      const openSync = fs.openSync;
      fs.openSync = function (filePath, ...args) {
        try {
          return openSync.call(fs, filePath, ...args);
        } catch (error) {
          if (String(filePath) === lockPath && error.code === 'EEXIST') {
            fs.writeFileSync(path.join(root, 'contender-locked'), 'yes');
          }
          throw error;
        }
      };
      const { trackFileChange } = require(path.join(repoRoot, 'cli/src/utils/file-tracking.ts'));
      const isHolder = role === 'holder';
      trackFileChange(
        isHolder ? 'src/from-holder.ts' : 'src/from-contender.ts',
        isHolder ? 'bd-holder' : 'bd-contender',
        true,
        manifestPath
      );
      if (!isHolder) fs.writeFileSync(path.join(root, 'contender-complete'), 'yes');
    `;
    const tsNodeRegister = require.resolve('ts-node/register/transpile-only');
    const start = (role: string): ChildProcess => {
      const child = spawn(process.execPath, [
        '-r', tsNodeRegister,
        '-e', worker,
        manifestPath,
        role,
        root,
        repoRoot
      ], { cwd: repoRoot, stdio: ['ignore', 'ignore', 'pipe'] });
      children.push(child);
      return child;
    };

    const holder = start('holder');
    await waitForAny([path.join(root, 'holder-read')]);
    const contender = start('contender');
    const contenderSignal = await waitForAny([
      path.join(root, 'contender-complete'),
      path.join(root, 'contender-locked')
    ]);

    // The old direct writer completes its stale read and write before this release.
    // The shared writer reports lock contention and reads only after the holder commits.
    if (path.basename(contenderSignal) === 'contender-complete') {
      expect(fs.existsSync(path.join(root, 'contender-locked'))).toBe(false);
    }
    fs.writeFileSync(path.join(root, 'release-holder'), 'yes');

    const [holderExit, contenderExit] = await Promise.all([waitForExit(holder), waitForExit(contender)]);
    expect(holderExit).toEqual({ code: 0, stderr: '' });
    expect(contenderExit).toEqual({ code: 0, stderr: '' });
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    expect(Object.keys(manifest.files)).toEqual(expect.arrayContaining([
      'src/from-holder.ts',
      'src/from-contender.ts'
    ]));
    expect(manifest.extensionBlock).toEqual({ preserved: true });
  }, 20000);

  it('recovers a terminated writer and serializes competing stale-lock reclaimers', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-coordination-recovery-race-'));
    roots.push(root);
    const manifestPath = path.join(root, '.augment', 'coordination.json');
    fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
    fs.writeFileSync(manifestPath, `${JSON.stringify({
      version: '1.0.0',
      lastUpdated: '2026-12-01T00:00:00.000Z',
      specs: {},
      tasks: {},
      rules: {},
      files: {},
      extensionBlock: { preserved: true }
    }, null, 2)}\n`, 'utf-8');

    const repoRoot = process.cwd();
    const tsNodeRegister = require.resolve('ts-node/register/transpile-only');
    const crashWorker = String.raw`
      const fs = require('node:fs');
      const path = require('node:path');
      const [manifestPath, root, repoRoot] = process.argv.slice(1);
      const { updateCoordinationManifestSync } = require(path.join(repoRoot, 'cli/src/utils/coordination-manifest.ts'));
      updateCoordinationManifestSync(manifestPath, manifest => {
        fs.writeFileSync(path.join(root, 'crashed-owner-entered'), 'yes');
        const signal = new Int32Array(new SharedArrayBuffer(4));
        while (!fs.existsSync(path.join(root, 'terminate-owner'))) Atomics.wait(signal, 0, 0, 10);
        manifest.extensionBlock.crashed = true;
      });
    `;
    const crashedOwner = spawn(process.execPath, [
      '-r', tsNodeRegister,
      '-e', crashWorker,
      manifestPath,
      root,
      repoRoot
    ], { cwd: repoRoot, stdio: ['ignore', 'ignore', 'pipe'] });
    children.push(crashedOwner);
    await waitForAny([path.join(root, 'crashed-owner-entered')]);
    const lockPath = `${manifestPath}.lock`;
    const crashedOwnerRecord = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));
    expect(crashedOwnerRecord.pid).toBe(crashedOwner.pid);
    expect(crashedOwnerRecord.token).toMatch(/^[a-f0-9]{32}$/);
    crashedOwner.kill('SIGKILL');
    const crashedOwnerExit = await waitForExit(crashedOwner);
    expect(crashedOwnerExit.stderr).toBe('');
    expect(fs.existsSync(lockPath)).toBe(true);

    const recoveryWorker = String.raw`
      const fs = require('node:fs');
      const path = require('node:path');
      const [manifestPath, role, root, repoRoot] = process.argv.slice(1);
      const lockPath = manifestPath + '.lock';
      const openSync = fs.openSync;
      fs.openSync = function (filePath, ...args) {
        try {
          return openSync.call(fs, filePath, ...args);
        } catch (error) {
          if (String(filePath) === lockPath && error.code === 'EEXIST') {
            fs.writeFileSync(path.join(root, role + '-lock-contended'), 'yes');
          }
          throw error;
        }
      };
      const linkSync = fs.linkSync;
      fs.linkSync = function (existingPath, newPath) {
        try {
          const result = linkSync.call(fs, existingPath, newPath);
          if (role === 'writer-a' && String(existingPath) === lockPath && String(newPath).startsWith(lockPath + '.recovery-')) {
            fs.writeFileSync(path.join(root, 'writer-a-recovery-claimed'), 'yes');
            const signal = new Int32Array(new SharedArrayBuffer(4));
            while (!fs.existsSync(path.join(root, 'release-writer-a-recovery'))) Atomics.wait(signal, 0, 0, 10);
          }
          return result;
        } catch (error) {
          if (role === 'writer-b' && String(existingPath) === lockPath && String(newPath).startsWith(lockPath + '.recovery-') && error.code === 'EEXIST') {
            fs.writeFileSync(path.join(root, 'writer-b-recovery-contended'), 'yes');
          }
          throw error;
        }
      };
      const { updateCoordinationManifestSync } = require(path.join(repoRoot, 'cli/src/utils/coordination-manifest.ts'));
      updateCoordinationManifestSync(manifestPath, manifest => {
        fs.writeFileSync(path.join(root, role + '-entered'), 'yes');
        fs.writeFileSync(path.join(root, role + '-active'), 'yes');
        const signal = new Int32Array(new SharedArrayBuffer(4));
        while (!fs.existsSync(path.join(root, 'release-' + role + '-update'))) Atomics.wait(signal, 0, 0, 10);
        fs.unlinkSync(path.join(root, role + '-active'));
        manifest.extensionBlock[role] = { committed: true };
      });
      fs.writeFileSync(path.join(root, role + '-complete'), 'yes');
    `;
    const startRecoveryWriter = (role: string): ChildProcess => {
      const child = spawn(process.execPath, [
        '-r', tsNodeRegister,
        '-e', recoveryWorker,
        manifestPath,
        role,
        root,
        repoRoot
      ], { cwd: repoRoot, stdio: ['ignore', 'ignore', 'pipe'] });
      children.push(child);
      return child;
    };

    const writerA = startRecoveryWriter('writer-a');
    await waitForAny([path.join(root, 'writer-a-recovery-claimed')]);
    const writerB = startRecoveryWriter('writer-b');
    await waitForAny([
      path.join(root, 'writer-b-recovery-contended'),
      path.join(root, 'writer-b-complete')
    ]);
    expect(fs.existsSync(path.join(root, 'writer-b-recovery-contended'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'writer-a-entered'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'writer-b-entered'))).toBe(false);

    fs.writeFileSync(path.join(root, 'release-writer-a-recovery'), 'yes');
    const firstActivePath = await waitForAny([
      path.join(root, 'writer-a-active'),
      path.join(root, 'writer-b-active')
    ]);
    const firstRole = path.basename(firstActivePath).replace('-active', '');
    const secondRole = firstRole === 'writer-a' ? 'writer-b' : 'writer-a';
    await waitForAny([path.join(root, `${secondRole}-lock-contended`)]);
    await new Promise(resolve => setTimeout(resolve, 50));
    expect(fs.existsSync(firstActivePath)).toBe(true);
    expect(fs.existsSync(path.join(root, `${secondRole}-active`))).toBe(false);

    fs.writeFileSync(path.join(root, `release-${firstRole}-update`), 'yes');
    await waitForAny([path.join(root, `${secondRole}-active`)]);
    expect(fs.existsSync(path.join(root, `${firstRole}-active`))).toBe(false);
    fs.writeFileSync(path.join(root, `release-${secondRole}-update`), 'yes');
    const [writerAExit, writerBExit] = await Promise.all([waitForExit(writerA), waitForExit(writerB)]);
    expect(writerAExit).toEqual({ code: 0, stderr: '' });
    expect(writerBExit).toEqual({ code: 0, stderr: '' });

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    expect(manifest.extensionBlock).toMatchObject({
      preserved: true,
      'writer-a': { committed: true },
      'writer-b': { committed: true }
    });
    expect(() => JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))).not.toThrow();
    expect(fs.existsSync(lockPath)).toBe(false);
    expect(fs.readdirSync(path.dirname(manifestPath)).some(name => name.includes('.recovery-'))).toBe(false);
  }, 30000);
});

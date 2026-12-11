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
});

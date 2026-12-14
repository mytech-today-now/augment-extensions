'use strict';

const assert = require('assert');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const repositoryRoot = path.resolve(__dirname, '..');
const cliPath = process.env.AUGX_CLI_PATH
  ? path.resolve(process.env.AUGX_CLI_PATH)
  : path.join(repositoryRoot, 'cli', 'dist', 'cli.js');
const timeoutMs = 15000;

function waitForOutput(child, readOutput, expectedText, timeout = timeoutMs) {
  return new Promise((resolve, reject) => {
    const deadline = Date.now() + timeout;
    const poll = () => {
      if (readOutput().includes(expectedText)) {
        resolve();
        return;
      }
      if (child.exitCode !== null || child.signalCode !== null) {
        reject(new Error(`augx sync watch exited before writing ${JSON.stringify(expectedText)}\n${readOutput()}`));
        return;
      }
      if (Date.now() >= deadline) {
        reject(new Error(`Timed out waiting for ${JSON.stringify(expectedText)}\n${readOutput()}`));
        return;
      }
      setTimeout(poll, 25);
    };
    poll();
  });
}

function waitForExit(child, timeout = timeoutMs) {
  return new Promise((resolve, reject) => {
    const deadline = Date.now() + timeout;
    const poll = () => {
      if (child.exitCode !== null || child.signalCode !== null) {
        resolve();
        return;
      }
      if (Date.now() >= deadline) {
        reject(new Error('augx sync watch did not exit after the stop signal'));
        return;
      }
      setTimeout(poll, 25);
    };
    poll();
  });
}

async function run() {
  assert(fs.existsSync(cliPath), `Compiled CLI not found: ${cliPath}`);

  const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-sync-watch-runtime-'));
  const openspecDir = path.join(fixtureRoot, 'openspec');
  const manifestPath = path.join(fixtureRoot, '.augment', 'coordination.json');
  const specPath = path.join(openspecDir, 'specs', 'runtime-watch-spec.md');
  let child;
  let output = '';

  try {
    for (const directory of ['specs', 'changes', 'archive']) {
      fs.mkdirSync(path.join(openspecDir, directory), { recursive: true });
    }
    fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
    fs.writeFileSync(manifestPath, `${JSON.stringify({
      version: '1.0.0',
      lastUpdated: new Date(0).toISOString(),
      specs: {},
      tasks: {},
      rules: {},
      files: {}
    }, null, 2)}\n`);

    child = spawn(process.execPath, [cliPath, 'sync', 'watch'], {
      cwd: fixtureRoot,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true
    });
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', chunk => { output += chunk; });
    child.stderr.on('data', chunk => { output += chunk; });

    await waitForOutput(child, () => output, 'Press Ctrl+C to stop');
    await new Promise(resolve => setTimeout(resolve, 200));

    fs.writeFileSync(specPath, [
      '---',
      'id: sync-watch-runtime-check',
      'status: active',
      '---',
      '',
      '# Runtime watcher fixture',
      ''
    ].join('\n'));

    await waitForOutput(child, () => output, 'Synced OpenSpec:');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert(manifest.specs['sync-watch-runtime-check'], 'OpenSpec change was not written to the coordination manifest');

    child.kill(process.platform === 'win32' ? 'SIGTERM' : 'SIGINT');
    await waitForExit(child);
    assert(!/Unhandled 'error' event|ERR_FEATURE_UNAVAILABLE_ON_PLATFORM/.test(output), output);

    console.log(`sync watch runtime passed on ${process.platform} with ${process.version}`);
  } finally {
    if (child && child.exitCode === null && child.signalCode === null) {
      child.kill('SIGKILL');
      await waitForExit(child, 5000).catch(() => {});
    }

    const absoluteFixtureRoot = path.resolve(fixtureRoot);
    const temporaryRoot = `${path.resolve(os.tmpdir())}${path.sep}`;
    if (!absoluteFixtureRoot.startsWith(temporaryRoot)) {
      throw new Error('Refusing to remove a sync-watch fixture outside the temp directory');
    }
    fs.rmSync(absoluteFixtureRoot, { recursive: true, force: true });
  }
}

run().catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});

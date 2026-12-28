'use strict';

const path = require('path');
const util = require('util');
const { parentPort, workerData } = require('worker_threads');
process.env.TYPESAFE_API_KEY = '';

const packageRoot = workerData.packageRoot;
const { listCommand } = require(path.join(packageRoot, 'cli/dist/commands/list.js'));
const { searchCommand } = require(path.join(packageRoot, 'cli/dist/commands/search.js'));
const { showCommand, showModuleCommand, showLinkedCommand, showAllCommand } = require(path.join(packageRoot, 'cli/dist/commands/show.js'));
const { showCompletedCommand } = require(path.join(packageRoot, 'cli/dist/commands/showCompleted.js'));
const { validateCommand } = require(path.join(packageRoot, 'cli/dist/commands/validate.js'));
const state = new Int32Array(workerData.sharedBuffer, 0, 2);
const outputOffset = 8;
const valueOptions = new Set([
  '--format', '--depth', '--filter', '--search', '--page', '--page-size', '--since', '--until',
  '--limit', '--task-search', '--labels', '--type', '--priority', '--assignee', '--sort', '--order'
]);

function positionals(args) {
  const values = [];
  for (let index = 0; index < args.length; index += 1) {
    const value = args[index];
    if (value.startsWith('--')) {
      if (valueOptions.has(value)) index += 1;
      continue;
    }
    values.push(value);
  }
  return values;
}

function options(args, defaults = {}) {
  const result = { ...defaults };
  for (let index = 0; index < args.length; index += 1) {
    const value = args[index];
    if (!value.startsWith('--')) continue;
    if (value.startsWith('--no-')) {
      const name = value.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      result[name] = false;
      continue;
    }
    const equals = value.indexOf('=');
    const flag = equals >= 0 ? value.slice(0, equals) : value;
    const name = flag.slice(2).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    if (equals >= 0) result[name] = value.slice(equals + 1);
    else if (valueOptions.has(flag) && args[index + 1] !== undefined) {
      const optionValue = args[index + 1];
      result[name] = ['--page', '--page-size', '--limit', '--priority'].includes(flag)
        ? Number.parseInt(optionValue, 10)
        : optionValue;
      index += 1;
    } else result[name] = true;
  }
  return result;
}

async function dispatch(args) {
  const operation = args[0];
  if (operation === 'list') {
    await listCommand({ linked: args.includes('--linked'), json: args.includes('--json'), versions: args.includes('--versions') });
    return;
  }
  if (operation === 'search') {
    await searchCommand(args[1], options(args.slice(2)));
    return;
  }
  if (operation === 'validate') {
    await validateCommand(args[1], options(args.slice(2)));
    return;
  }
  if (operation === 'show') {
    const [commandName, moduleName, filePath] = positionals(args.slice(1));
    const commandOptions = options(args.slice(1), { format: 'text', depth: '1' });
    if (commandName === 'completed') await showCompletedCommand(commandOptions);
    else if (commandName === 'linked') await showLinkedCommand(commandOptions);
    else if (commandName === 'all') await showAllCommand(commandOptions);
    else if (commandName === 'module') await showModuleCommand(moduleName, filePath, commandOptions);
    else if (moduleName) await showModuleCommand(commandName, moduleName, commandOptions);
    else await showCommand(commandName, commandOptions);
    return;
  }
  throw new Error(`Unsupported in-process package command: ${operation}`);
}

async function run(args) {
  const stdout = [];
  const stderr = [];
  const originalLog = console.log;
  const originalError = console.error;
  const previousExitCode = process.exitCode;
  console.log = (...values) => stdout.push(util.format(...values));
  console.error = (...values) => stderr.push(util.format(...values));
  process.exitCode = 0;
  try {
    await dispatch(args);
  } catch (error) {
    stderr.push(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  } finally {
    console.log = originalLog;
    console.error = originalError;
  }
  const result = {
    status: process.exitCode || 0,
    signal: null,
    stdout: stdout.length ? `${stdout.join('\n')}\n` : '',
    stderr: stderr.length ? `${stderr.join('\n')}\n` : '',
    error: null
  };
  process.exitCode = previousExitCode;
  return result;
}

function publish(result) {
  let payload = Buffer.from(JSON.stringify(result), 'utf8');
  const capacity = workerData.sharedBuffer.byteLength - outputOffset;
  if (payload.length > capacity) {
    payload = Buffer.from(JSON.stringify({
      status: 1,
      signal: null,
      stdout: '',
      stderr: `Packaged command output exceeded the ${capacity}-byte worker result buffer.`,
      error: null
    }), 'utf8');
  }
  new Uint8Array(workerData.sharedBuffer, outputOffset, payload.length).set(payload);
  Atomics.store(state, 1, payload.length);
  Atomics.store(state, 0, 1);
  Atomics.notify(state, 0);
}

parentPort.on('message', async ({ args }) => {
  try {
    publish(await run(args));
  } catch (error) {
    publish({ status: 1, signal: null, stdout: '', stderr: error instanceof Error ? error.message : String(error), error: null });
  }
});

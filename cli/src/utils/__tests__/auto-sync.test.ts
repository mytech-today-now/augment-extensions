import { EventEmitter } from 'events';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as beadsSync from '../beads-sync';
import * as openSpecSync from '../openspec-sync';
import { watchForChanges } from '../auto-sync';

jest.mock('fs', () => ({
  ...jest.requireActual('fs'),
  watch: jest.fn()
}));
jest.mock('../beads-sync', () => ({
  ...jest.requireActual('../beads-sync'),
  syncBeadsToCoordination: jest.fn()
}));
jest.mock('../openspec-sync', () => ({
  ...jest.requireActual('../openspec-sync'),
  syncOpenSpecToCoordination: jest.fn()
}));

type WatchCallback = (eventType: string, filename: string | Buffer | null) => void;

interface WatchRecord {
  callback: WatchCallback;
  path: string;
  recursive: boolean;
  watcher: fs.FSWatcher;
}

describe('auto-sync filesystem watchers', () => {
  let root: string;
  let beadsPath: string;
  let openspecDir: string;
  let manifestPath: string;
  let watchRecords: WatchRecord[];
  let recursiveUnsupported: boolean;
  let failedWatchPath: string | undefined;
  let cleanup: (() => void) | undefined;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;
  let mockedFsWatch: jest.MockedFunction<typeof fs.watch>;

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-auto-sync-'));
    beadsPath = path.join(root, '.beads', 'issues.jsonl');
    openspecDir = path.join(root, 'openspec');
    manifestPath = path.join(root, '.augment', 'coordination.json');
    fs.mkdirSync(path.dirname(beadsPath), { recursive: true });
    fs.mkdirSync(path.join(openspecDir, 'specs', 'nested'), { recursive: true });
    fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
    fs.writeFileSync(manifestPath, '{}\n');

    watchRecords = [];
    recursiveUnsupported = true;
    failedWatchPath = undefined;
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    (beadsSync.syncBeadsToCoordination as jest.MockedFunction<typeof beadsSync.syncBeadsToCoordination>)
      .mockReset()
      .mockReturnValue({ added: 1, updated: 0, removed: 0 });
    (openSpecSync.syncOpenSpecToCoordination as jest.MockedFunction<typeof openSpecSync.syncOpenSpecToCoordination>)
      .mockReset()
      .mockReturnValue({ added: 1, updated: 0, removed: 0 });

    mockedFsWatch = fs.watch as jest.MockedFunction<typeof fs.watch>;
    mockedFsWatch.mockReset();
    mockedFsWatch.mockImplementation(((...args: unknown[]) => {
      const [watchPath, optionsOrListener, listenerArgument] = args;
      const watchedPath = String(watchPath);
      const options = typeof optionsOrListener === 'object' && optionsOrListener !== null
        ? optionsOrListener as { recursive?: boolean }
        : undefined;

      if (options?.recursive && recursiveUnsupported) {
        throw Object.assign(new Error('Recursive watching is unavailable on this platform'), {
          code: 'ERR_FEATURE_UNAVAILABLE_ON_PLATFORM'
        });
      }
      if (watchedPath === failedWatchPath) {
        throw Object.assign(new Error('Permission denied'), { code: 'EACCES' });
      }

      const callback = (typeof optionsOrListener === 'function' ? optionsOrListener : listenerArgument) as WatchCallback;
      const watcher = new EventEmitter() as unknown as fs.FSWatcher;
      (watcher as unknown as { close: jest.Mock }).close = jest.fn();
      watchRecords.push({
        callback,
        path: watchedPath,
        recursive: options?.recursive === true,
        watcher
      });
      return watcher;
    }) as unknown as typeof fs.watch);
  });

  afterEach(() => {
    cleanup?.();
    jest.restoreAllMocks();
    mockedFsWatch.mockReset();
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();

    const absoluteRoot = path.resolve(root);
    const tempRoot = `${path.resolve(os.tmpdir())}${path.sep}`;
    if (!absoluteRoot.startsWith(tempRoot)) {
      throw new Error('Refusing to remove an auto-sync fixture outside the temp directory');
    }
    fs.rmSync(absoluteRoot, { recursive: true, force: true });
  });

  it('falls back to per-directory watches and discovers new nested Markdown files', () => {
    fs.writeFileSync(beadsPath, '{}\n');

    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    expect(mockedFsWatch).toHaveBeenCalledWith(openspecDir, { recursive: true }, expect.any(Function));
    expect(watchRecords.every(record => !record.recursive)).toBe(true);
    const nestedDir = path.join(openspecDir, 'specs', 'nested');
    const nestedWatcher = watchRecords.find(record => record.path === nestedDir);
    expect(nestedWatcher).toBeDefined();

    nestedWatcher!.callback('change', Buffer.from('existing.md'));
    expect(openSpecSync.syncOpenSpecToCoordination).toHaveBeenCalledWith(openspecDir, manifestPath);

    const newNestedDir = path.join(openspecDir, 'changes', 'new-change', 'specs');
    fs.mkdirSync(newNestedDir, { recursive: true });
    const rootWatcher = watchRecords.find(record => record.path === openspecDir);
    expect(rootWatcher).toBeDefined();
    rootWatcher!.callback('rename', 'changes');
    expect(openSpecSync.syncOpenSpecToCoordination).toHaveBeenCalledTimes(2);

    const newNestedWatcher = watchRecords.find(record => record.path === newNestedDir);
    expect(newNestedWatcher).toBeDefined();
    newNestedWatcher!.callback('rename', 'added.md');
    expect(openSpecSync.syncOpenSpecToCoordination).toHaveBeenCalledTimes(3);

    const beadsWatcher = watchRecords.find(record => record.path === beadsPath);
    expect(beadsWatcher).toBeDefined();
    beadsWatcher!.callback('change', null);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledWith(beadsPath, manifestPath);

    cleanup();
    cleanup = undefined;
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }
  });

  it('reports unsupported filesystems without leaking already opened watchers', () => {
    fs.writeFileSync(beadsPath, '{}\n');
    failedWatchPath = openspecDir;

    expect(() => watchForChanges(beadsPath, openspecDir, manifestPath)).toThrow(/Unable to watch OpenSpec directory.*Permission denied/i);

    const beadsWatcher = watchRecords.find(record => record.path === beadsPath);
    expect(beadsWatcher).toBeDefined();
    expect(beadsWatcher!.watcher.close).toHaveBeenCalledTimes(1);
  });

  it('reports asynchronous watcher errors with an actionable message and keeps Beads open', () => {
    fs.writeFileSync(beadsPath, '{}\n');
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const openspecWatcher = watchRecords.find(record => record.path === openspecDir);
    const beadsWatcher = watchRecords.find(record => record.path === beadsPath);
    expect(openspecWatcher).toBeDefined();
    expect(beadsWatcher).toBeDefined();

    expect(() => openspecWatcher!.watcher.emit('error', Object.assign(new Error('inotify limit reached'), { code: 'ENOSPC' }))).not.toThrow();
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringMatching(/Unable to watch OpenSpec directory.*inotify limit reached.*rerun augx sync watch/i));
    expect(openspecWatcher!.watcher.close).toHaveBeenCalledTimes(1);
    expect(beadsWatcher!.watcher.close).not.toHaveBeenCalled();
  });
});

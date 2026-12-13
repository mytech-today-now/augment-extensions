import { EventEmitter } from 'events';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as beadsSync from '../beads-sync';
import * as openSpecSync from '../openspec-sync';
import { watchForChanges } from '../auto-sync';

const actualBeadsSync = jest.requireActual<typeof import('../beads-sync')>('../beads-sync');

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

const OPENSPEC_FALLBACK_WATCHER_LIMIT = 512;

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

  const createOpenSpecTreeWithDirectoryCount = (directoryCount: number): void => {
    const existingDirectoryCount = 3;
    for (let index = existingDirectoryCount; index < directoryCount; index += 1) {
      fs.mkdirSync(path.join(openspecDir, `directory-${index}`));
    }
  };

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
    jest.useRealTimers();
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
    jest.useFakeTimers();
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

    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(beadsWatcher).toBeDefined();
    beadsWatcher!.callback('change', null);
    jest.advanceTimersByTime(50);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledWith(beadsPath, manifestPath);

    cleanup();
    cleanup = undefined;
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }
  });

  it.each([
    { boundary: 'below', directoryCount: OPENSPEC_FALLBACK_WATCHER_LIMIT - 1, shouldStart: true },
    { boundary: 'at', directoryCount: OPENSPEC_FALLBACK_WATCHER_LIMIT, shouldStart: true },
    { boundary: 'above', directoryCount: OPENSPEC_FALLBACK_WATCHER_LIMIT + 1, shouldStart: false }
  ])('handles an OpenSpec tree $boundary the fallback watcher limit', ({ directoryCount, shouldStart }) => {
    createOpenSpecTreeWithDirectoryCount(directoryCount);

    if (!shouldStart) {
      let setupError: Error | undefined;
      try {
        watchForChanges(beadsPath, openspecDir, manifestPath);
      } catch (error) {
        setupError = error as Error;
      }

      expect(setupError).toBeDefined();
      expect(setupError!.message).toMatch(/512.*recursive fs\.watch.*rerun augx sync watch/i);
      expect(setupError!.message).toContain(openspecDir);
      expect(watchRecords.filter(record => record.path === openspecDir
        || record.path.startsWith(`${openspecDir}${path.sep}`))).toHaveLength(0);
      expect(watchRecords).toHaveLength(1);
      expect(watchRecords[0].watcher.close).toHaveBeenCalledTimes(1);
      return;
    }

    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const openSpecWatchers = watchRecords.filter(record => record.path === openspecDir
      || record.path.startsWith(`${openspecDir}${path.sep}`));
    expect(openSpecWatchers).toHaveLength(directoryCount);
    const rootWatcher = openSpecWatchers.find(record => record.path === openspecDir);
    expect(rootWatcher).toBeDefined();
    rootWatcher!.callback('change', 'supported-tree.md');
    expect(openSpecSync.syncOpenSpecToCoordination).toHaveBeenCalledWith(openspecDir, manifestPath);

    cleanup();
    cleanup = undefined;
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }
  });

  it('closes every watcher when the OpenSpec tree grows beyond the fallback limit', () => {
    createOpenSpecTreeWithDirectoryCount(OPENSPEC_FALLBACK_WATCHER_LIMIT);
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    fs.mkdirSync(path.join(openspecDir, 'growth-after-limit'));
    const rootWatcher = watchRecords.find(record => record.path === openspecDir);
    expect(rootWatcher).toBeDefined();
    rootWatcher!.callback('rename', 'growth-after-limit');

    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringMatching(
      /Unable to watch OpenSpec directory.*512.*recursive fs\.watch.*rerun augx sync watch/i
    ));
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }

    const closedWatcherCount = watchRecords.length;
    rootWatcher!.callback('rename', 'late-event-after-close');
    expect(watchRecords).toHaveLength(closedWatcherCount);
    expect(openSpecSync.syncOpenSpecToCoordination).not.toHaveBeenCalled();

    cleanup();
    cleanup = undefined;
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }
  });

  it('resyncs after in-place writes and atomic replacement through the parent directory watch', () => {
    jest.useFakeTimers();
    fs.writeFileSync(beadsPath, 'initial snapshot\n');
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(beadsWatcher).toBeDefined();

    fs.writeFileSync(beadsPath, 'in-place snapshot\n');
    beadsWatcher!.callback('change', Buffer.from('issues.jsonl'));
    jest.advanceTimersByTime(75);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(1);

    const replacementPath = path.join(beadsDirectory, 'issues.jsonl.replacement');
    fs.writeFileSync(replacementPath, 'complete replacement snapshot\n');
    fs.renameSync(replacementPath, beadsPath);
    beadsWatcher!.callback('rename', Buffer.from('issues.jsonl'));
    beadsWatcher!.callback('change', 'issues.jsonl');
    jest.advanceTimersByTime(75);

    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(2);
    expect(watchRecords.filter(record => record.path === beadsDirectory)).toHaveLength(1);
  });

  it('continues watching across deletion and recreation of issues.jsonl', () => {
    jest.useFakeTimers();
    fs.writeFileSync(beadsPath, 'initial snapshot\n');
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(beadsWatcher).toBeDefined();

    fs.unlinkSync(beadsPath);
    beadsWatcher!.callback('rename', 'issues.jsonl');
    jest.advanceTimersByTime(75);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(1);

    fs.writeFileSync(beadsPath, 'recreated snapshot\n');
    beadsWatcher!.callback('rename', 'issues.jsonl');
    jest.advanceTimersByTime(75);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(2);
    expect(watchRecords.filter(record => record.path === beadsDirectory)).toHaveLength(1);
  });

  it('rescans when the filesystem omits the changed filename', () => {
    jest.useFakeTimers();
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(beadsWatcher).toBeDefined();
    beadsWatcher!.callback('rename', null);
    jest.advanceTimersByTime(75);

    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(1);
  });

  it('coalesces duplicate events and preserves the empty-snapshot guard', () => {
    jest.useFakeTimers();
    fs.writeFileSync(beadsPath, '');
    fs.writeFileSync(manifestPath, `${JSON.stringify({
      version: '1.0.0',
      lastUpdated: '2026-11-29T12:00:00Z',
      specs: {},
      tasks: {
        'bd-existing': {
          title: 'Existing coordination task',
          status: 'open',
          relatedSpecs: [],
          relatedRules: [],
          outputFiles: [],
          dependencies: []
        }
      },
      rules: {},
      files: {}
    }, null, 2)}\n`);
    const originalManifest = fs.readFileSync(manifestPath, 'utf-8');
    const syncMock = beadsSync.syncBeadsToCoordination as jest.MockedFunction<typeof beadsSync.syncBeadsToCoordination>;
    syncMock.mockImplementation((snapshotPath, coordinationPath) =>
      actualBeadsSync.syncBeadsToCoordination(snapshotPath, coordinationPath));

    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(beadsWatcher).toBeDefined();
    beadsWatcher!.callback('change', 'issues.jsonl');
    beadsWatcher!.callback('rename', Buffer.from('issues.jsonl'));
    beadsWatcher!.callback('rename', null);
    jest.advanceTimersByTime(75);

    expect(syncMock).toHaveBeenCalledTimes(1);
    expect(syncMock).toHaveBeenCalledWith(beadsPath, manifestPath);
    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(originalManifest);
    expect(consoleErrorSpy).toHaveBeenCalledWith('Empty Beads export; coordination unchanged. Approval clears task entries.');
  });

  it('rescans and re-arms the directory watch after a Beads watcher error', () => {
    jest.useFakeTimers();
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(beadsWatcher).toBeDefined();
    beadsWatcher!.watcher.emit('error', Object.assign(new Error('inotify limit recovered'), { code: 'ENOSPC' }));
    expect(beadsWatcher!.watcher.close).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(50);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(950);

    const beadsDirectoryWatchers = watchRecords.filter(record => record.path === beadsDirectory);
    const rearmedWatcher = beadsDirectoryWatchers[beadsDirectoryWatchers.length - 1];
    expect(rearmedWatcher).toBeDefined();
    expect(rearmedWatcher).not.toBe(beadsWatcher);
    rearmedWatcher!.callback('rename', 'issues.jsonl');
    jest.advanceTimersByTime(75);
    expect(beadsSync.syncBeadsToCoordination).toHaveBeenCalledTimes(2);
  });

  it('closes every watcher when fs.watch fails midway through fallback setup', () => {
    fs.writeFileSync(beadsPath, '{}\n');
    failedWatchPath = path.join(openspecDir, 'specs', 'nested');

    expect(() => watchForChanges(beadsPath, openspecDir, manifestPath)).toThrow(/Unable to watch OpenSpec directory.*Permission denied/i);

    expect(watchRecords.filter(record => record.path === openspecDir
      || record.path.startsWith(`${openspecDir}${path.sep}`))).toHaveLength(2);
    expect(watchRecords).toHaveLength(3);
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }
  });

  it('reports an asynchronous fallback watcher error and stops all watching', () => {
    fs.writeFileSync(beadsPath, '{}\n');
    cleanup = watchForChanges(beadsPath, openspecDir, manifestPath);

    const openspecWatcher = watchRecords.find(record => record.path === openspecDir);
    const beadsDirectory = path.dirname(path.resolve(beadsPath));
    const beadsWatcher = watchRecords.find(record => record.path === beadsDirectory);
    expect(openspecWatcher).toBeDefined();
    expect(beadsWatcher).toBeDefined();

    expect(() => openspecWatcher!.watcher.emit('error', Object.assign(new Error('inotify limit reached'), { code: 'ENOSPC' }))).not.toThrow();
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringMatching(/Unable to watch OpenSpec directory.*inotify limit reached.*rerun augx sync watch/i));
    expect(openspecWatcher!.watcher.close).toHaveBeenCalledTimes(1);
    for (const record of watchRecords) {
      expect(record.watcher.close).toHaveBeenCalledTimes(1);
    }
  });
});

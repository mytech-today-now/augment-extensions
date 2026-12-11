/**
 * Auto-Sync on File Changes
 * 
 * Automatically updates coordination manifest when files change.
 * Uses file watcher with batched updates to avoid performance issues.
 */

import * as fs from 'fs';
import * as path from 'path';
import { trackFileChanges } from './file-tracking';
import { describeBeadsSyncError, syncBeadsToCoordination } from './beads-sync';
import { syncOpenSpecToCoordination } from './openspec-sync';

interface FileChange {
  filePath: string;
  taskId: string;
  isNew: boolean;
}

/**
 * Batch file changes to avoid excessive writes
 */
class FileChangeBatcher {
  private changes: FileChange[] = [];
  private timeout: NodeJS.Timeout | null = null;
  private batchDelay: number;
  private manifestPath: string;

  constructor(batchDelay: number = 1000, manifestPath: string = '.augment/coordination.json') {
    this.batchDelay = batchDelay;
    this.manifestPath = manifestPath;
  }

  /**
   * Add a file change to the batch
   */
  add(filePath: string, taskId: string, isNew: boolean): void {
    this.changes.push({ filePath, taskId, isNew });
    
    // Reset timeout
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
    
    // Schedule batch processing
    this.timeout = setTimeout(() => {
      this.flush();
    }, this.batchDelay);
  }

  /**
   * Flush all pending changes
   */
  flush(): void {
    if (this.changes.length === 0) {
      return;
    }
    
    try {
      trackFileChanges(this.changes, this.manifestPath);
      console.log(`Synced ${this.changes.length} file changes to coordination manifest`);
      this.changes = [];
    } catch (error) {
      console.error('Failed to sync file changes:', error);
    }
    
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }
  }
}

function isRecursiveWatchUnavailable(error: unknown): boolean {
  return typeof error === 'object'
    && error !== null
    && 'code' in error
    && (error as NodeJS.ErrnoException).code === 'ERR_FEATURE_UNAVAILABLE_ON_PLATFORM';
}

function describeWatchError(label: string, watchedPath: string, error: unknown): string {
  const detail = error instanceof Error ? error.message : String(error);
  return `Unable to watch ${label} "${watchedPath}" for augx sync watch: ${detail}. Check that the path exists and is accessible and that its filesystem supports change notifications, then rerun augx sync watch.`;
}

function listDirectories(rootPath: string): string[] {
  const directories: string[] = [];
  const pending = [rootPath];

  while (pending.length > 0) {
    const currentPath = pending.pop()!;
    directories.push(currentPath);

    for (const entry of fs.readdirSync(currentPath, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        pending.push(path.join(currentPath, entry.name));
      }
    }
  }

  return directories;
}

function removeAndCloseWatcher(watcher: fs.FSWatcher, watchers: fs.FSWatcher[]): void {
  const index = watchers.indexOf(watcher);
  if (index >= 0) {
    watchers.splice(index, 1);
  }
  watcher.close();
}

function trackWatcher(
  watcher: fs.FSWatcher,
  watchers: fs.FSWatcher[],
  label: string,
  watchedPath: string,
  onError?: () => void
): void {
  watchers.push(watcher);
  watcher.on('error', error => {
    removeAndCloseWatcher(watcher, watchers);
    onError?.();
    console.error(describeWatchError(label, watchedPath, error));
  });
}

function watchOpenSpecDirectoryTree(
  openspecDir: string,
  watchers: fs.FSWatcher[],
  onMarkdownChange: () => void
): void {
  const directoryWatchers = new Map<string, fs.FSWatcher>();

  const refreshWatchers = (): boolean => {
    const directories = new Set(listDirectories(openspecDir));
    let directoriesChanged = false;

    for (const [directory, watcher] of directoryWatchers) {
      if (!directories.has(directory)) {
        directoriesChanged = true;
        directoryWatchers.delete(directory);
        removeAndCloseWatcher(watcher, watchers);
      }
    }

    for (const directory of directories) {
      if (directoryWatchers.has(directory)) {
        continue;
      }
      directoriesChanged = true;

      const watcher = fs.watch(directory, (eventType, filename) => {
        let directoryTreeChanged = false;
        if (eventType === 'rename' || !filename) {
          try {
            directoryTreeChanged = refreshWatchers();
          } catch (error) {
            console.error(describeWatchError('OpenSpec directory', directory, error));
          }
        }

        if ((filename && filename.toString().endsWith('.md')) || directoryTreeChanged) {
          onMarkdownChange();
        }
      });

      directoryWatchers.set(directory, watcher);
      trackWatcher(watcher, watchers, 'OpenSpec directory', directory, () => {
        directoryWatchers.delete(directory);
      });
    }

    return directoriesChanged;
  };

  refreshWatchers();
}

/**
 * Watch for changes to Beads and OpenSpec files
 */
export function watchForChanges(
  beadsPath: string = '.beads/issues.jsonl',
  openspecDir: string = 'openspec',
  manifestPath: string = '.augment/coordination.json',
  onSync?: (type: string, stats: any) => void
): () => void {
  const watchers: fs.FSWatcher[] = [];

  const closeAllWatchers = (): void => {
    for (const watcher of [...watchers]) {
      removeAndCloseWatcher(watcher, watchers);
    }
  };

  let setupTarget = { label: 'Beads issues file', path: beadsPath };

  try {
    // Watch Beads issues file
    if (fs.existsSync(beadsPath)) {
      const beadsWatcher = fs.watch(beadsPath, eventType => {
        if (eventType === 'change') {
          try {
            const stats = syncBeadsToCoordination(beadsPath, manifestPath);
            console.log(`Synced Beads: ${stats.added} added, ${stats.updated} updated, ${stats.removed} removed`);
            if (onSync) {
              onSync('beads', stats);
            }
          } catch (error) {
            console.error(describeBeadsSyncError(error));
          }
        }
      });
      trackWatcher(beadsWatcher, watchers, 'Beads issues file', beadsPath);
    }

    setupTarget = { label: 'OpenSpec directory', path: openspecDir };

    // Prefer native recursive watching, falling back to one watcher per directory.
    if (fs.existsSync(openspecDir)) {
      const syncOpenSpec = (): void => {
        try {
          const stats = syncOpenSpecToCoordination(openspecDir, manifestPath);
          console.log(`Synced OpenSpec: ${stats.added} added, ${stats.updated} updated, ${stats.removed} removed`);
          if (onSync) {
            onSync('openspec', stats);
          }
        } catch (error) {
          console.error('Failed to sync OpenSpec:', error);
        }
      };

      try {
        const openspecWatcher = fs.watch(openspecDir, { recursive: true }, (eventType, filename) => {
          if (filename && filename.toString().endsWith('.md')) {
            syncOpenSpec();
          }
        });
        trackWatcher(openspecWatcher, watchers, 'OpenSpec directory', openspecDir);
      } catch (error) {
        if (!isRecursiveWatchUnavailable(error)) {
          throw error;
        }
        watchOpenSpecDirectoryTree(openspecDir, watchers, syncOpenSpec);
      }
    }
  } catch (error) {
    closeAllWatchers();
    throw new Error(describeWatchError(setupTarget.label, setupTarget.path, error));
  }

  // Return cleanup function
  let closed = false;
  return () => {
    if (closed) {
      return;
    }
    closed = true;
    closeAllWatchers();
  };
}

/**
 * Create a Git hook for auto-sync
 */
export function createGitHook(
  hookType: 'pre-commit' | 'post-commit' = 'pre-commit',
  gitDir: string = '.git'
): void {
  const hookPath = path.join(gitDir, 'hooks', hookType);
  
  const hookContent = `#!/bin/sh
# Auto-sync coordination manifest

# Sync Beads tasks
if [ -f .beads/issues.jsonl ]; then
  echo "Syncing Beads tasks to coordination manifest..."
  augx sync beads
fi

# Sync OpenSpec specs
if [ -d openspec ]; then
  echo "Syncing OpenSpec specs to coordination manifest..."
  augx sync openspec
fi

# Add coordination manifest to commit if changed
if [ -f .augment/coordination.json ]; then
  git add .augment/coordination.json
fi
`;

  fs.writeFileSync(hookPath, hookContent, { mode: 0o755 });
  console.log(`Created ${hookType} hook at ${hookPath}`);
}

export { FileChangeBatcher };


import { afterEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  statSync,
  writeFileSync,
} from 'fs';
import { Writable } from 'stream';
import { tmpdir } from 'os';
import { join } from 'path';

const fsTestHooks = vi.hoisted(() => ({
  onCreateReadStream: undefined as ((stream: { destroyed: boolean }) => void) | undefined,
  onReadChunk: undefined as ((chunk: Buffer) => void) | undefined,
  createWriteStream: undefined as ((filePath: string) => Writable | undefined) | undefined,
  renameSync: undefined as ((source: string, target: string, perform: () => void) => void) | undefined,
}));

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  return {
    ...actual,
    createReadStream: (...args: Parameters<typeof actual.createReadStream>) => {
      const stream = actual.createReadStream(...args);
      fsTestHooks.onCreateReadStream?.(stream);
      if (fsTestHooks.onReadChunk) {
        stream.on('data', (chunk: Buffer) => fsTestHooks.onReadChunk?.(chunk));
      }
      return stream;
    },
    createWriteStream: (...args: Parameters<typeof actual.createWriteStream>) => {
      const injected = fsTestHooks.createWriteStream?.(String(args[0]));
      return injected ?? actual.createWriteStream(...args);
    },
    renameSync: (source: Parameters<typeof actual.renameSync>[0], target: Parameters<typeof actual.renameSync>[1]) => {
      return fsTestHooks.renameSync
        ? fsTestHooks.renameSync(String(source), String(target), () => actual.renameSync(source, target))
        : actual.renameSync(source, target);
    },
  };
});

import {
  DEFAULT_ZIP_CREATE_LIMITS,
  DEFAULT_ZIP_EXTRACT_LIMITS,
  ZIP_STREAM_CHUNK_BYTES,
  ZipArchiveCreationLimitError,
  checksumFile,
  createZipArchiveFromDirectory,
  createZipArchiveFromEntries,
  extractZipArchiveSafely,
} from '@cli/utils/zip-archive';

const SAFE_LIMIT_MESSAGE = 'Archive exceeds safe restore limits; existing files were preserved.';

async function createArchive(root: string, name: string, entries: Array<{ relativePath: string; data: Buffer }>): Promise<string> {
  const archivePath = join(root, name);
  await createZipArchiveFromEntries(entries, archivePath);
  return archivePath;
}

function fillSyntheticChunk(chunk: Buffer): void {
  let state = 0x9e3779b9;
  for (let index = 0; index < chunk.length; index++) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    chunk[index] = state & 0xff;
  }
}

function patchDeclaredUncompressedSize(archivePath: string, size: number): void {
  const archive = readFileSync(archivePath);
  const localHeader = archive.indexOf(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  const centralHeader = archive.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
  expect(localHeader).toBeGreaterThanOrEqual(0);
  expect(centralHeader).toBeGreaterThanOrEqual(0);
  archive.writeUInt32LE(size, localHeader + 22);
  archive.writeUInt32LE(size, centralHeader + 24);
  writeFileSync(archivePath, archive);
}

function patchEntryPath(archivePath: string, originalName: string, replacementName: string): void {
  const archive = readFileSync(archivePath);
  const original = Buffer.from(originalName, 'utf-8');
  const replacement = Buffer.from(replacementName, 'utf-8');
  if (original.length !== replacement.length) {
    throw new Error('Fixture entry names must have the same encoded length.');
  }

  const localHeader = archive.indexOf(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  const localNameStart = localHeader + 30;
  const centralHeader = archive.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
  const centralNameStart = centralHeader + 46;
  expect(archive.subarray(localNameStart, localNameStart + original.length).equals(original)).toBe(true);
  expect(archive.subarray(centralNameStart, centralNameStart + original.length).equals(original)).toBe(true);
  replacement.copy(archive, localNameStart);
  replacement.copy(archive, centralNameStart);
  writeFileSync(archivePath, archive);
}

describe('zip archive utilities', () => {
  const tempRoots: string[] = [];

  afterEach(() => {
    fsTestHooks.onCreateReadStream = undefined;
    fsTestHooks.onReadChunk = undefined;
    fsTestHooks.createWriteStream = undefined;
    fsTestHooks.renameSync = undefined;
    while (tempRoots.length > 0) {
      const root = tempRoots.pop();
      if (root && existsSync(root)) {
        rmSync(root, { recursive: true, force: true });
      }
    }
  });

  it('round-trips an ai-prompts archive safely', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-'));
    tempRoots.push(root);

    const promptsDir = join(root, 'ai-prompts');
    mkdirSync(join(promptsDir, 'notes'), { recursive: true });
    writeFileSync(join(promptsDir, 'notes', 'prompt.md'), '# Prompt\nHello world\n', 'utf-8');

    const archivePath = join(root, 'ai-prompts.zip');
    const archive = await createZipArchiveFromDirectory(promptsDir, archivePath, {
      rootFolder: 'ai-prompts',
    });

    rmSync(promptsDir, { recursive: true, force: true });

    const result = await extractZipArchiveSafely(archive.path, root, { force: true });

    expect(result.extracted).toBe(1);
    expect(archive.checksum).toBe(checksumFile(archive.path));
    expect(readFileSync(join(root, 'ai-prompts', 'notes', 'prompt.md'), 'utf-8')).toContain('Hello world');
  });

  it('streams a synthetic source at the file-size limit in bounded chunks', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-create-boundary-'));
    tempRoots.push(root);
    const source = join(root, 'source');
    mkdirSync(source);
    const sourceFile = join(source, 'boundary.bin');
    const chunk = Buffer.allocUnsafe(ZIP_STREAM_CHUNK_BYTES);
    fillSyntheticChunk(chunk);
    const fileDescriptor = fs.openSync(sourceFile, 'w');
    try {
      for (let written = 0; written < DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes; written += chunk.length) {
        let offset = 0;
        while (offset < chunk.length) {
          offset += fs.writeSync(fileDescriptor, chunk, offset, chunk.length - offset);
        }
      }
    } finally {
      fs.closeSync(fileDescriptor);
    }

    let maximumReadChunk = 0;
    fsTestHooks.onReadChunk = (readChunk) => {
      maximumReadChunk = Math.max(maximumReadChunk, readChunk.length);
    };
    const archivePath = join(root, 'boundary.zip');
    const archive = await createZipArchiveFromDirectory(source, archivePath, { rootFolder: 'ai-prompts' });

    expect(archive.fileCount).toBe(1);
    expect(archive.checksum).toBe(checksumFile(archivePath));
    expect(maximumReadChunk).toBeGreaterThan(0);
    expect(maximumReadChunk).toBeLessThanOrEqual(ZIP_STREAM_CHUNK_BYTES);
    expect(statSync(archivePath).size).toBeLessThan(DEFAULT_ZIP_CREATE_LIMITS.maxArchiveBytes);
    expect(readdirSync(root).some((name) => name.startsWith('.boundary.zip.augx-'))).toBe(false);
  }, 15_000);

  it('refuses an oversized source before reading file contents or replacing an archive', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-create-limit-'));
    tempRoots.push(root);
    const source = join(root, 'source');
    mkdirSync(source);
    const sourceFile = join(source, 'too-large.bin');
    writeFileSync(sourceFile, Buffer.from([0]));
    fs.truncateSync(sourceFile, DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes + 1);
    const archivePath = join(root, 'existing.zip');
    const previousArchive = Buffer.from('previous archive bytes');
    writeFileSync(archivePath, previousArchive);
    let openedReadStream = false;
    fsTestHooks.onCreateReadStream = () => {
      openedReadStream = true;
    };

    await expect(createZipArchiveFromDirectory(source, archivePath)).rejects.toBeInstanceOf(
      ZipArchiveCreationLimitError
    );

    expect(openedReadStream).toBe(false);
    expect(readFileSync(archivePath).equals(previousArchive)).toBe(true);
    expect(readdirSync(root).some((name) => name.startsWith('.existing.zip.augx-'))).toBe(false);
  });

  it('refuses entry counts above the documented creation limit before opening output', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-create-entry-limit-'));
    tempRoots.push(root);
    const entries = Array.from({ length: DEFAULT_ZIP_CREATE_LIMITS.maxEntries + 1 }, (_, index) => ({
      relativePath: index === 0 ? '../outside.txt' : `entry-${index}.txt`,
      data: Buffer.alloc(0),
    }));
    const archivePath = join(root, 'too-many.zip');

    await expect(createZipArchiveFromEntries(entries, archivePath)).rejects.toBeInstanceOf(
      ZipArchiveCreationLimitError
    );

    expect(existsSync(archivePath)).toBe(false);
    expect(readdirSync(root)).toEqual([]);
  });

  it('keeps a previous archive and removes staging files after an injected mid-write failure', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-create-write-failure-'));
    tempRoots.push(root);
    const source = join(root, 'source');
    mkdirSync(source);
    const sourceFile = join(source, 'payload.bin');
    const payload = Buffer.alloc(256 * 1024);
    fillSyntheticChunk(payload);
    writeFileSync(sourceFile, payload);
    const archivePath = join(root, 'archive.zip');
    const previousArchive = Buffer.from('previous valid archive');
    writeFileSync(archivePath, previousArchive);
    let archiveWriteCount = 0;
    fsTestHooks.createWriteStream = (filePath) => {
      if (!filePath.includes('.archive.zip.augx-') || !filePath.endsWith('.zip.tmp')) {
        return undefined;
      }
      return new Writable({
        write(_chunk: Buffer, _encoding, callback) {
          archiveWriteCount += 1;
          callback(archiveWriteCount === 3 ? new Error('simulated archive disk failure') : undefined);
        },
      });
    };

    await expect(createZipArchiveFromDirectory(source, archivePath)).rejects.toThrow(
      'simulated archive disk failure'
    );

    expect(archiveWriteCount).toBe(3);
    expect(readFileSync(archivePath).equals(previousArchive)).toBe(true);
    expect(readdirSync(root).some((name) => name.startsWith('.archive.zip.augx-'))).toBe(false);
  });

  it('rejects traversal attempts when building an archive', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-'));
    tempRoots.push(root);

    await expect(
      createZipArchiveFromEntries(
        [
          {
            relativePath: '../evil.txt',
            data: Buffer.from('evil'),
          },
        ],
        join(root, 'evil.zip')
      )
    ).rejects.toThrow('Unsafe archive path');
  });

  it('rejects extraction through a symlink ancestor', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-'));
    tempRoots.push(root);

    const sourceDir = join(root, 'source');
    const promptsDir = join(sourceDir, 'ai-prompts');
    mkdirSync(promptsDir, { recursive: true });
    writeFileSync(join(promptsDir, 'prompt.md'), '# Prompt\nHello world\n', 'utf-8');

    const archivePath = join(root, 'archive.zip');
    await createZipArchiveFromDirectory(promptsDir, archivePath, { rootFolder: 'ai-prompts' });

    const destinationRoot = join(root, 'destination');
    const linkedTarget = join(root, 'linked-target');
    const symlinkPath = join(destinationRoot, 'ai-prompts');

    mkdirSync(destinationRoot, { recursive: true });
    mkdirSync(linkedTarget, { recursive: true });
    symlinkSync(linkedTarget, symlinkPath, 'junction');

    await expect(extractZipArchiveSafely(archivePath, destinationRoot, { force: true })).rejects.toThrow(
      'symbolic link'
    );
  });

  it('accepts entries just below the entry, file, and aggregate byte budgets', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-below-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'below.zip', [
      { relativePath: 'one.txt', data: Buffer.from('ab') },
      { relativePath: 'two.txt', data: Buffer.from('cde') },
    ]);

    const result = await extractZipArchiveSafely(archivePath, join(root, 'destination'), {
      limits: {
        ...DEFAULT_ZIP_EXTRACT_LIMITS,
        maxEntries: 3,
        maxFileBytes: 4,
        maxTotalBytes: 6,
      },
    });

    expect(result.extracted).toBe(2);
    expect(readFileSync(join(root, 'destination', 'two.txt'), 'utf-8')).toBe('cde');
  });

  it('rejects one entry beyond the configured entry-count budget without creating the destination', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-entry-limit-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'many.zip', [
      { relativePath: 'one.txt', data: Buffer.from('1') },
      { relativePath: 'two.txt', data: Buffer.from('2') },
      { relativePath: 'three.txt', data: Buffer.from('3') },
    ]);
    const destination = join(root, 'destination');

    await expect(extractZipArchiveSafely(archivePath, destination, {
      limits: { ...DEFAULT_ZIP_EXTRACT_LIMITS, maxEntries: 2 },
    })).rejects.toThrow(SAFE_LIMIT_MESSAGE);

    expect(existsSync(destination)).toBe(false);
    expect(existsSync(archivePath)).toBe(true);
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('rejects actual per-file output above its budget and preserves existing destination bytes', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-file-limit-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'large.zip', [
      { relativePath: 'ai-prompts/current.md', data: Buffer.alloc(33, 0x61) },
    ]);
    patchDeclaredUncompressedSize(archivePath, 1);
    const destination = join(root, 'destination');
    mkdirSync(join(destination, 'ai-prompts'), { recursive: true });
    writeFileSync(join(destination, 'ai-prompts', 'current.md'), 'prior content');
    writeFileSync(join(destination, 'user-file.txt'), 'keep');
    const archiveBefore = readFileSync(archivePath);
    let stagedOutputBytes = 0;
    fsTestHooks.createWriteStream = () => new Writable({
      write(chunk: Buffer, _encoding, callback) {
        stagedOutputBytes += chunk.length;
        callback();
      },
    });

    let observedInputStream: { destroyed: boolean } | undefined;
    fsTestHooks.onCreateReadStream = (stream) => {
      observedInputStream = stream;
    };
    await expect(extractZipArchiveSafely(archivePath, destination, {
      force: true,
      limits: { ...DEFAULT_ZIP_EXTRACT_LIMITS, maxFileBytes: 32, maxTotalBytes: 64 },
    })).rejects.toThrow(SAFE_LIMIT_MESSAGE);

    expect(readFileSync(join(destination, 'ai-prompts', 'current.md'), 'utf-8')).toBe('prior content');
    expect(readFileSync(join(destination, 'user-file.txt'), 'utf-8')).toBe('keep');
    expect(readFileSync(archivePath).equals(archiveBefore)).toBe(true);
    expect(observedInputStream?.destroyed).toBe(true);
    expect(stagedOutputBytes).toBeLessThanOrEqual(32);
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('rejects an oversized declared size before allocating output based on that declaration', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-header-limit-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'misleading.zip', [
      { relativePath: 'small.txt', data: Buffer.from('tiny') },
    ]);
    patchDeclaredUncompressedSize(archivePath, 0xffff_ffff);
    const destination = join(root, 'destination');
    const archiveBefore = readFileSync(archivePath);
    let stageWriterCreated = false;
    fsTestHooks.createWriteStream = () => {
      stageWriterCreated = true;
      return new Writable({ write(_chunk, _encoding, callback) { callback(); } });
    };

    await expect(extractZipArchiveSafely(archivePath, destination, {
      limits: { ...DEFAULT_ZIP_EXTRACT_LIMITS, maxFileBytes: 16, maxTotalBytes: 32 },
    })).rejects.toThrow(SAFE_LIMIT_MESSAGE);

    expect(existsSync(destination)).toBe(false);
    expect(stageWriterCreated).toBe(false);
    expect(readFileSync(archivePath).equals(archiveBefore)).toBe(true);
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('rejects aggregate output above its budget even when each file fits', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-total-limit-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'total.zip', [
      { relativePath: 'one.txt', data: Buffer.from('123') },
      { relativePath: 'two.txt', data: Buffer.from('456') },
    ]);
    const destination = join(root, 'destination');
    mkdirSync(destination);
    writeFileSync(join(destination, 'existing.txt'), 'unchanged');
    let stagedOutputBytes = 0;
    fsTestHooks.createWriteStream = () => new Writable({
      write(chunk: Buffer, _encoding, callback) {
        stagedOutputBytes += chunk.length;
        callback();
      },
    });

    await expect(extractZipArchiveSafely(archivePath, destination, {
      limits: { ...DEFAULT_ZIP_EXTRACT_LIMITS, maxFileBytes: 4, maxTotalBytes: 5 },
    })).rejects.toThrow(SAFE_LIMIT_MESSAGE);

    expect(readFileSync(join(destination, 'existing.txt'), 'utf-8')).toBe('unchanged');
    expect(stagedOutputBytes).toBeLessThanOrEqual(5);
    expect(existsSync(join(destination, 'one.txt'))).toBe(false);
    expect(existsSync(join(destination, 'two.txt'))).toBe(false);
  });

  it('bounds actual archive input bytes and declared compression ratio', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-input-limit-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'compressed.zip', [
      { relativePath: 'repetitive.txt', data: Buffer.alloc(1024, 0x61) },
    ]);
    const archiveBytes = statSync(archivePath).size;
    const data = readFileSync(archivePath);
    const centralHeader = data.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
    const declaredCompressedBytes = data.readUInt32LE(centralHeader + 20);
    const declaredExpandedBytes = data.readUInt32LE(centralHeader + 24);
    const declaredRatio = declaredExpandedBytes / declaredCompressedBytes;
    const belowLimitDestination = join(root, 'below-limit-destination');

    await expect(extractZipArchiveSafely(archivePath, belowLimitDestination, {
      limits: {
        ...DEFAULT_ZIP_EXTRACT_LIMITS,
        maxArchiveBytes: archiveBytes + 1,
        maxCompressionRatio: declaredRatio + 0.01,
      },
    })).resolves.toMatchObject({ extracted: 1 });

    const inputLimitDestination = join(root, 'input-limit-destination');
    await expect(extractZipArchiveSafely(archivePath, inputLimitDestination, {
      limits: { ...DEFAULT_ZIP_EXTRACT_LIMITS, maxArchiveBytes: archiveBytes - 1 },
    })).rejects.toThrow(SAFE_LIMIT_MESSAGE);
    expect(existsSync(inputLimitDestination)).toBe(false);

    const ratioLimitDestination = join(root, 'ratio-limit-destination');
    await expect(extractZipArchiveSafely(archivePath, ratioLimitDestination, {
      limits: { ...DEFAULT_ZIP_EXTRACT_LIMITS, maxCompressionRatio: declaredRatio - 0.01 },
    })).rejects.toThrow(SAFE_LIMIT_MESSAGE);
    expect(existsSync(ratioLimitDestination)).toBe(false);
    expect(existsSync(archivePath)).toBe(true);
  });

  it('does not overwrite existing files unless force is enabled', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-force-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'replace.zip', [
      { relativePath: 'current.txt', data: Buffer.from('restored') },
    ]);
    const destination = join(root, 'destination');
    mkdirSync(destination);
    writeFileSync(join(destination, 'current.txt'), 'existing');

    await expect(extractZipArchiveSafely(archivePath, destination)).rejects.toThrow('without force');
    expect(readFileSync(join(destination, 'current.txt'), 'utf-8')).toBe('existing');

    const result = await extractZipArchiveSafely(archivePath, destination, { force: true });
    expect(result.extracted).toBe(1);
    expect(readFileSync(join(destination, 'current.txt'), 'utf-8')).toBe('restored');
  });

  it('lists replaceable and blocking conflicts in a no-write dry run', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-dry-run-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'conflicts.zip', [
      { relativePath: 'first.txt', data: Buffer.from('archive first') },
      { relativePath: 'blocked', data: Buffer.from('archive blocked') },
      { relativePath: 'nested/child.txt', data: Buffer.from('archive nested') },
    ]);
    const destination = join(root, 'destination');
    mkdirSync(destination);
    writeFileSync(join(destination, 'first.txt'), 'existing first');
    mkdirSync(join(destination, 'blocked'));
    writeFileSync(join(destination, 'blocked', 'keep.txt'), 'keep blocked child');
    writeFileSync(join(destination, 'nested'), 'existing nested file');
    const initialFirst = readFileSync(join(destination, 'first.txt'));
    const initialBlockedChild = readFileSync(join(destination, 'blocked', 'keep.txt'));
    const initialNested = readFileSync(join(destination, 'nested'));

    const result = await extractZipArchiveSafely(archivePath, destination, { dryRun: true });

    expect(result.conflicts).toEqual([
      { path: 'blocked', reason: 'the archive needs a file where a directory already exists', replaceable: false },
      { path: 'first.txt', reason: 'an existing file will be replaced', replaceable: true },
      { path: 'nested', reason: 'an existing file blocks an archive path beneath it', replaceable: false },
    ]);
    expect(readFileSync(join(destination, 'first.txt'))).toEqual(initialFirst);
    expect(readFileSync(join(destination, 'blocked', 'keep.txt'))).toEqual(initialBlockedChild);
    expect(readFileSync(join(destination, 'nested'))).toEqual(initialNested);
    expect(existsSync(join(destination, 'nested', 'child.txt'))).toBe(false);
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('runs the pre-commit guard before replacing any destination file', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-pre-commit-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'pre-commit.zip', [
      { relativePath: 'current.txt', data: Buffer.from('archive bytes') },
    ]);
    const destination = join(root, 'destination');
    mkdirSync(destination);
    const target = join(destination, 'current.txt');
    writeFileSync(target, 'initial bytes');
    const currentEdit = Buffer.from('concurrent user edit');
    let receivedConflicts: unknown;

    await expect(extractZipArchiveSafely(archivePath, destination, {
      force: true,
      beforeCommit: ({ conflicts }) => {
        receivedConflicts = conflicts;
        writeFileSync(target, currentEdit);
        throw new Error('destination fingerprint changed');
      },
    })).rejects.toThrow('Archive restore failed during before commit: destination fingerprint changed');

    expect(receivedConflicts).toEqual([
      { path: 'current.txt', reason: 'an existing file will be replaced', replaceable: true },
    ]);
    expect(readFileSync(target)).toEqual(currentEdit);
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('rejects traversal paths before destination writes', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-traversal-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'traversal.zip', [
      { relativePath: 'a/bc', data: Buffer.from('unsafe') },
    ]);
    patchEntryPath(archivePath, 'a/bc', '../x');
    const destination = join(root, 'destination');

    await expect(extractZipArchiveSafely(archivePath, destination, { force: true })).rejects.toThrow(
      'Unsafe archive entry path'
    );
    expect(existsSync(destination)).toBe(false);
    expect(existsSync(join(root, 'x'))).toBe(false);
  });

  it('cleans only its staging output after a simulated staging disk-write failure', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-write-failure-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'write-failure.zip', [
      { relativePath: 'current.txt', data: Buffer.from('replacement') },
    ]);
    const destination = join(root, 'destination');
    mkdirSync(destination);
    writeFileSync(join(destination, 'current.txt'), 'original');
    writeFileSync(join(root, 'keep.txt'), 'user file');

    fsTestHooks.createWriteStream = () => new Writable({
      write(_chunk, _encoding, callback) {
        callback(new Error('simulated disk full'));
      },
    });

    await expect(extractZipArchiveSafely(archivePath, destination, { force: true })).rejects.toThrow(
      'Archive restore failed during staging write: simulated disk full'
    );

    expect(readFileSync(join(destination, 'current.txt'), 'utf-8')).toBe('original');
    expect(readFileSync(join(root, 'keep.txt'), 'utf-8')).toBe('user file');
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('rolls back earlier replacements after an injected commit write failure', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-commit-failure-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'commit-failure.zip', [
      { relativePath: 'first.txt', data: Buffer.from('new first') },
      { relativePath: 'second.txt', data: Buffer.from('new second') },
    ]);
    const destination = join(root, 'destination');
    mkdirSync(destination);
    writeFileSync(join(destination, 'first.txt'), 'old first');
    writeFileSync(join(destination, 'second.txt'), 'old second');
    writeFileSync(join(root, 'keep.txt'), 'pre-existing user file');
    const secondTarget = join(destination, 'second.txt');
    let injected = false;
    fsTestHooks.renameSync = (source, target, perform) => {
      if (!injected && target === secondTarget && String(source).includes(`${join(root, '.augx-archive-restore-')}`)) {
        injected = true;
        throw new Error('simulated commit write failure');
      }
      perform();
    };

    await expect(extractZipArchiveSafely(archivePath, destination, { force: true })).rejects.toThrow(
      'Archive restore failed during commit: simulated commit write failure'
    );

    expect(injected).toBe(true);
    expect(readFileSync(join(destination, 'first.txt'), 'utf-8')).toBe('old first');
    expect(readFileSync(join(destination, 'second.txt'), 'utf-8')).toBe('old second');
    expect(readFileSync(join(root, 'keep.txt'), 'utf-8')).toBe('pre-existing user file');
    expect(readdirSync(root).some((name) => name.startsWith('.augx-archive-restore-'))).toBe(false);
  });

  it('rejects overrides above the documented hard ceilings', async () => {
    const root = mkdtempSync(join(tmpdir(), 'augx-zip-override-'));
    tempRoots.push(root);
    const archivePath = await createArchive(root, 'override.zip', [
      { relativePath: 'small.txt', data: Buffer.from('ok') },
    ]);

    await expect(extractZipArchiveSafely(archivePath, join(root, 'destination'), {
      limits: { maxEntries: 50_001 },
    })).rejects.toThrow('Invalid archive restore limit maxEntries');
  });
});

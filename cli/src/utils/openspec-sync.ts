/**
 * OpenSpec ↔ Coordination Sync Utility
 * 
 * Syncs OpenSpec specs with the coordination manifest.
 * Handles spec status changes, creation, and archival.
 */

import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';
import type { ExportBlock, MirrorsBlock } from '../types/coordination-export';
import { updateCoordinationManifestSync } from './coordination-manifest';

interface SpecFrontmatter {
  id?: string;
  relatedTasks?: string[];
  relatedRules?: string[];
  status?: string;
  affectedFiles?: string[];
  dependencies?: string[];
}

interface CoordinationManifest {
  version: string;
  lastUpdated: string;
  specs: Record<string, any>;
  tasks: Record<string, any>;
  rules: Record<string, any>;
  files: Record<string, any>;
  export?: ExportBlock;
  mirrors?: MirrorsBlock;
  [unknownKey: string]: unknown;
}

export interface OpenSpecRecord {
  path: string;
  frontmatter: SpecFrontmatter;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function parseFrontmatter(filePath: string, content: string): SpecFrontmatter | null {
  const frontmatterRegex = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    if (/^---(?:\r?\n|[ \t])/.test(content)) {
      throw new Error(`OpenSpec scan is incomplete: malformed frontmatter in ${filePath}. Correct the frontmatter and retry.`);
    }
    return null;
  }

  let parsed: unknown;
  try {
    parsed = yaml.load(match[1]);
  } catch {
    throw new Error(`OpenSpec scan is incomplete: malformed frontmatter in ${filePath}. Correct the frontmatter and retry.`);
  }

  if (!isRecord(parsed)) {
    throw new Error(`OpenSpec scan is incomplete: frontmatter must be a mapping in ${filePath}. Correct the frontmatter and retry.`);
  }
  if ('id' in parsed && (typeof parsed.id !== 'string' || parsed.id.trim() === '')) {
    throw new Error(`OpenSpec scan is incomplete: invalid spec id in ${filePath}. Correct the id and retry.`);
  }

  return parsed as SpecFrontmatter;
}

/**
 * Extract YAML frontmatter from markdown file
 */
export function extractFrontmatter(filePath: string): SpecFrontmatter | null {
  if (!fs.existsSync(filePath)) {
    return null;
  }

  return parseFrontmatter(filePath, fs.readFileSync(filePath, 'utf-8'));
}

/**
 * Find all OpenSpec spec files
 */
export function findSpecFiles(baseDir: string = 'openspec'): string[] {
  const specFiles: string[] = [];

  let rootStats: fs.Stats;
  try {
    rootStats = fs.statSync(baseDir);
  } catch {
    throw new Error(`OpenSpec source root is unavailable: ${baseDir}. Verify the path and read access, then retry.`);
  }
  if (!rootStats.isDirectory()) {
    throw new Error(`OpenSpec source root is not a directory: ${baseDir}. Pass the project's OpenSpec directory and retry.`);
  }

  function readDirectory(dir: string): fs.Dirent[] {
    try {
      return fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      throw new Error(`OpenSpec scan is incomplete: could not read source directory ${dir}. Check read access and retry.`);
    }
  }
  
  function walkDir(dir: string) {
    const entries = readDirectory(dir);
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        walkDir(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        specFiles.push(fullPath);
      } else if (entry.isSymbolicLink()) {
        throw new Error(`OpenSpec scan is incomplete: symbolic link in source tree ${fullPath}. Replace it with a regular file or directory and retry.`);
      }
    }
  }

  const rootEntries = readDirectory(baseDir);

  for (const sourceDirectory of ['specs', 'changes', 'archive']) {
    const sourceEntry = rootEntries.find(entry => entry.name === sourceDirectory);
    if (!sourceEntry) continue;
    if (!sourceEntry.isDirectory()) {
      throw new Error(`OpenSpec scan is incomplete: source path is not a directory ${path.join(baseDir, sourceDirectory)}. Repair the source tree and retry.`);
    }
    walkDir(path.join(baseDir, sourceDirectory));
  }

  return specFiles;
}

/**
 * Read coordination manifest
 */
export function readCoordinationManifest(manifestPath: string = '.augment/coordination.json'): CoordinationManifest {
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Coordination manifest not found at ${manifestPath}`);
  }
  
  return JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
}

export function collectOpenSpecRecords(openspecDir: string): OpenSpecRecord[] {
  const records: OpenSpecRecord[] = [];
  for (const specFile of findSpecFiles(openspecDir)) {
    let content: string;
    try {
      content = fs.readFileSync(specFile, 'utf-8');
    } catch {
      throw new Error(`OpenSpec scan is incomplete: could not read source file ${specFile}. Check read access and retry.`);
    }
    const frontmatter = parseFrontmatter(specFile, content);
    if (frontmatter?.id) {
      records.push({ path: specFile, frontmatter });
    }
  }
  return records;
}

function hasUnclosedLinkedTask(
  manifest: Record<string, any>,
  specId: string,
  spec: Record<string, any>
): boolean {
  if (!isRecord(manifest.tasks)) return false;
  const tasks = manifest.tasks as Record<string, unknown>;
  const relatedTaskIds = new Set<string>(
    Array.isArray(spec.relatedTasks)
      ? spec.relatedTasks.filter((taskId: unknown): taskId is string => typeof taskId === 'string')
      : []
  );
  for (const [taskId, value] of Object.entries(tasks)) {
    if (isRecord(value) && Array.isArray(value.relatedSpecs) && value.relatedSpecs.includes(specId)) {
      relatedTaskIds.add(taskId);
    }
  }
  return [...relatedTaskIds].some(taskId => {
    const task = tasks[taskId];
    return isRecord(task) && typeof task.status === 'string' && task.status.toLowerCase() !== 'closed';
  });
}

export function applyOpenSpecRecords(
  manifest: Record<string, any>,
  records: OpenSpecRecord[],
  openspecDir: string = 'openspec'
): { added: number; updated: number; removed: number } {
  let added = 0;
  let updated = 0;
  let removed = 0;
  const openspecIds = new Set(records.map(record => record.frontmatter.id!));

  for (const { path: specPath, frontmatter } of records) {
    const specId = frontmatter.id!;
    const existingSpec = manifest.specs[specId];
    const isArchivedPath = isArchivedOpenSpecPath(specPath, openspecDir);
    const currentSpec = {
      path: specPath,
      status: isArchivedPath ? 'archived' : frontmatter.status || 'active',
      relatedTasks: frontmatter.relatedTasks || [],
      relatedRules: frontmatter.relatedRules || [],
      affectedFiles: frontmatter.affectedFiles || [],
      dependencies: frontmatter.dependencies || []
    };

    if (!existingSpec) {
      manifest.specs[specId] = currentSpec;
      added++;
    } else {
      const changed = Object.entries(currentSpec)
        .some(([field, value]) => JSON.stringify(existingSpec[field]) !== JSON.stringify(value));

      if (changed) {
        Object.assign(existingSpec, currentSpec);
        updated++;
      }
    }
  }

  // Keep archived history; only a missing source file in a scanned tree can be removed.
  for (const [specId, existingSpec] of Object.entries(manifest.specs)) {
    if (!isRecord(existingSpec)) continue;
    if (openspecIds.has(specId)) continue;
    if (isArchivedStatus(existingSpec.status)) continue;
    if (hasUnclosedLinkedTask(manifest, specId, existingSpec)) continue;
    if (isArchivedOpenSpecPath(existingSpec.path, openspecDir)) {
      if (existingSpec.status !== 'archived') {
        existingSpec.status = 'archived';
        updated++;
      }
      continue;
    }
    if (!isScannedOpenSpecPath(existingSpec.path, openspecDir)) continue;
    if (openSpecPathExists(existingSpec.path, openspecDir)) continue;
    const archivedPath = findArchivedCounterpartPath(existingSpec.path, openspecDir);
    if (archivedPath) {
      existingSpec.path = archivedPath;
      existingSpec.status = 'archived';
      updated++;
      continue;
    }
    delete manifest.specs[specId];
    removed++;
  }

  manifest.lastUpdated = new Date().toISOString();
  return { added, updated, removed };
}

function isWithinOpenSpecRoot(candidate: string, openspecDir: string): boolean {
  const relativePath = path.relative(path.resolve(openspecDir), candidate);
  return Boolean(relativePath)
    && relativePath !== '..'
    && !relativePath.startsWith(`..${path.sep}`)
    && !path.isAbsolute(relativePath);
}

function resolveOpenSpecPath(specPath: unknown, openspecDir: string): string | undefined {
  if (typeof specPath !== 'string' || specPath.trim() === '') return undefined;

  const rootPath = path.resolve(openspecDir);
  if (path.isAbsolute(specPath)) {
    const absolutePath = path.resolve(specPath);
    return isWithinOpenSpecRoot(absolutePath, rootPath) ? absolutePath : undefined;
  }

  const normalizedPath = path.normalize(specPath);
  const candidates = [path.resolve(normalizedPath)];
  const firstSegment = normalizedPath.split(path.sep)[0];
  const rootName = path.basename(rootPath);
  const matchesRootName = path.sep === '\\'
    ? firstSegment.toLowerCase() === rootName.toLowerCase()
    : firstSegment === rootName;
  if (matchesRootName) {
    candidates.push(path.resolve(path.dirname(rootPath), normalizedPath));
  }
  candidates.push(path.resolve(rootPath, normalizedPath));

  return candidates.find(candidate => isWithinOpenSpecRoot(candidate, rootPath));
}

function relativeOpenSpecPath(specPath: unknown, openspecDir: string): string | undefined {
  const resolvedPath = resolveOpenSpecPath(specPath, openspecDir);
  if (!resolvedPath) return undefined;

  const relativePath = path.relative(path.resolve(openspecDir), resolvedPath);
  return relativePath || undefined;
}

function isArchivedStatus(status: unknown): boolean {
  return typeof status === 'string' && status.toLowerCase() === 'archived';
}

function isArchivedOpenSpecPath(specPath: unknown, openspecDir: string): boolean {
  const relativePath = relativeOpenSpecPath(specPath, openspecDir);
  if (!relativePath) return false;

  const segments = relativePath.split(path.sep);
  return segments[0] === 'archive'
    || (segments[0] === 'changes' && segments[1] === 'archive');
}

function findArchivedCounterpartPath(specPath: unknown, openspecDir: string): string | undefined {
  const relativePath = relativeOpenSpecPath(specPath, openspecDir);
  if (!relativePath) return undefined;

  const segments = relativePath.split(path.sep);
  if (segments[0] !== 'changes' || segments[1] === 'archive' || segments.length < 2) return undefined;

  const changePath = segments.slice(1);
  const candidates = [
    path.join(openspecDir, 'archive', ...changePath),
    path.join(openspecDir, 'changes', 'archive', ...changePath)
  ];
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile()) return candidate;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== 'ENOENT' && code !== 'ENOTDIR') {
        throw new Error(`OpenSpec scan is incomplete: could not inspect archive path ${candidate}. Check read access and retry.`);
      }
    }
  }
  return undefined;
}

function openSpecPathExists(specPath: unknown, openspecDir: string): boolean {
  const resolvedPath = resolveOpenSpecPath(specPath, openspecDir);
  if (!resolvedPath) return false;

  try {
    return fs.statSync(resolvedPath).isFile();
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOENT' || code === 'ENOTDIR') return false;
    throw new Error(`OpenSpec scan is incomplete: could not inspect source path ${resolvedPath}. Check read access and retry.`);
  }
}

function isScannedOpenSpecPath(specPath: unknown, openspecDir: string): boolean {
  const relativePath = relativeOpenSpecPath(specPath, openspecDir);
  if (!relativePath) return false;

  const segments = relativePath.split(path.sep);
  return ['specs', 'changes', 'archive'].includes(segments[0])
    && segments.length > 1
    && segments[segments.length - 1].toLowerCase().endsWith('.md');
}

/**
 * Sync OpenSpec specs to coordination manifest
 */
export function syncOpenSpecToCoordination(
  openspecDir: string = 'openspec',
  manifestPath: string = '.augment/coordination.json'
): { added: number; updated: number; removed: number } {
  const records = collectOpenSpecRecords(openspecDir);
  return updateCoordinationManifestSync(
    manifestPath,
    manifest => applyOpenSpecRecords(manifest, records, openspecDir)
  );
}


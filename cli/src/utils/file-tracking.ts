/**
 * File Association Tracking
 * 
 * Tracks which files are created/modified by which tasks.
 * Auto-updates coordination manifest on file changes.
 */

import * as fs from 'fs';
import { matchesGlob } from './glob-match';
import type { ExportBlock, MirrorsBlock } from '../types/coordination-export';
import { updateCoordinationManifestSync } from './coordination-manifest';

interface CoordinationManifest {
  version: string;
  lastUpdated: string;
  specs: Record<string, any>;
  tasks: Record<string, any>;
  rules: Record<string, any>;
  files: Record<string, FileEntry>;
  export?: ExportBlock;
  mirrors?: MirrorsBlock;
  [unknownKey: string]: unknown;
}

interface FileEntry {
  createdBy: string | null;
  modifiedBy: string[];
  governedBy: string[];
  rulesApplied: string[];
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

function applyFileChange(
  manifest: CoordinationManifest,
  filePath: string,
  taskId: string,
  isNew: boolean
): void {
  if (!manifest.files[filePath]) {
    manifest.files[filePath] = {
      createdBy: null,
      modifiedBy: [],
      governedBy: [],
      rulesApplied: []
    };
  }

  const fileEntry = manifest.files[filePath];
  if (isNew) {
    fileEntry.createdBy = taskId;
  } else if (!fileEntry.modifiedBy.includes(taskId)) {
    fileEntry.modifiedBy.push(taskId);
  }

  if (manifest.tasks[taskId] && !manifest.tasks[taskId].outputFiles.includes(filePath)) {
    manifest.tasks[taskId].outputFiles.push(filePath);
  }

  fileEntry.governedBy = Object.entries(manifest.specs)
    .filter(([, spec]) => (spec as any).affectedFiles.some((pattern: string) => matchesGlob(filePath, pattern)))
    .map(([id]) => id);

  fileEntry.rulesApplied = Object.entries(manifest.rules)
    .filter(([, rule]) => (rule as any).appliesTo.filePatterns.some((pattern: string) => matchesGlob(filePath, pattern)))
    .map(([name]) => name);
}

/**
 * Track file creation or modification
 */
export function trackFileChange(
  filePath: string,
  taskId: string,
  isNew: boolean = false,
  manifestPath: string = '.augment/coordination.json'
): void {
  updateCoordinationManifestSync(manifestPath, manifest => {
    applyFileChange(manifest as CoordinationManifest, filePath, taskId, isNew);
    manifest.lastUpdated = new Date().toISOString();
  });
}

/**
 * Track multiple file changes (batch operation)
 */
export function trackFileChanges(
  changes: Array<{ filePath: string; taskId: string; isNew: boolean }>,
  manifestPath: string = '.augment/coordination.json'
): void {
  updateCoordinationManifestSync(manifestPath, manifest => {
    const coordination = manifest as CoordinationManifest;
    for (const change of changes) {
      applyFileChange(coordination, change.filePath, change.taskId, change.isNew);
    }
    coordination.lastUpdated = new Date().toISOString();
  });
}


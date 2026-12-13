/**
 * Migration Utility
 * 
 * Migrates existing Beads tasks and OpenSpec specs to coordination system.
 * Ensures no data loss during migration.
 */

import * as fs from 'fs';
import {
  applyBeadsSnapshot,
  EmptySnapshotApprovalRequiredError,
  readBeadsTasks
} from './beads-sync';
import {
  applyOpenSpecRecords,
  collectOpenSpecRecords,
  type OpenSpecRecord
} from './openspec-sync';
import { updateCoordinationManifestSync } from './coordination-manifest';

interface MigrationResult {
  beads: {
    added: number;
    updated: number;
    removed: number;
  };
  openspec: {
    added: number;
    updated: number;
    removed: number;
  };
  backup: string;
}

/**
 * Create backup of coordination manifest
 */
function createBackup(manifestPath: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = `${manifestPath}.backup-${timestamp}`;
  
  if (fs.existsSync(manifestPath)) {
    fs.copyFileSync(manifestPath, backupPath);
  }
  
  return backupPath;
}

/**
 * Validate coordination manifest
 */
function validateManifest(manifest: Record<string, any>): boolean {
  // Check required fields
  if (!manifest.version || !manifest.specs || !manifest.tasks || !manifest.rules || !manifest.files) {
    console.error('Error: Missing required fields in coordination manifest');
    return false;
  }

  // Validate task ID prefixes
  const taskIdPattern = /^bd-[a-z0-9]+([.-][a-z0-9]+)*$/;
  const invalidTaskIds: string[] = [];

  // Check task IDs in tasks section
  for (const taskId of Object.keys(manifest.tasks)) {
    if (!taskIdPattern.test(taskId)) {
      invalidTaskIds.push(taskId);
    }
  }

  // Check task IDs referenced in specs
  for (const [specId, spec] of Object.entries(manifest.specs)) {
    const specData = spec as any;
    if (specData.relatedTasks) {
      for (const taskId of specData.relatedTasks) {
        if (!taskIdPattern.test(taskId)) {
          if (!invalidTaskIds.includes(taskId)) {
            invalidTaskIds.push(taskId);
          }
        }
      }
    }
  }

  // Report invalid task IDs
  if (invalidTaskIds.length > 0) {
    console.error('Error: Invalid task IDs found (must use "bd-" prefix):');
    for (const taskId of invalidTaskIds) {
      console.error(`  - ${taskId}`);
    }
    console.error('');
    console.error('Valid formats:');
    console.error('  - bd-<hash>        (e.g., bd-a1b2)');
    console.error('  - bd-<name>        (e.g., bd-init, bd-rename1)');
    console.error('  - bd-<hash>.<num>  (e.g., bd-a1b2.1)');
    console.error('  - bd-<name>-<num>  (e.g., bd-prefix1-1)');
    console.error('');
    console.error('See openspec/specs/beads/naming-convention.md for details');
    return false;
  }

  // Check that all task references in specs exist
  for (const [specId, spec] of Object.entries(manifest.specs)) {
    const specData = spec as any;
    if (specData.relatedTasks) {
      for (const taskId of specData.relatedTasks) {
        if (!manifest.tasks[taskId]) {
          console.warn(`Warning: Spec ${specId} references non-existent task ${taskId}`);
        }
      }
    }
  }

  // Check that all spec references in tasks exist
  for (const [taskId, task] of Object.entries(manifest.tasks)) {
    const taskData = task as any;
    if (taskData.relatedSpecs) {
      for (const specId of taskData.relatedSpecs) {
        if (!manifest.specs[specId]) {
          console.warn(`Warning: Task ${taskId} references non-existent spec ${specId}`);
        }
      }
    }
  }

  return true;
}

/**
 * Migrate existing data to coordination system
 */
export function migrateExistingData(
  beadsPath: string = '.beads/issues.jsonl',
  openspecDir: string = 'openspec',
  manifestPath: string = '.augment/coordination.json'
): MigrationResult {
  console.log('Starting migration...');
  
  // Create backup
  const backupPath = createBackup(manifestPath);
  console.log(`Created backup at ${backupPath}`);
  
  console.log('Migrating Beads tasks and OpenSpec specs...');
  const beadsTasks = readBeadsTasks(beadsPath);
  if (beadsTasks.length === 0) {
    throw new EmptySnapshotApprovalRequiredError();
  }
  let openSpecRecords: OpenSpecRecord[] | undefined;
  try {
    const sourceRootStats = fs.statSync(openspecDir);
    if (!sourceRootStats.isDirectory()) {
      throw new Error(`OpenSpec source root is not a directory: ${openspecDir}. Pass the project's OpenSpec directory and retry.`);
    }
    openSpecRecords = collectOpenSpecRecords(openspecDir);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') {
      openSpecRecords = undefined;
    } else if (error instanceof Error && error.message.startsWith('OpenSpec')) {
      throw error;
    } else {
      throw new Error(`OpenSpec source root is unavailable: ${openspecDir}. Verify the path and read access, then retry.`);
    }
  }

  const { beadsStats, openspecStats } = updateCoordinationManifestSync(manifestPath, manifest => {
    if (!manifest.specs || !manifest.tasks || !manifest.rules || !manifest.files) {
      throw new Error('Invalid coordination manifest structure');
    }
    const beads = applyBeadsSnapshot(manifest, beadsTasks);
    const openspec = openSpecRecords
      ? applyOpenSpecRecords(manifest, openSpecRecords, openspecDir)
      : { added: 0, updated: 0, removed: 0 };

    console.log('Validating migration...');
    if (!validateManifest(manifest)) {
      console.error('Validation failed!');
      throw new Error('Migration validation failed');
    }
    return { beadsStats: beads, openspecStats: openspec };
  });

  console.log(`Beads: ${beadsStats.added} added, ${beadsStats.updated} updated, ${beadsStats.removed} removed`);
  if (openSpecRecords) {
    console.log(`OpenSpec: ${openspecStats.added} added, ${openspecStats.updated} updated, ${openspecStats.removed} removed`);
  } else {
    console.log('No OpenSpec specs found, skipping');
  }
  
  console.log('Migration complete!');
  
  return {
    beads: beadsStats,
    openspec: openspecStats,
    backup: backupPath
  };
}


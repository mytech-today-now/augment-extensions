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

/**
 * Extract YAML frontmatter from markdown file
 */
export function extractFrontmatter(filePath: string): SpecFrontmatter | null {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  const content = fs.readFileSync(filePath, 'utf-8');
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n/;
  const match = content.match(frontmatterRegex);
  
  if (!match) {
    return null;
  }
  
  try {
    return yaml.load(match[1]) as SpecFrontmatter;
  } catch (error) {
    console.error(`Failed to parse frontmatter in ${filePath}:`, error);
    return null;
  }
}

/**
 * Find all OpenSpec spec files
 */
export function findSpecFiles(baseDir: string = 'openspec'): string[] {
  const specFiles: string[] = [];
  
  function walkDir(dir: string) {
    if (!fs.existsSync(dir)) {
      return;
    }
    
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        walkDir(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        specFiles.push(fullPath);
      }
    }
  }
  
  // Check specs directory
  const specsDir = path.join(baseDir, 'specs');
  if (fs.existsSync(specsDir)) {
    walkDir(specsDir);
  }
  
  // Check changes directory
  const changesDir = path.join(baseDir, 'changes');
  if (fs.existsSync(changesDir)) {
    walkDir(changesDir);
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
    const frontmatter = extractFrontmatter(specFile);
    if (frontmatter?.id) {
      records.push({ path: specFile, frontmatter });
    }
  }
  return records;
}

export function applyOpenSpecRecords(
  manifest: Record<string, any>,
  records: OpenSpecRecord[]
): { added: number; updated: number; removed: number } {
  let added = 0;
  let updated = 0;

  for (const { path: specPath, frontmatter } of records) {
    const specId = frontmatter.id!;
    const existingSpec = manifest.specs[specId];
    const currentSpec = {
      path: specPath,
      status: frontmatter.status || 'active',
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

  manifest.lastUpdated = new Date().toISOString();
  return { added, updated, removed: 0 };
}

/**
 * Sync OpenSpec specs to coordination manifest
 */
export function syncOpenSpecToCoordination(
  openspecDir: string = 'openspec',
  manifestPath: string = '.augment/coordination.json'
): { added: number; updated: number; removed: number } {
  const records = collectOpenSpecRecords(openspecDir);
  return updateCoordinationManifestSync(manifestPath, manifest => applyOpenSpecRecords(manifest, records));
}


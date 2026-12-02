/**
 * Skill System Utilities
 * 
 * Manages skill file structure, storage, and validation.
 */

import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';

export interface SkillMetadata {
  id: string;
  name: string;
  version: string;
  category: 'retrieval' | 'transformation' | 'analysis' | 'generation' | 'integration' | 'utility';
  tags?: string[];
  tokenBudget: number;
  priority?: 'critical' | 'high' | 'medium' | 'low';
  dependencies?: string[];
  cliCommand?: string;
  mcpServer?: string;
  autoLoad?: boolean;
  replaces?: string[];
}

export interface ParsedSkillCliCommand {
  command: string;
  args: string[];
}

export interface Skill {
  metadata: SkillMetadata;
  content: string;
  filePath: string;
}

export type SkillFileErrorCategory = 'missing-frontmatter' | 'invalid-yaml' | 'invalid-metadata' | 'read-error';
export type SkillDiscoveryErrorCategory = SkillFileErrorCategory | 'unexpected-error';

export class SkillFileError extends Error {
  constructor(
    public readonly category: SkillFileErrorCategory,
    public readonly details: string[] = [],
    public readonly metadataId?: string
  ) {
    const messages: Record<SkillFileErrorCategory, string> = {
      'missing-frontmatter': 'Missing frontmatter',
      'invalid-yaml': 'Invalid YAML frontmatter',
      'invalid-metadata': 'Skill metadata is invalid; injection was not started.',
      'read-error': 'Could not read skill file'
    };
    super(messages[category]);
    this.name = 'SkillFileError';
  }
}

export interface SkillDiscoveryDiagnostic {
  path: string;
  category: SkillDiscoveryErrorCategory;
  details?: string[];
  /** Used internally to associate a rejected file with a requested skill. */
  metadataId?: string;
}

export interface SkillDiscoveryResult {
  skills: Skill[];
  diagnostics: SkillDiscoveryDiagnostic[];
}

export const SKILL_CATEGORIES = [
  'retrieval',
  'transformation',
  'analysis',
  'generation',
  'integration',
  'utility'
] as const;

/**
 * Get the skills directory path
 */
export function getSkillsDir(repoRoot?: string): string {
  const root = repoRoot || process.cwd();
  return path.join(root, 'skills');
}

/**
 * Get the path for a skill file
 */
export function getSkillPath(skillId: string, category: string, repoRoot?: string): string {
  const skillsDir = getSkillsDir(repoRoot);
  return path.join(skillsDir, category, `${skillId}.md`);
}

/**
 * Parse skill frontmatter and content
 */
export function parseSkill(filePath: string): Skill {
  let content: string;
  try {
    content = fs.readFileSync(filePath, 'utf-8');
  } catch {
    throw new SkillFileError('read-error');
  }
  return parseSkillContent(content, filePath);
}

/**
 * Parse skill frontmatter and content without reading from disk.
 * This is also used to validate generated skills before they are written.
 */
export function parseSkillContent(content: string, filePath = '<generated-skill>'): Skill {
  // A single leading BOM is an encoding marker. Leave every other character untouched.
  const source = content.startsWith('\uFEFF') ? content.slice(1) : content;
  const frontmatterMatch = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n([\s\S]*))?$/);
  
  if (!frontmatterMatch) {
    throw new SkillFileError('missing-frontmatter');
  }
  
  const frontmatter = frontmatterMatch[1];
  const body = frontmatterMatch[2] ?? '';
  
  // Parse YAML frontmatter
  let parsedMetadata: unknown;
  try {
    parsedMetadata = yaml.load(frontmatter);
  } catch (error) {
    if (error instanceof yaml.YAMLException) {
      throw new SkillFileError('invalid-yaml');
    }
    throw error;
  }

  const validation = validateSkillMetadata(parsedMetadata);
  if (!validation.valid) {
    const metadataId = isMetadataMapping(parsedMetadata)
      && typeof parsedMetadata.id === 'string'
      ? parsedMetadata.id
      : undefined;
    throw new SkillFileError('invalid-metadata', validation.errors, metadataId);
  }

  // Keep the source mapping intact so consumers retain documented extension fields.
  const metadata = parsedMetadata as SkillMetadata;
  
  return {
    metadata,
    content: body,
    filePath
  };
}

/**
 * Validate skill metadata
 */
export function validateSkillMetadata(metadata: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!isMetadataMapping(metadata)) {
    return { valid: false, errors: ['metadata: expected a YAML mapping/object'] };
  }

  const requiredStrings: Array<[keyof Pick<SkillMetadata, 'id' | 'name' | 'version'>, string]> = [
    ['id', 'a non-empty string'],
    ['name', 'a non-empty string'],
    ['version', 'a valid semantic version string']
  ];
  for (const [field, expected] of requiredStrings) {
    const value = metadata[field];
    if (typeof value !== 'string' || value.trim().length === 0) {
      errors.push(`${field}: expected ${expected}`);
    }
  }

  if (typeof metadata.version === 'string' && metadata.version.trim().length > 0
    && !/^\d+\.\d+\.\d+(-[a-zA-Z0-9.-]+)?(\+[a-zA-Z0-9.-]+)?$/.test(metadata.version)) {
    errors.push('version: expected a valid semantic version string');
  }

  if (typeof metadata.category !== 'string'
    || !(SKILL_CATEGORIES as readonly string[]).includes(metadata.category)) {
    errors.push(`category: expected one of ${SKILL_CATEGORIES.join(', ')}`);
  }

  const budget = metadata.tokenBudget;
  if (typeof budget !== 'number' || !Number.isFinite(budget) || !Number.isInteger(budget)
    || budget < 500 || budget > 10000) {
    errors.push('tokenBudget: expected a finite integer from 500 to 10000');
  }

  if (metadata.priority !== undefined
    && (typeof metadata.priority !== 'string'
      || !['critical', 'high', 'medium', 'low'].includes(metadata.priority))) {
    errors.push('priority: expected critical, high, medium, or low');
  }

  for (const field of ['dependencies', 'tags', 'replaces'] as const) {
    const value = metadata[field];
    if (value !== undefined && !Array.isArray(value)) {
      errors.push(`${field}: expected an array of non-empty identifier strings`);
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (!isIdentifierString(item)) {
          errors.push(`${field}[${index}]: expected a non-empty identifier string`);
        }
      });
    }
  }

  if (metadata.cliCommand !== undefined) {
    if (typeof metadata.cliCommand !== 'string' || metadata.cliCommand.trim().length === 0) {
      errors.push('cliCommand: expected a non-empty command string');
    } else {
      try {
        parseSkillCliCommand(metadata.cliCommand);
      } catch {
        errors.push('Invalid cliCommand: expected a well-formed executable and argument string');
      }
    }
  }

  if (metadata.mcpServer !== undefined
    && (typeof metadata.mcpServer !== 'string' || metadata.mcpServer.trim().length === 0)) {
    errors.push('mcpServer: expected a non-empty string');
  }

  if (metadata.autoLoad !== undefined && typeof metadata.autoLoad !== 'boolean') {
    errors.push('autoLoad: expected a boolean');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

function isMetadataMapping(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isIdentifierString(value: unknown): value is string {
  return typeof value === 'string'
    && value.length > 0
    && value === value.trim()
    && !hasControlCharacters(value);
}

function hasControlCharacters(value: string): boolean {
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f)) {
      return true;
    }
  }
  return false;
}

/**
 * Parse a command argument string into literal argv.
 *
 * Whitespace separates tokens outside quotes. Single and double quotes group
 * text and are removed; an empty quoted string preserves an empty argument.
 * Inside double quotes, backslash escapes only a double quote or backslash.
 * This parser never evaluates shell operators, substitutions, or variables.
 */
export function parseSkillCliArguments(input: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;
  let escaping = false;
  let tokenStarted = false;

  const pushToken = (): void => {
    if (!tokenStarted) {
      return;
    }

    tokens.push(current);
    current = '';
    tokenStarted = false;
  };

  for (const char of input) {
    if (escaping) {
      if (char !== '"' && char !== '\\') {
        current += '\\';
      }

      current += char;
      tokenStarted = true;
      escaping = false;
      continue;
    }

    if (quote === '"') {
      if (char === '\\') {
        escaping = true;
      } else if (char === '"') {
        quote = null;
      } else {
        current += char;
      }

      tokenStarted = true;
      continue;
    }

    if (quote === "'") {
      if (char === "'") {
        quote = null;
      } else {
        current += char;
      }

      tokenStarted = true;
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      tokenStarted = true;
      continue;
    }

    if (/\s/.test(char)) {
      pushToken();
      continue;
    }

    current += char;
    tokenStarted = true;
  }

  if (escaping) {
    throw new Error('CLI arguments end with an incomplete escape sequence');
  }

  if (quote) {
    throw new Error(`CLI arguments contain an unterminated ${quote === '"' ? 'double' : 'single'} quote`);
  }

  pushToken();

  return tokens;
}

/**
 * Parse a skill CLI command into an executable and literal argv.
 */
export function parseSkillCliCommand(cliCommand: string): ParsedSkillCliCommand {
  const input = cliCommand.trim();

  if (input.length === 0) {
    throw new Error('CLI command is empty');
  }

  const tokens = parseSkillCliArguments(input);

  if (tokens.length === 0 || tokens[0].length === 0) {
    throw new Error('CLI command must name an executable');
  }

  return {
    command: tokens[0],
    args: tokens.slice(1)
  };
}

/**
 * Discover skills and retain safe diagnostics for files that could not be loaded.
 */
export function discoverSkillsWithDiagnostics(repoRoot?: string): SkillDiscoveryResult {
  const skillsDir = getSkillsDir(repoRoot);
  const skills: Skill[] = [];
  const diagnostics: SkillDiscoveryDiagnostic[] = [];
  
  if (!fs.existsSync(skillsDir)) {
    return { skills, diagnostics };
  }
  
  // Iterate through category directories
  for (const category of SKILL_CATEGORIES) {
    const categoryDir = path.join(skillsDir, category);
    
    if (!fs.existsSync(categoryDir)) {
      continue;
    }
    
    // Find all .md files in category
    let files: string[];
    try {
      files = fs.readdirSync(categoryDir)
        .filter(f => f.endsWith('.md') && f !== 'README.md');
    } catch {
      diagnostics.push({
        path: formatSkillRelativePath(`skills/${category}`),
        category: 'read-error'
      });
      continue;
    }
    
    for (const file of files) {
      const filePath = path.join(categoryDir, file);
      try {
        const skill = parseSkill(filePath);
        skills.push(skill);
      } catch (error) {
        const diagnostic: SkillDiscoveryDiagnostic = {
          path: formatSkillRelativePath(`skills/${category}/${file}`),
          category: error instanceof SkillFileError ? error.category : 'unexpected-error'
        };
        if (error instanceof SkillFileError) {
          if (error.details.length > 0) {
            diagnostic.details = [...error.details];
          }
          if (typeof error.metadataId === 'string') {
            diagnostic.metadataId = error.metadataId;
          }
        }
        diagnostics.push(diagnostic);
      }
    }
  }
  
  return { skills, diagnostics };
}

/**
 * Discover all skills in the skills directory while preserving the legacy array API.
 */
export function discoverSkills(repoRoot?: string): Skill[] {
  const result = discoverSkillsWithDiagnostics(repoRoot);
  reportSkillDiscoveryDiagnostics(result.diagnostics);
  return result.skills;
}

export function formatSkillDiscoverySummary(skippedCount: number): string {
  return `Some skill files could not be parsed (${skippedCount}); run augx skill validate for details.`;
}

export function formatSkillDiscoveryDiagnostic(diagnostic: SkillDiscoveryDiagnostic): string {
  const details = diagnostic.details?.length ? ` (${diagnostic.details.join('; ')})` : '';
  return `${diagnostic.path}: ${diagnostic.category}${details}`;
}

export function reportSkillDiscoveryDiagnostics(
  diagnostics: SkillDiscoveryDiagnostic[],
  report: (message: string) => void = console.warn
): void {
  if (diagnostics.length === 0) {
    return;
  }

  report(formatSkillDiscoverySummary(diagnostics.length));
  for (const diagnostic of diagnostics) {
    report(formatSkillDiscoveryDiagnostic(diagnostic));
  }
}

function formatSkillRelativePath(relativePath: string): string {
  const normalizedPath = relativePath.replace(/\\/g, '/');
  let safePath = '';
  for (const character of normalizedPath) {
    const code = character.codePointAt(0) ?? 0;
    safePath += code <= 0x1f || (code >= 0x7f && code <= 0x9f) ? '?' : character;
  }
  return safePath;
}

/**
 * Find a skill by ID
 */
export function findSkill(skillId: string, repoRoot?: string): Skill | null {
  const skills = discoverSkills(repoRoot);
  return skills.find(s => s.metadata.id === skillId) || null;
}

function findSkillForLoading(skillId: string, repoRoot: string): Skill | null {
  const discovery = discoverSkillsWithDiagnostics(repoRoot);
  reportSkillDiscoveryDiagnostics(discovery.diagnostics);

  const skill = discovery.skills.find(candidate => candidate.metadata.id === skillId);
  if (skill) {
    return skill;
  }

  const rejected = discovery.diagnostics.find(diagnostic =>
    diagnostic.metadataId === skillId || path.posix.basename(diagnostic.path, '.md') === skillId
  );
  if (!rejected) {
    return null;
  }

  if (rejected.category === 'invalid-metadata') {
    throw new SkillFileError('invalid-metadata', rejected.details);
  }

  return null;
}

/**
 * Register skill in coordination manifest
 */
export function registerSkillInCoordination(skill: Skill, taskId?: string): void {
  const coordPath = path.join(process.cwd(), '.augment', 'coordination.json');

  if (!fs.existsSync(coordPath)) {
    console.warn('Coordination manifest not found. Skipping skill registration.');
    return;
  }

  const coordination = JSON.parse(fs.readFileSync(coordPath, 'utf-8'));

  // Add skill to files section
  if (!coordination.files) {
    coordination.files = {};
  }

  const relativePath = path.relative(process.cwd(), skill.filePath).replace(/\\/g, '/');

  coordination.files[relativePath] = {
    createdBy: taskId || 'skill-system',
    modifiedBy: [],
    governedBy: ['augment-extensions/spec'],
    rulesApplied: ['module-development.md']
  };

  // Update lastUpdated
  coordination.lastUpdated = new Date().toISOString();

  // Write back to file
  fs.writeFileSync(coordPath, JSON.stringify(coordination, null, 2));
}

/**
 * Dynamic Skill Loader
 *
 * Loads skills on-demand with dependency resolution and token budget management.
 */

export interface LoadedSkill {
  skill: Skill;
  dependencies: LoadedSkill[];
  totalTokens: number;
}

export interface SkillLoaderOptions {
  maxTokens?: number;
  resolveDependencies?: boolean;
  cache?: boolean;
}

export type SkillDependencyResolutionErrorCode = 'cycle' | 'depth-limit' | 'visit-limit';

export class SkillDependencyResolutionError extends Error {
  constructor(
    readonly code: SkillDependencyResolutionErrorCode,
    readonly cycleChain?: string
  ) {
    const message = code === 'cycle'
      ? `Cyclic skill dependency detected${cycleChain ? `: ${cycleChain}` : ''}.`
      : code === 'depth-limit'
        ? 'Skill dependency depth limit exceeded.'
        : 'Skill dependency visit limit exceeded.';

    super(message);
    this.name = 'SkillDependencyResolutionError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class SkillContextBudgetError extends Error {
  constructor() {
    super('Skill exceeds the requested context budget; choose a smaller skill or raise the limit.');
    this.name = 'SkillContextBudgetError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

interface SkillResolutionContext {
  visitedNodes: number;
  hasUnresolvedDependencies: boolean;
  sourceSnapshots: Map<string, string>;
}

interface CachedSkillResolution {
  projectRoot: string;
  sourcePath: string;
  skillId: string;
  resolveDependencies: boolean;
  sourceSnapshots: Map<string, string>;
  loadedSkill: LoadedSkill;
}

export interface SkillCacheScope {
  repoRoot?: string;
  skillId?: string;
}

const MAX_SKILL_DEPENDENCY_DEPTH = 64;
const MAX_SKILL_DEPENDENCY_VISITS = 256;
const SAFE_SKILL_ID = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const MAX_CYCLE_CHAIN_LENGTH = 150;

// Completed root graphs are private snapshots indexed by request scope.
const skillCache = new Map<string, CachedSkillResolution>();
const skillCacheLookup = new Map<string, string>();

/**
 * Load a skill with dependency resolution
 */
export function loadSkillDynamic(
  skillId: string,
  options: SkillLoaderOptions = {}
): LoadedSkill | null {
  const {
    maxTokens = 50000,
    resolveDependencies = true,
    cache = true
  } = options;
  const projectRoot = path.resolve(process.cwd());

  return loadSkillDynamicInternal(
    skillId,
    { maxTokens, resolveDependencies, cache },
    { visitedNodes: 0, hasUnresolvedDependencies: false, sourceSnapshots: new Map() },
    [],
    projectRoot
  );
}

function loadSkillDynamicInternal(
  skillId: string,
  options: Required<SkillLoaderOptions>,
  context: SkillResolutionContext,
  activePath: string[],
  projectRoot: string
): LoadedSkill | null {
  const cycleStart = activePath.indexOf(skillId);
  if (cycleStart !== -1) {
    throw new SkillDependencyResolutionError(
      'cycle',
      formatCycleChain([...activePath.slice(cycleStart), skillId])
    );
  }

  // Only completed roots are cached. A lookup is scoped by project and
  // resolution mode; the stored identity also includes the resolved source.
  const lookupKey = getSkillCacheLookupKey(projectRoot, skillId, options.resolveDependencies);
  if (options.cache && activePath.length === 0) {
    const cachedIdentity = skillCacheLookup.get(lookupKey);
    const cached = cachedIdentity ? skillCache.get(cachedIdentity) : undefined;

    if (cached
      && cached.projectRoot === projectRoot
      && cached.skillId === skillId
      && cached.resolveDependencies === options.resolveDependencies
      && cachedIdentity === getSkillCacheIdentity(projectRoot, cached.sourcePath, options.resolveDependencies)
      && areCachedSkillSourcesCurrent(cached)) {
      assertSkillContextBudget(cached.loadedSkill.totalTokens, options.maxTokens);
      return cloneLoadedSkill(cached.loadedSkill);
    }

    if (cachedIdentity) {
      skillCache.delete(cachedIdentity);
      skillCacheLookup.delete(lookupKey);
    }
  }

  if (activePath.length >= MAX_SKILL_DEPENDENCY_DEPTH) {
    throw new SkillDependencyResolutionError('depth-limit');
  }

  if (context.visitedNodes >= MAX_SKILL_DEPENDENCY_VISITS) {
    throw new SkillDependencyResolutionError('visit-limit');
  }

  context.visitedNodes += 1;

  // Find the skill
  const skill = findSkillForLoading(skillId, projectRoot);
  if (!skill) {
    return null;
  }

  context.sourceSnapshots.set(path.resolve(skill.filePath), getSkillSourceSnapshot(skill));

  const currentPath = [...activePath, skill.metadata.id];

  // Load dependencies if requested
  const dependencies: LoadedSkill[] = [];
  let totalTokens = skill.metadata.tokenBudget;

  if (options.resolveDependencies && skill.metadata.dependencies) {
    for (const depId of skill.metadata.dependencies) {
      const depLoaded = loadSkillDynamicInternal(
        depId,
        { ...options, cache: false }, // Don't cache dependencies during resolution
        context,
        currentPath,
        projectRoot
      );

      if (!depLoaded) {
        context.hasUnresolvedDependencies = true;
        console.warn(`Warning: Dependency ${depId} not found for skill ${skillId}`);
        continue;
      }

      dependencies.push(depLoaded);
      totalTokens += depLoaded.totalTokens;
    }
  }

  assertSkillContextBudget(totalTokens, options.maxTokens);

  const loaded: LoadedSkill = {
    skill,
    dependencies,
    totalTokens
  };

  // Cache only a complete root graph, keeping a private copy separate from
  // the mutable object returned to the first caller.
  if (options.cache && activePath.length === 0 && !context.hasUnresolvedDependencies) {
    const sourcePath = path.resolve(skill.filePath);
    const cacheIdentity = getSkillCacheIdentity(projectRoot, sourcePath, options.resolveDependencies);
    const priorIdentity = skillCacheLookup.get(lookupKey);

    if (priorIdentity && priorIdentity !== cacheIdentity) {
      skillCache.delete(priorIdentity);
    }

    skillCache.set(cacheIdentity, {
      projectRoot,
      sourcePath,
      skillId,
      resolveDependencies: options.resolveDependencies,
      sourceSnapshots: new Map(context.sourceSnapshots),
      loadedSkill: cloneLoadedSkill(loaded)
    });
    skillCacheLookup.set(lookupKey, cacheIdentity);
  }

  return loaded;
}

function getSkillCacheLookupKey(projectRoot: string, skillId: string, resolveDependencies: boolean): string {
  return JSON.stringify([projectRoot, skillId, resolveDependencies]);
}

function getSkillCacheIdentity(projectRoot: string, sourcePath: string, resolveDependencies: boolean): string {
  return JSON.stringify([projectRoot, path.resolve(sourcePath), resolveDependencies]);
}

function getSkillSourceSnapshot(skill: Skill): string {
  return JSON.stringify({ metadata: skill.metadata, content: skill.content });
}

function areCachedSkillSourcesCurrent(cached: CachedSkillResolution): boolean {
  try {
    if (cached.projectRoot !== path.resolve(cached.projectRoot)
      || cached.sourcePath !== path.resolve(cached.sourcePath)) {
      return false;
    }

    for (const [sourcePath, expectedSnapshot] of cached.sourceSnapshots) {
      if (getSkillSourceSnapshot(parseSkill(sourcePath)) !== expectedSnapshot) {
        return false;
      }
    }

    return cached.sourceSnapshots.size > 0;
  } catch {
    return false;
  }
}

function assertSkillContextBudget(totalTokens: number, maxTokens: number): void {
  if (totalTokens > maxTokens) {
    throw new SkillContextBudgetError();
  }
}

function cloneLoadedSkill(loaded: LoadedSkill): LoadedSkill {
  return {
    skill: {
      ...loaded.skill,
      metadata: {
        ...loaded.skill.metadata,
        ...(loaded.skill.metadata.tags && { tags: [...loaded.skill.metadata.tags] }),
        ...(loaded.skill.metadata.dependencies && { dependencies: [...loaded.skill.metadata.dependencies] }),
        ...(loaded.skill.metadata.replaces && { replaces: [...loaded.skill.metadata.replaces] })
      }
    },
    dependencies: loaded.dependencies.map(cloneLoadedSkill),
    totalTokens: loaded.totalTokens
  };
}

function formatCycleChain(cyclePath: string[]): string | undefined {
  if (cyclePath.length < 2 || !cyclePath.every(id => SAFE_SKILL_ID.test(id))) {
    return undefined;
  }

  const fullChain = cyclePath.join(' -> ');
  if (fullChain.length <= MAX_CYCLE_CHAIN_LENGTH) {
    return fullChain;
  }

  return `${cyclePath[0]} -> ... -> ${cyclePath[cyclePath.length - 1]}`;
}

/**
 * Load multiple skills with shared dependency resolution
 */
export function loadSkillsBatch(
  skillIds: string[],
  options: SkillLoaderOptions = {}
): LoadedSkill[] {
  const loaded: LoadedSkill[] = [];
  const seen = new Set<string>();

  for (const skillId of skillIds) {
    if (seen.has(skillId)) {
      continue;
    }

    const loadedSkill = loadSkillDynamic(skillId, options);
    if (loadedSkill) {
      loaded.push(loadedSkill);
      seen.add(skillId);

      // Mark dependencies as seen to avoid duplicates
      const markDeps = (ls: LoadedSkill) => {
        for (const dep of ls.dependencies) {
          seen.add(dep.skill.metadata.id);
          markDeps(dep);
        }
      };
      markDeps(loadedSkill);
    }
  }

  return loaded;
}

/**
 * Get skill content for injection (flattened with dependencies)
 */
export function getSkillContentForInjection(loadedSkill: LoadedSkill): string {
  const parts: string[] = [];

  // Add dependencies first (depth-first)
  for (const dep of loadedSkill.dependencies) {
    parts.push(getSkillContentForInjection(dep));
  }

  // Add main skill content
  const { skill } = loadedSkill;
  parts.push(`# Skill: ${skill.metadata.name} (${skill.metadata.id})`);
  parts.push(`Category: ${skill.metadata.category}`);
  parts.push(`Token Budget: ${skill.metadata.tokenBudget}`);
  parts.push('');
  parts.push(skill.content);
  parts.push('');

  return parts.join('\n');
}

/**
 * Clear skill cache
 */
export function clearSkillCache(scope?: SkillCacheScope): void {
  if (!scope) {
    skillCache.clear();
    skillCacheLookup.clear();
    return;
  }

  if (!scope.repoRoot && !scope.skillId) {
    return;
  }

  const projectRoot = path.resolve(scope.repoRoot || process.cwd());
  for (const [identity, cached] of skillCache) {
    if (cached.projectRoot !== projectRoot || (scope.skillId && cached.skillId !== scope.skillId)) {
      continue;
    }

    skillCache.delete(identity);
    const lookupKey = getSkillCacheLookupKey(projectRoot, cached.skillId, cached.resolveDependencies);
    if (skillCacheLookup.get(lookupKey) === identity) {
      skillCacheLookup.delete(lookupKey);
    }
  }
}

/**
 * Get cache statistics
 */
export function getSkillCacheStats(): { size: number; skills: string[] } {
  const skills = new Set<string>();
  for (const cached of skillCache.values()) {
    skills.add(cached.skillId);
  }

  return {
    size: skillCache.size,
    skills: Array.from(skills)
  };
}


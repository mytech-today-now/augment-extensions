/**
 * Unit tests for skill-system utilities
 * Tests skill loading, validation, discovery, and injection
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import {
  parseSkill,
  parseSkillContent,
  validateSkillMetadata,
  parseSkillCliArguments,
  parseSkillCliCommand,
  discoverSkills,
  discoverSkillsWithDiagnostics,
  SkillFileError,
  findSkill,
  loadSkillDynamic,
  SkillDependencyResolutionError,
  loadSkillsBatch,
  getSkillContentForInjection,
  clearSkillCache,
  getSkillCacheStats,
  getSkillsDir,
  getSkillPath,
  SKILL_CATEGORIES
} from '@cli/utils/skill-system';

// Mock fs module
vi.mock('fs');
const mockFs = vi.mocked(fs);

interface MockSkillDefinition {
  id?: string;
  name?: string;
  dependencies?: string[];
  tokenBudget?: number;
  tags?: string[];
  content?: string;
}

function configureMockSkills(skills: Record<string, MockSkillDefinition>): void {
  const fileNames = Object.keys(skills).map(fileName => `${fileName}.md`);
  mockFs.existsSync.mockReturnValue(true);
  mockFs.readdirSync.mockImplementation((directoryPath: any) =>
    String(directoryPath).endsWith(`${path.sep}utility`) ? fileNames as any : [] as any
  );
  mockFs.readFileSync.mockImplementation((filePath: any) => {
    const fileName = path.basename(String(filePath), '.md');
    const definition = skills[fileName];
    if (!definition) {
      throw new Error(`Unexpected mock skill path: ${fileName}`);
    }

    const id = definition.id || fileName;
    return `---\nid: ${JSON.stringify(id)}\nname: ${JSON.stringify(definition.name || id)}\nversion: 1.0.0\ncategory: utility\n`
      + `tokenBudget: ${definition.tokenBudget ?? 500}\ndependencies: ${JSON.stringify(definition.dependencies || [])}\n`
      + `tags: ${JSON.stringify(definition.tags || [])}\n---\n`
      + `# Content for ${id}${definition.content ? `\n${definition.content}` : ''}`;
  });
}

// Mock chalk to avoid ESM issues
vi.mock('chalk', () => ({
  default: {
    green: (str: string) => str,
    yellow: (str: string) => str,
    red: (str: string) => str,
    gray: (str: string) => str,
    blue: (str: string) => str,
    bold: {
      green: (str: string) => str,
      blue: (str: string) => str
    }
  },
  green: (str: string) => str,
  yellow: (str: string) => str,
  red: (str: string) => str,
  gray: (str: string) => str,
  blue: (str: string) => str,
  bold: {
    green: (str: string) => str,
    blue: (str: string) => str
  }
}));

describe('Skill System', () => {
  const mockRepoRoot = '/test/repo';
  const mockSkillsDir = path.join(mockRepoRoot, 'skills');

  beforeEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
    clearSkillCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getSkillsDir', () => {
    it('should return skills directory path', () => {
      const result = getSkillsDir(mockRepoRoot);
      expect(result).toBe(mockSkillsDir);
    });

    it('should use process.cwd() when no repoRoot provided', () => {
      const originalCwd = process.cwd();
      const result = getSkillsDir();
      expect(result).toBe(path.join(originalCwd, 'skills'));
    });
  });

  describe('getSkillPath', () => {
    it('should return correct skill file path', () => {
      const result = getSkillPath('sdk-query', 'retrieval', mockRepoRoot);
      expect(result).toBe(path.join(mockSkillsDir, 'retrieval', 'sdk-query.md'));
    });
  });

  describe('parseSkill', () => {
    it('should parse valid skill file with frontmatter', () => {
      const mockContent = `---
id: test-skill
name: Test Skill
version: 1.0.0
category: retrieval
tags: [test, example]
tokenBudget: 1000
priority: medium
---

# Test Skill Content

This is the skill body.`;

      mockFs.readFileSync.mockReturnValue(mockContent);

      const result = parseSkill('/test/skill.md');

      expect(result.metadata.id).toBe('test-skill');
      expect(result.metadata.name).toBe('Test Skill');
      expect(result.metadata.version).toBe('1.0.0');
      expect(result.metadata.category).toBe('retrieval');
      expect(result.metadata.tokenBudget).toBe(1000);
      expect(result.content).toContain('# Test Skill Content');
    });

    it('should throw error for invalid skill file without frontmatter', () => {
      const mockContent = `# Invalid Skill

No frontmatter here.`;

      mockFs.readFileSync.mockReturnValue(mockContent);

      expect(() => parseSkill('/test/invalid.md')).toThrow('Missing frontmatter');
    });
  });

  describe('parseSkillContent', () => {
    it('parses generated skill text without reading a file', () => {
      const cliCommand = 'augx mcp exec "server: value" "lookup \\"quoted\\" && |"';
      const content = `---
id: generated-wrapper
name: Generated Wrapper
version: 1.0.0
category: integration
tags: [mcp]
tokenBudget: 1500
priority: medium
dependencies: []
cliCommand: ${JSON.stringify(cliCommand)}
---

# Generated wrapper`;

      const skill = parseSkillContent(content);

      expect(skill.metadata.id).toBe('generated-wrapper');
      expect(skill.metadata.cliCommand).toBe(cliCommand);
      expect(skill.filePath).toBe('<generated-skill>');
      expect(skill.content).toContain('# Generated wrapper');
      expect(mockFs.readFileSync).not.toHaveBeenCalled();
    });

    it('preserves valid prerelease metadata, extension fields, absent optionals, and exact body text', () => {
      const body = '# Extension Example\nBody without a final newline';
      const skill = parseSkillContent(`---
id: extension-example
name: Extension Example
version: 2.4.6-rc.1+build.3
category: utility
tokenBudget: 10000
customExtension:
  owner: example-team
---\n${body}`);

      expect(skill.metadata.version).toBe('2.4.6-rc.1+build.3');
      expect((skill.metadata as any).customExtension).toEqual({ owner: 'example-team' });
      expect(skill.metadata.tags).toBeUndefined();
      expect(skill.metadata.dependencies).toBeUndefined();
      expect(skill.content).toBe(body);
    });

    it.each([
      ['null', 'null'],
      ['array', '[]'],
      ['scalar string', 'private-scalar'],
      ['number', '42']
    ])('rejects a %s YAML root with a safe metadata diagnostic', (_label, yamlRoot) => {
      let failure: unknown;
      try {
        parseSkillContent(`---\n${yamlRoot}\n---\nPRIVATE YAML AND BODY`);
      } catch (error) {
        failure = error;
      }

      expect(failure).toBeInstanceOf(SkillFileError);
      expect(failure).toMatchObject({ category: 'invalid-metadata' });
      expect((failure as Error).message).toBe('Skill metadata is invalid; injection was not started.');
      expect((failure as SkillFileError).details).toEqual(['metadata: expected a YAML mapping/object']);
      expect((failure as Error).message).not.toContain('PRIVATE YAML AND BODY');
    });

    it('rejects malformed field shapes without echoing source metadata or content', () => {
      const failure = (() => {
        try {
          parseSkillContent(`---
id: private-skill
name: Private Skill
version: 1.0.0
category: utility
tokenBudget: many
dependencies: beta
---
PRIVATE SKILL BODY`);
        } catch (error) {
          return error as SkillFileError;
        }
        throw new Error('Expected invalid metadata to be rejected');
      })();

      expect(failure.category).toBe('invalid-metadata');
      expect(failure.details).toEqual(expect.arrayContaining([
        'tokenBudget: expected a finite integer from 500 to 10000',
        'dependencies: expected an array of non-empty identifier strings'
      ]));
      expect(JSON.stringify(failure)).not.toContain('many');
      expect(JSON.stringify(failure)).not.toContain('beta');
      expect(failure.message).not.toContain('PRIVATE SKILL BODY');
    });
  });

  describe('parseSkillContent frontmatter delimiters', () => {
    const yamlFrontmatter = [
      'id: portable-skill',
      'name: Portable Skill',
      'version: 1.0.0',
      'category: retrieval',
      'tags: [windows, unix]',
      'tokenBudget: 750'
    ].join('\n');
    const body = '# Portable Skill\r\nPreserved body\nNo final newline';
    const lf = `---\n${yamlFrontmatter}\n---\n${body}`;
    const crlf = `---\r\n${yamlFrontmatter.replace(/\n/g, '\r\n')}\r\n---\r\n${body}`;
    const mixed = `---\r\n${yamlFrontmatter}\n---\r\n${body}`;

    it.each([
      { label: 'LF delimiters', source: lf },
      { label: 'CRLF delimiters', source: crlf },
      { label: 'mixed delimiter endings', source: mixed },
      { label: 'one leading UTF-8 BOM', source: `\uFEFF${lf}` }
    ])('parses $label with identical metadata and intact body', ({ source }) => {
      const parsed = parseSkillContent(source);

      expect(parsed.metadata).toEqual({
        id: 'portable-skill',
        name: 'Portable Skill',
        version: '1.0.0',
        category: 'retrieval',
        tags: ['windows', 'unix'],
        tokenBudget: 750
      });
      expect(parsed.content).toBe(body);
    });

    it('accepts a closing fence at end of file with an empty body', () => {
      const parsed = parseSkillContent(`---\n${yamlFrontmatter}\n---`);

      expect(parsed.content).toBe('');
    });

    it('treats only one initial BOM as an encoding marker', () => {
      expect(() => parseSkillContent(`\uFEFF${lf}`)).not.toThrow();

      try {
        parseSkillContent(`\uFEFF\uFEFF${lf}`);
        throw new Error('Expected a second BOM to prevent frontmatter recognition');
      } catch (error) {
        expect(error).toBeInstanceOf(SkillFileError);
        expect((error as SkillFileError).category).toBe('missing-frontmatter');
      }
    });

    it('distinguishes missing delimiters from malformed YAML without exposing source text', () => {
      const legacyStub = '# Private legacy body';
      const missingClose = `---\n${yamlFrontmatter}\n${legacyStub}`;
      const malformedYaml = '---\nid: [unterminated\n---\nPrivate YAML body';

      for (const source of [legacyStub, missingClose]) {
        try {
          parseSkillContent(source);
          throw new Error('Expected missing frontmatter to fail');
        } catch (error) {
          expect(error).toBeInstanceOf(SkillFileError);
          expect((error as SkillFileError).category).toBe('missing-frontmatter');
          expect((error as Error).message).not.toContain('Private legacy body');
        }
      }

      try {
        parseSkillContent(malformedYaml);
        throw new Error('Expected invalid YAML to fail');
      } catch (error) {
        expect(error).toBeInstanceOf(SkillFileError);
        expect((error as SkillFileError).category).toBe('invalid-yaml');
        expect((error as Error).message).not.toContain('Private YAML body');
      }
    });
  });

  describe('validateSkillMetadata', () => {
    it('should validate correct skill metadata', () => {
      const metadata = {
        id: 'test-skill',
        name: 'Test Skill',
        version: '1.0.0',
        category: 'retrieval' as const,
        tags: ['test'],
        tokenBudget: 1000,
        priority: 'medium' as const
      };

      const result = validateSkillMetadata(metadata);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should detect missing required fields', () => {
      const metadata = {
        id: 'test-skill',
        // missing name, version, category
        tags: ['test'],
        tokenBudget: 1000,
        priority: 'medium' as const
      } as any;

      const result = validateSkillMetadata(metadata);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should detect invalid category', () => {
      const metadata = {
        id: 'test-skill',
        name: 'Test Skill',
        version: '1.0.0',
        category: 'invalid-category' as any,
        tags: ['test'],
        tokenBudget: 1000,
        priority: 'medium' as const
      };

      const result = validateSkillMetadata(metadata);
      expect(result.valid).toBe(false);
      expect(result.errors.some(e => e.includes('category'))).toBe(true);
    });

    it('should detect invalid token budget', () => {
      const metadata = {
        id: 'test-skill',
        name: 'Test Skill',
        version: '1.0.0',
        category: 'retrieval' as const,
        tags: ['test'],
        tokenBudget: -100, // Invalid negative budget
        priority: 'medium' as const
      };

      const result = validateSkillMetadata(metadata);
      expect(result.valid).toBe(false);
      expect(result.errors.some(e => e.includes('tokenBudget'))).toBe(true);
    });

    it('should validate parseable cli commands and preserve literal metacharacters', () => {
      const metadata = {
        id: 'test-skill',
        name: 'Test Skill',
        version: '1.0.0',
        category: 'retrieval' as const,
        tags: ['test'],
        tokenBudget: 1000,
        priority: 'medium' as const,
        cliCommand: 'node -e "process.stdout.write(\\"&& | quoted\\")" && | "two words"'
      };

      const result = validateSkillMetadata(metadata);
      const parsed = parseSkillCliCommand(metadata.cliCommand);

      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(parsed).toEqual({
        command: 'node',
        args: [
          '-e',
          'process.stdout.write("&& | quoted")',
          '&&',
          '|',
          'two words'
        ]
      });
    });

    it.each([
      ['quoted Windows path', '"C:\\Program Files\\server.js" --flag', ['C:\\Program Files\\server.js', '--flag']],
      ["quoted Unix path", "'/opt/My Tools/server.js' --flag", ['/opt/My Tools/server.js', '--flag']],
      ['repeated whitespace', 'alpha  \t\t beta \n gamma', ['alpha', 'beta', 'gamma']],
      ['escaped quotes', '--message "say \\"hi\\""', ['--message', 'say "hi"']],
      ['empty argument', 'before "" after', ['before', '', 'after']],
      ['trailing backslash', '"C:\\Program Files\\\\"', ['C:\\Program Files\\']],
      ['literal shell metacharacters', '&& | $HOME $(touch-marker)', ['&&', '|', '$HOME', '$(touch-marker)']]
    ])('parses %s as exact literal argv', (_caseName, input, expected) => {
      expect(parseSkillCliArguments(input)).toEqual(expected);
    });

    it.each(['"unterminated', "'unterminated"])('rejects malformed quoting in %s', input => {
      expect(() => parseSkillCliArguments(input)).toThrow('unterminated');
    });

    it('should reject malformed cli commands', () => {
      const metadata = {
        id: 'test-skill',
        name: 'Test Skill',
        version: '1.0.0',
        category: 'retrieval' as const,
        tags: ['test'],
        tokenBudget: 1000,
        priority: 'medium' as const,
        cliCommand: 'node -e "unterminated'
      };

      const result = validateSkillMetadata(metadata);

      expect(result.valid).toBe(false);
      expect(result.errors.some(error => error.includes('Invalid cliCommand'))).toBe(true);
    });

    const baseMetadata = {
      id: 'test-skill',
      name: 'Test Skill',
      version: '1.0.0',
      category: 'retrieval',
      tokenBudget: 500
    };

    it.each([
      ['string', 'many'],
      ['null', null],
      ['boolean', true],
      ['zero', 0],
      ['fraction', 500.5],
      ['out-of-range number', 10001],
      ['NaN', Number.NaN],
      ['infinite number', Number.POSITIVE_INFINITY]
    ])('rejects tokenBudget as %s', (_label, tokenBudget) => {
      const result = validateSkillMetadata({ ...baseMetadata, tokenBudget });

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('tokenBudget: expected a finite integer from 500 to 10000');
    });

    it.each([500, 10000])('accepts tokenBudget boundary %i', (tokenBudget) => {
      expect(validateSkillMetadata({ ...baseMetadata, tokenBudget }).valid).toBe(true);
    });

    it('accepts valid dependency, tag, and replacement identifier arrays unchanged', () => {
      const metadata = {
        ...baseMetadata,
        dependencies: ['beta', 'unsafe/id'],
        tags: ['MCP server', 'search "quoted"'],
        replaces: ['domain-rules/mcp']
      };

      const result = validateSkillMetadata(metadata);

      expect(result).toEqual({ valid: true, errors: [] });
      expect(metadata.dependencies).toEqual(['beta', 'unsafe/id']);
      expect(metadata.tags).toEqual(['MCP server', 'search "quoted"']);
      expect(metadata.replaces).toEqual(['domain-rules/mcp']);
    });

    it.each([
      ['dependencies', 'string', 'beta'],
      ['dependencies', 'object', { dependency: 'beta' }],
      ['dependencies', 'mixed array', ['beta', 7]],
      ['tags', 'string', 'beta'],
      ['tags', 'object', { tag: 'beta' }],
      ['tags', 'mixed array', ['beta', null]],
      ['replaces', 'string', 'domain-rules/mcp'],
      ['replaces', 'object', { module: 'domain-rules/mcp' }],
      ['replaces', 'mixed array', ['domain-rules/mcp', false]]
    ])('rejects %s as a %s', (field, _label, value) => {
      const result = validateSkillMetadata({ ...baseMetadata, [field]: value });

      expect(result.valid).toBe(false);
      expect(result.errors.some(error =>
        error === `${field}: expected an array of non-empty identifier strings`
        || error.startsWith(`${field}[`)
      )).toBe(true);
    });

    it.each([
      ['null', null],
      ['array', []],
      ['scalar', 'private scalar']
    ])('rejects a %s metadata root', (_label, metadata) => {
      const result = validateSkillMetadata(metadata);

      expect(result.valid).toBe(false);
      expect(result.errors).toEqual(['metadata: expected a YAML mapping/object']);
    });
  });

  describe('discoverSkills', () => {
    it('should discover skills in all categories', () => {
      const mockFiles = {
        retrieval: ['sdk-query.md', 'context-retrieval.md'],
        analysis: ['code-analysis.md'],
        generation: ['add-mcp-skill.md']
      };

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockImplementation((dirPath: string) => {
        const category = path.basename(dirPath);
        return mockFiles[category as keyof typeof mockFiles] || [];
      });

      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);

      const mockSkillContent = `---
id: test-skill
name: Test Skill
version: 1.0.0
category: retrieval
tags: [test]
tokenBudget: 1000
priority: medium
---

# Test Content`;

      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const result = discoverSkills(mockRepoRoot);

      expect(result.length).toBeGreaterThan(0);
    });

    it('should return empty array when skills directory does not exist', () => {
      mockFs.existsSync.mockReturnValue(false);

      const result = discoverSkills(mockRepoRoot);

      expect(result).toEqual([]);
    });
  });

  describe('discoverSkillsWithDiagnostics', () => {
    it('retains valid LF and CRLF skills and reports safe parse and read diagnostics', () => {
      const lfSkill = [
        '---', 'id: lf-skill', 'name: LF Skill', 'version: 1.0.0', 'category: retrieval',
        'tokenBudget: 500', '---', '# LF body'
      ].join('\n');
      const crlfSkill = [
        '---', 'id: crlf-skill', 'name: CRLF Skill', 'version: 1.0.0', 'category: analysis',
        'tokenBudget: 600', '---', '# CRLF body'
      ].join('\n').replace(/\n/g, '\r\n');
      const brokenSkill = '---\nid: [broken\n---\nPRIVATE YAML BODY';
      const fileNames: Record<string, string[]> = {
        retrieval: ['lf-skill.md'],
        analysis: ['crlf-skill.md'],
        utility: ['broken.md', 'unreadable.md', 'terminal-control\u001b.md']
      };
      const contents: Record<string, string> = {
        'lf-skill': lfSkill,
        'crlf-skill': crlfSkill,
        broken: brokenSkill,
        'terminal-control\u001b': '# Legacy stub with a terminal control filename'
      };

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockImplementation((directoryPath: any) =>
        fileNames[path.basename(String(directoryPath))] || []
      );
      mockFs.readFileSync.mockImplementation((filePath: any) => {
        const fileName = path.basename(String(filePath), '.md');
        if (fileName === 'unreadable') {
          throw new Error('Sensitive filesystem detail');
        }
        return contents[fileName];
      });

      const result = discoverSkillsWithDiagnostics(mockRepoRoot);

      expect(result.skills.map(skill => skill.metadata.id)).toEqual(['lf-skill', 'crlf-skill']);
      expect(result.skills.map(skill => skill.metadata.category)).toEqual(['retrieval', 'analysis']);
      expect(result.skills[1].content).toBe('# CRLF body');
      expect(result.diagnostics).toEqual([
        { path: 'skills/utility/broken.md', category: 'invalid-yaml' },
        { path: 'skills/utility/unreadable.md', category: 'read-error' },
        { path: 'skills/utility/terminal-control?.md', category: 'missing-frontmatter' }
      ]);
      expect(JSON.stringify(result)).not.toContain('PRIVATE YAML BODY');
      expect(JSON.stringify(result)).not.toContain('Sensitive filesystem detail');
      expect(JSON.stringify(result.diagnostics)).not.toContain(mockRepoRoot);
      expect(JSON.stringify(result)).not.toContain('\u001b');
    });

    it('reports invalid runtime metadata with safe details and keeps valid skills discoverable', () => {
      const validSkill = [
        '---', 'id: valid-skill', 'name: Valid Skill', 'version: 1.0.0', 'category: utility',
        'tokenBudget: 500', '---', '# VALID SKILL BODY'
      ].join('\n');
      const invalidSkill = [
        '---', 'id: invalid-skill', 'name: Invalid Skill', 'version: 1.0.0', 'category: utility',
        'tokenBudget: many', 'dependencies: beta', '---', 'PRIVATE YAML VALUE AND BODY'
      ].join('\n');

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockImplementation((directoryPath: any) =>
        path.basename(String(directoryPath)) === 'utility'
          ? ['valid-skill.md', 'invalid-skill.md'] as any
          : [] as any
      );
      mockFs.readFileSync.mockImplementation((filePath: any) =>
        path.basename(String(filePath)) === 'valid-skill.md' ? validSkill : invalidSkill
      );

      const result = discoverSkillsWithDiagnostics(mockRepoRoot);

      expect(result.skills.map(skill => skill.metadata.id)).toEqual(['valid-skill']);
      expect(result.skills[0].content).toBe('# VALID SKILL BODY');
      expect(result.diagnostics).toEqual([{
        path: 'skills/utility/invalid-skill.md',
        category: 'invalid-metadata',
        details: [
          'tokenBudget: expected a finite integer from 500 to 10000',
          'dependencies: expected an array of non-empty identifier strings'
        ],
        metadataId: 'invalid-skill'
      }]);
      expect(JSON.stringify(result)).not.toContain('many');
      expect(JSON.stringify(result)).not.toContain('beta');
      expect(JSON.stringify(result)).not.toContain('PRIVATE YAML VALUE AND BODY');
    });
  });

  describe('findSkill', () => {
    it('should find skill by ID', () => {
      const mockSkillContent = `---
id: sdk-query
name: SDK Query
version: 1.0.0
category: retrieval
tags: [sdk]
tokenBudget: 1800
priority: high
---

# SDK Query Skill`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['sdk-query.md']);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const result = findSkill('sdk-query', mockRepoRoot);

      expect(result).not.toBeNull();
      expect(result?.metadata.id).toBe('sdk-query');
      expect(result?.metadata.name).toBe('SDK Query');
    });

    it('should return null for non-existent skill', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue([]);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);

      const result = findSkill('non-existent-skill', mockRepoRoot);

      expect(result).toBeNull();
    });
  });

  describe('loadSkillDynamic', () => {
    beforeEach(() => {
      clearSkillCache();
    });

    it('rejects invalid dependency types before arithmetic or recursive lookup', () => {
      const contents: Record<string, string> = {
        root: [
          '---', 'id: root', 'name: Root', 'version: 1.0.0', 'category: utility',
          'tokenBudget: 500', 'dependencies: beta', '---', 'PRIVATE ROOT BODY'
        ].join('\n'),
        beta: [
          '---', 'id: beta', 'name: Beta', 'version: 1.0.0', 'category: utility',
          'tokenBudget: 500', 'dependencies: []', '---', '# Beta'
        ].join('\n')
      };
      const reads: string[] = [];
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockImplementation((directoryPath: any) =>
        path.basename(String(directoryPath)) === 'utility' ? ['root.md', 'beta.md'] as any : [] as any
      );
      mockFs.readFileSync.mockImplementation((filePath: any) => {
        const fileName = path.basename(String(filePath), '.md');
        reads.push(fileName);
        return contents[fileName];
      });

      let failure: unknown;
      try {
        loadSkillDynamic('root', { cache: false });
      } catch (error) {
        failure = error;
      }

      expect(failure).toBeInstanceOf(SkillFileError);
      expect(failure).toMatchObject({ category: 'invalid-metadata' });
      expect(reads).toEqual(['root', 'beta']);
      expect((failure as Error).message).not.toContain('PRIVATE ROOT BODY');
    });

    it('should load skill without dependencies', () => {
      const mockSkillContent = `---
id: simple-skill
name: Simple Skill
version: 1.0.0
category: utility
tags: [simple]
tokenBudget: 500
priority: low
---

# Simple Skill`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['simple-skill.md']);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const result = loadSkillDynamic('simple-skill', { cache: false });

      expect(result).not.toBeNull();
      expect(result?.skill.metadata.id).toBe('simple-skill');
      expect(result?.totalTokens).toBe(500);
      expect(result?.dependencies).toHaveLength(0);
    });

    it('should cache loaded skills', () => {
      const mockSkillContent = `---
id: cached-skill
name: Cached Skill
version: 1.0.0
category: utility
tags: [cache]
tokenBudget: 500
priority: low
---

# Cached Skill`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['cached-skill.md']);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      // First load
      const result1 = loadSkillDynamic('cached-skill', { cache: true });
      expect(result1).not.toBeNull();

      // Clear mocks to verify cache is used
      vi.clearAllMocks();

      // Second load should use cache
      const result2 = loadSkillDynamic('cached-skill', { cache: true });
      expect(result2).not.toBeNull();
      expect(result2?.skill.metadata.id).toBe('cached-skill');

      // A warm load checks the root source but does not rediscover the project.
      expect(fs.readFileSync).toHaveBeenCalledTimes(1);
      expect(fs.readdirSync).not.toHaveBeenCalled();
    });

    it('reapplies a lower token limit to a previously cached graph', () => {
      configureMockSkills({ large: { tokenBudget: 1000 } });

      const warmed = loadSkillDynamic('large', { maxTokens: 2000 });

      expect(warmed?.totalTokens).toBe(1000);
      expect(() => loadSkillDynamic('large', { maxTokens: 500 })).toThrow(
        'Skill exceeds the requested context budget; choose a smaller skill or raise the limit.'
      );
      expect(() => loadSkillsBatch(['large'], { maxTokens: 500 })).toThrow(
        'Skill exceeds the requested context budget; choose a smaller skill or raise the limit.'
      );
      expect(getSkillCacheStats().size).toBe(1);
    });

    it('resolves dependencies according to each request after a warm dependency load', () => {
      configureMockSkills({
        root: { tokenBudget: 500, dependencies: ['dependency'] },
        dependency: { tokenBudget: 700 }
      });

      const withDependencies = loadSkillDynamic('root', { maxTokens: 1200, resolveDependencies: true });
      const withoutDependencies = loadSkillDynamic('root', { maxTokens: 500, resolveDependencies: false });
      const resolvedAgain = loadSkillDynamic('root', { maxTokens: 1200, resolveDependencies: true });

      expect(withDependencies?.totalTokens).toBe(1200);
      expect(withoutDependencies?.dependencies).toEqual([]);
      expect(withoutDependencies?.totalTokens).toBe(500);
      expect(resolvedAgain).toEqual(withDependencies);
      expect(getSkillCacheStats().size).toBe(2);
    });

    it('isolates same-named skills loaded from different project roots', () => {
      const projectRoot = vi.spyOn(process, 'cwd').mockReturnValue('/projects/project-a');
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockImplementation((directoryPath: any) =>
        String(directoryPath).endsWith(`${path.sep}utility`) ? ['shared.md'] as any : [] as any
      );
      mockFs.readFileSync.mockImplementation((filePath: any) => {
        const isProjectA = String(filePath).includes('project-a');
        const projectName = isProjectA ? 'Project A' : 'Project B';
        const tokenBudget = isProjectA ? 700 : 900;
        return `---\nid: shared\nname: ${projectName}\nversion: 1.0.0\ncategory: utility\n`
          + `tokenBudget: ${tokenBudget}\ndependencies: []\n---\n${projectName} source`;
      });

      const projectA = loadSkillDynamic('shared');
      projectRoot.mockReturnValue('/projects/project-b');
      const projectB = loadSkillDynamic('shared');

      expect(projectA?.skill.metadata.name).toBe('Project A');
      expect(projectB?.skill.metadata.name).toBe('Project B');
      expect(projectA?.skill.filePath).not.toBe(projectB?.skill.filePath);
      expect(getSkillCacheStats().size).toBe(2);

      clearSkillCache({ repoRoot: '/projects/project-a', skillId: 'shared' });
      expect(getSkillCacheStats().size).toBe(1);
      projectRoot.mockReturnValue('/projects/project-b');
      expect(loadSkillDynamic('shared')).toEqual(projectB);
    });

    it('refreshes cached results when a source changes and keeps cache:false fresh', () => {
      const skills = {
        edited: { tokenBudget: 500, content: 'Before root edit', dependencies: ['child'] },
        child: { tokenBudget: 500, content: 'Before dependency edit' }
      };
      configureMockSkills(skills);

      const original = loadSkillDynamic('edited');
      skills.edited.tokenBudget = 700;
      skills.edited.content = 'After root edit';
      const rootRefreshed = loadSkillDynamic('edited');
      skills.child.tokenBudget = 600;
      skills.child.content = 'After dependency edit';
      const fresh = loadSkillDynamic('edited', { cache: false });
      const refreshed = loadSkillDynamic('edited');

      expect(original?.totalTokens).toBe(1000);
      expect(rootRefreshed?.totalTokens).toBe(1200);
      expect(rootRefreshed?.skill.content).toContain('After root edit');
      expect(fresh?.totalTokens).toBe(1300);
      expect(fresh?.dependencies[0].skill.content).toContain('After dependency edit');
      expect(refreshed?.totalTokens).toBe(1300);
      expect(refreshed?.dependencies[0].skill.content).toContain('After dependency edit');
      expect(getSkillCacheStats().size).toBe(1);

      clearSkillCache({ skillId: 'edited' });
      const freshOnly = loadSkillDynamic('edited', { cache: false });
      expect(freshOnly?.totalTokens).toBe(1300);
      expect(getSkillCacheStats().size).toBe(0);
    });

    it('does not cache a partial graph after a dependency read failure and allows retry', () => {
      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      configureMockSkills({
        root: { dependencies: ['dependency'] },
        dependency: { tokenBudget: 700 }
      });
      loadSkillDynamic('root', { maxTokens: 2000 });
      const successfulRead = mockFs.readFileSync.getMockImplementation();
      mockFs.readFileSync.mockImplementation((filePath: any) => {
        if (path.basename(String(filePath)) === 'dependency.md') {
          throw new Error('temporary dependency read failure');
        }
        return successfulRead!(filePath);
      });

      const partial = loadSkillDynamic('root', { maxTokens: 2000 });

      expect(partial?.dependencies).toEqual([]);
      expect(getSkillCacheStats().size).toBe(0);

      mockFs.readFileSync.mockImplementation(successfulRead!);
      const retried = loadSkillDynamic('root', { maxTokens: 2000 });

      expect(retried?.dependencies.map(dependency => dependency.skill.metadata.id)).toEqual(['dependency']);
      expect(getSkillCacheStats().size).toBe(1);
      expect(consoleWarnSpy).toHaveBeenCalled();
    });

    it('returns caller-owned copies of cached root and dependency objects', () => {
      configureMockSkills({
        root: { name: 'Original Root', dependencies: ['dependency'], tags: ['original'] },
        dependency: { name: 'Original Dependency' }
      });

      const first = loadSkillDynamic('root', { maxTokens: 2000 })!;
      first.skill.metadata.name = 'Changed Root';
      first.skill.metadata.tags?.push('changed');
      first.skill.metadata.dependencies?.push('injected-dependency');
      first.skill.content = 'Changed content';
      first.dependencies[0].skill.metadata.name = 'Changed Dependency';
      first.dependencies.pop();

      const second = loadSkillDynamic('root', { maxTokens: 2000 })!;

      expect(second).not.toBe(first);
      expect(second.skill.metadata.name).toBe('Original Root');
      expect(second.skill.metadata.tags).toEqual(['original']);
      expect(second.skill.metadata.dependencies).toEqual(['dependency']);
      expect(second.skill.content).toContain('# Content for root');
      expect(second.dependencies[0].skill.metadata.name).toBe('Original Dependency');
      expect(second.dependencies).toHaveLength(1);
    });

    it('clears one project skill scope and can still clear the full cache', () => {
      configureMockSkills({ first: {}, second: {} });
      loadSkillDynamic('first');
      loadSkillDynamic('second');

      clearSkillCache({ skillId: 'first' });

      expect(getSkillCacheStats()).toEqual({ size: 1, skills: ['second'] });
      loadSkillDynamic('first');
      expect(getSkillCacheStats().size).toBe(2);

      clearSkillCache();
      expect(getSkillCacheStats()).toEqual({ size: 0, skills: [] });
    });

    it('uses fewer source reads for a warm cache hit than a fresh project discovery', () => {
      const skills = Object.fromEntries(
        Array.from({ length: 25 }, (_, index) => [`skill-${index}`, {}])
      );
      configureMockSkills(skills);
      loadSkillDynamic('skill-0');

      mockFs.readFileSync.mockClear();
      loadSkillDynamic('skill-0');
      const warmReadCount = mockFs.readFileSync.mock.calls.length;

      mockFs.readFileSync.mockClear();
      loadSkillDynamic('skill-0', { cache: false });
      const freshReadCount = mockFs.readFileSync.mock.calls.length;

      expect(warmReadCount).toBe(1);
      expect(freshReadCount).toBe(25);
      expect(warmReadCount).toBeLessThan(freshReadCount);
    });

    it('should return null for non-existent skill', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue([]);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);

      const result = loadSkillDynamic('non-existent', { cache: false });

      expect(result).toBeNull();
    });

    it('rejects a self-cycle with a safe chain and allows retry after correction', () => {
      configureMockSkills({
        'self-cycle': { dependencies: ['self-cycle'] },
        unrelated: { dependencies: [] }
      });
      loadSkillDynamic('unrelated');

      let failure: unknown;
      try {
        loadSkillDynamic('self-cycle');
      } catch (error) {
        failure = error;
      }

      expect(failure).toBeInstanceOf(SkillDependencyResolutionError);
      expect(failure).toMatchObject({
        code: 'cycle',
        cycleChain: 'self-cycle -> self-cycle'
      });
      expect((failure as Error).message).not.toContain('Maximum call stack');
      expect(getSkillCacheStats().skills).toEqual(['unrelated']);

      configureMockSkills({
        'self-cycle': { dependencies: [] },
        unrelated: { dependencies: [] }
      });
      const retried = loadSkillDynamic('self-cycle');

      expect(retried?.skill.metadata.id).toBe('self-cycle');
      expect(getSkillCacheStats().skills).toEqual(['unrelated', 'self-cycle']);
    });

    it('rejects a two-node cycle with the complete dependency path', () => {
      configureMockSkills({
        'skill-a': { dependencies: ['skill-b'] },
        'skill-b': { dependencies: ['skill-a'] }
      });

      let failure: unknown;
      try {
        loadSkillDynamic('skill-a');
      } catch (error) {
        failure = error;
      }

      expect(failure).toMatchObject({
        code: 'cycle',
        cycleChain: 'skill-a -> skill-b -> skill-a'
      });
      expect(getSkillCacheStats().size).toBe(0);
    });

    it('bounds the description for a long cycle and omits unsafe identifiers', () => {
      const longCycle: Record<string, MockSkillDefinition> = {};
      const ids = Array.from({ length: 24 }, (_, index) => `cycle-${String(index).padStart(2, '0')}`);
      ids.forEach((id, index) => {
        longCycle[id] = { dependencies: [ids[(index + 1) % ids.length]] };
      });
      configureMockSkills(longCycle);

      let failure: unknown;
      try {
        loadSkillDynamic(ids[0]);
      } catch (error) {
        failure = error;
      }

      const longCycleError = failure as SkillDependencyResolutionError;
      expect(longCycleError.code).toBe('cycle');
      expect(longCycleError.cycleChain).toBe('cycle-00 -> ... -> cycle-00');
      expect(longCycleError.cycleChain?.length).toBeLessThanOrEqual(150);

      configureMockSkills({
        'unsafe-file': { id: 'unsafe/id', dependencies: ['unsafe/id'] }
      });

      let unsafeFailure: unknown;
      try {
        loadSkillDynamic('unsafe/id');
      } catch (error) {
        unsafeFailure = error;
      }

      expect(unsafeFailure).toMatchObject({ code: 'cycle', cycleChain: undefined });
      expect((unsafeFailure as Error).message).not.toContain('unsafe/id');
    });

    it('rejects a dependency chain that exceeds the depth bound without caching partial results', () => {
      const deepChain: Record<string, MockSkillDefinition> = {};
      const ids = Array.from({ length: 65 }, (_, index) => `deep-${String(index).padStart(3, '0')}`);
      ids.forEach((id, index) => {
        deepChain[id] = { dependencies: index < ids.length - 1 ? [ids[index + 1]] : [] };
      });
      configureMockSkills(deepChain);

      let failure: unknown;
      try {
        loadSkillDynamic(ids[0]);
      } catch (error) {
        failure = error;
      }

      expect(failure).toMatchObject({ code: 'depth-limit' });
      expect((failure as Error).message).not.toContain('Maximum call stack');
      expect(getSkillCacheStats().size).toBe(0);
    });

    it('rejects excessive repeated dependency visits without caching a partial root', () => {
      configureMockSkills({
        'visit-root': { dependencies: Array.from({ length: 256 }, () => 'visit-leaf') },
        'visit-leaf': { dependencies: [] }
      });

      let failure: unknown;
      try {
        loadSkillDynamic('visit-root');
      } catch (error) {
        failure = error;
      }

      expect(failure).toMatchObject({ code: 'visit-limit' });
      expect(getSkillCacheStats().size).toBe(0);
    });

    it('preserves leaf, chain, diamond, independent roots, order, and token accounting', () => {
      configureMockSkills({
        leaf: { tokenBudget: 1200, dependencies: [] },
        'chain-start': { tokenBudget: 1000, dependencies: ['chain-end'] },
        'chain-end': { tokenBudget: 1100, dependencies: [] },
        'shared-leaf': { tokenBudget: 500, dependencies: [] },
        left: { tokenBudget: 600, dependencies: ['shared-leaf'] },
        right: { tokenBudget: 700, dependencies: ['shared-leaf'] },
        root: { tokenBudget: 800, dependencies: ['left', 'right'] },
        independent: { tokenBudget: 900, dependencies: [] }
      });

      const leaf = loadSkillDynamic('leaf', { cache: false });
      const chain = loadSkillDynamic('chain-start', { cache: false });
      const [root, independent] = loadSkillsBatch(['root', 'independent'], { cache: false });

      expect(leaf?.dependencies).toEqual([]);
      expect(leaf?.totalTokens).toBe(1200);
      expect(chain?.dependencies.map(dep => dep.skill.metadata.id)).toEqual(['chain-end']);
      expect(chain?.totalTokens).toBe(2100);
      expect(root.dependencies.map(dep => dep.skill.metadata.id)).toEqual(['left', 'right']);
      expect(root.dependencies[0].dependencies[0].skill.metadata.id).toBe('shared-leaf');
      expect(root.dependencies[1].dependencies[0].skill.metadata.id).toBe('shared-leaf');
      expect(root.totalTokens).toBe(3100);
      expect(independent.skill.metadata.id).toBe('independent');
      expect(independent.totalTokens).toBe(900);

      const content = getSkillContentForInjection(root);
      const positions = [
        content.indexOf('# Skill: shared-leaf'),
        content.indexOf('# Skill: left'),
        content.indexOf('# Skill: shared-leaf', content.indexOf('# Skill: shared-leaf') + 1),
        content.indexOf('# Skill: right'),
        content.indexOf('# Skill: root')
      ];
      expect(positions.every(position => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));

      const cachedRoot = loadSkillDynamic('root', { maxTokens: 4000 });
      const uncachedRoot = loadSkillDynamic('root', { maxTokens: 4000, cache: false });
      expect(cachedRoot).toEqual(uncachedRoot);
      expect(cachedRoot?.dependencies.map(dep => dep.skill.metadata.id)).toEqual(['left', 'right']);
    });
  });

  describe('loadSkillsBatch', () => {
    it('should load multiple skills', () => {
      const mockSkills = {
        'skill1': `---
id: skill1
name: Skill 1
version: 1.0.0
category: utility
tags: [test]
tokenBudget: 500
priority: low
---
# Skill 1`,
        'skill2': `---
id: skill2
name: Skill 2
version: 1.0.0
category: utility
tags: [test]
tokenBudget: 600
priority: low
---
# Skill 2`
      };

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockImplementation(() => ['skill1.md', 'skill2.md']);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);
      mockFs.readFileSync.mockImplementation((filePath: string) => {
        if (filePath.includes('skill1')) return mockSkills.skill1;
        if (filePath.includes('skill2')) return mockSkills.skill2;
        return '';
      });

      const result = loadSkillsBatch(['skill1', 'skill2'], { cache: false });

      expect(result).toHaveLength(2);
      expect(result[0].skill.metadata.id).toBe('skill1');
      expect(result[1].skill.metadata.id).toBe('skill2');
    });

    it('should skip duplicate skills', () => {
      const mockSkillContent = `---
id: duplicate-skill
name: Duplicate Skill
version: 1.0.0
category: utility
tags: [test]
tokenBudget: 500
priority: low
---
# Duplicate Skill`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['duplicate-skill.md']);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const result = loadSkillsBatch(['duplicate-skill', 'duplicate-skill'], { cache: false });

      expect(result).toHaveLength(1);
      expect(result[0].skill.metadata.id).toBe('duplicate-skill');
    });
  });

  describe('getSkillContentForInjection', () => {
    it('should format skill content for injection', () => {
      const mockSkill = {
        metadata: {
          id: 'test-skill',
          name: 'Test Skill',
          version: '1.0.0',
          category: 'utility' as const,
          tags: ['test'],
          tokenBudget: 500,
          priority: 'low' as const
        },
        content: '# Test Skill Content',
        filePath: '/test/skill.md'
      };

      const loadedSkill = {
        skill: mockSkill,
        dependencies: [],
        totalTokens: 500
      };

      const result = getSkillContentForInjection(loadedSkill);

      expect(result).toContain('Test Skill');
      expect(result).toContain('# Test Skill Content');
    });
  });

  describe('clearSkillCache', () => {
    it('should clear the skill cache', () => {
      const mockSkillContent = `---
id: cached-skill
name: Cached Skill
version: 1.0.0
category: utility
tags: [cache]
tokenBudget: 500
priority: low
---
# Cached Skill`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['cached-skill.md']);
      mockFs.statSync.mockReturnValue({ isDirectory: () => true } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      // Load skill to populate cache
      loadSkillDynamic('cached-skill', { cache: true });

      // Clear cache
      clearSkillCache();

      // Get cache stats
      const stats = getSkillCacheStats();
      expect(stats.size).toBe(0);
    });
  });

  describe('getSkillCacheStats', () => {
    it('should return cache statistics', () => {
      clearSkillCache();

      const stats = getSkillCacheStats();

      expect(stats).toHaveProperty('size');
      expect(stats).toHaveProperty('skills');
      expect(stats.size).toBe(0);
      expect(stats.skills).toEqual([]);
    });
  });
});


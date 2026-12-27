/**
 * Unit tests for GUI components
 * Tests multi-selection, search/filtering, and keyboard navigation
 */

import * as fs from 'fs';
import * as path from 'path';
import { browseSkillsInteractive, filterModulesForGui, guiCommand } from '../gui';
import * as moduleSystem from '../../utils/module-system';
import { clearSkillCache } from '../../utils/skill-system';
import * as linkCommand from '../link';
import { getInteractivePrompt, type InteractivePrompt } from '../../utils/interactive-prompt';

// Mock dependencies
jest.mock('fs');
jest.mock('../../utils/module-system');
jest.mock('../link');
jest.mock('../../utils/interactive-prompt');
jest.mock('../../utils/version', () => ({
  augxVersion: jest.requireActual('../../../../package.json').version
}));
jest.mock('chalk', () => ({
  default: {
    blue: (str: string) => str,
    green: (str: string) => str,
    red: (str: string) => str,
    gray: (str: string) => str,
    yellow: (str: string) => str,
    cyan: (str: string) => str,
    bold: {
      blue: (str: string) => str
    }
  },
  bold: {
    blue: (str: string) => str
  },
  blue: (str: string) => str,
  green: (str: string) => str,
  red: (str: string) => str,
  gray: (str: string) => str,
  yellow: (str: string) => str,
  cyan: (str: string) => str
}));

const mockFs = fs as jest.Mocked<typeof fs>;
const mockModuleSystem = moduleSystem as jest.Mocked<typeof moduleSystem> & {
  discoverModules: jest.Mock;
  discoverCollections: jest.Mock;
};
const mockLinkCommand = linkCommand as jest.Mocked<typeof linkCommand>;
const mockGetInteractivePrompt = getInteractivePrompt as jest.MockedFunction<typeof getInteractivePrompt>;
const mockPrompt = jest.fn();
const interactivePrompt: InteractivePrompt = {
  prompt: mockPrompt as InteractivePrompt['prompt']
};

async function withTerminalColumns(columns: number, operation: () => Promise<void>): Promise<void> {
  const descriptor = Object.getOwnPropertyDescriptor(process.stdout, 'columns');
  Object.defineProperty(process.stdout, 'columns', { configurable: true, value: columns });
  try {
    await operation();
  } finally {
    if (descriptor) {
      Object.defineProperty(process.stdout, 'columns', descriptor);
    } else {
      Reflect.deleteProperty(process.stdout, 'columns');
    }
  }
}

function configureMockSkillFiles(files: Record<string, string>): void {
  mockFs.existsSync.mockReturnValue(true);
  mockFs.readdirSync.mockImplementation((directoryPath: any) =>
    String(directoryPath).endsWith(`${path.sep}utility`) ? Object.keys(files).map(fileName => `${fileName}.md`) as any : [] as any
  );
  mockFs.readFileSync.mockImplementation((skillPath: any) => {
    const fileName = path.basename(String(skillPath), '.md');
    if (!files[fileName]) {
      throw new Error('Unexpected mock skill file');
    }
    return files[fileName];
  });
}

function configureMockSkillFile(fileName: string, content: string): void {
  configureMockSkillFiles({ [fileName]: content });
}

function configureMockCategorizedSkillFiles(files: Record<string, Record<string, string>>): void {
  mockFs.existsSync.mockReturnValue(true);
  mockFs.readdirSync.mockImplementation((directoryPath: any) => {
    const categoryFiles = files[path.basename(String(directoryPath))] || {};
    return Object.keys(categoryFiles).map(fileName => `${fileName}.md`) as any;
  });
  mockFs.readFileSync.mockImplementation((skillPath: any) => {
    const category = path.basename(path.dirname(String(skillPath)));
    const fileName = path.basename(String(skillPath), '.md');
    const content = files[category]?.[fileName];
    if (content === undefined) {
      throw new Error('Unexpected mock skill file');
    }
    return content;
  });
}

function makeSkillContent(id: string, category: string, lineEnding = '\n', name = id): string {
  return [
    '---', `id: ${id}`, `name: ${name}`, 'version: 1.0.0', `category: ${category}`,
    'tokenBudget: 500', 'dependencies: []', '---', `# ${id} body`
  ].join(lineEnding);
}

function completeModuleFixtures(modules: any[]): any[] {
  return modules.map(module => {
    const metadata = module.metadata || {};
    return {
      path: module.path || path.join('fixture-modules', module.fullName),
      rules: module.rules || [],
      examples: module.examples || [],
      ...module,
      metadata: {
        name: module.fullName.split('/').pop(),
        version: '1.0.0',
        displayName: metadata.displayName || module.fullName,
        description: metadata.description || 'GUI test fixture module',
        type: module.fullName.split('/')[0],
        ...metadata,
      }
    };
  });
}

describe('GUI Components', () => {
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;
  let processExitSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    processExitSpy = jest.spyOn(process, 'exit').mockImplementation() as any;
    jest.clearAllMocks();
    mockPrompt.mockReset();
    mockPrompt.mockResolvedValue({ action: 'exit' });
    mockModuleSystem.moduleMatchesSearch.mockImplementation(jest.requireActual('../../utils/module-system').moduleMatchesSearch);
    mockGetInteractivePrompt.mockReset();
    mockGetInteractivePrompt.mockResolvedValue(interactivePrompt);
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    processExitSpy.mockRestore();
    process.exitCode = 0;
  });

  describe('Module inventory', () => {
    it('keeps every discovered module type available to the manager', () => {
      const module = {
        fullName: 'writing-standards/future',
        path: 'augment-extensions/writing-standards/future',
        rules: [],
        examples: [],
        metadata: {
          name: 'future',
          version: '1.0.0',
          displayName: 'Future Writing Standards',
          description: 'A supported future module type',
          type: 'writing-standards' as const
        }
      };

      expect(filterModulesForGui([module])).toEqual([module]);
    });

    it('offers a browse path containing every discovered coding-standards module', async () => {
      const modules = [
        { fullName: 'coding-standards/perl', metadata: { name: 'perl-standards', version: '1.0.0', displayName: 'Perl Coding Standards', description: 'Perl guidance', type: 'coding-standards' } },
        { fullName: 'coding-standards/python', metadata: { name: 'python-standards', version: '1.0.0', displayName: 'Python Coding Standards', description: 'Python guidance', type: 'coding-standards' } },
        { fullName: 'coding-standards/python-ml-ai', metadata: { name: 'python-ml-ai-standards', version: '1.0.0', displayName: 'Python ML and AI Coding Standards', description: 'Python machine learning and AI guidance', type: 'coding-standards' } },
        { fullName: 'workflows/future', metadata: { name: 'future-workflow', version: '1.0.0', displayName: 'Future Workflow', description: 'Workflow guidance', type: 'workflows' } }
      ];
      let mainMenuChoices: Array<{ value: string }> = [];
      let browseChoices: Array<{ value: string }> = [];
      let mainMenuVisits = 0;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify({ modules: [] }));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);
      mockPrompt.mockImplementation(async questions => {
        const question = questions[0] as any;
        if (question.name === 'action') {
          mainMenuVisits++;
          mainMenuChoices = question.choices;
          return { action: mainMenuVisits === 1 ? 'browse-coding-standards' : 'exit' };
        }
        if (question.name === 'moduleId') {
          browseChoices = question.choices;
          return { moduleId: 'back' };
        }
        throw new Error(`Unexpected GUI prompt: ${question.name}`);
      });

      await guiCommand();

      expect(mainMenuChoices).toContainEqual(expect.objectContaining({ value: 'browse-coding-standards' }));
      expect(browseChoices.map(choice => choice.value)).toEqual([
        'coding-standards/perl', 'coding-standards/python', 'coding-standards/python-ml-ai', 'back'
      ]);
    });
  });

  describe('Multi-Selection', () => {
    it('should allow selecting multiple modules', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards' }
        },
        {
          fullName: 'coding-standards/css',
          metadata: { displayName: 'CSS Standards', description: 'CSS coding standards' }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'link-modules' })
        .mockResolvedValueOnce({ selectedModules: ['coding-standards/html', 'coding-standards/css'] })
        .mockResolvedValueOnce({ confirm: true });

      mockLinkCommand.linkModule.mockResolvedValue(undefined);

      await guiCommand();

      expect(mockPrompt).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            type: 'checkbox',
            name: 'selectedModules'
          })
        ])
      );
    });

    it('should handle no modules selected', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards' }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'link-modules' })
        .mockResolvedValueOnce({ selectedModules: [] });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('No changes made.'));
    });

    it('should show already linked modules as checked', async () => {
      const config = {
        modules: [
          { name: 'coding-standards/html', version: '1.0.0' }
        ]
      };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards' }
        },
        {
          fullName: 'coding-standards/css',
          metadata: { displayName: 'CSS Standards', description: 'CSS coding standards' }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'link-modules' })
        .mockResolvedValueOnce({ selectedModules: ['coding-standards/html'] });

      await guiCommand();

      expect(mockLinkCommand.linkModule).not.toHaveBeenCalled();
      expect(mockPrompt).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            type: 'checkbox',
            name: 'selectedModules',
            choices: expect.arrayContaining([
              expect.objectContaining({
                value: 'coding-standards/html',
                checked: true
              })
            ])
          })
        ])
      );
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('No changes made.'));
    });
  });

  describe('Search and Filtering', () => {
    it('should filter modules by name', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards', tags: ['html', 'web'] }
        },
        {
          fullName: 'coding-standards/python',
          metadata: { displayName: 'Python Standards', description: 'Python coding standards', tags: ['python'] }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'search' })
        .mockResolvedValueOnce({ searchTerm: 'html' })
        .mockResolvedValueOnce({ linkNow: false });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('HTML Standards'));
      expect(consoleLogSpy).not.toHaveBeenCalledWith(expect.stringContaining('Python Standards'));
      expect(mockPrompt).toHaveBeenNthCalledWith(
        2,
        expect.arrayContaining([
          expect.objectContaining({
            prefix: '🔍'
          })
        ])
      );
    });

    it('should filter modules by description', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards', tags: [] }
        },
        {
          fullName: 'workflows/future',
          metadata: { displayName: 'Future Workflow', description: 'Spec-driven development workflow', tags: [] }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'search' })
        .mockResolvedValueOnce({ searchTerm: 'workflow' })
        .mockResolvedValueOnce({ linkNow: false });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Future Workflow'));
      expect(consoleLogSpy).not.toHaveBeenCalledWith(expect.stringContaining('HTML Standards'));
    });

    it('should filter modules by tags', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards', tags: ['html', 'web'] }
        },
        {
          fullName: 'coding-standards/python',
          metadata: { displayName: 'Python Standards', description: 'Python coding standards', tags: ['python', 'backend'] }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'search' })
        .mockResolvedValueOnce({ searchTerm: 'web' })
        .mockResolvedValueOnce({ linkNow: false });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('HTML Standards'));
    });

    it('should handle no search results', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards', tags: [] }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'search' })
        .mockResolvedValueOnce({ searchTerm: 'nonexistent' })
        .mockResolvedValueOnce({ linkNow: false });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('No modules found'));
    });
  });

  describe('Skill discovery diagnostics', () => {
    it.each([80, 120])('keeps valid LF and CRLF skills selectable with a safe rejection summary at %i columns', async (columns) => {
      configureMockCategorizedSkillFiles({
        retrieval: { 'gui-lf': makeSkillContent('gui-lf', 'retrieval') },
        analysis: { 'gui-crlf': makeSkillContent('gui-crlf', 'analysis', '\r\n') },
        utility: { broken: '---\nid: [broken\n---\nPRIVATE YAML BODY' }
      });
      mockPrompt.mockResolvedValueOnce({ category: 'analysis' })
        .mockResolvedValueOnce({ skillId: 'gui-crlf' })
        .mockResolvedValueOnce({ action: 'back' })
        .mockResolvedValueOnce({ category: 'analysis' })
        .mockResolvedValueOnce({ skillId: '__back__' })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      const output = consoleLogSpy.mock.calls.flat().join('\n');
      expect(output).toContain('Some skill files could not be parsed (1); run augx skill validate for details.');
      expect(output).toContain('skills/utility/broken.md: invalid-yaml');
      expect(output).not.toContain('PRIVATE YAML BODY');
      const initialCategoryChoices = mockPrompt.mock.calls[0][0][0].choices as Array<{ value: string }>;
      expect(initialCategoryChoices.map(choice => choice.value)).toEqual([
        '__all__', 'analysis', 'retrieval', '__back__'
      ]);
      const initialSkillChoices = mockPrompt.mock.calls[1][0][0].choices as Array<{ value: string }>;
      expect(initialSkillChoices.map(choice => choice.value)).toContain('gui-crlf');
      expect(mockPrompt.mock.calls[3][0][0].default).toBe(1);
      expect(mockPrompt.mock.calls[4][0][0].default).toBe(0);
      expect(mockPrompt).toHaveBeenCalledTimes(6);
    });

    it.each([80, 120])('explains when every skill file is rejected at %i columns', async (columns) => {
      configureMockCategorizedSkillFiles({
        utility: { broken: '---\nid: [broken\n---\nPRIVATE YAML BODY' }
      });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      const output = consoleLogSpy.mock.calls.flat().join('\n');
      expect(output).toContain('Some skill files could not be parsed (1)');
      expect(output).toContain('No skills could be loaded');
      expect(output).not.toContain('No skill files found');
      expect(output).toContain('skills/utility/broken.md: invalid-yaml');
      expect(output).not.toContain('PRIVATE YAML BODY');
      expect(mockPrompt).not.toHaveBeenCalled();
    });
  });

  describe('Skill injection recovery', () => {
    beforeEach(() => {
      clearSkillCache();
    });

    it.each([80, 120])('reports invalid metadata without exposing rejected skills at %i columns', async (columns) => {
      const invalidMetadataSkill = [
        '---', 'id: gui-invalid-second', 'version: 1.0.0', 'category: utility',
        'tokenBudget: 500', 'dependencies: []', '---', 'PRIVATE VALIDATION CONTENT'
      ].join('\n');
      configureMockSkillFiles({
        'gui-valid-first': makeSkillContent('gui-valid-first', 'utility'),
        'gui-invalid-second': invalidMetadataSkill
      });
      mockPrompt.mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: 'gui-valid-first' })
        .mockResolvedValueOnce({ action: 'back' })
        .mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: '__back__' })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      const output = consoleLogSpy.mock.calls.flat().join('\n');
      expect(output).toContain('gui-invalid-second.md: invalid-metadata (name: expected a non-empty string)');
      expect(output).not.toContain('PRIVATE VALIDATION CONTENT');
      const skillChoices = mockPrompt.mock.calls[1][0][0].choices as Array<{ value: string }>;
      expect(skillChoices.map(choice => choice.value)).toEqual(['gui-valid-first', '__back__']);
      expect(mockPrompt.mock.calls[3][0][0].default).toBe(1);
      expect(mockPrompt).toHaveBeenCalledTimes(6);
    });

    it.each([80, 120])('reports a cycle and keeps the selected skill retry path at %i columns', async (columns) => {
      configureMockSkillFile('gui-cycle', [
        '---', 'id: gui-cycle', 'name: GUI Cycle', 'version: 1.0.0', 'category: utility',
        'tokenBudget: 500', 'dependencies: [gui-cycle]', '---', 'PRIVATE SKILL CONTENT'
      ].join('\n'));
      mockPrompt.mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: 'gui-cycle' })
        .mockResolvedValueOnce({ action: 'inject' })
        .mockResolvedValueOnce({ again: true })
        .mockResolvedValueOnce({ action: 'back' })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      expect(consoleLogSpy).toHaveBeenCalledWith('Skill injection stopped: cyclic dependency detected.');
      expect(consoleLogSpy).toHaveBeenCalledWith('Dependency chain: gui-cycle -> gui-cycle');
      expect(consoleLogSpy.mock.calls.flat().join('\n')).not.toContain('PRIVATE SKILL CONTENT');
      expect(consoleLogSpy.mock.calls.flat().join('\n')).not.toContain('Maximum call stack');
      expect(consoleLogSpy).not.toHaveBeenCalledWith(expect.stringContaining('--- Injection Content ---'));
      expect(mockFs.writeFileSync).not.toHaveBeenCalled();
      expect(mockPrompt).toHaveBeenCalledTimes(6);
    });

    it.each([80, 120])('reports invalid metadata safely and permits retry at %i columns', async (columns) => {
      const validContent = [
        '---', 'id: gui-metadata-retry', 'name: GUI Metadata Retry', 'version: 1.0.0',
        'category: utility', 'tokenBudget: 500', 'dependencies: []', '---', 'PRIVATE SKILL BODY'
      ].join('\n');
      const invalidContent = [
        '---', 'id: gui-metadata-retry', 'name: GUI Metadata Retry', 'version: 1.0.0',
        'category: utility', 'tokenBudget: many', 'dependencies: beta', '---', 'PRIVATE SKILL BODY'
      ].join('\n');
      configureMockSkillFile('gui-metadata-retry', validContent);
      let reads = 0;
      mockFs.readFileSync.mockImplementation(() => {
        reads += 1;
        return reads === 2 ? invalidContent : validContent;
      });
      mockPrompt.mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: 'gui-metadata-retry' })
        .mockResolvedValueOnce({ action: 'inject' })
        .mockResolvedValueOnce({ again: true })
        .mockResolvedValueOnce({ action: 'inject' })
        .mockResolvedValueOnce({ destination: 'cancel' })
        .mockResolvedValueOnce({ again: false })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      const output = consoleLogSpy.mock.calls.flat().join('\n');
      expect(output).toContain('Skill metadata is invalid; injection was not started.');
      expect(output).toContain('tokenBudget: expected a finite integer from 500 to 10000');
      expect(output).toContain('dependencies: expected an array of non-empty identifier strings');
      expect(output).not.toContain('PRIVATE SKILL BODY');
      expect(output).not.toContain('many');
      expect(mockFs.writeFileSync).not.toHaveBeenCalled();
      expect(mockPrompt).toHaveBeenCalledTimes(8);
    });

    it.each([80, 120])('returns to browsing when the injection destination is cancelled at %i columns', async (columns) => {
      configureMockSkillFile('gui-leaf', [
        '---', 'id: gui-leaf', 'name: GUI Leaf', 'version: 1.0.0', 'category: utility',
        'tokenBudget: 500', 'dependencies: []', '---', 'PRIVATE SKILL CONTENT'
      ].join('\n'));
      mockPrompt.mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: 'gui-leaf' })
        .mockResolvedValueOnce({ action: 'inject' })
        .mockResolvedValueOnce({ destination: 'cancel' })
        .mockResolvedValueOnce({ again: false })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      expect(mockFs.writeFileSync).not.toHaveBeenCalled();
      expect(consoleLogSpy.mock.calls.flat().join('\n')).not.toContain('--- Injection Content ---');
      expect(mockPrompt).toHaveBeenCalledTimes(6);
    });

    it.each([80, 120])('reports a recoverable file error without exposing details or a stack at %i columns', async (columns) => {
      const content = [
        '---', 'id: gui-file-error', 'name: GUI File Error', 'version: 1.0.0', 'category: utility',
        'tokenBudget: 500', 'dependencies: []', '---', 'PRIVATE SKILL CONTENT'
      ].join('\n');
      configureMockSkillFile('gui-file-error', content);
      let reads = 0;
      mockFs.readFileSync.mockImplementation(() => {
        reads += 1;
        if (reads === 2) {
          throw new Error('sensitive mock file detail');
        }
        return content;
      });
      mockPrompt.mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: 'gui-file-error' })
        .mockResolvedValueOnce({ action: 'inject' })
        .mockResolvedValueOnce({ again: false })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      const output = consoleLogSpy.mock.calls.flat().join('\n');
      expect(output).toContain('Skill injection stopped: the selected skill or one of its files could not be loaded.');
      expect(output).not.toContain('sensitive mock file detail');
      expect(output).not.toContain('PRIVATE SKILL CONTENT');
      expect(output).not.toContain('at ');
      expect(mockPrompt).toHaveBeenCalledTimes(5);
    });

    it.each([80, 120])('reports budget recovery and returns to browsing at %i columns', async (columns) => {
      const dependencyIds = Array.from({ length: 6 }, (_, index) => `gui-budget-dependency-${index}`);
      const skillFiles: Record<string, string> = {
        'gui-budget-root': [
          '---', 'id: gui-budget-root', 'name: GUI Budget Root', 'version: 1.0.0', 'category: utility',
          `tokenBudget: 9000`, `dependencies: [${dependencyIds.join(', ')}]`, '---', 'PRIVATE ROOT CONTENT'
        ].join('\n')
      };
      for (const dependencyId of dependencyIds) {
        skillFiles[dependencyId] = [
          '---', `id: ${dependencyId}`, `name: ${dependencyId}`, 'version: 1.0.0', 'category: utility',
          'tokenBudget: 9000', 'dependencies: []', '---', 'PRIVATE DEPENDENCY CONTENT'
        ].join('\n');
      }
      configureMockSkillFiles(skillFiles);
      mockPrompt.mockResolvedValueOnce({ category: 'utility' })
        .mockResolvedValueOnce({ skillId: 'gui-budget-root' })
        .mockResolvedValueOnce({ action: 'inject' })
        .mockResolvedValueOnce({ again: true })
        .mockResolvedValueOnce({ action: 'back' })
        .mockResolvedValueOnce({ category: '__back__' });

      await withTerminalColumns(columns, () => browseSkillsInteractive(interactivePrompt));

      const output = consoleLogSpy.mock.calls.flat().join('\n');
      expect(output).toContain(
        'Skill exceeds the requested context budget; choose a smaller skill or raise the limit.'
      );
      expect(output).not.toContain('PRIVATE ROOT CONTENT');
      expect(output).not.toContain('PRIVATE DEPENDENCY CONTENT');
      expect(output).not.toContain('--- Injection Content ---');
      expect(mockFs.writeFileSync).not.toHaveBeenCalled();
      expect(mockPrompt).toHaveBeenCalledTimes(6);
    });
  });

  describe('Keyboard Navigation', () => {
    it('should display keyboard shortcuts help', async () => {
      const config = { modules: [] };

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue([]);
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'help' })
        .mockResolvedValueOnce({ action: 'exit' });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Keyboard Shortcuts'));
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Space to toggle'));
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('a toggles all'));
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Ctrl+C exits'));
      expect(consoleLogSpy).not.toHaveBeenCalledWith(expect.stringContaining('Ctrl+S'));
    });

    it('should show keyboard shortcut hint on startup', async () => {
      const config = { modules: [] };

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue([]);
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'exit' });

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Choose Keyboard Help'));
    });

    it('should fall back cleanly when prompt support is unavailable', async () => {
      const config = { modules: [] };

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue([]);
      mockModuleSystem.discoverCollections.mockReturnValue([]);
      mockGetInteractivePrompt.mockResolvedValueOnce(null);

      await guiCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('Interactive prompts are unavailable in this terminal')
      );
      expect(mockPrompt).not.toHaveBeenCalled();
      expect(processExitSpy).not.toHaveBeenCalled();
    });

    it('should provide navigation instructions in checkbox prompts', async () => {
      const config = { modules: [] };
      const modules = [
        {
          fullName: 'coding-standards/html',
          metadata: { displayName: 'HTML Standards', description: 'HTML coding standards' }
        }
      ];

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readFileSync.mockReturnValue(JSON.stringify(config));
      mockModuleSystem.discoverModules.mockReturnValue(completeModuleFixtures(modules));
      mockModuleSystem.discoverCollections.mockReturnValue([]);

      mockPrompt.mockResolvedValueOnce({ action: 'link-modules' })
        .mockResolvedValueOnce({ selectedModules: [] });

      await guiCommand();

      expect(mockPrompt).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            prefix: '📦',
            message: expect.stringContaining('↑↓')
          })
        ])
      );
    });
  });
});

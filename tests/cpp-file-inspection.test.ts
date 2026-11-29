import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { showModuleCommand } from '../cli/src/commands/show';
import { findModuleEnhanced, validateProjectAgnostic } from '../cli/src/utils/module-system';

vi.mock('../cli/src/utils/module-system', async () => {
  const actual = await vi.importActual<typeof import('../cli/src/utils/module-system')>('../cli/src/utils/module-system');
  return { ...actual, findModuleEnhanced: vi.fn() };
});

let root: string;
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx cpp inspection '));
  vi.mocked(findModuleEnhanced).mockReturnValue({
    path: root, fullName: 'coding-standards/cpp', metadata: { name: 'cpp-standards' }, rules: [], examples: []
  } as any);
});
afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(root, { recursive: true, force: true });
});

describe('existing file inspection language mapping', () => {
  it.each(['.cpp', '.cc', '.cxx', '.c++', '.hpp', '.hh', '.hxx', '.h++', '.C', '.CPP'])(
    'labels %s as C++', async extension => {
      fs.writeFileSync(path.join(root, `sample${extension}`), 'int value = 0;\n');
      const log = vi.spyOn(console, 'log').mockImplementation(() => {});
      await showModuleCommand('coding-standards/cpp', `sample${extension}`, { format: 'text', noCache: true });
      expect(log.mock.calls.flat().join('\n')).toMatch(/Language:\s+C\+\+/);
    }
  );
  it.each([['.c', 'C'], ['.h', null], ['.H', null]])('preserves the %s boundary', async (extension, language) => {
    fs.writeFileSync(path.join(root, `sample${extension}`), 'int value = 0;\n');
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    await showModuleCommand('coding-standards/cpp', `sample${extension}`, { format: 'text', noCache: true });
    const output = log.mock.calls.flat().join('\n');
    if (language) expect(output).toMatch(/Language:\s+C\s/);
    else expect(output).not.toContain('Language:');
  });
  it.each(['.cpp', '.hpp', '.C', '.c'])('includes %s in existing project-agnostic validation', extension => {
    fs.writeFileSync(path.join(root, `sample${extension}`), 'const char* path = "/home/fixture/project";\n');
    expect(validateProjectAgnostic(root).warnings.some(warning => warning.includes(`sample${extension}`))).toBe(true);
  });
});

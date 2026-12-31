import { describe, expect, it } from '@jest/globals';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { loadModule, validateModuleMetadata, validateModuleStructure, validateProjectAgnostic } from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';

const MODULE_METADATA = {
  name: 'test-module',
  version: '1.0.0',
  displayName: 'Test Module',
  description: 'Temporary module for project-agnostic validation tests',
  type: 'coding-standards'
};

function createModuleFixture(files: Record<string, string | Buffer>): string {
  const modulePath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-project-agnostic-'));

  fs.writeFileSync(path.join(modulePath, 'module.json'), JSON.stringify(MODULE_METADATA, null, 2));

  for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(modulePath, relativePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
  }

  return modulePath;
}

function withModuleFixture<T>(
  files: Record<string, string | Buffer>,
  fn: (modulePath: string) => T
): T {
  const modulePath = createModuleFixture(files);

  try {
    return fn(modulePath);
  } finally {
    fs.rmSync(modulePath, { recursive: true, force: true });
  }
}

function withBareModuleDirectory<T>(fn: (modulePath: string) => T): T {
  const modulePath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-module-metadata-'));
  fs.mkdirSync(path.join(modulePath, 'rules'), { recursive: true });
  fs.writeFileSync(path.join(modulePath, 'README.md'), '# Fixture module\n');

  try {
    return fn(modulePath);
  } finally {
    fs.rmSync(modulePath, { recursive: true, force: true });
  }
}

describe('module metadata validation and loading', () => {
  it('rejects malformed JSON and keeps it out of module loading', () => {
    withBareModuleDirectory(modulePath => {
      fs.writeFileSync(path.join(modulePath, 'module.json'), '{ invalid json');

      const result = validateModuleStructure(modulePath);

      expect(result.valid).toBe(false);
      expect(result.errors[0]).toMatch(/^Invalid JSON in module\.json:/);
      expect(loadModule(modulePath)).toBeNull();
    });
  });

  it('reports a missing manifest and does not load the incomplete module', () => {
    withBareModuleDirectory(modulePath => {
      const result = validateModuleStructure(modulePath);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Missing required file: module.json');
      expect(loadModule(modulePath)).toBeNull();
    });
  });

  it('rejects metadata fields that do not match the module schema', () => {
    withBareModuleDirectory(modulePath => {
      fs.writeFileSync(path.join(modulePath, 'module.json'), JSON.stringify({
        ...MODULE_METADATA,
        tags: 'seo'
      }));

      const result = validateModuleStructure(modulePath);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('tags must be an array');
    });
  });

  it('allows examples modules to validate without a rules directory when examples are present', () => {
    withModuleFixture({
      'README.md': [
        '# Fixture Examples',
        '',
        '## Overview',
        '',
        'A small example module.',
        '',
        '## Contents',
        '',
        'One runnable example.',
        '',
        '## Character Count',
        '',
        '~100 characters'
      ].join('\n'),
      'examples/demo.cjs': 'module.exports = { value: 1 };\n'
    }, modulePath => {
      fs.writeFileSync(path.join(modulePath, 'module.json'), JSON.stringify({
        ...MODULE_METADATA,
        type: 'examples'
      }));

      const structure = validateModuleStructure(modulePath);
      const module = loadModule(modulePath);

      expect(structure).toMatchObject({ valid: true, errors: [] });
      expect(module).not.toBeNull();
      expect(validateModuleDocumentation(module!)).toMatchObject({ valid: true, errors: [] });
    });
  });

  it('continues to require a rules directory for non-example modules', () => {
    withModuleFixture({ 'README.md': '# Fixture\n' }, modulePath => {
      const result = validateModuleStructure(modulePath);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Missing required directory: rules/');
    });
  });

  it.each([
    ['README.md', 'README.md'],
    ['rules/01-example.md', 'rules\\01-example.md'],
    ['README.md', 'readme.md'],
  ])('rejects duplicate module file paths after normalization: %s and %s', (first, second) => {
    const result = validateModuleMetadata({ ...MODULE_METADATA, files: [first, second] });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain(`files must not contain duplicates: ${second}`);
  });
});

describe('validateProjectAgnostic', () => {
  it.each([
    [
      'markdown',
      'docs/paths.md',
      '# Paths\n\nC:\\Users\\alice\\project\n',
      'Potential hardcoded path in paths.md: C:\\'
    ],
    [
      'JSON',
      'config/settings.json',
      '{\n  "root": "C:\\\\Users\\\\alice\\\\project"\n}\n',
      'Potential hardcoded path in settings.json: C:\\'
    ],
    [
      'TypeScript',
      'src/config.ts',
      'const root = "C:\\Users\\alice\\project";\n',
      'Potential hardcoded path in config.ts: C:\\'
    ],
    [
      'JavaScript',
      'src/config.js',
      'const root = "C:\\Users\\alice\\project";\n',
      'Potential hardcoded path in config.js: C:\\'
    ],
    [
      'Makefile',
      'examples/kernel/Makefile',
      'ROOT_DIR := C:\\Users\\alice\\project\n',
      'Potential hardcoded path in Makefile: C:\\'
    ]
  ])('detects hardcoded paths in %s files', (_label, relativePath, content, expectedWarning) => {
    withModuleFixture({ [relativePath]: content }, modulePath => {
      const result = validateProjectAgnostic(modulePath);

      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual([expectedWarning]);
    });
  });

  it.each([
    ['F# source', '.fs'],
    ['F# signature', '.fsi'],
    ['F# script', '.fsx'],
    ['F# project', '.fsproj'],
    ['Dart source', '.dart'],
    ['R source', '.R'],
    ['R source lowercase', '.r']
  ])('scans %s files for project-specific paths', (_label, extension) => {
    const relativePath = `examples/Sample${extension}`;
    withModuleFixture(
      { [relativePath]: 'let projectRoot = "C:\\Users\\alice\\project"\n' },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toEqual([`Potential hardcoded path in Sample${extension}: C:\\`]);
      }
    );
  });

  it('scans Lua source files for project-specific paths', () => {
    withModuleFixture(
      { 'examples/Sample.lua': 'local project_root = "C:\\Users\\alice\\project"\n' },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toEqual(['Potential hardcoded path in Sample.lua: C:\\']);
      }
    );
  });

  it('keeps markdown files clean when they do not contain project-specific content', () => {
    withModuleFixture(
      {
        'docs/safe.md': '# Safe markdown\n\nThis file has no paths or URLs.\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toEqual([]);
      }
    );
  });

  it('allows exact official Ruby documentation hosts but still warns about unrecognized and lookalike URLs', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://www.ruby-lang.org/en/downloads/releases/',
          'https://docs.ruby-lang.org/en/4.0/Marshal.html',
          'https://guides.rubygems.org/specification-reference/',
          'https://bundler.io/man/bundle-install.1.html',
          'https://docs.rubocop.org/rubocop/',
          'https://rubystyle.guide/',
          'https://sorbet.org/docs',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://rubystyle.guide.attacker.example/project/'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(2);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://rubystyle.guide.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Rails documentation hosts but still warns about unknown and lookalike URLs', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://rubyonrails.org/maintenance',
          'https://guides.rubyonrails.org/routing.html',
          'https://api.rubyonrails.org/classes/ActionController/Parameters.html',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://guides.rubyonrails.org.attacker.example/project/'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(2);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://guides.rubyonrails.org.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Elastic documentation hosts but still warns about unknown and lookalike URLs', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://www.elastic.co/docs/reference/elasticsearch',
          'https://elastic.co/docs/reference/elasticsearch',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://www.elastic.co.attacker.example/project/'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(2);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://www.elastic.co.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Vue and W3C documentation hosts but still warns about unknown and lookalike URLs', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://vuejs.org/guide/best-practices/security.html',
          'https://www.w3.org/WAI/tutorials/forms/labels/',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://vuejs.org.attacker.example/project/\n',
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(2);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://vuejs.org.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Next.js and React documentation hosts but warns about unknown and lookalike hosts', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://nextjs.org/support-policy',
          'https://react.dev/reference/rsc/use-client',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/nextjs-lookalike.md': 'https://nextjs.org.attacker.example/docs/\n',
        'docs/react-lookalike.md': 'https://react.dev.attacker.example/reference/\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(3);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in nextjs-lookalike.md: https://nextjs.org.attacker.example',
          'Potential project-specific URL in react-lookalike.md: https://react.dev.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Cursor and Claude Code documentation hosts but warns about unknown and lookalike hosts', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://cursor.com/guides/coding-agent-mcp',
          'https://code.claude.com/docs/en/mcp',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/cursor-lookalike.md': 'https://cursor.com.attacker.example/project/\n',
        'docs/claude-lookalike.md': 'https://code.claude.com.attacker.example/docs/\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(3);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in cursor-lookalike.md: https://cursor.com.attacker.example',
          'Potential project-specific URL in claude-lookalike.md: https://code.claude.com.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Dart documentation and package hosts but warns about lookalikes', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://dart.dev/language/records',
          'https://api.dart.dev/dart-async/Future/timeout.html',
          'https://pub.dev/packages/test'
        ].join('\n'),
        'docs/unrecognized.md': 'https://unrecognized.example/project/\n',
        'docs/lookalike.md': 'https://dart.dev.attacker.example/project/\n',
        'examples/lookalike.dart': 'const endpoint = "https://pub.dev.attacker.example/project";\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(3);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in unrecognized.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://dart.dev.attacker.example',
          'Potential project-specific URL in lookalike.dart: https://pub.dev.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Flutter documentation hosts but warns about unknown and lookalike hosts', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://docs.flutter.dev/ui',
          'https://api.flutter.dev/flutter/widgets/State-class.html',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://docs.flutter.dev.attacker.example/ui/\n',
        'examples/lookalike.dart': 'const endpoint = "https://api.flutter.dev.attacker.example/api";\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(3);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://docs.flutter.dev.attacker.example',
          'Potential project-specific URL in lookalike.dart: https://api.flutter.dev.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official R documentation hosts and warns about unknown or lookalike URLs', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://cran.r-project.org/doc/manuals/r-release/R-lang.html',
          'https://cran.r-project.org/doc/manuals/r-release/R-exts.html',
          'https://style.tidyverse.org/syntax.html',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://style.tidyverse.org.attacker.example/project/\n',
        'examples/lookalike.R': 'endpoint <- "https://cran.r-project.org.attacker.example/project"\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(3);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://style.tidyverse.org.attacker.example',
          'Potential project-specific URL in lookalike.R: https://cran.r-project.org.attacker.example'
        ]));
      }
    );
  });

  it('allows exact official Lua documentation hosts and warns about lookalike hosts in Lua files', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://www.lua.org/manual/5.4/manual.html',
          'https://luajit.org/extensions.html',
          'https://luau.org/compatibility/'
        ].join('\n'),
        'docs/lookalike.md': 'https://www.lua.org.attacker.example/manual/\n',
        'examples/lookalike.lua': 'local endpoint = "https://luajit.org.attacker.example/api"\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in lookalike.md: https://www.lua.org.attacker.example',
          'Potential project-specific URL in lookalike.lua: https://luajit.org.attacker.example'
        ]));
        expect(result.warnings).toHaveLength(2);
      }
    );
  });

  it('allows exact official Scala and sbt documentation hosts but warns about unknown and lookalike hosts', () => {
    withModuleFixture(
      {
        'docs/sources.md': [
          'https://www.scala-lang.org/download/',
          'https://docs.scala-lang.org/scala3/reference/',
          'https://scala-lang.org/api/3.9.0/scala/Option.html',
          'https://www.scala-sbt.org/1.x/docs/Testing.html',
          'https://unrecognized.example/project/'
        ].join('\n'),
        'docs/lookalike.md': 'https://docs.scala-lang.org.attacker.example/reference/\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toHaveLength(2);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in sources.md: https://unrecognized.example',
          'Potential project-specific URL in lookalike.md: https://docs.scala-lang.org.attacker.example'
        ]));
      }
    );
  });

  it('scans Haskell and Cabal sources, allows exact official documentation hosts, and warns about unknown and lookalike hosts', () => {
    withModuleFixture(
      {
        'examples/Source.hs': [
          '-- Official references: https://www.haskell.org/onlinereport/haskell2010/',
          '-- Compiler guide: https://downloads.haskell.org/ghc/9.14.2/docs/users_guide/',
          '-- Package guide: https://cabal.readthedocs.io/en/stable/',
          '-- Haddock guide: https://haskell-haddock.readthedocs.io/latest/',
          'module Source where',
          'source = "https://www.haskell.org.attacker.example/private"'
        ].join('\n'),
        'examples/Literate.lhs': '> module Literate where\n> location = "/home/alice/project"\n',
        'examples/Library.cabal': 'name: sample\ndescription: https://unknown.example/docs\n',
        'examples/cabal.project': 'packages: .\n-- https://downloads.haskell.org.attacker.example/ghc/\n'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toEqual(expect.arrayContaining([
          'Potential project-specific URL in Source.hs: https://www.haskell.org.attacker.example',
          'Potential hardcoded path in Literate.lhs: /home/alice/',
          'Potential project-specific URL in Library.cabal: https://unknown.example',
          'Potential project-specific URL in cabal.project: https://downloads.haskell.org.attacker.example'
        ]));
        expect(result.warnings).toHaveLength(4);
      }
    );
  });

  it('does not scan generated or binary files', () => {
    withModuleFixture(
      {
        'dist/generated.js': 'const output = "C:\\Users\\alice\\generated";\n',
        'build/generated.ts': 'const output = "C:\\Users\\alice\\generated";\n',
        'assets/logo.png': 'C:\\Users\\alice\\binary'
      },
      modulePath => {
        const result = validateProjectAgnostic(modulePath);

        expect(result.valid).toBe(true);
        expect(result.errors).toEqual([]);
        expect(result.warnings).toEqual([]);
      }
    );
  });
});

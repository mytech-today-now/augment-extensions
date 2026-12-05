# Contributing to Augment Extensions

Thank you for your interest in contributing! This document provides guidelines for creating and sharing extension modules.

## Ways to Contribute

1. **Create new modules** - Add domain-specific rules, coding standards, or examples
2. **Improve existing modules** - Fix typos, add examples, clarify rules
3. **Enhance CLI** - Improve the `augx` tool functionality
4. **Documentation** - Improve guides and references
5. **Bug reports** - Report issues with modules or CLI

## Creating a New Module

### 1. Choose Module Type

- **coding-standards** - Language/framework specific standards
- **domain-rules** - Domain-specific guidelines (web, API, security, etc.)
- **examples** - Code examples and patterns

### 2. Create Module Structure

```bash
augment-extensions/<type>/<name>/
├── module.json          # Required: Metadata
├── README.md            # Required: Module documentation
├── rules/               # Optional: Rule files
│   └── *.md
└── examples/            # Optional: Code examples
    └── *.*
```

### 3. Module Metadata (module.json)

```json
{
  "name": "your-module-name",
  "version": "1.0.0",
  "description": "Brief description",
  "type": "coding-standards",
  "language": "typescript",
  "author": "Your Name",
  "license": "MIT",
  "keywords": ["keyword1", "keyword2"],
  "dependencies": {},
  "files": [
    "rules/rule1.md",
    "examples/example1.ts"
  ],
  "augment": {
    "minVersion": "1.0.0",
    "characterCount": 15000,
    "priority": "high",
    "autoLoad": false
  }
}
```

### 4. Write Clear Rules

- Use Markdown format
- Include code examples
- Provide ✅ Good and ❌ Bad examples
- Be specific and actionable
- Avoid ambiguity

### 5. Calculate Character Count

```bash
# Count characters in all rule files
find augment-extensions/your-module -name "*.md" -exec wc -m {} + | tail -1
```

Update `characterCount` in `module.json`.

## Module Guidelines

### Naming Conventions

- **Module names**: lowercase-with-hyphens
- **File names**: lowercase-with-hyphens.md
- **Directory names**: lowercase-with-hyphens

### Content Guidelines

1. **Clarity**: Rules should be clear and unambiguous
2. **Examples**: Include code examples for every rule
3. **Consistency**: Follow existing module patterns
4. **Completeness**: Cover the topic thoroughly
5. **Maintainability**: Keep modules focused and modular

### Character Count Limits

- **Small modules**: < 10,000 characters
- **Medium modules**: 10,000 - 25,000 characters
- **Large modules**: 25,000 - 50,000 characters
- **Split if**: > 50,000 characters

## Versioning

Follow [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0 → 2.0.0): Breaking changes to structure or rules
- **MINOR** (1.0.0 → 1.1.0): New rules or examples added
- **PATCH** (1.0.0 → 1.0.1): Bug fixes, typos, clarifications

Each new commit delivered to `main` is processed by the existing GitHub Actions release workflow. If required checks pass, it assigns an unused patch version unless the source commit already selects a valid higher stable version. It synchronizes package metadata and generates the release changelog and README version links. Do not run `npm version`, create a release tag, or push a release commit by hand. The exact candidate is tested across the repository's supported Node.js and operating system matrix before GitHub publication.

The workflow publishes a GitHub Release with the validated package tarball, checksum, and source/version provenance. npm registry publication remains separate and manual. Read [GitHub Release Automation](docs/GITHUB_RELEASE_AUTOMATION.md) and [Versioning](VERSIONING.md) for retry behavior and release details.

## Submission Process

### 1. Fork Repository

```bash
git clone https://github.com/your-username/augment-extensions.git
cd augment-extensions
```

### 2. Create Branch

```bash
git checkout -b add-module-<name>
```

### 3. Add Module

```bash
# Create module directory
mkdir -p augment-extensions/coding-standards/your-module

# Add files
# - module.json
# - README.md
# - rules/*.md
# - examples/*
```

### 4. Validate Module

```bash
# Install CLI
cd cli
npm install
npm link

# Validate your module (comprehensive validation)
augx validate coding-standards/your-module --verbose
```

The validation checks:
- ✅ **Module structure** - Required files (module.json, README.md, rules/)
- ✅ **Module category** - Type matches directory structure
- ✅ **Semantic versioning** - Valid version format (MAJOR.MINOR.PATCH)
- ✅ **Project-agnostic content** - No hardcoded paths or project-specific URLs
- ✅ **Documentation completeness** - Required sections, code examples, actionable content
- ✅ **Character count** - Matches declared count in module.json
- ✅ **Metadata completeness** - All required fields present

### 5. Update Catalog

The catalog is automatically updated using the CLI:

```bash
# Update MODULES.md catalog
augx catalog

# Or set up automatic updates on git commit
augx catalog-hook

# Check if catalog is out of date
augx catalog --check

# Auto-update only if out of date
augx catalog --auto
```

The catalog command:
- Discovers all modules in `augment-extensions/`
- Extracts metadata from `module.json`
- Generates formatted catalog entries
- Groups modules by category
- Calculates statistics

**Git Hook**: The `augx catalog-hook` command sets up a pre-commit hook that automatically updates the catalog before each commit.

### 6. Commit and Push

```bash
git add augment-extensions/coding-standards/your-module
git add modules.md
git commit -m "Add your-module coding standards"
git push origin add-module-<name>
```

### 7. Create Pull Request

- Describe the module purpose
- List key rules included
- Mention character count
- Link to any related issues

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on improving the modules
- Help others learn and grow

## Questions?

- Open an issue for questions
- Join discussions in pull requests
- Check existing modules for examples

## License

By contributing, you agree that your contributions will be licensed under the MIT License.


---
id: code-analysis
name: Code Analysis
version: 1.0.0
category: analysis
tags: [mcp, analysis, quality, review, patterns]
tokenBudget: 2000
priority: medium
dependencies: []
cliCommand: augx-code-analysis
mcpServer: "@modelcontextprotocol/server-analysis"
replaces: ["domain-rules/mcp"]
---

# Code Analysis

## Purpose

Analyze code for patterns, anti-patterns, complexity, and quality issues using static analysis and pattern recognition.

## Usage

1. **Specify target**: File, directory, or pattern to analyze
2. **Choose analysis type**: complexity, patterns, security, quality
3. **Review results**: Get actionable insights and recommendations

**Analysis Types**:
- Complexity: Cyclomatic complexity, cognitive complexity
- Patterns: Design patterns, anti-patterns
- Security: Common vulnerabilities, security smells
- Quality: Code smells, maintainability issues

## Examples

### Example 1: Complexity Analysis

```bash
augx-code-analysis --file src/services/UserService.ts --type complexity
```

**Result**:
```
src/services/UserService.ts:
  authenticate() - Cyclomatic: 8, Cognitive: 12 (HIGH)
    - Recommendation: Extract validation logic to separate method
    - Lines: 45-78
  
  createUser() - Cyclomatic: 4, Cognitive: 5 (MEDIUM)
    - Acceptable complexity
    - Lines: 80-105
```

### Example 2: Pattern Detection

```bash
augx-code-analysis --dir src/services --type patterns
```

**Result**:
```
Design Patterns Found:
  ✓ Singleton: DatabaseConnection (src/db/connection.ts)
  ✓ Factory: UserFactory (src/factories/UserFactory.ts)
  ✓ Repository: UserRepository (src/repositories/UserRepository.ts)

Anti-Patterns Found:
  ⚠ God Object: ApplicationService (src/services/ApplicationService.ts)
    - 45 methods, 1200 lines
    - Recommendation: Split into domain-specific services
  
  ⚠ Circular Dependency: UserService ↔ OrderService
    - Recommendation: Introduce mediator or event bus
```

### Example 3: Security Analysis

```bash
augx-code-analysis --file src/api/auth.ts --type security
```

**Result**:
```
Security Issues:
  🔴 HIGH: SQL Injection Risk (line 45)
    - Direct string concatenation in query
    - Fix: Use parameterized queries
  
  🟡 MEDIUM: Weak Password Validation (line 78)
    - No complexity requirements
    - Fix: Enforce minimum 8 chars, mixed case, numbers
  
  🟢 LOW: Missing Rate Limiting (endpoint /login)
    - Recommendation: Add rate limiting middleware
```

### Example 4: Quality Analysis

```bash
augx-code-analysis --dir src --type quality --format json
```

**Result**:
```json
{
  "summary": {
    "filesAnalyzed": 45,
    "issuesFound": 23,
    "averageMaintainability": 72
  },
  "issues": [
    {
      "file": "src/utils/helpers.ts",
      "type": "code-smell",
      "severity": "medium",
      "issue": "Long Parameter List",
      "line": 12,
      "recommendation": "Use parameter object pattern"
    }
  ]
}
```

## CLI

### Command Syntax

```bash
augx-code-analysis [options]
```

### Options

- `--file <path>` - Single file to analyze
- `--dir <path>` - Directory to analyze (recursive, with vendor/generated exclusions)
- `--pattern <glob>` - File pattern (e.g., "src/**/*.ts")
- `--type <type>` - Analysis type: complexity, patterns, security, quality (default: quality)
- `--severity <level>` - Minimum severity: low, medium, high (default: low)
- `--format <format>` - Output format: text, json, markdown (default: text)
- `--fix` - Auto-fix issues where possible

### Examples

```bash
# Analyze single file
augx-code-analysis --file src/app.ts

# Analyze directory
augx-code-analysis --dir src/services --type complexity

# Security scan
augx-code-analysis --pattern "src/**/*.ts" --type security

# High severity only
augx-code-analysis --dir src --severity high

# JSON output
augx-code-analysis --dir src --format json
```

## Notes

### Bounded scope and cancellation

Directory and wildcard scans skip `node_modules`, `vendor`, `generated`, `.git`, `.augment`, `.beads`, build outputs, coverage, temporary directories, and common framework caches before descending. The command keeps at most 1,000 distinct files and 10 MiB of aggregate stat-reported file sizes. When it reaches either bound, it stops collecting files and marks the result partial; skipped inputs may contain additional findings, so do not treat a partial result as complete security coverage.

An explicitly selected `--file` or literal file path in `--pattern` can inspect a file inside an excluded directory. An explicitly selected `--dir` root can also name an excluded directory; excluded descendants are still pruned. Unreadable incidental subtrees are skipped with a partial-result warning, while an unreadable requested root is an error.

Press Ctrl+C to cancel a long traversal, or use `--file <path>` to narrow the scan. JSON progress is written to standard error and the JSON result stays on standard output.

**Features**:
- **Source Types**: Traversal collects JavaScript and TypeScript files; explicitly named files remain available for deliberate inspection
- **Bounded**: Generated and vendor trees are pruned, with documented file-count and size limits
- **Actionable**: Provides specific recommendations
- **Configurable**: Custom rules and thresholds

**Limitations**:
- Static analysis only (no runtime behavior)
- May produce false positives
- Best for well-typed codebases

**Performance**:
- Directory and wildcard analysis is capped at 1,000 files and 10 MiB of aggregate stat-reported file sizes
- These are safety bounds, not a production benchmark


Refactor and complete the Augment Extensions repository (https://github.com/mytech-today-now/augment-extensions.git) so that a first-class SQL coding-standards module exists with the same structure, quality, and integration surface as the other language modules (TypeScript, Python, C#, C++, PHP, Rust, etc.).

## Goal
Create the canonical module `coding-standards/sql` (manifest name `sql-standards`) that supplies project-agnostic SQL language guidance. The module must be fully discoverable, linkable, showable, and manageable through the existing `augx` CLI and the terminal GUI (`augx gui`), without requiring any special-case registry edits.

This is complementary to the existing `domain-rules/database` module (which already covers relational schema design, indexing, transactions, NoSQL, vector, etc.). The new SQL module focuses on the SQL language itself: dialect-aware style, query construction, security, performance idioms, and professional authoring conventions.

## Required module layout
Create exactly this structure (mirror the proven layout of coding-standards/typescript, coding-standards/python, coding-standards/csharp, etc.):

```
augment-extensions/coding-standards/sql/
├── module.json
├── metadata.json
├── VERSION
├── README.md
├── CHANGELOG.md
├── rules/
│   ├── style-and-formatting.md
│   ├── dialect-awareness.md
│   ├── query-construction.md
│   ├── schema-and-ddl.md
│   ├── security.md
│   ├── performance.md
│   ├── transactions-and-concurrency.md
│   ├── error-handling-and-observability.md
│   └── testing-and-tooling.md
└── examples/
    ├── README.md
    ├── basic-selects.sql
    ├── parameterized-queries.sql
    ├── schema-migrations.sql
    └── dialect-notes.md
```

Keep rules flat under `rules/*.md`. Do not introduce nested rule directories that the loader would ignore.

## Content requirements for the SQL module
- **Dialect awareness**: Cover the major dialects that teams actually use (PostgreSQL, MySQL/MariaDB, SQL Server / T-SQL, SQLite, and Oracle where relevant). Make recommendations conditional on the target dialect; never claim a feature is universal when it is not.
- **Style & formatting**: Consistent indentation, keyword casing policy, identifier quoting rules, line-length guidance, and comment conventions that work across tools.
- **Query construction**: SELECT / JOIN / CTE / window-function patterns, anti-patterns (SELECT *, implicit joins, etc.), set-based thinking, and when to prefer application-side logic vs. SQL.
- **Schema & DDL**: Naming conventions for tables, columns, indexes, constraints, and views; migration-friendly DDL; reversible changes.
- **Security**: Parameterized queries / prepared statements as the default, injection prevention, least-privilege patterns, secrets handling, and safe dynamic SQL when it is unavoidable.
- **Performance**: Index usage expectations, common query anti-patterns, EXPLAIN / query-plan awareness, pagination strategies, and N+1 avoidance at the SQL layer.
- **Transactions & concurrency**: Isolation levels, locking considerations, deadlock avoidance, and idempotent migration patterns.
- **Error handling & observability**: Meaningful error messages, logging of slow or failed statements, and correlation with application traces.
- **Testing & tooling**: How to unit/integration-test SQL (fixtures, transactional tests, schema assertions), and the role of linters / formatters (sqlfluff, pgFormatter, etc.) without forcing a particular tool.

All guidance must be actionable, evidence-based, and free of em-dashes. Prefer concrete “do this / avoid that” pairs and short code examples inside the rule files.

## Manifest and metadata contract
- `module.json` and `metadata.json` must be synchronized.
- Required fields: name (`sql-standards`), version (start at 1.0.0), displayName (“SQL Coding Standards”), description, type (`coding-standards`), author, license (MIT), tags (include sql, postgresql, mysql, t-sql, sqlite, query, injection, performance, etc.), files inventory, and the full `augment` block (characterCount, priority, category, language, autoLoad, etc.).
- Character count must be accurate after the content is written.
- VERSION file contains the plain version string.

## Documentation and catalog
- README.md must follow the established pattern: overview, key benefits, contents, install/link/show/validate commands, GUI usage notes, prerequisites, limitations, and relationship to `domain-rules/database`.
- CHANGELOG.md starts with a factual 1.0.0 entry.
- Update the top-level `modules.md` catalog with an entry for the new SQL module in the Coding Standards section, using the same format as the C#, C++, TypeScript, etc. entries. Include the module path, version, approximate character count, description, and usage examples (`augx link coding-standards/sql`, `augx show coding-standards/sql`, `augx gui`).

## GUI and CLI integration
- Because module discovery is filesystem- and metadata-driven, a correctly structured module under `coding-standards/sql` must automatically appear in:
  - `augx list`
  - `augx search sql` / `augx search postgresql` / etc.
  - the “Browse Coding Standards & Tools” path inside `augx gui`
  - link / unlink / show / details / assets flows
- Do not hard-code SQL into any menu registry, renderer, or provider. Confirm that the existing dynamic discovery path (gui-module-manager, module-loader, modules-catalog, etc.) surfaces the new module without code changes. If any context-refresh, file-extension hint, or validation allow-list is missing SQL-related extensions (`.sql`, etc.), add the minimal, consistent update only where an inspected contract already does the same for other languages.
- Preserve every other module’s behavior. Adding SQL must not break C#, C++, Python, TypeScript, Java, or domain-rules/database.

## Tests and verification
- Add or extend integration / contract tests in the locations already used by other language modules (cli/src/commands/__tests__/, tests/, etc.) so that discovery, metadata validation, linking, and GUI listing of `coding-standards/sql` are covered.
- Positive paths: module appears in list/search/GUI, can be linked and shown, rules load, examples are present.
- Negative / boundary paths: malformed metadata, missing declared files, non-matching searches, unlink cleanup.
- Do not weaken existing tests. Prefer isolated fixtures for any mutations.
- After implementation, the package must still pass the repository’s normal test commands and `npm pack --dry-run` (or equivalent) must include the new module files.

## Out of scope
- Do not replace or dilute `domain-rules/database`. Keep the two modules complementary.
- Do not invent a second SQL module under a different path or name.
- Do not add enforcement daemons, new package dependencies, or GUI architectural changes unless an inspected contract already requires them for every language module.
- Do not claim features that require a live database server; examples must be static and readable.

## Acceptance criteria
1. `augment-extensions/coding-standards/sql/` exists with the full file set listed above.
2. `module.json` / `metadata.json` / VERSION / README / CHANGELOG are complete and consistent.
3. Rules contain substantive, dialect-aware SQL guidance (not placeholders).
4. Examples are real, minimal, and useful.
5. `modules.md` catalogs the module.
6. `augx list`, `augx search sql`, `augx show coding-standards/sql`, and `augx gui` all surface the module correctly.
7. Existing modules and tests continue to pass; new tests cover the SQL module’s integration.
8. Character counts and file inventories are accurate.
9. No em-dashes appear in any newly written content.

Inspect the repository first, reuse the exact patterns already proven by the TypeScript, Python, C#, and C++ modules, implement the SQL module completely, update the catalog, verify GUI/CLI discovery, and leave the rest of the system untouched.
```

This is the raw text that should replace `prompt goes here.` inside the template at  
https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md  

After the template post-processes it, write the resulting refined prompt to:

`C:\GitHub\augx\augment-extensions\ai-prompts\sql.md`
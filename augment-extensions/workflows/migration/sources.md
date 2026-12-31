# Migration Workflow Sources

Official documentation checked on 2026-12-30. Vendor pages can move and behavior can change between releases. Select the version-matched documentation for the consuming project's pinned release before relying on an API, setting, permission, provider, or feature.

## Next.js

- [How to migrate from Pages to the App Router](https://nextjs.org/docs/app/guides/migrating/app-router-migration): current official migration guide covering incremental adoption and behavior areas to review. Use the documentation version matching the project's target, not this living page alone.
- [Next.js App Router documentation](https://nextjs.org/docs/app): official reference for current App Router concepts and APIs. Confirm each feature against the project's exact installed release.
- [Next.js Pages Router documentation](https://nextjs.org/docs/pages): official reference for existing Pages Router behavior and APIs.

## Claude Code

- [How Claude remembers your project](https://code.claude.com/docs/en/memory): official guidance for project instructions, rule files, and memory scopes.
- [Extend Claude Code with skills](https://code.claude.com/docs/en/skills): official skills guidance, including invocation and tool access metadata.
- [Configure permissions](https://code.claude.com/docs/en/permissions): official permission and sandbox reference.
- [Settings files and precedence](https://code.claude.com/docs/en/settings): official settings scopes and precedence.
- [MCP in Claude Code](https://code.claude.com/docs/en/mcp): official MCP server configuration and operation guidance.

## Cursor

- [MCP for coding agents](https://cursor.com/guides/coding-agent-mcp): official Cursor guide reviewed for MCP configuration and integration context. Confirm the exact editor or agent version and integration scope before using it.
- Cursor's previous rules documentation URL was not a usable source for Cursor behavior during this review. The URL redirected to a differently branded documentation site. Therefore, the examples do not treat any particular rule filename, activation behavior, command format, or permission setting as a guaranteed Cursor contract. Inspect the installed Cursor build and its current official documentation before migrating those items.

## Evidence limits

These references support the documentation review only. They do not prove that a specific project has a compatible target, that a provider or integration is enabled for its account, or that a migration has passed tests. Record the URL, relevant section, checked version, date, and observed project evidence in the consuming project's migration record.

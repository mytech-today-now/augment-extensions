# Vulnerable and Fixed Examples

Each file is a static teaching example. No example starts a service, calls a provider, contacts a live system, or executes its unsafe snippet.

## Shared structure

Every example identifies its application context and trust boundary, labels an unsafe educational snippet, explains the flaw, presents a fixed pattern, states limits, and gives a synthetic verification case with primary references. The verification cases are design-level checks for local fixtures, not attack instructions.

## Topic map

| Example | OWASP Top 10:2025 category |
|---|---|
| [SQL injection](sql-injection.md) | A05:2025 Injection |
| [OS command injection](command-injection.md) | A05:2025 Injection |
| [Broken object-level access control](broken-object-level-access.md) | A01:2025 Broken Access Control |
| [Cross-site scripting](cross-site-scripting.md) | A05:2025 Injection |

The category mapping is selective and author-created. See the [source index](../sources.md) for its basis and review date. It does not claim coverage of every OWASP Top 10 risk.

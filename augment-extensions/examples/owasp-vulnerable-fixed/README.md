# OWASP Vulnerable and Fixed Examples

Static, source-backed comparisons that show how common application security flaws cross trust boundaries and how a suitable control changes the behavior.

## Overview

This module contains four focused examples: SQL injection, OS command injection, broken object-level access control, and cross-site scripting. OWASP Top 10 terminology and category mappings were checked against the 2025 release on 2026-12-31.

The module's topic map links SQL injection, OS command injection, and cross-site scripting to A05:2025 Injection. It links broken object-level access control to A01:2025 Broken Access Control. This is a small, author-created awareness map, not an official OWASP crosswalk or coverage claim.

## Scope and safety

Every unsafe snippet is labeled as educational and must not be run or copied into production. The examples are static Markdown. They provide no vulnerable service, executable attack fixture, credentials, live target, network access, or destructive action. Verification cases use synthetic local records and describe expected behavior without executing unsafe code.

These examples illustrate specific controls. They do not cover every OWASP risk, assess a consuming application, guarantee security, or establish certification or compliance.

## Contents

- [SQL injection](examples/sql-injection.md): Bind values as data through the database API.
- [OS command injection](examples/command-injection.md): Prefer a built-in library over shell execution.
- [Broken object-level access control](examples/broken-object-level-access.md): Scope resource access to trusted authorization context.
- [Cross-site scripting](examples/cross-site-scripting.md): Place untrusted text into a DOM text node.
- [Examples index](examples/README.md): Common structure and topic map.
- [Sources](sources.md): OWASP release, review date, and primary references.

## Applying the fixes

- Bind SQL values with the database driver's parameter API. Parameters do not represent table names, columns, or sort keywords, so select those structural values from a fixed application-owned map.
- Avoid starting operating-system commands for work a language library can do. If an external program is essential, use a fixed executable, separate validated arguments, and a least-privilege process boundary. Do not build a shell command from request data.
- Authenticate separately from authorizing. Derive the principal and tenant from verified server-side authentication context, and enforce object policy at the resource boundary for reads and writes. An unpredictable identifier does not replace authorization.
- Use an output sink appropriate to the destination. `textContent` on an ordinary DOM element displays text without parsing markup. It is not a universal encoder for URLs, attributes, CSS, script, or intentionally accepted rich HTML.

## Usage

```console
augx search owasp-vulnerable-fixed
augx show examples/owasp-vulnerable-fixed
augx link examples/owasp-vulnerable-fixed
```

Use `augx gui` to search the module, inspect its metadata, browse each declared Markdown asset as text, and manage its link through the normal examples workflow.

## Installation or Setup

No runtime or package installation is needed. From a project with Augx available, link the static guidance with `augx link examples/owasp-vulnerable-fixed`. Linking does not run example code.

## Version

1.0.0

## Character Count

~20,127 characters across all module files. This self-inclusive value is synchronized with `module.json` and `metadata.json`.

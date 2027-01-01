# Sources and Topic Map

OWASP source review date: 2026-12-31.

## Scope and version

The category names below follow the released [OWASP Top 10:2025](https://top10.owasp.org/2025/) pages. This is an author-created topic map for the four examples in this module. It is not an OWASP-published crosswalk, a complete Top 10 implementation, an application assessment, or a compliance claim.

| Example | OWASP Top 10:2025 topic | Basis |
|---|---|---|
| SQL injection | A05:2025 Injection | SQL injection is an injection category described by the A05 page. |
| OS command injection | A05:2025 Injection | OS command injection sends externally influenced data to a command interpreter. |
| Broken object-level access control | A01:2025 Broken Access Control | An IDOR-style reference without an object authorization check is broken access control. |
| Cross-site scripting | A05:2025 Injection | OWASP Top 10:2025 includes XSS within Injection. |

## Primary references

- [OWASP Top 10:2025](https://top10.owasp.org/2025/): release overview and current awareness categories.
- [A01:2025 Broken Access Control](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/): category definition and prevention direction.
- [A05:2025 Injection](https://top10.owasp.org/2025/A05_2025-Injection/): injection definition, including SQL, command, and XSS examples.
- [SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html): parameterized queries and fixed allow-lists for SQL structure.
- [OS Command Injection Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html): avoid OS commands when a library can perform the operation; otherwise separate arguments and apply additional controls.
- [Insecure Direct Object Reference Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html): object authorization checks for user-controlled references.
- [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html): distinguish authentication from authorization and enforce access policy for the requested resource.
- [Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html): context-aware output handling and safe DOM text sinks.
- [JavaScript and TypeScript Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JavaScript_and_TypeScript_Security_Cheat_Sheet.html): use `textContent` and DOM construction for untrusted text rather than HTML parsing sinks.

Recheck the live OWASP sources before updating examples for a later release. The examples are educational references; their simplified snippets do not cover every framework, database, authorization policy, browser context, or deployment control.

# 05. Keep untrusted data out of executable syntax

**OWASP Top 10:** A05:2025 Injection  
**ASVS:** `v5.0.0-1.2.1`, `v5.0.0-1.2.2`, `v5.0.0-1.2.4`, `v5.0.0-1.2.5`, `v5.0.0-1.3.1`, `v5.0.0-1.3.6`, `v5.0.0-1.3.7`, `v5.0.0-1.5.2`

## Secure behavior

Keep data and instructions separate. Use parameterized database operations, structured process APIs with fixed executables and separate arguments, and context-aware output encoding. Validate input against the expected type, length, and allowed values, but do not treat validation as a substitute for safe query and output APIs.

For intentional rich HTML, use a maintained sanitizer configured for the product's required elements and attributes. For URLs, allow only expected schemes and destinations. For server-side requests, validate destination hosts and resolved addresses at connection time, and recheck redirects. Parse serialized data into expected schemas and types; avoid unsafe object deserialization.

## Applies when

This rule applies wherever user-controlled or externally sourced values reach SQL or other query languages, shell or process execution, HTML, JavaScript, templates, URLs, file paths, interpreters, or deserializers.

## Unsafe behavior

- Building a query or command by concatenating untrusted strings.
- Rendering user data as raw HTML or disabling template auto-escaping without a trusted sanitizer.
- Fetching arbitrary URLs supplied by a user, including after redirects or DNS changes.
- Evaluating templates, expressions, or serialized object types chosen by untrusted input.
- Relying on a blacklist of suspicious characters as the primary injection defense.

## Verify

Trace untrusted values from entry to execution or output. Confirm parameter binding and argument separation in the actual API call. Test quotes, delimiters, markup, alternate encodings, unexpected schemes, redirects, internal addresses, and malformed serialized data. Verify output is encoded for its final context and that rejected input cannot trigger side effects.

See [secure boundary examples](../examples/secure-boundary-patterns.md) for short JavaScript, TypeScript, and Python patterns.

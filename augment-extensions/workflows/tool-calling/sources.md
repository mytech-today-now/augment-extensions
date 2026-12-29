# Sources and Review Date

This module gives provider-neutral design guidance. It does not specify a model provider's tool schema, argument-generation guarantees, call limits, parallelism, cancellation semantics, or response format. For a provider adapter, consult the official documentation for the exact API and version in use, record the version and review date in the consuming project, and validate behavior at its adapter boundary.

The following primary OWASP references informed the general security guidance. Accessed 2026-12-28.

| Source | Applied guidance |
|---|---|
| [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Application-side authorization, least privilege, and deny-by-default decisions. |
| [OWASP OS Command Injection Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) | Avoid shell construction from untrusted values; prefer specific APIs and constrained process invocation. |
| [OWASP Path Traversal Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Path_Traversal_Prevention_Cheat_Sheet.html) | Treat path inputs as untrusted and enforce resolved-path containment at the filesystem boundary. |
| [OWASP Server-Side Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) | Restrict destinations and redirects at application and network boundaries for tools that fetch URLs. |
| [OWASP Deserialization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html) | Avoid unsafe native object deserialization of untrusted values and bound data parsing. |
| [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) | Correlate useful events, minimize sensitive fields, and safely encode untrusted log data. |
| [OWASP LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) | Treat retrieved or tool-produced content as untrusted and enforce capabilities outside model instructions. |

These references are starting points, not a complete threat model. Apply current platform, language, service, organizational policy, and provider documentation for the actual integration.

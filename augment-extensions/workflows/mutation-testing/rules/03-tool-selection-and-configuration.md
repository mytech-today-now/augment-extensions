# 03. Choose and Configure a Suitable Tool

Choose an existing mutation-testing tool that supports the consuming project's language, runtime, test framework, build process, and policies. Confirm its maintenance state, compatibility, security and licensing requirements, and the meaning of its output in the documentation for the selected version. Do not assume one tool or operator set works for every project.

Before the run, record:

- Tool name and version, plus the documentation version or location consulted.
- Configuration and mutation operators or families enabled.
- Source and test scope, inclusion patterns, exclusions, and their reasons.
- The exact project-approved test invocation and relevant setup.
- Timeout, concurrency, retry, and resource-budget settings that affect outcomes.
- Any tool behavior that changes outcome classification or score calculation.

Include code that is relevant and supported. Exclude generated, vendored, unsupported, or out-of-scope files only with an explicit reason. Keep excluded paths and their impact visible. Do not select operators or exclusions merely to raise a score or reduce review effort.

When the tool's documentation is unclear about categories, equivalent mutants, timeouts, or the score denominator, resolve that uncertainty before using the score as evidence. If it remains unresolved, report the raw output and limitation without inventing semantics.

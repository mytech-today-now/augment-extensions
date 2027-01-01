# Design

## Context

The module tree and terminal manager discover modules from `module.json`. The generic manager exposes declared static assets, while the generated catalog and package verifier inspect the same module inventory. The existing terminal-manager specification already covers search, details, static browsing, and reversible links. Adjacent OWASP implementation and ASVS review modules have different purposes, so this module should remain a compact examples collection.

## Goals / Non-Goals

**Goals:**

- Show four distinct trust-boundary failures with a genuinely safer pattern and a safe synthetic verification case.
- Pin terminology to the OWASP Top 10:2025 release reviewed on 2026-12-31 and link directly to relevant primary sources.
- Prove source and installed-package discoverability, asset browsing, and link lifecycle using existing generic Augx behavior.

**Non-Goals:**

- Build a deliberately vulnerable service, security scanner, runtime library, exploit harness, or compliance checklist.
- Claim coverage of the full OWASP Top 10 or guarantee that consuming applications are secure.
- Add OWASP-specific GUI discovery or browse code.

## Decisions

### Keep examples static Markdown

Each file uses the same sections for context and trust boundary, unsafe educational snippet, explanation, fixed snippet, limits, synthetic verification, and primary references. No snippet is executed by a service or test. This gives readers comparable examples without introducing network, credential, filesystem, or shell behavior.

Alternative considered: a runnable lab would make the vulnerable behavior more interactive, but it would create a deployable unsafe target and increase execution risk beyond this focused reference module.

### Use distinct mitigations that match each boundary

The SQL example binds values through the database API and explains that dynamic identifiers still need a fixed application-owned allow-list. The command example replaces shell execution with a built-in digest operation over an approved synthetic report mapping. The object-access example scopes a parameterized read to tenant and owner identities from trusted authentication context. The XSS example renders untrusted text through a DOM text sink and states that other HTML, attribute, URL, CSS, and script contexts need their own controls.

Alternative considered: a single generic sanitization rule would hide the different parser and authorization boundaries and would not be a valid substitute for parameterization, resource authorization, or context-aware output handling.

### Keep OWASP mapping narrow and dated

The source index maps SQL injection, OS command injection, and XSS to A05:2025 Injection, and broken object-level access control to A01:2025 Broken Access Control. The module labels this as its own topic map, records the review date, and disclaims exhaustive Top 10 coverage and compliance claims. Focused tests assert the named category mappings and required references without fetching the network.

Alternative considered: claiming general Top 10 or ASVS coverage would imply a broader control map than four examples can support.

### Extend tests and the package verifier, not production GUI code

The focused integration test checks manifest and metadata parity, complete file inventory, count, local Markdown links, source mapping, static content boundaries, CLI list/search/show/validate, and generic GUI asset browsing and link lifecycle in a disposable project. The installed-package verifier checks the canonical module and declared assets through the packaged manager. The test does not run vulnerable snippets because all examples are static documentation.

Alternative considered: a new GUI branch would duplicate existing manifest-driven discovery and asset handling without adding user-visible behavior.

## Risks / Trade-offs

- Snippets omit application-specific framework and policy details. The module states assumptions and limits beside each fixed example and in the README.
- OWASP terminology and releases can change. The review date, primary links, and focused category checks make the baseline visible for later refresh.
- Static verification proves documentation and manager behavior, not the security of a consuming application. The README makes that boundary explicit.
- The repository already contains unrelated uncommitted module and catalog work. Shared files are updated additively, and the prompt artifact remains out of scope.

## Migration Plan

There is no runtime or data migration. Consumers opt in through the ordinary `augx link examples/owasp-vulnerable-fixed` flow. To withdraw the module, unlink it through Augx and remove only its module files, catalog entries, focused verifier coverage, and tracking records in a reviewed change.

## Open Questions

None. The module category, four example boundaries, source baseline, and generic integration path have been inspected and selected.

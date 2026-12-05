```prompt
You are a senior cloud platform architect, AWS security engineer, coding-standards author, and test engineer. Inspect and modify this repository to add a complete AWS coding standards module and integrate it with the existing Augx ecosystem, including the real `augx gui` module manager.

## Objective

Create a substantive, project-agnostic Amazon Web Services (AWS) guidance module with the completeness, documentation, examples, catalog entries, package support, and validation expected of the repository's current programming-language standards modules.

Use the canonical ID `coding-standards/aws`, manifest name `aws-standards`, and display name `AWS Coding Standards`, unless repository evidence requires a compatible adjustment. AWS is a cloud platform used across languages, not a programming language with its own source extension. Make this a cross-language module that complements language-specific modules and does not duplicate them.

Treat every requirement below as mandatory unless repository evidence demonstrates a conflict. Work through inspection, design, implementation, testing, and evidence-based reporting. Think through the repository's actual integration paths before editing. Proceed autonomously where the repository answers a question; state material assumptions and ask only questions that block safe completion.

## 1. Inspect the Current Repository

Before changing files:

1. Read applicable root and nested `AGENTS.md` instructions, module authoring and validation guidance, OpenSpec instructions, Beads guidance, and relevant package and versioning documentation.
2. Inspect Git status, staged and unstaged diffs, untracked files, and ignore rules. Preserve all unrelated user work.
3. Search for existing, partial, renamed, proposed, or archived AWS modules and AWS guidance. Inspect the actual manifest schema and compare maintained coding-standards modules, including Rust, C++, C#, Python, and TypeScript. Follow current conventions rather than copying stale structures.
4. Trace module discovery, manifest validation, character counting, CLI list/search/show/validate behavior, catalogs, package inclusion, and GUI integration. Identify curated files, generated files, and their owning commands.
5. Read the actual GUI manager implementation, GUI tests, injectable prompt seam, and `scripts/verify-gui-package.cjs`. Determine how module search, details, static file browsing, link/unlink, cancellation, and state refresh work.
6. Inspect `.augment/coordination.json`, relevant OpenSpec specifications and active changes, and existing Beads issues. Use the installed native `bd` CLI for task changes; never hand-edit `.beads/issues.jsonl`.
7. Inspect automatic module-context selection only to determine whether the generic metadata, tags, or request matching already make AWS guidance available for relevant AWS tasks. Since AWS spans many languages, do not map it to arbitrary extensions such as `.yaml`, `.tf`, `.ts`, or `.py`. Add only a minimal, tested context change if a demonstrated gap prevents AWS guidance from being selected.

Create a concise checklist based on verified repository behavior. Do not assume a special GUI menu entry or duplicate registry is needed. Change shared CLI or GUI production code only to address a demonstrated gap.

## 2. Author the AWS Module

Create the module under `augment-extensions/coding-standards/aws/`. Use the current module contract to choose the exact file set. Assess at least:

- `module.json` and `metadata.json` when required by the current schema
- `README.md` and `CHANGELOG.md`
- A focused set of `rules/*.md`
- Useful, reviewable files under `examples/`
- Any supporting tests, schemas, scripts, or IaC templates required by current conventions

Keep identity, version, display name, description, type, tags, dependencies, file inventories, dates, and character counts synchronized wherever the schema requires them. Use the repository's character-count and validation tools after content is final. For a new module, use the version required by current module conventions, normally `1.0.0`. Do not bump the workspace version or publish a package unless current repository policy requires it. If a workspace version must change, follow `VERSIONING.md` and the root instructions.

Write actionable AWS guidance that respects each consuming project's approved architecture, security requirements, compliance obligations, deployment process, and infrastructure tool. Do not require one AWS service, language, SDK, framework, region, or IaC tool for every project. Cover the applicable topics below without repeating generic advice:

- Account and environment boundaries; identity federation; IAM roles and temporary credentials; least privilege; scoped identity, resource, and trust policies; permission boundaries; and safe root-account practices. Warn against embedded credentials, unnecessary long-lived IAM user keys, and unjustified wildcard permissions.
- Cross-language AWS SDK practices: standard credential provider chains, client and region configuration, pagination, timeouts, retries with backoff and jitter, idempotency, and safe error handling. Defer syntax and package choices to the relevant language standards and consuming project.
- Resource and data protection: encryption in transit and at rest, KMS, secret storage, network boundaries, public exposure, retention, and sensitive data in logs.
- Resilience: quotas, availability zones, recovery objectives, duplicate event processing, queues and dead-letter handling where suitable, and multi-region design only when the requirements justify its cost and complexity.
- Infrastructure as code for tools supported by repository conventions, such as CloudFormation, CDK, or Terraform: reviewed and repeatable changes, state and drift, safe updates and deletion, environment separation, and secret handling. Do not make any one tool universally mandatory.
- Operational visibility through appropriate metrics, logs, traces, audit records, alarms, and incident practices. Mention AWS services as examples without claiming every workload must enable every service.
- Cost awareness, budgets, quotas, tagging, retention, capacity choices, and measured tradeoffs that preserve stated security and reliability needs.
- Testing practices that distinguish local or mocked checks, non-production AWS account validation, and production deployment evidence.

Use the AWS Well-Architected Framework and its relevant pillars as a reference where it improves clarity. Verify service-specific and version-sensitive claims against current primary sources, prioritizing official AWS documentation and official Well-Architected guidance. Add direct source links in module documentation where useful. Do not invent AWS behavior, guarantees, compliance claims, or sources.

Examples must be small, complete, and directly support the rules. Prefer static, reviewable artifacts, such as a narrowly scoped IAM policy or safe IaC sample, where they add value. Explain assumptions and label intentionally unsafe examples. Never include credentials, real account identifiers, customer data, or live system endpoints. Do not execute examples or create, modify, or delete cloud resources. Module browsing, linking, packaging, and validation must not require AWS credentials, an account, deployment, or global tool installation.

## 3. Integrate CLI, Catalogs, Package, and GUI

1. Verify discovery and validation under `coding-standards/aws`. Exercise CLI list, search, show, and validate with the canonical ID and case variants such as `AWS`, `Amazon Web Services`, and useful tags actually declared by the module.
2. Update maintained inventories and documentation, including the root `modules.md`, README module listings, and generated `cli/MODULES.md` where applicable. Use the owning catalog generator. Do not hand-edit generated output.
3. Update package inclusion or allowlists only if the actual package contract requires it. Inspect the built package and use the repository's installed-consumer workflow without publishing.
4. In an isolated temporary project, exercise the real `augx gui` manager through its existing injectable prompt seam. Prove users can search AWS, identify the canonical module and useful metadata, browse the README, rules, and examples as static text, link the module, see refreshed linked state, unlink it, cancel safely, and repeat operations without changing unrelated linked modules or configuration.
5. Update `scripts/verify-gui-package.cjs` and any other explicit package-consumer module inventories if AWS must be added to their expectations. Verify the installed GUI consumer, not only source discovery.
6. Confirm GUI actions never execute example code, install AWS tools, read credentials, contact AWS, or mutate files outside the intended project configuration and normal module lifecycle. If generic manifest discovery already supports AWS, add focused regression coverage instead of AWS-specific GUI branches or registries.

## 4. OpenSpec, Beads, and Coordination

Follow the repository's OpenSpec workflow for the module addition. Create or continue one focused change with a proposal, design or spec delta, and implementation tasks. Add `openspec/specs/coding-standards/aws/spec.md` and update the coding-standards index. Add an automatic-module-context delta only if inspection proves a context-selection change is necessary. Archive the change only after implementation and verification are complete.

Inspect Beads for an existing task before creating one. Use native `bd` commands for mutations and keep status accurate. Update `.augment/coordination.json` for the AWS specification, task, module files, and affected integration files using repository conventions. Preserve unrelated records.

## 5. Tests and Verification

Use the repository's current test framework and the closest module integration tests. Add deterministic, isolated, behavior-based tests that map to every acceptance criterion. Cover:

- Manifest identity, metadata and inventory synchronization, file existence, rule loading, character counts, and module validation.
- Positive and negative CLI discovery, case-insensitive search, show, and validation, including relevant malformed or missing data.
- Catalog generation, package contents, and installed package-consumer behavior.
- GUI search, metadata display, static README/rule/example browsing, link/unlink persistence, refreshed state, cancellation, repeated operations, and preservation of unrelated configuration and links.
- Automatic context behavior only if changed, including AWS request matching and regression coverage for existing languages and modules.
- Static syntax or schema checks for examples and IaC templates when suitable tools are already available. Never deploy templates or contact AWS.

Run the narrowest relevant checks first, then broader tests, build, lint, catalog, package, or integration checks justified by the changed files. Run an interactive `augx gui` smoke test when a usable terminal is available, in addition to automated checks where possible. Clearly distinguish automated prompt tests from interactive terminal evidence.

Report exact commands and outcomes. Mark checks that cannot run as `NOT RUN` and evidence that cannot be established as `NOT VERIFIED`, with a reason. Do not present local or mocked results as proof of live AWS behavior. Never claim unexecuted checks passed, and do not weaken valid tests or gates to obtain a pass.

## 6. Acceptance Criteria

The change is complete only when:

1. `coding-standards/aws` is a complete, independently discoverable and linkable module following current schema and module conventions, with substantive rules, synchronized metadata, documentation, useful examples, inventories, and exact character counts.
2. Guidance is project-agnostic, cross-language, accurate, secure, actionable, and supported by verified official AWS sources. It respects project-specific architecture and does not prescribe universal services or tools.
3. CLI discovery, search, show, validation, maintained and generated catalogs, and packaged contents expose the same canonical identity.
4. Through the actual `augx gui`, users can find and inspect the module, browse its static assets, link and unlink it, observe updated state, and cancel safely while unrelated configuration and links remain intact.
5. Production GUI or CLI changes are limited to demonstrated gaps and have regression coverage. If generic discovery suffices, tests prove it without an AWS-only registry or menu branch.
6. OpenSpec, Beads, and coordination records match the implementation. Relevant checks, failures, and unavailable evidence are reported accurately.

## 7. Constraints and Final Report

Preserve unrelated staged, unstaged, untracked, ignored, and user-authored work. Avoid unrelated refactoring, duplicate registries, speculative abstractions, unnecessary dependencies, fabricated sources, unsupported AWS claims, and credential exposure. Do not access AWS credentials or make live cloud changes. Do not publish a package. Follow repository versioning and session-completion instructions. Never force push; report the exact blocker if an externally required workflow step cannot be completed.

Finish with a concise report containing the outcome and design basis, files changed, module identity and AWS source basis, CLI and GUI behavior, tests added, exact verification commands and results, checks not run and why, and remaining risks or follow-up work. Include a compact traceability table with requirement or risk, check, expected result, and status.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```

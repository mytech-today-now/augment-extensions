# Design

## Context

See [proposal.md](proposal.md) for motivation. Module discovery and browsing already use `module.json`, `files`, and `guiAssets`; search reads the canonical ID, display name, description, and tags. The existing agent-engineering and decision-layer modules are independent optional workflows. The module loader validates `dependencies`, while unlink checks prevent removing a module that another linked module declares as a dependency; it does not install declared dependencies automatically.

## Goals / Non-Goals

**Goals:**

- Make the pipeline usable as static guidance with explicit stages, artifact contracts, typed decision evidence, and sample outcomes.
- Reuse agent and decision patterns by reference while keeping the new module self-contained.
- Verify schemas, examples, internal links, manifest inventory, GUI assets, and character count deterministically.
- Demonstrate generic source and installed-package discovery, static browsing, and reversible link lifecycle.

**Non-Goals:**

- Add an orchestration engine, provider adapter, model calls, content storage service, or automatic publication.
- Change shared CLI or GUI behavior when existing manifest-driven flows satisfy the contract.
- Require either companion module to be installed or declare a manifest dependency on it.

## Decisions

1. **Keep the workflow static and stage-oriented.** Organize guidance by intake, evidence, planning and drafting, independent review, bounded revision, and approval. Each handoff carries a typed status, owner, artifact references, acceptance evidence, and failure route. This makes the workflow reviewable without prescribing a hosted graph runtime. A new runtime was rejected because the user asked for reusable guidance and offline checks, not provider execution.

2. **Store provenance separately from source payloads.** Evidence records identify sources, locators, claim links, trust and privacy classifications, and verification status. They do not duplicate private source documents or hidden reasoning into durable state. Claims without adequate support remain uncertain or require review. This reduces unnecessary retention while preserving traceability.

3. **Keep agent and decision integrations optional.** The manifest declares an empty dependency list because both companion modules are optional, and the loader's dependency field participates in unlink protection rather than automatic installation. Rules describe how scoped roles, contracts, graph dependencies, bounded loops, and durable recovery can be composed from agent-engineering. They describe typed judgments as recommendations governed by deterministic policy and explicit human gates, with fallback when decision-layer is unavailable. Reimplementing either runtime was rejected.

4. **Use local JSON Schemas, templates, and synthetic examples.** Keep schemas and examples within the module and use the repository's installed Ajv dependency for validation. Add no dependency or external fixture. The validator also checks manifest/category structure, exact file inventory, declared GUI assets, internal Markdown links, JSON examples, and the canonical character count helper. It remains an explicit local validation command and is never invoked by module discovery or GUI browsing.

5. **Use existing module discovery and lifecycle unchanged.** Declare static assets in `guiAssets`, add module-specific source tests, and extend installed-package verification for metadata, search, browsing, CLI and GUI link/unlink. Add no module-specific GUI registry or special handling. A generic GUI code change is out of scope unless a focused check shows an actual gap.

6. **Keep human approval bound to content identity.** The final handoff includes the reviewed artifact digest or stable artifact reference, evidence and check results, unresolved risks, and approval status. A material content or evidence change clears the approval state. Separate authorization is required for any publication or messaging action.

## Risks / Trade-offs

- **Static guidance cannot enforce a consumer's runtime policy.** The module states which controls a consuming implementation must own and avoids claiming that schemas enforce authorization.
- **Evidence links can become stale or be inaccessible.** Handoffs record provenance and verification status, and require unresolved access or freshness issues to be escalated.
- **Schema validity does not establish factual accuracy, privacy safety, or instruction safety.** Independent review and human approval remain explicit gates.
- **The validator depends on the repository's built CLI helper and existing Ajv dependency.** Document that prerequisite; the workflow content itself remains usable without running the validator or installing companion modules.
- **Packaged CLI checks simulate terminal selections.** They prove deterministic installed-consumer behavior, not a manual interactive terminal session.

## Migration Plan

No data migration or runtime deployment is required. Add the module, update maintained and generated catalogs, run focused and packaged checks, and archive the completed OpenSpec change through the configured CLI. If verification finds a defect, revise the module and regenerate its manifest count and CLI catalog before closeout.

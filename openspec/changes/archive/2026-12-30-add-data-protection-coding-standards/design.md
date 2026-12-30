# Design

## Context

See `proposal.md` for the motivation and capability boundaries. Augx discovers modules by recursively scanning manifests. The current GUI filters valid metadata, derives category choices from discovered modules, exposes contained declared assets as static text, and delegates linking to existing lifecycle services. `package.json` includes the complete `augment-extensions/` tree. Comparable static modules keep a full `files` inventory, declare browseable Markdown in `guiAssets`, and verify behavior in source tests and `scripts/verify-gui-package.cjs`.

## Goals / Non-Goals

**Goals:**

- Provide actionable cross-language guidance for the seven data protection topics in the capability spec.
- Keep data labels and controls subject to each consuming project's policies and architecture.
- Make every user-facing document searchable and browseable through the existing generic manager.
- Verify the complete source and installed package inventories, module identity, search separation, and reversible GUI lifecycle.

**Non-Goals:**

- Enforcing encryption, retention, sanitization, logging, or classification in application code.
- Introducing provider configuration, runtime APIs, dependencies, key services, or compliance claims.
- Replacing language, cloud, platform, privacy, or incident response guidance.

## Decisions

### Keep the module static and cross-language

Use Markdown rules and language-neutral synthetic review examples. Avoid executable examples because there is no single implementation language, storage provider, or key service that applies to all consumers. Link readers to primary standards and current project-specific documentation for implementation choices.

### Let the manifest drive CLI and GUI behavior

Declare the full module inventory in `module.json.files` and the intended static reading experience in `module.json.guiAssets`. Keep the manifest out of browseable assets. Do not add a registry or category branch. Add focused source integration coverage and installed-consumer assertions. Change production GUI code only if these tests demonstrate a gap in the generic path.

### Keep repository catalogs and tracking aligned

Add the new module to the maintained module catalog and README catalog, regenerate `cli/MODULES.md` with the built Augx catalog command, and record the capability, affected files, and Beads task in coordination data. Sync the OpenSpec delta after implementation and archive only this completed change.

### Make security claims evidence-bounded

Use current primary references for TLS recommendations, service identity, key management, and media sanitization, plus the OWASP logging guidance. State what reviewers must inspect for each control. Treat provider encryption, tokenization, logical deletion, and key destruction as claims requiring boundary-specific evidence.

## Risks / Trade-offs

- Static guidance cannot make a consumer system secure by itself. State clearly that a linked module does not configure or enforce controls.
- Storage, transport, retention, and provider behavior vary. Direct readers to verify the consuming project's actual configuration and current vendor documentation.
- Self-inclusive character counts can drift when metadata changes. Recalculate after all module files and README content are final, then validate through Augx.

## Migration Plan

No consumer migration or root package version change is required. Rollback consists of removing this module and its catalog, test, specification, and coordination entries; no production GUI change is expected.

## Open Questions

None. The consuming project's classification labels and control baselines remain local decisions and are intentionally not defined by this module.

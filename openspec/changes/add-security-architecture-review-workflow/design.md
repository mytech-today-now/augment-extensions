# Design

## Context

See [proposal.md](proposal.md) for motivation and [the capability spec](specs/workflows/security-architecture-review/spec.md) for observable requirements. Augx discovers modules from repository manifests. The current GUI reads declared static assets through generic module behavior, and `calculateModuleCharacterCount` is the canonical module count. The CLI catalog is generated from discovery; the root README and `modules.md` are maintained indexes. The package verifier already exercises installed-consumer discovery and GUI behavior for workflow modules.

## Goals / Non-Goals

**Goals:**

- Add a navigable, project-agnostic workflow with distinct stages for scope, architecture mapping, principle review, findings, and follow-up.
- Keep examples synthetic and outcomes bounded by examined evidence and local decisions.
- Use manifest-driven discovery, GUI assets, linking, and unlinking.
- Validate source and packaged-consumer behavior without introducing a production GUI branch.

**Non-Goals:**

- Performing an architecture review, security test, or compliance assessment.
- Selecting a required risk model, technology, policy, approver, or review schedule.
- Changing GUI implementation, CLI behavior, consumer security configuration, or module lifecycle behavior.

## Decisions

### Separate architecture review from adjacent security workflows

Create `workflows/security-architecture-review` with its own scope and review record. Cross-link threat modeling for threat enumeration, access-control review for detailed authorization lifecycle assessment, security review for code and dependency changes, and vulnerability management for finding remediation and closure. Do not copy those workflows into this module.

### Organize guidance around a reviewer's path

Provide an index and focused rules for scope and evidence, architecture context, least privilege, defense in depth, zero trust, findings and decisions, and safe follow-up. Include one fictional architecture review and an adaptable record template. Keep unknowns and unverified claims visible in the example.

### Use only existing module and GUI contracts

Declare every shipped file in `files`, every intended Markdown document in `guiAssets`, and exclude `module.json` from browsing. Rely on canonical recursive discovery and safe asset resolution. Add module-specific assertions to the established CLI integration and package verification patterns, without changing generic GUI production code.

### Keep catalog updates scoped and generated output reproducible

Use `generateModulesCatalog()` as the authority for `cli/MODULES.md`. Add the canonical entry to the maintained root inventory and curated `modules.md` without regenerating unrelated user edits. Check all category and total counts against the current manifest inventory before updating nearby count text.

### Cite checked primary references as context

Use the NIST publications verified for this change: SP 800-160 Vol. 1 Rev. 1 for systems security engineering, SP 800-207 for zero trust architecture, and SP 800-53 Rev. 5 with the 5.2.0 release note for control concepts such as least privilege. Explain that these references inform adaptable review questions and are not a certification checklist or a substitute for local policy.

## Risks / Trade-offs

- **Readers may mistake guidance for an assurance result** -> State the limits in the README, rules, template, and example; describe outcomes as scoped decisions supported by reviewed evidence.
- **The module may duplicate adjacent guidance** -> Keep clear handoff boundaries and link to the existing workflows instead of reproducing their detailed practices.
- **A generic catalog regeneration could include unrelated dirty modules** -> Inspect generated output first and update only the intended catalog artifact while preserving the existing working-tree changes.
- **A checked source may later change** -> Identify publication versions and tell consumers to confirm their applicable local requirements and current source editions.

## Migration Plan

No migration is required. A consumer may discover and link the new optional module using existing Augx commands. Removing it uses the existing unlink path.

## Open Questions

None. The requested scope and current module contracts provide enough information to implement the change.

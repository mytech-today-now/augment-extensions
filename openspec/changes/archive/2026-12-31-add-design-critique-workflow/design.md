# Design

## Context

See `proposal.md` for the motivation and `specs/workflows/design-critique/spec.md` for the behavior contract. Existing workflow manifests declare module files and GUI assets. CLI discovery, search, details, validation, browsing, linking, and unlinking are manifest-driven. Catalog generation is available for `cli/MODULES.md`; curated README and `modules.md` entries are maintained separately.

## Goals / Non-Goals

**Goals:**

- Add concise, practical static guidance for an end-to-end facilitated critique.
- Demonstrate evidence labeling, proportionate findings, transparent decisions, and revision follow-up with an explicitly synthetic example.
- Prove generic CLI and GUI behavior in source and installed-package checks.

**Non-Goals:**

- Run sessions, inspect artifacts, collect research, or score design quality.
- Add module-specific GUI behavior, new dependencies, or changes to neighboring workflow modules.

## Decisions

1. **Use the existing workflow manifest contract.** Declare every module file and every readable Markdown asset in `module.json`. This keeps discovery and static GUI browsing on the existing generic path. A separate registry or GUI branch would duplicate manifest data without adding a required capability.
2. **Organize guidance by session stage.** Use an index and focused rules for purpose and scope, preparation, facilitation, actionable findings, and synthesis and follow-up. Provide a reusable record and one consistent synthetic example so teams can use the process without a universal meeting format.
3. **Keep authority and evidence local.** The module names fields and facilitation techniques but accepts project-defined roles, policies, design sources, priority conventions, and tools. Its example illustrates a process and does not claim user research or validation.
4. **Integrate through maintained project surfaces.** Add focused source and packaged-consumer checks, generate `cli/MODULES.md` with the existing catalog command, and update curated counts and entries without replacing existing dirty content.

Alternatives considered: a CLI subcommand or dedicated critique GUI would imply runtime behavior that the requested static workflow does not provide. A discipline-specific review checklist would overlap with existing UI, visual, accessibility, component, design-system, interaction, responsive, and information-architecture modules.

## Risks / Trade-offs

- **Risk:** Participants treat suggestions or plausible impacts as verified facts. **Mitigation:** The rules and record separate observation, interpretation, evidence, uncertainty, and decision.
- **Risk:** A process template is mistaken for a mandatory meeting format. **Mitigation:** State that the sequence adapts to artifact, time, group, and access needs.
- **Risk:** A synthetic example is cited as product evidence. **Mitigation:** Label every example name, artifact, evidence item, and outcome as synthetic and state the module limitations.

## Migration Plan

No migration is required. Adding the manifest makes the module discoverable through existing behavior. Removing the module files and its catalog entries reverses the change.

## Open Questions

None.

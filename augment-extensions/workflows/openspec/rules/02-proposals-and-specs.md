# Proposals and Delta Specifications

Use the consuming repository's OpenSpec configuration and instructions as the format authority. In this repository, the default `spec-driven` schema uses proposal, capability delta, design, and task artifacts. Another project may configure a different schema.

## Proposal content

A proposal should make these points reviewable before implementation:

- **Problem:** Who encounters what problem, and what evidence supports it?
- **Outcome:** What observable behavior or quality should improve?
- **Scope:** What is included, what is excluded, and which existing behavior must remain compatible?
- **Constraints:** Which platforms, contracts, privacy boundaries, dependencies, or repository rules apply?
- **Acceptance criteria:** What observable result will demonstrate completion? Use conditions that can be checked, not aspirations such as "works well."
- **Capabilities:** Which behavior is new, and which existing requirement changes? Reuse the exact existing specification path when modifying a capability.

Use the sections requested by the active schema. In this repository, the default proposal has `Why`, `What Changes`, `Capabilities`, and `Impact` sections. Acceptance criteria may be stated under `What Changes` or a clear additional section if the configured validator permits it.

## Capability delta layout

Place a change delta under `openspec/changes/<change-name>/specs/<capability-path>/spec.md`. The canonical source specification is under `openspec/specs/<capability-path>/spec.md`. Follow the actual configured project layout when it differs.

For a new capability, use a short `## Purpose` before `## ADDED Requirements`. For each requirement:

- Use a descriptive `### Requirement:` heading and normative `SHALL` or `MUST` language.
- Keep the statement observable and focused on one behavior.
- Add at least one `#### Scenario:` with a concrete `GIVEN` or `WHEN` trigger and an observable `THEN` result.
- Cover relevant alternative and boundary paths with additional scenarios.

Choose the delta operation by behavior:

- **ADDED:** Use for a requirement that does not exist in the source specification.
- **MODIFIED:** Copy the full existing requirement, including all scenarios, and update it to describe the complete new behavior. Do not paste only the changed sentence.
- **REMOVED:** State why the requirement is removed and how existing users or data migrate.
- **RENAMED:** Use the repository's documented rename syntax, including the original and new requirement names.

Do not rewrite unaffected source requirements into the delta. Do not add a delta just to satisfy validation. If there is no behavior change, use a skip-spec mechanism only when the active schema explicitly supports it.

The structure below is a small format illustration. Replace the requirement with behavior from the accepted change:

```markdown
## ADDED Requirements

### Requirement: A user can save a preference

The system SHALL persist the user's preference for the current workspace.

#### Scenario: Preference is saved
- **GIVEN** the user changes the workspace preference
- **WHEN** the preference is saved and loaded again
- **THEN** the saved value is returned for that workspace
```

## Design decisions

Use a design artifact when the configured workflow requests one or when cross-cutting structure, security, migration, or unresolved implementation trade-offs need agreement. Keep it focused on decisions, alternatives, risks, and migration. Do not repeat the proposal or turn the design into line-by-line tasks.

## Validation before implementation

When the CLI is available, inspect `openspec status --change <change-name>` and request instructions for the artifact reported as ready. Validate the change under the repository's required strictness before implementation. A syntactically valid artifact is not evidence that its requirements are complete or that users approved it.

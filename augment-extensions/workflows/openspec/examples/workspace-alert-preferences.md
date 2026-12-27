# Worked Example: Workspace Alert Preferences

This fictional example follows one change through the full lifecycle. It does not define a real product API or test command. The completed checkboxes and results illustrate how evidence is recorded; do not copy them without running the corresponding checks in a real project.

## 1. Proposal

# Proposal

## Why

Workspace owners need to pause alert digests for one workspace without changing alert delivery for their other workspaces.

## What Changes

- Add a saved email-alert preference to each workspace.
- Default new and existing workspaces to enabled so current delivery behavior is preserved.
- Skip digest enqueueing only for a workspace whose preference is disabled.
- Keep unrelated notification channels outside this change.

## Acceptance Criteria

- A workspace can save and reload its own enabled or disabled preference.
- Existing workspaces remain enabled after the change is applied.
- A disabled workspace does not enqueue a new email digest, while an enabled sibling workspace still does.
- Re-enabling a workspace allows later digests to be enqueued again.

## Capabilities

### New Capabilities

- `workspace-alert-preferences`: Per-workspace email digest preference and enqueue behavior.

### Modified Capabilities

None. No prior workspace notification requirement changes in this example.

## Impact

Workspace preference persistence, settings interaction, and the digest enqueue boundary change. Existing global notification settings and other channels remain out of scope. No external email provider behavior is changed by this specification.

## 2. Delta specification

# Spec Delta

## Purpose

Store email digest preference per workspace and respect that preference when deciding whether a digest is queued.

## ADDED Requirements

### Requirement: Each workspace has an email digest preference

The system SHALL store an enabled or disabled email digest preference independently for each workspace. New and existing workspaces SHALL default to enabled.

#### Scenario: Existing workspace keeps current behavior
- **GIVEN** a workspace existed before the preference was introduced
- **WHEN** the updated system reads its preference without a saved value
- **THEN** the workspace is treated as enabled

#### Scenario: Preference persists for one workspace
- **GIVEN** a user can manage two workspaces
- **WHEN** the user disables email digests for one workspace and reloads its settings
- **THEN** that workspace remains disabled
- **AND** the sibling workspace retains its own preference

### Requirement: Digest enqueueing respects workspace preference

The system SHALL enqueue an email digest only when its workspace preference is enabled.

#### Scenario: Disabled workspace is skipped
- **GIVEN** one workspace has email digests disabled and a sibling workspace has them enabled
- **WHEN** the scheduled digest process evaluates both workspaces
- **THEN** no digest is enqueued for the disabled workspace
- **AND** the enabled workspace remains eligible for enqueueing

#### Scenario: Re-enabled workspace is eligible
- **GIVEN** a workspace has email digests disabled
- **WHEN** its preference is enabled before a later digest run
- **THEN** that later digest is eligible for enqueueing

## 3. Design decisions

# Design

## Context

The preference must be scoped to a workspace and must preserve current behavior for records created before the preference exists.

## Goals / Non-Goals

**Goals:** Preserve existing enabled behavior, persist the choice per workspace, and prevent enqueueing for disabled workspaces.

**Non-Goals:** Change other notification channels, message contents, or external email provider configuration.

## Decisions

- Store the preference with the workspace's own settings so a choice for one workspace cannot change a sibling workspace.
- Resolve an absent value to enabled during reads so existing records keep current behavior.
- Apply the preference before digest enqueueing so disabled workspaces do not create new email work.

## Risks / Trade-offs

- **[Missing preference on older records]** Resolve missing values to enabled and cover that default with a persistence test.
- **[Preference leaks across workspaces]** Test two workspaces with different values in the same digest evaluation.

## Migration Plan

Add the preference with an enabled default, verify existing records retain delivery eligibility, then deploy the settings and enqueue checks together. Rollback restores the prior always-enabled behavior.

## 4. Ordered tasks

# Tasks

## 1. Preference persistence

- [x] 1.1 Add per-workspace preference storage with an enabled default; verify new and existing workspace defaults.
- [x] 1.2 Save and reload the preference for one workspace; verify the sibling workspace is unchanged.

## 2. Digest behavior

- [x] 2.1 Check the saved preference before enqueueing; verify disabled workspaces are skipped and enabled workspaces remain eligible.
- [x] 2.2 Verify enabling the preference restores eligibility on a later digest evaluation.

## 3. Settings and integration

- [x] 3.1 Add the workspace setting interaction; verify its saved value is shown after reload.
- [x] 3.2 Run the focused persistence, settings, and digest behavior checks; record actual commands and results in the consuming project.

## Task tracking note

If repository policy requires Beads, create native Beads issues for these tasks and record their IDs using that repository's supported link. OpenSpec task checkboxes do not create those issues automatically.

## 5. Implementation gates

### Before implementation

- Confirm that the accepted capability delta covers per-workspace scope, default behavior, and enqueue behavior.
- Confirm that unrelated channels and global settings remain out of scope.
- Confirm that each task has a verification result.

### During implementation

- After persistence work, verify the default and workspace isolation before changing digest behavior.
- Before modifying enqueue behavior, check that it reads the saved workspace value and does not alter sibling workspaces.
- If the design requires changing global preferences or message delivery, pause and revise the accepted artifacts first.

## 6. Verification and closeout

The fictional project's focused persistence and digest tests pass for missing values, saved values, disabled workspaces, enabled siblings, and re-enabling. All acceptance criteria have matching local test evidence.

The external email provider was not contacted. This example verifies local preference storage and enqueue eligibility only; it does not claim that a real email was delivered or suppressed downstream.

After the repository's review gate passes, archive the change using that repository's supported OpenSpec command. Verify the resulting canonical specification, close linked Beads issues only after their evidence is complete, and synchronize Beads and coordination data when the repository requires it.

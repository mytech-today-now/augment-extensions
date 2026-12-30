# Spec Delta

## ADDED Requirements

### Requirement: Host integration browsing and export
The terminal manager SHALL list the canonical host integrations and their applicable Augx features, then route selected static or skill exports through the shared export service for the current project.

#### Scenario: Browse host capabilities without mutation
- **WHEN** a user opens Host Integrations and selects a product
- **THEN** the GUI shows its category, native surfaces, Augx export and live-context status, MCP and Ollama status, and verified sources without changing project files

#### Scenario: Preview a supported export
- **WHEN** a user chooses an export supported by the selected host
- **THEN** the GUI shows the target, current project, output paths, projected changes, and static or skill-only behavior before asking for confirmation

#### Scenario: Decline or cancel export
- **WHEN** a user declines the default-no confirmation or cancels the prompt
- **THEN** the GUI leaves all export destinations unchanged and returns to the manager

#### Scenario: Confirm an export
- **WHEN** a user confirms after reviewing the preview
- **THEN** the GUI runs the same canonical export operation as the CLI for the selected target and project

#### Scenario: Show unsupported host actions
- **WHEN** a selected host has no Augx live-context adapter or export adapter for a feature
- **THEN** the GUI explains the limitation and shows any applicable CLI command without claiming unsupported behavior

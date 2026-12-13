# Spec Delta

## ADDED Requirements

### Requirement: MCP configuration writes remain within the selected project
Before creating or replacing MCP configuration data, the CLI MUST verify that existing parent components resolve within the selected project root and that the destination is not a symbolic link. Escaping symlinks or junctions, dangling parent links, and destination links MUST fail before creating a lock or temporary file. Diagnostics MUST identify the affected path and safe recovery steps without raw filesystem details.

#### Scenario: Reject an escaping MCP parent link
- **WHEN** `.augment` or `.augment/mcp` resolves outside the selected project during add or remove
- **THEN** the command fails before creating a lock, temporary file, or external configuration file

#### Scenario: Reject a destination link
- **WHEN** `servers.json` is a symlink to an existing or missing target
- **THEN** the command fails without reading or replacing the target and leaves it unchanged

#### Scenario: Reject a Windows junction outside the project
- **WHEN** `.augment` or `.augment/mcp` is a junction whose target is outside the selected project
- **THEN** the command fails before creating or replacing any file at that target

#### Scenario: Keep ordinary root overrides usable
- **WHEN** a caller selects an existing project root with ordinary `.augment/mcp` directories
- **THEN** the configuration is created or replaced under that root using the existing atomic save and owner-only permission behavior

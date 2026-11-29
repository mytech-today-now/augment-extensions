# mcp-config-integrity Specification

## Purpose

Defines safe loading and mutation of MCP server configuration documents so a failed read or save cannot erase registrations or expose their environment settings.

## Requirements

### Requirement: MCP configuration mutations fail closed

The CLI MUST distinguish a missing MCP configuration file from a malformed, unreadable, or structurally invalid file. Only a missing file MAY be initialized by adding the first server. A configuration that cannot be read or validated MUST NOT be treated as an empty server list. Add and remove commands MUST exit with a nonzero outcome when configuration loading fails and MUST print `MCP configuration could not be read; no changes were saved.` without parser excerpts or server environment values.

#### Scenario: Add the first server when the file is missing

- **WHEN** a user adds an MCP server and `.augment/mcp/servers.json` does not exist
- **THEN** the CLI creates a valid configuration containing that server

#### Scenario: Reject malformed configuration during add or remove

- **WHEN** a user adds or removes a server while `servers.json` contains malformed JSON
- **THEN** the CLI exits nonzero, prints the stated read-failure message, and leaves the original file bytes unchanged

#### Scenario: Reject unreadable configuration during add or remove

- **WHEN** a user adds or removes a server while reading `servers.json` fails
- **THEN** the CLI exits nonzero, prints the stated read-failure message, and performs no write

#### Scenario: Reject a structurally invalid document

- **WHEN** a user attempts to mutate a document whose top level or `servers` property has an invalid shape
- **THEN** the CLI rejects the mutation without replacing the document

#### Scenario: Add to a valid empty configuration

- **WHEN** a user adds a server to a readable document containing an empty `servers` array
- **THEN** the server is saved and existing top-level fields remain present

### Requirement: Valid MCP mutations preserve unrelated configuration

When adding, replacing, or removing a server, the CLI MUST preserve unrelated server entries in their existing order and MUST preserve all unknown top-level fields. Replacing a server by name MUST keep its existing position. Repeating an add with the same server data MUST leave one registration with the same resulting content.

#### Scenario: Replace a named server

- **WHEN** a user adds a server whose name already exists
- **THEN** the existing entry is replaced in place and unrelated entries retain their order

#### Scenario: Preserve unknown top-level properties

- **WHEN** a user adds or removes a server in a valid document containing unrelated top-level properties
- **THEN** those properties and unrelated server entries remain in the saved document

#### Scenario: Repeat an add

- **WHEN** a user repeats an add with the same name and server data
- **THEN** the document contains one matching registration and remains valid JSON

### Requirement: MCP configuration saves are atomic and sanitized

The CLI MUST validate the complete document before preparing a replacement and MUST commit a mutation through a temporary file in the configuration directory followed by rename. A temporary-write or rename failure MUST leave the original file bytes unchanged. Save diagnostics MUST identify the failing stage without exposing server environment values or file contents.

#### Scenario: Temporary write fails

- **WHEN** writing a prepared replacement fails before rename
- **THEN** the original configuration remains byte-for-byte unchanged and the CLI reports a sanitized write-stage diagnostic

#### Scenario: Atomic rename fails

- **WHEN** replacing the original configuration by rename fails
- **THEN** the original configuration remains byte-for-byte unchanged and the CLI reports a sanitized rename-stage diagnostic

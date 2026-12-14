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

The CLI MUST validate the complete document before preparing a replacement and MUST commit a mutation through a temporary file in the configuration directory followed by rename. A temporary-write or rename failure MUST leave the original file bytes unchanged. Save diagnostics MUST identify the failing stage without exposing server environment values or file contents, and an add failure MUST state that the server was not saved and the existing configuration was retained.

#### Scenario: Temporary write fails

- **WHEN** writing a prepared replacement fails before rename
- **THEN** the original configuration remains byte-for-byte unchanged and the CLI reports a sanitized write-stage failure, states the server was not saved, and confirms the existing configuration was retained

#### Scenario: Atomic rename fails

- **WHEN** replacing the original configuration by rename fails
- **THEN** the original configuration remains byte-for-byte unchanged and the CLI reports a sanitized rename-stage failure, states the server was not saved, and confirms the existing configuration was retained

### Requirement: MCP stdio arguments preserve literal argv values
The CLI MUST convert the MCP add --args value into argv without invoking a shell. Whitespace separates arguments outside quotes; single and double quotes group text and are removed; empty quoted text creates an empty argument. Inside double quotes, backslash escapes only a double quote or another backslash. Shell metacharacters and command substitutions remain literal text.

#### Scenario: Preserve quoted executable arguments
- **WHEN** a user adds a server with --args '"C:\Program Files\server.js" --flag'
- **THEN** the saved argv is ['C:\Program Files\server.js', '--flag']

#### Scenario: Preserve empty, escaped, and literal arguments
- **WHEN** a user supplies repeated whitespace, an empty quoted argument, escaped quotes, backslashes, ampersands, pipes, or dollar signs
- **THEN** the saved argv contains the intended tokens and treats metacharacters as literal text

#### Scenario: Show the argument grammar in command help
- **WHEN** a user requests help for mcp add
- **THEN** the help explains the quoting and escaping rules and shows a quoted Windows path example

### Requirement: MCP add validates arguments and environment before mutation
The CLI MUST reject an unterminated argument quote or an --env value that is not a JSON object with string values before reading or writing server configuration. Validation diagnostics MUST NOT include environment JSON excerpts or values.

#### Scenario: Reject an unterminated argument quote
- **WHEN** a user adds a server with an unterminated quoted argument
- **THEN** the CLI exits nonzero with MCP server not added: arguments contain an unterminated quote. and does not mutate configuration

#### Scenario: Reject invalid environment shapes
- **WHEN** a user adds a server with environment JSON that is invalid, not an object, or contains a non-string value
- **THEN** the CLI exits nonzero with a sanitized diagnostic and preserves existing registrations

### Requirement: MCP stdio environment references resolve at launch
Stdio `--env` entries MUST use exact `${NAME}` references. Augx MUST resolve them immediately before spawn and fail before spawn when a variable is missing. That diagnostic MUST name the variable and explain how to set it or remove the reference without printing its value. Failure diagnostics MUST redact every value passed to the child if output echoes it.

#### Scenario: Save a reference without persisting its value
- **WHEN** a user adds a stdio server with `--env '{"API_TOKEN":"${API_TOKEN}"}'`
- **THEN** the config stores the reference, not the resolved value, and the file remains eligible for source control

#### Scenario: Resolve an environment reference at spawn
- **WHEN** the parent process defines a variable referenced by a stdio server
- **THEN** Augx passes the resolved value to the child process immediately before spawn without writing or logging that value

#### Scenario: Reject a missing environment reference
- **WHEN** a referenced parent-process variable is absent
- **THEN** Augx reports the variable name, explains how to set it or remove the reference, and does not spawn the MCP server

#### Scenario: Redact echoed values from failure diagnostics
- **WHEN** a failing stdio server echoes a configured environment value to captured output
- **THEN** Augx redacts the value from the resulting diagnostic

### Requirement: MCP plaintext environment values require explicit opt-in
The CLI MUST reject literal `--env` values unless `--allow-plaintext-env` is explicitly supplied in interactive and noninteractive invocations; it MUST NOT infer consent from TTY state, environment, or existing config. With the option, Augx MUST warn before saving that values will be stored as plaintext in `.augment/mcp/servers.json` and may be committed, recommend full `${NAME}` references resolved from the parent process environment, and never display configured values.

#### Scenario: Require explicit opt-in for literal values
- **WHEN** a user supplies a literal `--env` value without `--allow-plaintext-env`
- **THEN** Augx rejects the add without changing the config or displaying the value

#### Scenario: Require explicit consent in noninteractive use
- **WHEN** a noninteractive invocation supplies a literal `--env` value without `--allow-plaintext-env`
- **THEN** Augx rejects the add before writing the config and does not display the value

#### Scenario: Warn before explicit plaintext persistence
- **WHEN** a user supplies a literal `--env` value with `--allow-plaintext-env`
- **THEN** Augx prints a warning before saving that the shared config may be committed, recommends a full `${NAME}` reference backed by the parent process environment, and does not display the value

#### Scenario: Honor explicit consent in noninteractive use
- **WHEN** a noninteractive invocation supplies a literal `--env` value with `--allow-plaintext-env`
- **THEN** Augx treats the flag as explicit consent, warns before saving, and does not display the value

### Requirement: Legacy MCP literal values remain compatible with warning
Existing literal values MUST remain usable for compatibility. Augx MUST warn when a listed or started stdio server uses them, identify the shared-config commit risk, recommend full `${NAME}` references resolved from the parent process environment, and never display their contents.

#### Scenario: Preserve legacy literal configuration safely
- **WHEN** a configured stdio server contains a legacy literal environment value
- **THEN** Augx continues to pass it to the child for compatibility and warns without displaying the value

#### Scenario: Guide users away from legacy literal values
- **WHEN** a user lists or starts a stdio server configured with a legacy literal environment value
- **THEN** the warning identifies the shared-config commit risk and recommends replacing the literal with a full `${NAME}` reference backed by the parent process environment, without displaying configured values

### Requirement: MCP configuration files use owner-only permissions
On POSIX systems, `.augment/mcp/servers.json` MUST use owner-only `0600` permissions after creation or replacement, even when the previous file had broader permissions.

#### Scenario: Restrict MCP config file mode
- **WHEN** Augx creates or replaces `.augment/mcp/servers.json` on a POSIX system
- **THEN** the resulting file mode is owner-only `0600`, including when the previous file was more permissive

### Requirement: MCP add validates transport-specific fields

The CLI MUST accept `stdio` as the default transport with a non-empty process command and accept `http` with an absolute HTTPS endpoint URL for non-loopback hosts or an absolute HTTP or HTTPS endpoint URL for loopback hosts. HTTP entries MUST omit process, argument, and environment fields; invalid transports and URLs MUST fail before configuration changes.

#### Scenario: Add an HTTP server without a process command
- **WHEN** a user runs `augx mcp add` with `--transport http` and a valid HTTPS or loopback HTTP `--url`
- **THEN** the endpoint is saved with the name and HTTP transport and no process command

#### Scenario: Keep stdio as the default
- **WHEN** a user adds a server with a process command and omits `--transport`
- **THEN** Augx saves the existing stdio configuration form

#### Scenario: Reject invalid HTTP configuration without mutation
- **WHEN** a user supplies an unsupported scheme, malformed URL, URL user information, a common credential-style query parameter, a fragment, a non-loopback HTTP endpoint, or process-only options for HTTP
- **THEN** Augx reports a sanitized validation error and leaves existing configuration bytes unchanged

#### Scenario: Reject an unsupported transport
- **WHEN** a user supplies a transport other than `stdio` or `http`
- **THEN** Augx fails before saving and preserves existing configuration bytes

### Requirement: MCP stdio children receive only an explicit environment
A stdio child environment MUST contain only the platform baseline, configured `env` values, and parent variables named in that server's `inheritEnv` allowlist. The POSIX baseline is `PATH`; the Windows baseline is `PATH`, `SystemRoot`, `WINDIR`, `COMSPEC`, `PATHEXT`, `SystemDrive`, `TEMP`, and `TMP`. Explicit `env` values override inherited values with the same name.

#### Scenario: Exclude unrelated parent variables
- **WHEN** a stdio server starts while the parent defines an unconfigured sentinel
- **THEN** the child cannot observe that sentinel and retains the platform baseline and configured environment entries

#### Scenario: Pass an explicitly allowlisted parent variable
- **WHEN** a server names an existing additional parent variable in `inheritEnv`
- **THEN** the child receives that value and remains unable to observe other unlisted parent variables

### Requirement: MCP inherited environment allowlists fail closed
A stdio server's `inheritEnv` field MUST be an array of valid environment variable names. The CLI `--inherit-env` option MUST accept comma-separated valid names. Invalid allowlists MUST fail before configuration is saved or a child is spawned, without restoring broad environment inheritance.

#### Scenario: Reject an invalid saved allowlist
- **WHEN** a stdio server configuration contains a non-array allowlist or an invalid variable name
- **THEN** configuration loading fails safely and the server is not spawned

#### Scenario: Reject invalid names before saving
- **WHEN** a user adds a stdio server with an empty or invalid `--inherit-env` name
- **THEN** Augx rejects the add without changing the configuration or displaying the supplied value

### Requirement: MCP stdio diagnostics redact every child environment value
Augx MUST redact every non-empty value passed through the platform baseline, `inheritEnv`, or configured `env` from captured child output and spawn or request error diagnostics. Diagnostics MUST NOT include the raw child environment or exception stacks.

#### Scenario: Redact an inherited value echoed by a failing child
- **WHEN** a failing stdio child echoes a baseline, allowlisted, or configured environment value
- **THEN** the resulting diagnostic omits the value and does not expose raw environment data or an exception stack

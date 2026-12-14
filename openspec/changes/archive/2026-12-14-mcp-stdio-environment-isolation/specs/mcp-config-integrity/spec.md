# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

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

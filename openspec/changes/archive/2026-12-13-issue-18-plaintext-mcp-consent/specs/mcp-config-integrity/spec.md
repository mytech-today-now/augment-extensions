# Spec Delta

## MODIFIED Requirements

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

# Spec Delta

## ADDED Requirements

### Requirement: Exercise representative CLI behavior on the declared minimum runtime
The release workflow SHALL build the CLI and exercise representative packaged CLI behavior on Node.js 16 across its supported Linux and Windows runners.

#### Scenario: Minimum-runtime packaged consumer checks
- **WHEN** pull request or push release validation runs
- **THEN** the Node.js 16 job builds the CLI and runs list, show, isolated initialization, MCP validation, and sync-watch checks with asserted output and exit status
- **AND** initialization and MCP validation use disposable fixtures and preserve pre-existing fixture configuration on rejected input

#### Scenario: Maintained runtime matrix remains enabled
- **WHEN** the Node.js 16 checks are added
- **THEN** the full Node.js 22, 24, and 26 release matrix continues to run on Linux and Windows with its existing release gates

## ADDED Requirements

### Requirement: First-chat connection check

Automatic Jev setup SHALL schedule a project-local first-chat connection check and install owned SessionStart and UserPromptSubmit hooks for the selected supported host. Init SHALL explain that the check waits for the first trusted chat session rather than reporting an unexplained permanent model-selection gate.

#### Scenario: First chat after init

- WHEN automatic setup completes and the first supported host session starts
- THEN the hook supplies instructions to call `verify_chat` once and continue the user's task
- AND the hook itself makes no provider request and cannot mark verification successful

#### Scenario: Bounded check completion

- WHEN the chat MCP tool receives a first-chat check request
- THEN it uses a fixed public sample and at most one request from the existing automatic allowance
- AND it records completion only after validating the live provider response
- AND repeated check calls do not spend another request

#### Scenario: Failure or unavailable provider

- WHEN credentials, consent, registration, budget or a valid provider answer are unavailable
- THEN diagnostics explain the failure and the normal task can continue
- AND the runtime neither increases limits nor silently retries a reserved request

#### Scenario: Ordinary judgment already proves the connection

- WHEN an ordinary chat `judge` call receives a validated provider answer
- THEN it completes the first-chat check without an additional synthetic call

#### Scenario: Local diagnostics and removal

- WHEN setup, doctor, or MCP initialize/tools/list runs
- THEN it does not fabricate first-chat success
- AND disable/remove preserves unrelated and edited host settings while preventing further automatic requests

## MODIFIED Requirements

### Requirement: Host and initialization evidence

Init SHALL report host CLI availability, project registration integrity, bounded local MCP health, and a scheduled or recorded first-chat connection check as separate states. A guided connection check SHALL NOT be represented as proof of unprompted ordinary-task model selection.

#### Scenario: Missing or broken host

- GIVEN a host executable is absent or fails startup
- WHEN init reports host status
- THEN it distinguishes MISSING from BROKEN and offers an available host, offline continuation, repair guidance, or cancellation

#### Scenario: Registration and MCP evidence

- GIVEN project registration or local MCP checks run
- WHEN init prints its gate summary
- THEN each result is reported separately and no host check claims ordinary-chat selection

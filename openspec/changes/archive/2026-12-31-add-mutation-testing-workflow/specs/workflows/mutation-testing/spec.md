# workflows/mutation-testing Specification

## Purpose

Provides project-agnostic static guidance for planning scoped, safe mutation assessments and interpreting tool-defined outcomes as limited evidence about test effectiveness.

## ADDED Requirements

### Requirement: Mutation assessments are decision and risk scoped

The workflow SHALL guide teams to identify the behavior under assessment, the decision the result will inform, and a risk-based code and test scope. It SHALL explain why a focused, high-value scope can be more useful than an indiscriminate repository-wide run and SHALL require visible reasons for exclusions.

#### Scenario: Focus a run on uncertain behavior

- **WHEN** a team plans a mutation assessment
- **THEN** it records the behavior, decision, included scope, and risk rationale
- **AND** it selects a targeted, incremental, or broader run size according to the question, cost, and review capacity

### Requirement: Mutation evidence starts from a trustworthy baseline

The workflow SHALL direct teams to run relevant unmodified tests first, record known failures and unavailable checks, use repeatable conditions, and avoid interpreting results from a broken or unrepeatable baseline as a valid assessment.

#### Scenario: Relevant baseline tests fail

- **WHEN** the selected tests fail or cannot be repeated before mutation
- **THEN** the team diagnoses or explicitly records that limitation
- **AND** it does not report the resulting mutation outcomes as an unqualified test-effectiveness assessment

### Requirement: Tool choice and run safety are project aware

The workflow SHALL direct teams to choose an existing tool that supports the consuming project's language, runtime, test framework, and policies. It SHALL require recording the tool version, configuration, operators, scope, test invocation, and outcome-affecting run settings. It SHALL guide teams to isolate source and side effects and prohibit interpreting production or shared-data mutations as routine test targets.

#### Scenario: Configure and run an isolated assessment

- **WHEN** a team configures a mutation run
- **THEN** it records supported tool behavior, included and excluded paths with reasons, and relevant timeout, concurrency, and budget settings
- **AND** it runs only in an approved isolated environment with side effects contained

### Requirement: Tool-defined outcome categories and score semantics remain visible

The workflow SHALL distinguish killed, survived, uncovered or not reached, timed out, invalid or uncompilable, equivalent, and flaky or inconclusive outcomes according to the selected tool's documented definitions. It SHALL require raw category counts and the documented score numerator, denominator, and exclusions. It SHALL prohibit treating a timeout as a kill or a difficult survivor as automatically equivalent, and SHALL avoid universal passing thresholds.

#### Scenario: Report a tool-specific score

- **WHEN** a team reports a mutation score
- **THEN** it names the tool and version, reports raw counts and the documented denominator, and explains excluded or special categories
- **AND** it scopes the score to the selected mutants, tests, and run conditions without claiming overall correctness or production quality

### Requirement: Survivor review leads to behavior-focused follow-up

The workflow SHALL guide teams to compare meaningful survivors with intended behavior, requirements, and test oracles. It SHALL distinguish missing checks from irrelevant, equivalent, unreachable, invalid, or inconclusive mutants. It SHALL require a passing unmodified baseline and evidence that a focused test detects an intended mutant before claiming the gap was addressed.

#### Scenario: A survivor indicates a meaningful test gap

- **WHEN** review confirms that a survivor represents an in-scope behavior the tests should distinguish
- **THEN** the team adds a focused behavior test, confirms the baseline still passes, and verifies the intended mutant is detected in a recorded follow-up run
- **AND** it does not change production behavior solely to kill a mutant

### Requirement: Mutation guidance stays static and evidence limited

The module SHALL state that linking or viewing it does not install tools, execute tests, inspect a consuming project, enforce a quality gate, or approve a release. It SHALL distinguish mutation testing from code coverage, require repeatable reporting, and defer to consuming-project requirements, test policy, security rules, data-handling constraints, and approval authority.

#### Scenario: Consumer applies the static guidance

- **WHEN** a consumer links or reads the module
- **THEN** no tool is installed and no test or project inspection is performed by the module
- **AND** the consumer follows its own policies and uses the score as limited evidence for a human decision

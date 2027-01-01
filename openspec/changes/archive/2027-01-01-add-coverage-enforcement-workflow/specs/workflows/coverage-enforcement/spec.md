# workflows/coverage-enforcement Specification

## Purpose

Provides project-agnostic static guidance for collecting, interpreting, and enforcing line, branch, and mutation coverage evidence without treating metrics as proof of software quality.

## ADDED Requirements

### Requirement: Coverage measurements retain distinct meanings and limits

The workflow SHALL distinguish line, branch, and mutation measurements, including the evidence each provides and its limits. It SHALL explain that branch results can reveal decisions missed by line coverage and execution percentages do not establish meaningful assertions. Mutation results SHALL be scoped to selected mutants and tests and use documented tool semantics. The workflow SHALL set no universal percentage and SHALL not present coverage as proof of correctness or release safety.

#### Scenario: A team compares coverage measures

- **WHEN** a team reviews line, branch, and mutation results for one change
- **THEN** it can explain the separate question each measure answers
- **AND** it does not present one percentage as a substitute for the others or for behavior review

### Requirement: Measurements identify scope and reproducible context

The workflow SHALL require reports to identify the tool and relevant version, configuration, test and source scope, denominator, exclusions, result categories, and baseline or comparison point. It SHALL direct teams to verify the effect of instrumentation, test selection, source maps, generated code, build output, and tool defaults on what is measured. It SHALL distinguish a collected measurement from the project policy applied to that measurement.

#### Scenario: A report is compared with a baseline

- **WHEN** a team uses coverage results to assess a change or compare runs
- **THEN** the report identifies enough test, source, tool, configuration, and environment context to judge whether the results are comparable
- **AND** material scope or denominator changes are visible rather than silently treated as progress

### Requirement: Thresholds are project owned and evidence based

Thresholds SHALL reflect measured baseline, code risk, critical behavior, test maturity, and defect impact. Teams MAY select whole-project, changed-code, critical-component, or combined scopes supported by their tools. For inherited baselines below target, the workflow SHALL recommend staged improvement unless the project explicitly chooses broader blocking. Reviewed rationale for threshold changes SHALL appear in project configuration and documentation.

#### Scenario: An inherited baseline is below the desired target

- **WHEN** a team finds existing coverage below a proposed target
- **THEN** it records the measured baseline and chooses an explicit staged or whole-project enforcement policy
- **AND** it does not unexpectedly block unrelated changes through an undocumented threshold change

### Requirement: Coverage gates report actionable failures

The workflow SHALL direct consumers to connect their own coverage tools to normal verification or CI. It SHALL define non-pass behavior for below-threshold results, missing or stale reports, invalid configuration, and measurement failures. Missing or invalid evidence SHALL NOT pass. Failure messages SHALL identify scope, result or missing evidence, configured threshold, and a useful next action where available.

#### Scenario: A required report is missing or stale

- **WHEN** a gate cannot establish that its report is complete and current for the intended revision and scope
- **THEN** the result is reported as a failure or not-run state according to the consuming project's gate vocabulary
- **AND** it does not reuse stale data or infer that the threshold passed

### Requirement: Scope changes and exceptions remain transparent

The workflow SHALL prohibit raising reported percentages by weakening meaningful assertions, adding execution-only tests, hiding failed or surviving mutation results, suppressing reports, or narrowing scope or denominators without a documented project reason. Legitimate exclusions and exceptions SHALL identify the reason, affected scope, owner or reviewer, evidence, and reconsideration process. It SHALL not prescribe an unsupported fixed expiration period or external approval policy.

#### Scenario: A team requests an exclusion or exception

- **WHEN** a team changes measured scope, excludes code or mutants, changes a threshold, or requests a waiver
- **THEN** it records the reason, effect on interpretation, affected scope, responsible reviewer, and an appropriate reconsideration point
- **AND** it keeps the original measurement and policy change reviewable

### Requirement: Guidance remains static and discoverable through existing Augx mechanisms

The module SHALL provide a useful overview, organized rules, and self-contained examples through the canonical workflow manifest and its declared content and GUI assets. It SHALL be available through existing CLI and GUI discovery, search, details, guidance browsing, link and unlink, and packaged-consumer behavior. It SHALL not add a coverage runner, mutation engine, CI service, Augx command, GUI-specific policy branch, or runtime enforcement service.

#### Scenario: A consumer discovers and browses coverage guidance

- **WHEN** a user searches for coverage thresholds or opens the module in the Augx GUI
- **THEN** the workflow is listed with accurate metadata and its declared Markdown guidance is readable
- **AND** generic linking or unlinking preserves unrelated project configuration and files

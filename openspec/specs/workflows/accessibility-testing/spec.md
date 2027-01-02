# workflows/accessibility-testing Specification

## Purpose

Provides reusable static guidance for testing user interface changes against the consuming project's required accessibility target and for evaluating the limits of available evidence.

## Requirements

### Requirement: Accessibility testing guidance follows project authority

The module SHALL direct agents to inspect the consuming project's applicable accessibility policy, standard and version, conformance target, platforms, supported browsers and assistive technology, test tools, owners, and approval process. It SHALL NOT substitute a module default for missing or conflicting project decisions.

#### Scenario: The project target is missing or conflicting

- **WHEN** an agent plans an accessibility check and project sources omit or conflict about the target
- **THEN** the agent records the unresolved decision, identifies the responsible owner, and avoids selecting a default target

#### Scenario: A criterion is used to plan a check

- **WHEN** an agent maps a check to an accessibility criterion
- **THEN** the guidance requires confirming the exact normative text, version, scope, and exceptions from an authoritative source and distinguishing it from informative techniques or tool suggestions

### Requirement: UI changes include proportionate accessibility testing

The module SHALL direct agents using it to read its index and relevant rules when changing, adding, or reviewing user interface behavior. Agents SHALL identify affected flows and risks, plan relevant checks, update regression coverage where appropriate, run available checks, and report manual checks they could not perform.

#### Scenario: A user interface flow changes

- **WHEN** an agent changes, adds, or reviews a user interface flow
- **THEN** the agent considers the project's accessibility requirements and records the affected flow, relevant risks, planned checks, and any applicable regression coverage

#### Scenario: A planned manual check is unavailable

- **WHEN** an agent cannot perform an applicable manual check in the available environment
- **THEN** the agent reports it as blocked or not run with a reason and does not imply that it passed

### Requirement: Automated results are useful but limited evidence

The module SHALL guide agents to select existing project static analysis, accessibility scanners, component or browser tests, and CI checks that match the changed behavior. It SHALL describe what each result can and cannot establish, require review of false positives and false negatives, and require human judgment where interpretation is needed. It SHALL NOT prescribe a new tool or dependency without a demonstrated need and project fit.

#### Scenario: An automated check finds a possible issue

- **WHEN** an existing automated check reports a possible accessibility issue
- **THEN** the agent reviews the affected behavior and applicable criterion, evaluates whether the finding is relevant, and records the result and any human judgment

#### Scenario: Automated checks report no findings

- **WHEN** available automated checks report no findings
- **THEN** the guidance treats those results as limited evidence and does not use them alone to claim accessibility or WCAG conformance

### Requirement: Manual checks cover applicable interaction risks

The module SHALL direct evaluators to use risk-based manual checks for changed flows, including applicable keyboard and focus, semantics and accessible names, forms and recovery, dialogs and updates, zoom and reflow, contrast and text, motion preferences, media, pointer or touch alternatives, and supported screen-reader combinations. It SHALL state that applicability varies by interface and criterion.

#### Scenario: An affected flow has interactive states

- **WHEN** an affected flow includes keyboard interaction, focus changes, forms, dialogs, or dynamic updates
- **THEN** the guidance directs the evaluator to exercise the relevant states and verify the behavior using applicable project-supported assistive technology

#### Scenario: A manual checklist item does not apply

- **WHEN** a checklist item does not apply to the changed interface or project platform
- **THEN** the evaluator records it as not applicable with a concise reason rather than treating it as a passed check

### Requirement: Accessibility evidence and findings are reported with honest outcomes

The module SHALL define result states such as pass, fail, blocked, not run, and not applicable with reasons and evidence. It SHALL guide reports to identify the tested flow, environment, applicable criterion, tool or assistive technology and relevant versions, limitations, and follow-up owner when known. It SHALL direct issue records to use the project's severity, priority, and disposition conventions.

#### Scenario: A test plan is reported

- **WHEN** an agent reports accessibility test results
- **THEN** each result identifies its actual scope and outcome, includes supporting evidence or a reason for an unavailable check, and preserves known limitations

#### Scenario: An accessibility issue is recorded

- **WHEN** an evaluator records an accessibility issue
- **THEN** the record includes reproducible steps, affected flow and users, an established criterion when known, evidence, impact, and project-assigned follow-up

### Requirement: Accessibility testing respects platform and data boundaries

The module SHALL direct evaluators to use synthetic or approved data and isolated environments, follow project security and privacy rules, and obtain authorization before sending source code, customer data, or production content to a third-party evaluation service. It SHALL identify WCAG as guidance for web content and require the project to determine the applicable standard for native interfaces.

#### Scenario: A third-party evaluation service is proposed

- **WHEN** a test would send source code, customer data, or production content to an external evaluation service
- **THEN** the evaluator obtains the authorization required by project policy before sending that information

#### Scenario: The interface is not web content

- **WHEN** an accessibility check concerns a native interface or another non-web platform
- **THEN** the guidance directs the evaluator to the project's applicable platform standard instead of silently applying a web-only WCAG criterion

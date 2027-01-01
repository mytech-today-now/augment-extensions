# Scope and Coverage Goals

## Inspect the Consuming Project

Before planning test cases, read the applicable repository guidance and inspect:

- Acceptance criteria, requirements, compatibility promises, and expected user or system behavior.
- Changed code and affected state, data, interfaces, integrations, and failure paths.
- Existing test files, naming and setup patterns, available test tools, and configured commands.
- Local test, privacy, security, accessibility, performance, review, and release policies that apply.

Record assumptions when the intended behavior or boundary is unclear. Do not fill a gap with an invented project policy or framework convention.

## Define Coverage Goals Before Writing Tests

For each acceptance criterion and material risk, describe one or more observable behaviors. Consider important branches, state transitions, boundary values, invalid inputs, dependency failures, and recovery behavior where they apply. A small change may need only a few cases; a high-impact boundary or uncertain behavior may need several forms of evidence.

Create or update a matrix before implementing tests. Use the project's existing plan or change record when one exists. A useful row includes:

| Field | What to record |
|---|---|
| Requirement or risk | The acceptance criterion, behavior, or material failure concern |
| Observable behavior | What a caller, user, or connected component can observe |
| Test level | Unit, integration, or property-based, with a short reason |
| Scenario and input | The setup and representative valid, boundary, or invalid case |
| Assertion or oracle | The result, invariant, contract, or state that determines success |
| Expected result | The specific outcome that the test should establish |
| Evidence or gap | Existing test, planned test, result, or reason the behavior remains unverified |

Trace every criterion and material risk to at least one case, or state why it is not covered and what remains uncertain. Avoid counting test files or test cases without explaining which behavior they establish.

## Set Measurable Goals Without Inventing Thresholds

Make goals concrete at the behavior level: name scenarios for important branches, transitions, boundaries, and failures. Where the project tracks line, branch, mutation, or other metrics, use them to find areas to inspect. Apply the project's configured thresholds. Do not invent a universal percentage or infer that reaching a percentage means all important behavior is tested.

The [fictional matrix](../examples/fictional-text-normalization-plan.md) demonstrates traceability. Follow the consuming project's test strategy when choosing its portfolio and owners.

## Example Row

This tool-independent sketch shows the detail expected before writing a test:

```text
requirement: rejects values longer than the documented limit
scenario: submit one value at the limit and one above it
level: unit for validation, plus integration if the boundary is external
assertion: result is accepted at the limit and rejected above it
expected: both outcomes match the documented contract
gap: record any unverified behavior outside the selected test scope
```

# Fictional Text-Normalization Test Plan

> Illustrative fictional example only. The endpoint, requirements, risks, test cases, and results below do not describe a real repository or service. No tests described here were run.

## Fictional Scope

Assume a fictional service accepts text containing ASCII letters and spaces, with one to 80 characters after trimming. Its normalizer trims leading and trailing spaces, collapses repeated spaces, and converts uppercase ASCII letters to lowercase. A fictional HTTP adapter returns status 400 and an error object with code INVALID_TEXT when input is empty or outside the accepted length.

These assumptions exist only to demonstrate a plan. A real project must inspect its own requirements, API contract, supported character set, boundaries, and test conventions.

## Coverage Goals

Before drafting tests, the fictional plan connects each acceptance criterion or material risk to an observable scenario, test level, assertion, and expected result.

| Requirement or risk | Observable behavior | Test level | Scenario and input | Assertion or oracle | Expected result |
|---|---|---|---|---|---|
| AC-1: normalize accepted text | Trim edges, collapse repeated spaces, and lowercase ASCII letters | Unit | Input: two leading spaces, Blue, three spaces, Widget, and one trailing space | Assert the returned normalized string | blue widget |
| AC-2: reject empty text | Whitespace-only input is not accepted | Unit | Input: spaces only | Assert the documented validation result | Input is rejected as empty |
| AC-3: enforce the length boundary | Accept the maximum normalized length and reject one character beyond it | Unit | Compare valid inputs with 80 and 81 ASCII letters | Assert acceptance or the documented validation result | 80 is accepted; 81 is rejected |
| AC-4: preserve the HTTP error contract | Invalid input is translated at the adapter boundary | Integration | Submit an empty value through the fictional HTTP route | Assert status and public error code | Status 400 with code INVALID_TEXT |
| Risk: normalization should be stable | Reapplying normalization should not change valid normalized text | Property-based | Generate bounded strings from the declared ASCII letters and spaces domain | Assert normalize(normalize(value)) equals normalize(value) | The invariant holds for generated valid values |
| Risk: invalid input is consistently rejected | The adapter does not accept values outside its declared contract | Integration | Submit an 81-character value through the fictional route | Assert status and public error code | Status 400 with code INVALID_TEXT |

## Property-Based Test Definition

- Domain: bounded strings of ASCII letters and spaces; valid generated inputs normalize to a length from one through 80.
- Generator: create strings within that domain, including mixed case and repeated spaces. Keep the generated size bounded by the fictional contract.
- Invariant: normalizing an already normalized valid value produces the same value.
- Oracle: compare the two normalized values; keep explicit expected examples as separate unit cases.
- Reproducibility: use the consuming project's configured property-testing support and record its seed or minimized counterexample when available.
- Execution bound: follow the consuming project's configured limits for case count and input size. This example does not establish a default limit.

## Limits and Follow-Up

The matrix covers only the fictional ASCII contract and the named HTTP error. It does not establish Unicode behavior, production deployment behavior, load capacity, persistence, security, or any real service result. A consuming project should add rows only for verified requirements and material risks, then report which planned checks actually ran and what they established.

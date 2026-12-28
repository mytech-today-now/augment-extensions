# Example Security Review Record

This is a fictional example with synthetic project details. It is a format illustration, not evidence about a real repository or a required policy.

## Change

Add an option to import a data file selected by a user into a sample project.

## Scope and threat notes

- Data at risk: the selected file contents and existing project records.
- Entry point: a user-selected local file.
- Boundary: file contents are untrusted input to the import parser.
- Abuse considered: malformed input could cause an incorrect import or excessive resource use.
- Existing controls reviewed: the change uses the project's documented parsing API. The review record still needs evidence for input size limits and malformed-input behavior.

## Secret review

The fictional repository's configured scanner ran on the changed files and reported no matches in that scope. This statement is synthetic and limited to the example. The review did not claim that all repository history was scanned or that no secret exists.

## Dependencies

No dependency or lockfile changes were part of this fictional change.

## AI-generated code

AI assistance was used for part of the parser change. The reviewer inspected the implementation and the tests separately. The record does not treat model claims or generated tests as proof of safety.

## Outcome and follow-up

**Request changes.** Add or identify evidence that malformed and oversized input is handled according to the repository's existing contract, then repeat the focused review. No risk score or approval role is implied by this example.

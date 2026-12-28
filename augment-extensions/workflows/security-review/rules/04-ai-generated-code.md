# Reviewing AI-Generated Code

AI-generated code receives the same review and verification as other code. Review the actual diff, design, dependencies, and runtime behavior. Model output, generated tests, explanations, and claims that code is secure are not evidence that it is safe.

## Review the implementation

Apply the checks that fit the changed behavior and the repository's approved patterns:

- Validate and normalize untrusted input at the boundary. Check sizes, formats, ranges, and allowed values where the contract requires them.
- Verify authentication, authorization, ownership, and least-privilege behavior for each protected operation or resource.
- Check that secrets and sensitive data are not hardcoded, emitted in errors, or copied into logs, fixtures, prompts, or reports.
- Trace data into SQL, HTML, shell commands, templates, regular expressions, and other interpreters. Check the matching parameterization, encoding, or structured API.
- Review parsing and deserialization for input shape, resource use, unsafe object creation, and error behavior.
- Inspect file and path operations for traversal, unexpected locations, unsafe temporary files, and authorization at read or write boundaries.
- Inspect shell and process calls for argument handling, executable selection, quoting, environment inheritance, and least privilege.
- Review external requests for destination control, authentication, redirects, timeouts, response limits, and sensitive data handling when applicable.
- Check errors and logs for useful diagnostics without disclosing internal details or sensitive values.
- Confirm the code uses project-approved APIs and follows the repository's framework and platform guidance.

Do not apply every item mechanically to every change. Record why a check is not applicable when that distinction matters to the review.

## Verify the behavior

- Read tests independently of generated implementation and test code. Add or update checks for the behavior and security boundaries introduced by the change.
- Run the repository's relevant checks and verify their results. Do not treat a generated test, passing test suite, or model description as proof that an implementation has no security flaw.
- Inspect generated or copied code for provenance, unexpected license text, unsafe assumptions, and unreviewed behavior before including it.
- Report checks that were not run, failed, or only cover a limited path.

## Record the review

Record the relevant code paths, security properties checked, test or tool evidence, unresolved risks, and outcome in the repository's established process. Keep model-provider details out of the record unless repository policy requires them and sharing is approved. Never paste secret values or private prompts into a review example.

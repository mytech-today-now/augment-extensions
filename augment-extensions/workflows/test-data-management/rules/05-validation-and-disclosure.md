# Validation and Disclosure

Validate data before it is used or shared. A useful fixture meets the test's stated need; a safe fixture also fits its approved source, environment, and disclosure boundary.

## Check test usefulness

Compare the generated or transformed data with the expected schema, field constraints, relationships, volume, boundary cases, and failure cases for the test. Confirm that the chosen fixture can exercise the intended behavior and that normalization or transformation did not erase the condition the test needs to detect. Record assumptions, fixture version, and reproducibility details that do not reveal protected data.

Use a bounded review:

1. State the expected shape, relationships, and behavior the fixture must support.
2. Check required fields, constraints, unique identifiers, and intentional edge cases.
3. For transformed data, assess prohibited fields and relevant indirect or linked identifiers.
4. Record the method, result, reviewer, and limits without copying raw records.

Do not treat visual plausibility, a passing test, or a schema check as proof that source use is permitted or that protected information is absent.

## Check for residual disclosure

For any approved real or derived data, check that direct identifiers and prohibited fields are absent and assess indirect routes to identification. Depending on the data and policy, examine free text, rare combinations, small groups, stable tokens, metadata, uniqueness, and linkage with other datasets. Apply the review required by the data owner and consuming project's privacy or security process.

Use approved, bounded validation methods and avoid placing raw values into test output or reports. Scans and sampling can provide evidence about what they checked; they do not prove that all disclosure risk is gone. Do not label data anonymous without the project's required evidence and review. If usefulness or residual risk is unresolved, stop use or sharing and ask the responsible owner.

## Keep evidence safe

Record the validation scope, method and version, reviewer, observed outcome, limits, and decision. Prefer counts, field-presence results, synthetic references, or redacted summaries to raw records. Protect evidence and diagnostic output under the consuming project's access and retention rules.

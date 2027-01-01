# Synthetic Finding Record

**Illustrative only.** This fictional record is not evidence of a real defect or assessment.

## F-01: Note update does not enforce the fictional account boundary

- **Reference:** ASVS v5.0.0 V8, Authorization. Confirm the exact applicable requirements and level in the selected official release for a real review.
- **Disposition:** Finding, in this invented scenario only.
- **Affected surface:** fictional path `src/example-notes/update.ts`, hypothetical update handler.
- **Observed evidence:** the fictional review record says the handler loads a note using a request-supplied note identifier and applies the update without verifying that the note belongs to the authenticated example account.
- **Verification detail:** the example assumes a test was run in a local, disposable fixture using two synthetic principals and invented note IDs. No such test was run for this module or any real application.
- **Potential impact in the fictional design:** one account could change another account's note if the described behavior existed in a real system and no other enforced boundary prevented it.
- **Recommendation:** enforce the ownership or authorization decision on the trusted service path before the update, and add a focused regression test for both permitted and denied cases.
- **Severity and priority:** not assigned. A real assessment would use the project's documented method and evidence about exposure, data, preconditions, and impact.
- **Uncertainty:** the example does not include deployed policy or runtime evidence. A real review must inspect those sources if they are part of the assurance question.

This record separates the fictional observation from its impact inference and proposed remediation. It does not make a universal severity claim.

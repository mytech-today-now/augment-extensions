# Synthetic ASVS Evidence Matrix

**Illustrative only.** The application, paths, architecture facts, observations, and outcomes below are invented. They are not evidence of an actual assessment.

The references use chapter-level navigation labels qualified by the selected example release. A real review must check each applicable requirement and level marking in the official release.

| Reference | Applicability and fictional evidence | Disposition | Reason and limit |
|---|---|---|---|
| ASVS v5.0.0 V6, Authentication | Invented source path `src/example-auth/login.ts` and hypothetical test report `test-results/example-auth.txt`. The fictional review record says both were examined for one login flow. | **Verified** | The example assumes the listed evidence supports the scoped check. This result would cover only that flow and method, not all authentication or runtime behavior. |
| ASVS v5.0.0 V8, Authorization | Invented path `src/example-notes/update.ts`. The fictional review observed a record lookup using a request ID before an ownership decision. A made-up offline fixture with two synthetic principals reproduced the cross-account update in the example scenario. | **Finding** | The example treats the fictional behavior as confirmed in its hypothetical scope. It does not claim that any real application has this issue. See the separate finding record. |
| ASVS v5.0.0 V13, Configuration | The fictional deployment policy file was not supplied. | **Needs evidence** | A missing file does not show that a control is absent or present. Request the relevant configuration and environment details. |
| ASVS v5.0.0 V10, OAuth and OIDC | Invented architecture note `docs/example-architecture.md` lists a first-party session flow and no OAuth or OIDC integration in the scoped boundary. | **Not applicable** | The example rationale depends on the complete fictional scope inventory. Re-evaluate if the boundary or integrations change. |
| ASVS v5.0.0 V17, WebRTC | No evidence was examined for this chapter. | **Not reviewed** | It was deferred by the fictional review time limit. The absence of reviewed evidence is not an applicability decision or a pass. |

## Method note

This matrix does not represent tests actually run. For a real review, record the revision, evidence locations, method, reviewer, and date. Do not use **Verified** when a required test or artifact was not examined.

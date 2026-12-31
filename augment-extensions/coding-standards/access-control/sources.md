# Sources and Claim Scope

Sources were checked on 2026-12-31. Living pages can change; verify product behavior against the selected platform. These references inform engineering guidance and do not create universal legal or framework requirements.

## Standards and research

1. **NIST SP 800-162, _Guide to Attribute Based Access Control (ABAC) Definition and Considerations_, updated August 2, 2019.** <https://csrc.nist.gov/pubs/sp/800/162/upd2/final> and <https://doi.org/10.6028/NIST.SP.800-162>. Supports the subject, object, operation, and environment attribute model. NIST frames it for federal agencies; this module uses its model terminology as technical guidance.
2. **NIST SP 800-205, _Attribute Considerations for Access Control Systems_, final June 18, 2019.** <https://csrc.nist.gov/pubs/sp/800/205/final> and <https://doi.org/10.6028/NIST.SP.800-205>. Supports defining and governing attributes. It does not prove that a particular application's attribute source is trustworthy.
3. **NIST SP 800-53 Rev. 5, _Security and Privacy Controls for Information Systems and Organizations_, published September 2020, with release 5.2.0 dated August 27, 2025.** <https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final> and <https://doi.org/10.6028/NIST.SP.800-53r5>. AC-5 and AC-6 describe separation of duties and least privilege. These are catalog controls, not a claim that every consumer is legally subject to them.
4. **Pang et al., _Zanzibar: Google's Consistent, Global Authorization System_, USENIX ATC 2019.** <https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/>. A primary-system case study of relationship-based authorization and consistency across access-control changes. It is not a general performance or architecture guarantee.

## OWASP guidance

5. **OWASP Authorization Cheat Sheet, living page, accessed December 31, 2026.** <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html>. Supports deny-by-default, checks on every request, object-aware testing, and review for privilege creep.
6. **OWASP Authorization Patterns Cheat Sheet, living page, accessed December 31, 2026.** <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Patterns_Cheat_Sheet.html>. Supports policy decision and enforcement responsibilities, trusted context, server-side checks, and denial when no valid decision is available.
7. **OWASP Authorization Policy and Data Distribution Cheat Sheet, living page, accessed December 31, 2026.** <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Policy_And_Data_Distribution_Cheat_Sheet.html>. Supports attribute ownership, freshness, propagation, and stale policy or relationship risks.
8. **OWASP Authorization Decisions and Output Handling Cheat Sheet, living page, accessed December 31, 2026.** <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Decisions_And_Output_Handling_Cheat_Sheet.html>. Supports decision binding, list/search/export/count/batch coverage, safe failures, query scope, and bounded cache reuse.
9. **OWASP Insecure Direct Object Reference Prevention Cheat Sheet, living page, accessed December 31, 2026.** <https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html>. Supports object checks for client-controlled IDs, scoped lookup, existence-hiding, and tests. Complex IDs do not replace authorization.
10. **OWASP API Security Top 10, API1:2023 Broken Object Level Authorization and API3:2023 Broken Object Property Level Authorization.** <https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/> and <https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/>. Supports object checks for client IDs and object-property authorization. This is the dated 2023 API risk taxonomy.
11. **OWASP Logging Cheat Sheet, living page, accessed December 31, 2026.** <https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html>. Supports logging security events while protecting secrets and unnecessary sensitive data.

## Product documentation examples

12. **Open Policy Agent, _Policy Testing_, living documentation, accessed December 31, 2026.** <https://www.openpolicyagent.org/docs/policy-testing>. Supports OPA's product-specific test framework and permit/deny cases. Rego behavior is not universal.
13. **Cedar, _Policy validation_, living documentation, accessed December 31, 2026.** <https://docs.cedarpolicy.com/policies/validation.html>. Supports Cedar schema and policy validation before evaluation, and shows the need for well-formed requests and entity data. Cedar guarantees do not apply to other engines.

## Limits

- RBAC, ABAC, and ReBAC are design models. A label alone does not establish that an implementation enforces the intended policy.
- Model names do not guarantee the freshness, completeness, tenant isolation, query semantics, or failure behavior of a specific product.
- Project, organizational, regulatory, and contractual requirements may add controls beyond these engineering references. The consuming project must identify the requirements that apply to it.

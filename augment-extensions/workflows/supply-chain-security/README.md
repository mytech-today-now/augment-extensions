# Software Supply-Chain Security Workflow

Project-agnostic guidance for understanding, producing, verifying, and maintaining the software and services used to build and deliver a release.

## Overview

This workflow connects software composition, build provenance, artifact signatures, dependency findings, and supplier reviews to release and consumption decisions. It helps teams identify what evidence to collect, who reviews it, how to handle uncertainty, and when to reassess a decision.

The consuming project owns its threat model, required checks, risk thresholds, trusted identities, retention rules, vendor requirements, release gates, and approval authority. Adapt the workflow to the project's products, build systems, data, users, operating environment, and legal obligations. Do not copy a sample into policy without that review.

This module is static guidance. Linking it does not install a scanner, create an SBOM, inspect a package, sign or verify an artifact, evaluate a supplier, configure a pipeline, or enforce a release gate.

## Operating workflow

1. **Set scope and authority.** Identify software products, source repositories, release channels, build platforms, dependency classes, suppliers, consumers, accountable owners, and authorized decision makers.
2. **Describe the delivered composition.** Generate an SBOM for the release. Associate it with the source revision and exact artifact, validate its structure and content, assess its coverage, and state known gaps.
3. **Record how it was built.** Retain provenance that identifies the output, source, builder, relevant build definition and inputs, and supported process details. Protect any parameters that could contain sensitive information.
4. **Establish artifact trust.** Sign the artifact and relevant attestations using managed identities. Before use, verify the exact artifact digest, signature, expected signer or builder, and the consuming project's trust policy.
5. **Manage dependencies.** Scan direct and transitive dependencies and relevant licenses. Triage findings in context, assign owners, remediate or mitigate, and rescan after changes. Time-bound and review any accepted exception.
6. **Assess suppliers.** Match the depth of review to supplier criticality, access, data, and service impact. Verify evidence scope and freshness, record gaps, define conditions, and monitor changes.
7. **Review the release evidence.** Confirm that required checks passed for the candidate artifact. Hold and escalate failures, missing evidence, stale findings, or identity mismatches through the project's release process.
8. **Retain and revisit.** Store the evidence bundle with controlled access and retention. Reassess after a release change, new advisory, key event, supplier incident, product change, or other project-defined trigger.

## Evidence to retain

Keep enough information to reproduce the decision and identify the exact software reviewed. Depending on the project, the record may include the source revision, lockfiles and resolved dependency sources, SBOM and completeness notes, artifact digest, provenance and its verification result, signature verification details, scan and license findings, exception approvals, supplier assessment evidence, owners, timestamps, release decision, and follow-up dates.

Record evidence references and outcomes without copying signing keys, credentials, private certificates, personal data, or unnecessary supplier-confidential information into the module record. Follow the consuming project's data classification and retention requirements.

## Contents

### Rules

- [Scope, roles, and risk](rules/01-scope-roles-and-risk.md) - Establish boundaries, owners, decision authority, and project-specific policy.
- [SBOM lifecycle](rules/02-sbom-lifecycle.md) - Generate, validate, associate, assess, retain, and refresh release inventories.
- [Build provenance](rules/03-build-provenance.md) - Record the build and verify provenance against the artifact and expected process.
- [Signing and verification](rules/04-signing-and-verification.md) - Manage signing identities and verify artifact trust before use.
- [Dependency scanning and exceptions](rules/05-dependency-scanning-and-exceptions.md) - Find, triage, fix, rescan, and govern dependency findings.
- [Vendor risk assessment](rules/06-vendor-risk-assessment.md) - Assess suppliers according to criticality, access, evidence, and change.
- [Release operations and evidence](rules/07-release-operations-and-evidence.md) - Assign stage gates, evidence, response, escalation, and reassessment.

### Examples

- [Examples index](examples/README.md) - Explains the purpose and limits of the included synthetic examples.
- [Supply-chain review record template](examples/supply-chain-review-record-template.md) - An adaptable record of scope, artifacts, evidence, decisions, exceptions, and owners.
- [Fictional release review](examples/fictional-release-review.md) - A synthetic scenario that holds a candidate after signature verification fails.

## Standards and reference material

These sources describe formats and practices that may help a project make compatible choices. They do not select the consuming project's policy or prove that a particular artifact is trustworthy.

- [SPDX specifications](https://spdx.dev/use/specifications/) - Open specifications for communicating bill of materials information.
- [CycloneDX specification overview](https://cyclonedx.org/specification/overview/) - Specification and serialization format references for CycloneDX BOMs.
- [SLSA Build track basics](https://slsa.dev/spec/v1.2/build-track-basics), [provenance](https://slsa.dev/spec/v1.2/provenance), and [verifying artifacts](https://slsa.dev/spec/v1.2/verifying-artifacts) - Build evidence concepts and consumer verification guidance.
- [in-toto Attestation Framework specification](https://github.com/in-toto/attestation/tree/main/spec) - Attestation, statement, envelope, and bundle concepts.
- [Sigstore threat model](https://docs.sigstore.dev/about/threat-model/) - Identity and verification trust limits for Sigstore deployments.
- [NIST SP 800-218, Secure Software Development Framework](https://csrc.nist.gov/Pubs/sp/800/218/Final) - Secure development practices that can be integrated into different life cycles.
- [NIST SP 800-161 Rev. 1 Update 1, Cybersecurity Supply Chain Risk Management Practices](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final) - Risk-based supply-chain assessment and management guidance.

Check each source's current revision and scope before adopting a requirement. Select an SBOM format and version that the producing and consuming systems can create, validate, exchange, and interpret. Keep a compatibility plan for changes to formats and verification policy.

## Installation

Link the module to a consuming project:

```sh
augx link workflows/supply-chain-security
```

Search, inspect, or browse the static guidance:

## Usage

```sh
augx search "software supply chain"
augx show workflows/supply-chain-security README.md
augx gui
```

Without Augx, read this README and the rules that apply to the decision. The module does not replace the consuming project's security, procurement, release, incident response, or records policies.

## Version

Module version: 1.0.0.

## Character Count: 55,143

The verified recursive count includes every visible file in this module, including `module.json` and this README. The same value is maintained in `module.json`.

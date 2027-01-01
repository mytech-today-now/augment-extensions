# Fictional Release Review: Unexpected Signer

> **Synthetic example only.** This scenario does not describe a real product, supplier, artifact, finding, signature, scan, or production release. Names are fictional. No digest or live result is provided.

## Scenario

The fictional project **Maple Board Service** prepares a candidate package named `maple-board-service-example.tgz`. The project has a local release policy that requires a matching artifact digest, reviewed SBOM, current dependency scan, build provenance from an approved builder, and a valid signature from the release identity before publication.

The release owner confirms that the candidate's SBOM and scan refer to the current source revision and exact artifact digest. The provenance statement's subject matches that digest and identifies the same revision. The digest value is intentionally omitted from this teaching example. The provenance signature is valid, but the verified signing identity is the project's test identity rather than the release identity authorized for publication. The release record has no approved exception for this mismatch.

## Evidence review

| Check | Synthetic observation | Status |
|---|---|---|
| Source and artifact association | The fictional reviewer compares the exact candidate digest with the SBOM and provenance subject. The value is intentionally omitted here. | Verified in this scenario only |
| SBOM | The record states the expected format, scope, source revision, validation result, and evidence location. | Ready for the fictional release owner's review |
| Dependency scan | The fictional scan covers the resolved candidate dependency set. No real advisory identifier or result is claimed. | Ready for the fictional release owner's review |
| Build provenance | The fictional verifier matches the subject to the candidate and confirms the approved source revision. | Pass in this scenario only |
| Artifact signature | The signature is cryptographically valid but identifies a test identity not permitted by the fictional release policy. | Fail |
| Supplier review | The owner records the supplier evidence scope and a follow-up because one document is older than the project's review condition. | Open follow-up |

## Decision

**Outcome: HOLD.** The release owner does not publish, deploy, or distribute the candidate because the signing identity fails the project's stated release policy. A valid signature by an unexpected identity is not an acceptable substitute. The failure remains recorded as a failure, and no risk exception is assumed.

The signing and build owners investigate the release workflow and confirm whether the candidate came from an approved build. If correction is authorized, the project rebuilds or signs through its approved release identity, creates a new evidence bundle tied to the resulting artifact digest, and repeats the required provenance, signature, dependency, and SBOM checks. A reviewer checks the exact candidate and signer policy again. The project makes a fresh release decision from the new evidence.

The supplier owner separately obtains or evaluates current evidence under the project's supplier review process. That follow-up is tracked with an owner and review condition; it does not erase or bypass the signature failure.

## Why this example is limited

Every project name and observation above is invented for teaching. The example does not establish that a scanner ran, that an artifact exists, that a signature was actually checked, or that any policy is appropriate for another project. A consuming project must replace the scenario with verified local evidence and its authorized decision process.

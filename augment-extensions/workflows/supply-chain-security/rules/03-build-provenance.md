# Build Provenance

Build provenance describes claims about how an artifact was produced. It can help identify the source, build process, inputs, and builder associated with output. Provenance may be incomplete or incorrectly trusted, so consumers must inspect and verify it against an explicit policy.

## Define the claim

For each release path, decide what the producer can reliably observe and what a consumer needs to verify. Depending on the build system and selected format, record:

- The exact output artifact identity, normally a cryptographic digest of the released bytes.
- The source repository and immutable revision used, including relevant submodules or source archives.
- The build type and a stable reference or digest for the build definition, workflow, or recipe.
- Resolved dependencies and other material inputs with identities or digests where available.
- The builder identity and version, invocation identifier, time window, and relevant platform details.
- External parameters that affect the build, represented without leaking credentials or unrelated sensitive values.
- The evidence schema and predicate type needed to interpret the record.

Document which fields are guaranteed, optional, derived, unavailable, or outside the builder's view. Avoid adding unreviewed free-form values that could expose secrets or make the claim ambiguous. Keep build logs and supporting records under the project's access and retention policy.

## Generate close to the build

Prefer provenance produced by the controlled build platform from observed source, inputs, and execution, rather than a record assembled later from unverified claims. Protect the build definition and the process that signs or publishes provenance. Restrict who may change release workflows, inputs, or builder configuration, and record those changes.

Use a stable, documented build type so consumers can interpret parameters. Preserve the generated statement, its signature or envelope, the subject digest, and references to supporting logs or definitions. If provenance is incomplete, record what is missing and why rather than filling values from memory.

## Verify before acceptance

For the exact candidate bytes, have the consumer or an approved independent verifier:

1. Recompute or obtain the artifact digest through a trusted path and require the provenance subject to match it.
2. Validate the statement and predicate type against the selected schema and version.
3. Verify the attestation signature and expected builder identity using configured trust roots and policy.
4. Confirm the source repository and revision match the reviewed release source and intended ref.
5. Inspect build type, definition, inputs, and external parameters against the expected process. Check that critical inputs are identified at the level the project requires.
6. Compare relevant claims with independent release metadata, build logs, or reproducible evidence where available.
7. Record which checks passed, failed, were unavailable, or could not be established.

The verifier should be configured with trusted identities and allowed values outside the untrusted artifact or attestation. Do not let an artifact select its own trust root or policy. A signed claim proves only what its signature and trust policy establish about the signer and subject; it does not prove that the builder was uncompromised, all inputs were benign, or the result is free of vulnerabilities.

## Respond to invalid or incomplete evidence

Hold an artifact from the protected use when required provenance is absent, malformed, mismatched, signed by an untrusted builder, inconsistent with the reviewed source, or missing policy-critical inputs. Preserve the artifact digest, attestation reference, verifier version and policy, observed result, owner, and escalation. Request corrected evidence through the trusted build process. Do not fabricate provenance, accept an unrelated artifact's record, or retry by weakening the verification policy.

Reverify when artifact bytes, provenance, builder identity, trust roots, source, or relevant policy changes. Mark previous results stale if later changes invalidate their scope.

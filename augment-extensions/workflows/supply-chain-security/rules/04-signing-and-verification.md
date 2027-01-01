# Signing and Verification

Signatures can help detect changes and associate artifacts or attestations with a signing identity. Trust still depends on the identity, key custody, verification procedure, trust roots, revocation information, and local policy. Verify the exact artifact before publication, deployment, installation, or execution when the project requires it.

## Define trust policy first

For each artifact class and release channel, document:

- Which artifact and attestation types require signatures.
- Which signing identities, issuers, builders, or release roles are trusted for that type.
- Which trust roots and verification data are authoritative, how they are updated, and who approves changes.
- Which digest algorithms and signature or envelope formats are accepted.
- How verification checks identity, artifact subject, certificate or key status, time constraints, transparency evidence when required, and policy.
- How to handle unavailable trust data, revoked or compromised keys, identity-provider incidents, and historical signatures.

The project owns whether a key-based, managed keyless, hardware-backed, or other signing model fits its threat model and operating constraints. A signing service or a recognized email or account identity is not automatically trusted for every artifact. Define the exact identity policy independently of an artifact's claims.

## Protect and operate signing identities

Keep private keys and identity credentials out of source repositories, build logs, images, examples, chat, and ordinary configuration. Use project-approved protected key storage or short-lived workload identity. Limit signing authority to the release path that needs it, separate administrative control from routine signing where practical, and audit identity and policy changes.

Define issuance, enrollment, use, rotation, deactivation, backup, and revocation procedures before relying on signatures. Restrict who can request signatures and which workflows may invoke the signer. Monitor for unexpected signing activity and protect any tokens used to request signatures according to the consuming platform's guidance.

Plan for compromise. Identify how to stop new signatures, revoke or distrust affected material, update verifier trust policy, notify consumers, determine the affected time window, and re-evaluate artifacts that were accepted under the identity. Preserve enough historical evidence to distinguish signatures made before and after the event without continuing to trust compromised credentials.

## Sign the intended subjects

After the final artifact bytes are fixed, calculate or obtain their digest through the approved build or release path. Sign the artifact or a statement that binds the artifact's exact digest to the relevant claim. Sign attestations using an identity whose authority and purpose are clear. Record the signing identity, artifact digest, signature or bundle reference, signing time where meaningful, and verification policy version.

Do not sign a mutable tag or name without binding it to an immutable digest. Do not rebuild or repackage after signing without creating a new artifact identity and repeating the required signatures and checks. Keep signed data, artifact bytes, and identity evidence associated without exposing private key material.

## Verify at the consumption boundary

Before accepting or executing an artifact, verify:

1. The digest of the exact bytes matches the signed subject.
2. The signature and its envelope are valid under supported cryptographic and format rules.
3. The signer identity, issuer, builder, or workflow matches the project's policy for this artifact and release channel.
4. The certificate, key, trust root, revocation state, and required transparency or inclusion evidence meet that policy.
5. The signature is associated with an allowed source, release, or attestation and is not a replay of another artifact's signature.

Use verification software and trust material obtained through the project's approved path. Record the verifier and policy version, subject digest, identity result, verification time, result, and unresolved limitations. Recheck if the artifact changes or the trust policy or revocation state changes.

## Fail closed within the project's defined boundary

If a required signature is missing, invalid, mismatched, expired under policy, revoked, or tied to an untrusted identity, hold the artifact from the protected action and escalate to the release or security owner. If verification is unavailable, preserve the uncertain outcome and follow the project's documented fallback or hold policy. Do not report an unchecked signature as verified or bypass a gate to make a release pass.

Only an authorized person may approve an exception, and only through the consuming project's process. Record its precise artifact, scope, reason, compensating controls, owner, approver, expiration or review condition, and residual risk. An exception does not convert a failed cryptographic check into a pass.

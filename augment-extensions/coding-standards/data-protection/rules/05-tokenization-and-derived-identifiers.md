# Tokenization and Derived Identifiers

Use this rule when replacing a value with a token, digest, masked value, or other derived identifier. These techniques have different properties and should not be described as interchangeable.

## Distinguish the transformations

- **Encryption** transforms data so a party with the right key can recover it. Key access and ciphertext lifecycle determine the protection boundary.
- **Tokenization** substitutes a token for a value. A token service or lookup table may map it back to the original. That mapping is sensitive data.
- **Hashing** produces a digest intended to be one-way, but predictable or low-entropy inputs can be guessed by enumeration. Hashing does not automatically prevent correlation or re-identification.
- **Redaction** removes or masks information from a particular output. It does not protect the original source or other copies.
- **Pseudonymization** replaces direct identifiers while leaving a way, or a realistic external path, to associate records with a person or entity. Treat it as sensitive unless the project approves a different classification based on a documented assessment.

## Protect token mappings and token use

- Keep token-to-value mappings in a separate, access-controlled service or store. Limit mapping operations to the smallest set of identities and purpose-specific APIs.
- Apply the project's classification, encryption, access, audit, retention, backup, and deletion rules to the mapping as well as to tokens and original values.
- Choose a reviewed tokenization method that meets uniqueness, scope, reversibility, and availability needs. Do not invent a token format or use sequential, predictable identifiers where guessing would reveal data or permit unauthorized lookup.
- Scope tokens to their intended purpose or tenant when feasible. Reusing the same token across systems can enable correlation even when the value is not directly disclosed.
- Specify expiry, rotation, revocation, recovery, and deletion behavior. Decide what happens to dependent records when the mapping is removed.
- Avoid returning a token as an authorization capability. A guessed, copied, or leaked token must not by itself grant access to the underlying value.

## Match the technique to the need

Use tokenization when a consuming system needs a substitute reference and an approved service can control any re-identification path. Use encryption when authorized recovery of the value is required. Use hashing only for a suitable comparison or integrity use case, with an approved design for guessable inputs and correlation. Use redaction for output that no longer needs a field. None of these choices is a universal replacement for the others.

## Review re-identification and linkability

Assess what an observer can infer from token length, format, repetition, timing, metadata, surrounding attributes, and other datasets. Deterministic tokens can reveal when two records refer to the same source. Hashes of small input spaces can be reversed by guessing. A masked value can still reveal identity when combined with other fields.

Reviewers should identify where the original-to-token relationship is stored, who can use it, whether token reuse creates a cross-system join, and how copies and mappings are removed. Avoid claims such as anonymous, irreversible, or non-identifiable unless the project has a documented assessment supporting that exact claim.

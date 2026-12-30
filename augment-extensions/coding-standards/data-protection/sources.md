# Data Protection References

References checked on 2026-12-30. Standards and vendor documentation can change. Confirm current guidance for the consuming project's supported platforms and requirements before implementation. These references support technical guidance and do not establish legal compliance or certification.

## Transport security and service identity

- [RFC 9325: Recommendations for Secure Use of TLS and DTLS](https://www.rfc-editor.org/rfc/rfc9325.html): current IETF best current practice for deploying TLS and DTLS, including supported protocol versions and negotiation.
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525.html): procedures for representing and verifying application service identities in TLS.
- [RFC 8446: The Transport Layer Security Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446.html): the TLS 1.3 protocol specification. Use RFC 9325 for deployment recommendations.

## Key lifecycle and media sanitization

- [NIST SP 800-57 Part 1 Revision 5: Recommendation for Key Management](https://doi.org/10.6028/NIST.SP.800-57pt1r5): general key-management guidance, including key protection, lifecycle, backup, recovery, and compromise considerations.
- [NIST SP 800-88 Revision 2: Guidelines for Media Sanitization](https://doi.org/10.6028/NIST.SP.800-88r2): September 2025 guidance on sanitization methods, cryptographic erase, verification, and validation. It supersedes Revision 1.

## Logging

- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html): application logging guidance for event selection, data exclusion, access, retention, and protecting logs.

## Use of references

Follow the consuming project's approved cryptographic libraries, operating environment, provider configuration, and policy. This module does not select algorithms, enable controls, or guarantee that a provider's feature is configured or covers every data copy.

# 04. Navigate ASVS v5 control areas

## Purpose

Use this chapter map to find relevant parts of the selected standard. The names below are the ASVS v5.0.0 chapter names verified on 2026-12-31. Each `V` label is version-specific. The notes are original navigation hints, not official requirement wording or a complete checklist.

| Versioned chapter ID | Chapter name | Navigation hint |
|---|---|---|
| V1 | Encoding and Sanitization | Locate expectations related to encoding, injection prevention, sanitization, unsafe memory use, and deserialization. |
| V2 | Validation and Business Logic | Locate validation rules, business logic constraints, sequencing, and automation-related expectations. |
| V3 | Web Frontend Security | Locate browser-facing code and frontend security controls. |
| V4 | API and Web Service | Locate web service and API interfaces, message handling, and service-specific protocols. |
| V5 | File Handling | Locate upload, storage, processing, and download paths. |
| V6 | Authentication | Locate identity proofing and authentication behavior. |
| V7 | Session Management | Locate creation, renewal, expiration, and invalidation of authenticated sessions. |
| V8 | Authorization | Locate permissions and decisions that govern access to functions and data. |
| V9 | Self-contained Tokens | Locate handling and validation of tokens that carry their own claims. |
| V10 | OAuth and OIDC | Locate roles and flows that use OAuth or OpenID Connect. |
| V11 | Cryptography | Locate cryptographic use, algorithms, and key handling. |
| V12 | Secure Communication | Locate protections for communication between application components and peers. |
| V13 | Configuration | Locate secure configuration and deployment-related expectations. |
| V14 | Data Protection | Locate safeguards for sensitive data through its use and lifecycle. |
| V15 | Secure Coding and Architecture | Locate architecture, dependency, defensive coding, and concurrency expectations. |
| V16 | Security Logging and Error Handling | Locate security event logging, log protection, and error handling expectations. |
| V17 | WebRTC | Locate expectations for applications that include WebRTC components. |

## Apply the map carefully

- Begin with the architecture and review question from Rule 01, then inspect the exact sections in the chosen release.
- Do not mark a chapter in or out of scope just from its title. Confirm whether the application uses the relevant behavior or component.
- Do not infer a requirement identifier, wording, or level from this map. Confirm it in the official ASVS release and cite the version with the reference.
- If a topic spans chapters, record the relationship rather than forcing it into one category.
- A chapter that appears irrelevant from current evidence may still need an explicit applicability decision or a **Needs evidence** disposition.

The official [ASVS v5.0.0 release](https://github.com/OWASP/ASVS/tree/v5.0.0_release/5.0) is the authority for chapter structure and detailed expectations.

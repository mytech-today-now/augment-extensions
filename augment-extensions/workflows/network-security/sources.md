# Sources

These primary publications provide background for the questions in this workflow. They do not prescribe a universal topology, policy, approval path, risk threshold, or technology. Confirm applicability, current revisions, local requirements, and official implementation documentation before using any reference for a real decision.

Sources checked on 2027-01-01:

- [NIST SP 800-41 Rev. 1, Guidelines on Firewalls and Firewall Policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final), final, September 2009. Background on firewall policy and its lifecycle. This is an older publication; check current local requirements and official documentation for the firewall implementation being reviewed.
- [NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final), final, August 2020. Provides an abstract zero-trust architecture and deployment models. It is useful context for avoiding implicit trust based only on network location; it is not a required topology.
- [NIST SP 800-207A, A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Cloud Environments](https://csrc.nist.gov/pubs/sp/800/207/A/final), final, September 2023. Discusses application and service identity alongside network parameters. Its specific cloud-native models are examples, not requirements for every project.
- [NIST SP 800-215, Guide to a Secure Enterprise Network Landscape](https://csrc.nist.gov/pubs/sp/800/215/final), final, November 2022. Surveys enterprise network security concepts and architectures, including microsegmentation. Use it as context rather than as a deployment recipe.
- [CISA, The Journey to Zero Trust: Microsegmentation in Zero Trust, Part One: Introduction and Planning](https://www.cisa.gov/sites/default/files/2025-07/ZT-Microsegmentation-Guidance-Part-One_508c.pdf), Version 1.0, July 29, 2025. Provides planning context for microsegmentation in zero-trust programs. Its scope does not make it a universal requirement or validate a particular control.
- [IETF RFC 9325, BCP 195, Recommendations for Secure Use of Transport Layer Security (TLS) and Datagram Transport Layer Security (DTLS)](https://www.rfc-editor.org/rfc/rfc9325.html), November 2022, as updated by [RFC 9852](https://www.rfc-editor.org/rfc/rfc9852.html), July 2026, and [RFC 10015](https://www.rfc-editor.org/rfc/rfc10015.html), July 2026. These documents provide protocol recommendations within their stated scope. Check the updates and the consuming project's supported protocols and compatibility needs rather than copying a version setting into every service.

## Documentation-only example addresses

- [IETF RFC 5737, IPv4 Address Blocks Reserved for Documentation](https://www.rfc-editor.org/rfc/rfc5737.html), January 2010, defines the TEST-NET-1, TEST-NET-2, and TEST-NET-3 blocks used in the synthetic scenario. These values are for documentation, not operational addressing.

The workflow paraphrases these sources as review prompts. Their use does not establish compliance, certify an architecture, or prove that a policy is deployed or effective. For a consuming decision, verify any current publication updates and the applicable official platform documentation.

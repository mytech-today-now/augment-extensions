# Data, Network, and Secrets

Apply the consuming project's data classification, residency, privacy, and retention requirements before selecting AWS storage, network, logging, or key-management services. AWS services and default configurations vary; confirm behavior in the service guide for the actual resource and Region.

## Protect data in transit and at rest

- Require TLS for network paths carrying protected information. Validate certificates and use supported protocol settings. Avoid insecure transport fallbacks in production clients.
- Select at-rest encryption based on the data classification, ownership, audit, separation, and recovery requirements. Use the service's supported encryption configuration and confirm what data and metadata it covers.
- Use AWS KMS keys when the project needs customer-managed access control, key policy review, auditability, or lifecycle control. Default service-managed encryption can be appropriate when it satisfies the requirements. Do not require a customer-managed key without a use case.
- Scope KMS key policies and grants to the required principals and operations. Plan key rotation, backup, deletion safeguards, and recovery with the data owner. Key deletion can make protected data unavailable.
- Design backups and replicas with the same classification and access restrictions as the source. Replication can cross account or Region boundaries and can add cost or data residency obligations.

## Store and retrieve secrets safely

- Store runtime secrets in an approved secret-management system, such as AWS Secrets Manager or Systems Manager Parameter Store when it meets the project's needs. Grant retrieval to the narrow workload role and scope it to the required secret or path.
- Prefer dynamic retrieval or supported injection mechanisms over placing secret values in source, templates, command-line arguments, build logs, or unencrypted environment files.
- Define ownership, rotation, version transition, availability, and emergency revocation behavior. Handle rotation overlap safely if clients may cache values.
- Keep secret values and tokens out of error messages, telemetry attributes, support bundles, and user-visible diagnostics.

## Control network paths and public access

- Model data flows and required ingress, egress, service endpoints, and administrative paths. Use VPCs, subnets, security groups, network ACLs, private endpoints, or public endpoints according to the system architecture and service support.
- Do not assume that placing a resource in a VPC makes it private. Inspect route tables, load balancers, endpoint policies, resource policies, DNS, and service-specific public-access settings together.
- Make public exposure explicit, narrow, and reviewed. Block public access by default where compatible with the workload. Verify effective exposure after configuration changes.
- Use resource policies and endpoint policies as additional boundaries where supported, while checking their interaction with identity policies and service behavior.

## Minimize sensitive data in logs

- Log operation names, outcomes, safe identifiers, and correlation data needed for diagnosis. Redact or omit credentials, session tokens, personal data, request bodies, and secret-bearing query parameters.
- Set log access, encryption, retention, and deletion controls to the classification and incident-response requirements. Avoid indefinite retention by default.
- Review traces and metrics for attributes copied from request or response payloads. Instrumentation can expose data even when application log statements do not.

## Example data review

```text
classification -> approved Region and service -> access boundary -> encryption -> retention
```

The sequence is a review prompt. Apply the project's data classification and residency requirements at each step.

## References

- [Amazon S3 data protection and encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html)
- [IAM policy types and permissions](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)
- [AWS KMS best practices](https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/introduction.html)
- [AWS Secrets Manager best practices](https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html)

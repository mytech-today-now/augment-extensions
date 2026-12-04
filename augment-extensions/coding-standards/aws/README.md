# AWS Coding Standards

Project-agnostic, cross-language guidance for building and operating workloads on Amazon Web Services (AWS). This module complements language-specific standards. The consuming project's approved architecture, security and compliance requirements, delivery process, and supported language, SDK, and infrastructure tool remain authoritative.

## Overview

### Scope

Use these rules when reviewing AWS identity and permissions, SDK calls, data protection, resilience, infrastructure changes, operations, or cost. Apply only the controls relevant to the workload and verify service-specific or version-sensitive details against the linked AWS documentation.

AWS is a cloud platform, not a programming language. This module deliberately has no language mapping. Pair it with the consuming project's language or framework module when syntax, package versions, testing tools, or runtime behavior matter.

## Contents

1. `rules/01-account-boundaries-and-identity.md` covers account and environment boundaries, federation, temporary credentials, IAM scope, and root access.
2. `rules/02-sdk-and-api-patterns.md` covers credential providers, client configuration, pagination, timeouts, retries, idempotency, and errors.
3. `rules/03-data-network-and-secrets.md` covers encryption, KMS decisions, secret storage, network boundaries, public access, retention, and logs.
4. `rules/04-resilience-and-recovery.md` covers quotas, failure domains, recovery objectives, duplicate events, queues, and regional strategy.
5. `rules/05-infrastructure-change-safety.md` covers repeatable IaC, review, environment separation, state, drift, updates, deletion, and secrets.
6. `rules/06-operations-cost-and-validation.md` covers operational signals, incident response, cost controls, testing evidence, and tradeoffs.

## Usage

```sh
augx link coding-standards/aws
augx show coding-standards/aws
```

The module manager can search for `AWS`, `Amazon Web Services`, `IAM`, or `Well-Architected`, browse its metadata and static assets, then link or unlink it. Browsing and linking require no AWS account, credentials, SDK, or deployment tools. Linking does not execute examples or contact AWS.

## Setup

No AWS CLI, SDK, credentials, account, or additional Augx package is required to read or link this guidance.

## Examples

- `examples/iam/scoped-s3-read.json` grants one illustrative workload read access to objects under one named prefix. Add permissions only when the application needs them.
- `examples/cloudformation/s3-ingest-bucket.yaml` shows an unnamed bucket with public access blocking, explicit default encryption, versioning, and retention on stack deletion or replacement.

These files are static review material. They are not deployment-ready for every account. Review principal trust, data classification, key ownership, retention, cost, partition, organization policy, and recovery needs before adapting them. Do not deploy an example without the consuming project's normal approval and change process.

## Design reference

The [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) is a review aid for operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability. It helps structure workload tradeoffs. It does not replace the project's requirements or make one architecture suitable for every workload.

## Primary AWS references

- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) and [root user best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
- [IAM policy types and permissions](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html) and [permissions boundaries](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
- [AWS SDK standardized credential providers](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html) and [retry behavior](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)
- [AWS SDK pagination](https://docs.aws.amazon.com/sdkref/latest/guide/feature-pagination.html)
- [Blocking public access to Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [Amazon S3 data protection and encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html)
- [SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html) and [dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
- [CloudFormation best practices](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html) and [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)
- [AWS Billing and Cost Management](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/) and [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Well-Architected Framework pillars](https://docs.aws.amazon.com/wellarchitected/latest/framework/the-pillars-of-the-framework.html) and [availability and recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html)

AWS documentation is updated over time. Recheck the service guide and SDK-specific guide for the version and Region used by the consuming project.

## Character Count

The verified recursive character count is 35,195 characters.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for its initial scope.

# Operations, Cost, and Validation

Design operations and cost controls around the workload's users, data, risk, and support model. The AWS Well-Architected Framework can help structure a review across operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability.

## Make the workload operable

- Define service-level objectives, useful health signals, ownership, on-call escalation, and recovery actions before production rollout.
- Choose metrics, structured logs, traces, and audit records that answer operational questions. Examples include CloudWatch metrics and alarms, CloudTrail activity, service-specific logs, and distributed tracing. Enable only the signals needed by the workload and its obligations.
- Set thresholds from expected behavior and impact. Alert on actionable conditions such as exhausted capacity, sustained errors, growing queue age, failed backups, or unexpected permission changes.
- Keep dashboards and alarms for dependencies and recovery paths. Test notification routing and runbooks instead of assuming a created alarm reaches a responder.
- Review IAM and account activity through the organization's approved audit process. Protect audit data from unauthorized modification and apply the required retention period.
- Do not claim compliance from enabling a service or adopting a reference architecture. Validate the actual scope and evidence with the project's compliance owner.

## Manage cost with measured tradeoffs

- Estimate request volume, storage, data transfer, logs, backups, idle capacity, and recovery copies. Revisit estimates when traffic or retention changes.
- Use budgets, cost allocation tags, cost reports, or account-level allocation where available and useful. Define owners for alerts and keep high-risk spend visible.
- Choose capacity, storage classes, retention, and managed services from measured demand and operational needs. Include migration, data retrieval, inter-Region transfer, and support costs in comparisons.
- Remove unused resources through the approved lifecycle process. Use lifecycle or retention policies only after confirming data access, recovery, legal hold, and customer requirements.
- Do not sacrifice required security, availability, or recovery objectives solely to lower cost. Document tradeoffs and obtain the required owner approval.
- Consider sustainability alongside cost and performance when choosing resource size, utilization, data retention, and architecture, consistent with the workload's goals.

## Separate types of validation evidence

- Use static checks, policy analysis, unit tests, mocked service clients, and local emulators to test logic and configuration without AWS access where practical.
- Validate permissions, integrations, quotas, regional behavior, deployment plans, and operational alarms in an approved non-production AWS account when local tests cannot establish them.
- Treat a successful mock, template parse, or local plan as local evidence only. It does not prove that a live account policy, service integration, or production rollout will succeed.
- Require the consuming project's normal approval and deployment controls for production changes. Record the exact account, Region, artifact, approver, observed result, and rollback status in the deployment evidence.
- Never use credentials or make AWS changes just to browse or link this module. Its examples are read-only static files.

## Example evidence record

```text
claim -> environment -> exact check -> observed result -> evidence limits
```

Keep mock, non-production account, and production deployment evidence distinct.

## References

- [AWS Well-Architected Framework pillars](https://docs.aws.amazon.com/wellarchitected/latest/framework/the-pillars-of-the-framework.html)
- [AWS Billing and Cost Management](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [CloudFormation best practices](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html)

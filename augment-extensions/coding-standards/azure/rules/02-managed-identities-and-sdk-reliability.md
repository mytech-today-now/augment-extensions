# Managed Identities and SDK Reliability

Use the Azure SDK, API version, and language already approved by the consuming project. Client authentication, retries, paging, polling, cancellation, and thread safety can differ across SDKs, services, and versions. Verify the exact package documentation rather than assuming one language's defaults apply everywhere.

## Prefer workload identity without embedded credentials

- For supported Azure-hosted workloads, prefer a system-assigned or user-assigned managed identity over a client secret, certificate file, storage key, or connection string embedded in application configuration.
- Choose the managed identity type from its lifecycle and sharing needs. A system-assigned identity follows its Azure resource lifecycle. A user-assigned identity can have a separate lifecycle and be attached to multiple supported resources, which also makes its permissions available to each attached resource.
- Grant the identity only the Azure RBAC permissions needed at the smallest supported scope. Restrict who can attach the identity to workloads, because attachment can expose its grants to that workload.
- For local development, use the organization's approved developer identity and the SDK's documented credential mechanism. Make production identity selection explicit in the deployed environment. Do not silently fall back to an unrelated developer, environment, or cached credential when authentication fails.
- Never commit access tokens, client secrets, certificates, private keys, SAS tokens, connection strings, or credential files. Avoid printing credentials, signed URLs, authorization headers, or secret-bearing configuration during errors and debugging.

## Configure service clients and endpoints

- Construct clients according to the selected SDK's documented lifetime, concurrency, and disposal rules. Reuse clients when the library supports it rather than creating one for each request.
- Keep tenant authority, cloud, subscription, resource endpoint, API version, and service endpoint explicit in configuration where they can vary. Validate allowed values and fail closed when a required target is missing.
- Keep custom endpoints, proxies, transports, and credential providers environment scoped. Prevent a test emulator or local endpoint from being selected in production by a silent fallback.
- Bound page size, response size, concurrency, batch size, polling rate, and in-flight operations according to the service contract and workload budget. Follow continuation tokens until the service indicates that enumeration is complete.
- For Azure Resource Manager long-running operations, use the SDK's documented polling abstraction and honor cancellation and operation deadlines.

## Retry safely and understand outcomes

- First inspect the service SDK's built-in retry policy, transient-error classification, retry-after handling, attempt limits, and timeout behavior. Prefer it when it meets the workload requirement. Avoid stacking a second retry loop around an SDK policy without calculating the combined attempts and total deadline.
- Retry only transient failures and throttling responses when the operation is safe to repeat. Use bounded backoff, jitter where supported, and a total caller deadline. Honor service-provided retry timing when the SDK documents that behavior.
- Do not retry authentication, authorization, validation, or other permanent client errors as if they were temporary outages. Avoid retrying after cancellation or when the remaining latency budget cannot accommodate another attempt.
- Treat a timeout after a write as an unknown outcome. Use service-supported idempotency keys, conditional requests, or an operation-specific reconciliation read before submitting a potentially duplicate change.
- For queue, event, or workflow consumers, make handlers idempotent and define duplicate delivery, poison message, and partial completion behavior. SDK retries do not make application side effects exactly once.
- Preserve sanitized Azure error codes, service request IDs, operation names, and correlation identifiers for diagnosis. Avoid logging full request or response bodies when they may contain customer data or secrets.

## Test reliability behavior

- Use local fakes or mocks to cover pagination, polling, retry ceilings, throttling, cancellation, timeouts, duplicate submissions, and ambiguous outcomes.
- Use a separate, approved non-production environment only when a service behavior cannot be established offline. Record the target and cleanup requirements. Do not describe mocks as evidence of live Azure service behavior.

## Bound the operation

```text
operation deadline = caller deadline - elapsed time
attempt timeout < remaining operation deadline
retry only when the outcome and operation are safe to repeat
```

Choose concrete values from the service contract, SDK policy, and caller latency budget.

## Review references

- [Managed identity best practice recommendations](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations)
- [Azure RBAC best practices](https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices)
- [Recommendations for handling transient faults](https://learn.microsoft.com/en-us/azure/well-architected/design-guides/handle-transient-faults)
- Check the selected Azure SDK and service documentation for current credential, client lifetime, paging, long-running operation, retry, and timeout behavior.

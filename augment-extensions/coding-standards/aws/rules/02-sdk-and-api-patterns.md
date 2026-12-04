# SDK and API Patterns

Use the AWS SDK version and language already approved by the consuming project. Check that SDK's current developer guide for provider availability, pagination interfaces, retry defaults, timeout behavior, and supported service operations. Do not assume every AWS SDK implements identical defaults.

## Configure credentials, clients, and Region

- Prefer the SDK's standard credential provider chain, which can use profiles, federation, role assumption, container credentials, or instance roles where supported. Avoid passing secret values directly into client construction.
- Configure the AWS Region from an explicit application setting or the deployment environment. Validate that it is allowed for the workload and data. Do not silently choose a different Region when configuration is missing.
- Reuse service clients according to the SDK's documented lifecycle and thread-safety rules. Avoid creating a new client for each request unless the SDK or workload requires it.
- Keep endpoint overrides, custom HTTP clients, proxy settings, and credential providers explicit and environment-scoped. Do not allow test endpoints or local credentials to leak into production configuration.

## Bound request work

- Consume paginated operations until the service returns no continuation token. Do not assume the first response contains the complete result set.
- Set connection, request-attempt, and overall operation deadlines where the SDK exposes them. Choose values from the caller's latency budget and retry policy. Cancellation and shutdown should stop work where the SDK supports it.
- Bound concurrency, batch size, in-flight work, response size, and memory use. Respect service quotas and throttling rather than attempting unbounded parallel requests.

## Retry safely

- Understand the selected SDK's retry mode, retryable error classification, attempt limit, backoff, jitter, and retry quota. Prefer supported SDK retry behavior over a second overlapping retry loop.
- Retry only transient or throttling failures that are safe for the operation. Use bounded exponential backoff with jitter when implementing application-level retries.
- Treat retries as additional requests that can repeat side effects. Use service idempotency tokens or application-level idempotency keys where available. For non-idempotent operations, reconcile the outcome before resubmitting after an ambiguous timeout.
- Set an overall deadline and make cancellation effective. Retries must not continue after the caller no longer needs the result or the remaining budget is exhausted.

## Handle responses and errors

- Check the operation's documented response and error model. Distinguish caller validation, authorization, missing resources, throttling, transient service failures, and unknown outcomes.
- Preserve useful request identifiers and sanitized error codes for support. Do not log secret values, full request bodies containing sensitive data, signed URLs, tokens, or unrestricted response payloads.
- Return errors with enough context for the caller to choose a safe action. Do not convert authorization failures or invalid requests into success-shaped empty results.
- Test pagination, retry limits, throttling, timeout, cancellation, duplicate submission, and partial outcomes with local fakes or mocks where suitable. Use an approved non-production account only when a behavior cannot be established locally.

## Example request budget

```text
overall deadline = caller deadline - time already spent
attempt timeout < remaining overall deadline
```

Choose values from the workload's latency budget and the selected SDK's timeout model.

## References

- [AWS SDK standardized credential providers](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html)
- [AWS SDK retry behavior](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)
- Check the developer guide for the actual SDK and service. For example, [AWS SDK for Java 2.x best practices](https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/best-practices.html) documents its timeout controls.

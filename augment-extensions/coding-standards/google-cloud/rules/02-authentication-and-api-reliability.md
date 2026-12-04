# Authentication and API Reliability

Use the identity and client lifecycle supported by the selected runtime and Google API. Keep credential selection, authorization, request behavior, and error handling visible in code and operational configuration.

## Select credentials for the execution environment

- On Google Cloud compute that supports an attached service account, prefer the attached workload identity and ADC. Give that service account only the roles needed by the workload.
- For external CI, hosted runners, or workloads outside Google Cloud, prefer Workload Identity Federation with the external identity provider. Restrict the provider condition and principal attributes to the intended repository, workload, or subject. Use service-account impersonation only when direct federated resource access does not fit the API or platform.
- For local development, use an individual developer identity through the approved ADC flow. `gcloud` CLI credentials and ADC credentials are separate. If local testing needs a production-like service identity, use narrowly authorized service-account impersonation rather than downloading a private key.
- Understand ADC's search order for the selected library. A `GOOGLE_APPLICATION_CREDENTIALS` setting can select a credential configuration before local user ADC or an attached service account. Verify which identity a process actually uses in each environment.
- Treat service-account private keys as high-risk secrets. Do not commit them, bake them into images, store them in source control, or distribute them to CI. If an exception is unavoidable, document the owner, narrow scope, storage, access, rotation, expiry or revocation, and detection plan. Follow organization policy for key creation.
- Do not treat OAuth scopes as a replacement for IAM role design. Check which credentials the service and library use and which permissions are effective on the target resource.

## Configure clients and bound requests

- Construct reusable API clients according to the selected library's lifecycle guidance. Reuse connection pools when supported and close clients or transports when the runtime requires it.
- Pin supported client library versions in the consuming project. Verify endpoint, API version, authentication modes, transport, and retry defaults against that version's documentation.
- Follow page tokens until exhaustion when a list API is paginated. Bound page size, total records, elapsed time, and memory use for untrusted or large inventories. Do not assume the first page is complete.
- Set a request deadline and an overall operation budget. Include connection, server processing, retry delay, and downstream work in the budget. Cancel abandoned work where the library supports cancellation.
- Understand the service quota and the library's retry behavior. Add concurrency limits, queueing, or backpressure when a client can exceed request, project, or regional quotas.

## Retry only when the operation is safe

Retry transient failures only within a bounded deadline and attempt budget. Use the API's retry guidance, exponential backoff with jitter, and any server-provided retry delay. Do not repeatedly retry invalid arguments, permission denials, missing resources that cannot appear, or other permanent errors.

Before retrying a write, determine whether it is idempotent or requires a request ID, generation precondition, etag, or other concurrency token. A timeout can mean that the server completed a write but the response was lost. Reconcile by reading durable state or use the service's conditional operation instead of blindly sending another write. Make event consumers safe for duplicate delivery where the service contract permits redelivery.

Map errors to actionable outcomes. Preserve status, structured reason, request or trace identifier, and retryability where safe. Do not log credentials, access tokens, full sensitive payloads, or unredacted authorization headers. Avoid exposing internal API errors to end users.

## Review references

- [How Application Default Credentials works](https://cloud.google.com/docs/authentication/application-default-credentials)
- [Workload Identity Federation](https://cloud.google.com/iam/docs/workload-identity-federation) and [federation best practices](https://cloud.google.com/iam/docs/best-practices-for-using-workload-identity-federation)
- [Securely manage service accounts](https://cloud.google.com/iam/docs/best-practices-service-accounts)
- [Troubleshoot Google Cloud API usage](https://cloud.google.com/apis/docs/troubleshooting)
- Service-specific example: [Cloud Storage retry strategy](https://cloud.google.com/storage/docs/retry-strategy)

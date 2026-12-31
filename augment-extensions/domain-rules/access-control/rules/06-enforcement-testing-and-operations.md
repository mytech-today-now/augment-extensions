# Enforcement, Testing, and Operations

## Enforce decisions on every protected path

Enforce at a trusted boundary that can check the exact subject, action, resource, tenant, and context. A separate policy decision point can decide, but the component performing the operation must enforce and handle failures safely.

Apply policy to every path: alternate APIs, resolvers, lists, searches, exports, batches, workers, webhooks, admin, retries, and recovery. UI visibility cannot protect server resources. Authorize before returning data or causing side effects, and scope queries to the permitted tenant and resources.

For asynchronous work, carry bounded, verifiable context or re-evaluate authority when the job executes. A worker identity does not authorize the requester's action. Make system-initiated authority explicit.

## Prevent stale decisions and race conditions

Document policy, attribute, relationship, and token caches. Set a freshness bound or version and invalidation mechanism that meets the revocation objective. Key decisions by subject, action, resource, tenant, relevant context, and policy version. Never reuse an allow for a different decision tuple.

For mutations, prevent state changes between check and commit from authorizing stale work. Recheck in the transaction or use concurrency control. A client preflight or earlier request does not authorize a later mutation.

Specify what happens when a policy service, attribute source, identity provider, relationship store, or cache is unavailable. Do not let a timeout or parse failure become an allow. If a bounded cached decision is an approved availability tradeoff, document its maximum staleness, eligible actions, revocation behavior, monitoring, and recovery test.

## Keep denial consistent and useful

Deny when policy is absent, required inputs are missing, a token is invalid, binding fails, an action is unknown, or the decision cannot be trusted. Avoid disclosing object existence, tenant membership, or policy details. Distinguish authentication failure from denial only when safe.

Never log raw tokens, session identifiers, keys, authorization headers, sensitive claims, or unnecessary personal data. Log a correlation reference, subject, action, resource type, policy version, outcome, and safe reason category as needed. Restrict access and retention and protect audit integrity.

## Build tests from the policy

For each rule, write at least one allowed case and denied cases that differ by one relevant input. Use synthetic identities and isolated fixtures. Cover, as applicable:

- Cross-user and cross-tenant reads, writes, lists, searches, exports, nested resources, and bulk operations.
- Missing, stale, conflicting, or client-controlled roles, ownership, tenant, and context attributes.
- Role assignment, role removal, ownership transfer, invitation, delegation, and administrative paths.
- Expired, logged-out, invalidated, revoked, wrong-audience, and wrong-scope sessions or tokens.
- Stale cached grants, policy updates, relationship changes, concurrent state changes, and queued work.
- Replayed requests, duplicate side effects, mismatched DPoP or certificate binding, unavailable policy dependencies, and alternate routes.

Use isolated synthetic data. Policy unit tests do not prove route coverage; add enforcement-boundary and bypass regression tests. Record what each test does and does not prove.

## Monitor and review policy changes

Treat policy, role, relationship, and cache changes as sensitive. Require accountable review, version history, allow and deny regression tests, controlled rollout, monitoring, and rollback or containment. Monitor unexpected allows, denial spikes, dependency failures, revocation delay, and policy drift without exposing sensitive telemetry.

Review permissions and service identities regularly and after organizational changes. Remove unneeded grants and assign an owner and review date to residual risks.

# Edge Functions and Secrets

## Validate the Caller at the Function Boundary

Edge Functions are HTTP handlers behind a platform gateway and run in a Deno-compatible environment. The gateway and function configuration affect routing and JWT checks; application logic still owns authorization for the action it performs [21][22].

As of the 2026-12-24 source check, the function guide describes verify_jwt as enabled by default. Confirm the setting for each function and the installed CLI version. Do not disable JWT checks just to make a failing request work. Public webhook functions need a deliberate public route plus provider-signature validation, replay protection where supported, input validation, and rate controls [21][22].

- Derive identity from a verified token, not an arbitrary request body field.
- Check resource ownership or tenant membership before accessing data.
- Use a user-scoped client when the request should obey the caller's RLS policies.
- Use a privileged client only when necessary and add explicit authorization and data filters before the privileged operation.
- Return minimal error details and avoid reflecting tokens or provider responses.

## Store Secrets Outside Source

Local functions can read configured values from the documented local environment file. Add real environment files to ignore rules and use unmistakable placeholder names in examples. Store hosted function secrets through the documented project secret mechanism. Do not commit their values, print them, add them to generated artifacts, or pass them through browser-visible responses [23].

Supabase reserves names beginning with SUPABASE_ for injected variables. Choose a distinct application name such as PAYMENT_PROVIDER_TOKEN for custom secrets and confirm current provider rules before deployment [23].

The static handler outline in examples/functions/edge-handler.ts is not a deployed function and does not contact any service. Replace its app-defined authentication and authorization checks only with an implementation reviewed for the target runtime.

## Local Review and Deployment

Use the local functions serve workflow for iteration and tests before considering deployment. A function deployment changes hosted code and must use the same explicit target, review, and authorization gate as any other hosted operation. This module's examples do not contain a deploy command.

```text
Request -> verify caller -> authorize action -> validate input -> use least-privileged client
Secret -> server or function runtime only -> never browser, repository, logs, or output
```

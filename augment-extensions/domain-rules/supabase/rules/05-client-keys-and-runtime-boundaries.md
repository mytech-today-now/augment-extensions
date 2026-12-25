# Client Keys and Runtime Boundaries

## Identify the Application and the User

An API key identifies the application component making a request. Supabase Auth identifies a signed-in user. A publishable key does not by itself authenticate a person, and using it does not make a signed-in person's request anonymous [2].

Use the current publishable key for code shipped to a browser, mobile device, desktop app, or other public environment. Anyone can read a key bundled into public code. Its presence is not an access-control policy. Limit its reach with least-privilege grants, RLS policies, schema exposure, and service-specific controls [2][4].

Keep secret API keys on a server or another controlled backend. They bypass RLS and can reach privileged data. The legacy service_role key has equivalent elevated risk. Never put either credential in browser code, mobile bundles, a public repository, an example value, a log, a generated artifact, or client-visible error output [2][3].

## Current and Legacy Terminology

As of the official source check on 2026-12-24, Supabase documentation identifies publishable keys and secret keys as the current key types and says the legacy anon and service_role keys are being deprecated in early 2027. Creating new keys does not automatically revoke a project's legacy keys. Recheck the migration guide and project settings before changing keys [2][3].

- A publishable key maps to the anon role when no Supabase Auth user token is present and to authenticated when a user token is present.
- A secret key maps to an elevated service_role context that bypasses RLS.
- Legacy anon is public and must be protected through the same access controls as a publishable key.
- Legacy service_role is a secret credential and must be treated like an elevated secret key.

Do not infer privileges from a key's visual prefix alone. Confirm its configured key type, associated runtime, and current provider documentation.

## Keep User and Server Clients Separate

Use a user-scoped client when a backend operation should respect the caller's RLS policies. Introduce a privileged client only for a concrete administrative need. Before using it, authenticate and authorize the caller in trusted server code, validate requested resources, and add explicit ownership or tenant filters where applicable.

The static JavaScript example in examples/clients/client-boundaries.ts illustrates public configuration separation. It does not select a framework, persist sessions, or connect during module browsing. Adapt it only after choosing the consuming project's supported SDK and runtime.

## Incident Response

If an elevated key reaches a client or public artifact, treat it as compromised. Follow the provider's current rotation and incident process, inspect project audit and access logs, and invalidate exposed credentials. Removing the string from the latest source file does not remove it from previous commits, build outputs, caches, or logs.

## Boundary Review Example

Keep public and server configuration in separate runtime boundaries:

```text
browser bundle: project URL + publishable key
trusted server: project URL + secret key
```

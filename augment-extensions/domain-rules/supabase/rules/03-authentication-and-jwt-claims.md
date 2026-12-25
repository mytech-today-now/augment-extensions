# Authentication and JWT Claims

## Separate Identity from Authorization

Supabase Auth authenticates a person and issues access and refresh tokens. The access token carries claims used by other platform services and by database policies [7][8]. A valid login does not decide which rows, objects, channels, or business actions the user may access.

- Verify the identity at each trust boundary that needs it.
- Make authorization decisions in the relevant database policy, service policy, or server handler.
- Do not accept a user ID, role, tenant, or ownership claim merely because it appears in a request body.
- Test missing, expired, malformed, anonymous, and cross-user credentials as well as successful sign-in.

## Treat Claims as Signed Snapshots

An access token is a signed snapshot of claims issued at a point in time. Updating account or authorization data does not rewrite tokens already held by clients. If policy depends on changed claims, define and test how a new token is issued and how old tokens are handled [8][9].

Supabase distinguishes user metadata from application metadata. Authenticated users can update raw_user_meta_data, so do not use that field as an authorization source. Application metadata is managed by trusted server-side flows, but claim changes may still not appear in an already-issued token until it is refreshed [6][9].

Do not decode a JWT and trust its claims without verifying its signature, issuer, audience, expiry, and expected subject at the server boundary. Use the documented Auth or platform verification method that matches the token signing configuration. Be cautious about calling Auth remotely for every request when a documented local verification mechanism is available; verify key rotation and refresh behavior for the target project.

```text
Authenticated identity: validated user token
Authorization: policy or handler decision for this resource and action
```

## Session and Token Handling

Access tokens and refresh tokens are credentials. Keep them out of application logs, URLs, analytics payloads, screenshots, and error reports. Use the consuming framework's documented secure storage and server cookie patterns. Do not select a framework or persistence strategy from this generic module alone.

Review inactivity timeout, maximum session lifetime, single-session settings, MFA requirements, refresh behavior, and sign-out semantics in the project configuration. A signed-out session can still have a JWT that remains valid until expiry unless the consuming design checks revocation or applies a short enough lifetime [8].

## Test Authorization Separately

Write tests for each distinct Auth state and resource boundary. Confirm that one user's token cannot read or modify another user's rows, and that an anonymous or malformed request fails closed. Include token refresh after custom-claim changes and check that server-side admin actions remain explicit.

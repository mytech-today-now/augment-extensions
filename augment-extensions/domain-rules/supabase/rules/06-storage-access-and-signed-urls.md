# Storage Access and Signed URLs

## Treat Storage as Its Own Authorization Surface

Supabase Storage uses policies on storage.objects to authorize object operations. Access is denied until an applicable policy permits the requested operation. A database policy on an application table does not automatically authorize a corresponding object path [15].

Buckets are private by default. Private downloads require the caller's JWT and a matching policy, or a signed URL issued after the policy check. Public bucket downloads bypass object-policy checks and are available to anyone who has the object's public URL. Other operations on public buckets, including listing, upload, update, move, and delete, still use access policies [16].

- Use a private bucket for user-specific or sensitive content.
- Constrain policies by the operation, bucket, ownership, and path convention that the application actually uses.
- Test upload, overwrite, list, download, signed URL creation, copy, move, and delete separately.
- Do not treat an unguessable object path as authorization.

## Handle Signed URLs as Bearer Credentials

A signed URL provides time-limited access to an object. Whoever holds the URL can use it during its lifetime without the usual per-request policy check. Keep the lifetime as short as the workflow allows and avoid copying signed URLs to logs, analytics, public pages, or long-lived records [15][17].

The issuer must have permission to create the URL. Test that a user cannot issue a URL for another user's object. Object changes or signing-key rotation have provider-specific invalidation behavior; do not claim that one individual URL can always be revoked immediately [17].

## Separate Visibility from Listing

A public bucket makes downloads public, but listing remains a distinct operation. A broad SELECT policy can reveal object names and metadata even if the application only intended public downloads [15][16]. Limit listing and mutation permissions to the callers that need them.

```text
Object authorization review:
1. Identify bucket visibility and request type.
2. Identify the caller identity and object ownership rule.
3. Verify the exact Storage operation's required policy.
4. Test allowed and denied cases with separate users.
```

Use Storage's documented APIs for object operations. Do not manipulate provider-managed object metadata through undocumented direct table writes.

# Roles, Privileges, and Row Security

## Separate ownership, migration, and runtime access

- Model PostgreSQL roles deliberately. A role without `LOGIN` can own objects or group privileges; a login role represents a connection identity. Use a dedicated owner or migration role and a narrower runtime role where the deployment permits it.
- Grant only the database, schema, table, sequence, and function privileges the runtime path needs. Schema `USAGE` and object privileges are distinct. Avoid broad grants, superuser, and `BYPASSRLS` for application connections.
- Review ownership as well as grants. Owners can change or drop their objects, and changing a grant does not change ownership.
- Treat default privileges as creator-specific and future-facing. Check the role that creates each object and verify existing objects separately. Do not assume a default privilege change retroactively updates existing objects.
- Apply connection authentication and network controls through the approved server or provider configuration. Do not use trust authentication or expose an unrestricted listening interface as a shortcut. Protect remote connections with the project's validated TLS policy.
- If a `SECURITY DEFINER` function is necessary, review ownership, `EXECUTE` grants, object qualification, and a safe fixed `search_path`. Keep the function body narrow and test it under the intended role.

## Use row-level security as one layer

- Enable row-level security on tables that require per-role row filtering and define policies for each command path that needs access. With RLS enabled and no applicable policy, normal row access is denied by default.
- Test as the actual runtime role. Table owners normally bypass policies unless row security is forced; superusers and roles with `BYPASSRLS` bypass them. `TRUNCATE` is not filtered by row policies.
- Check both `USING` and `WITH CHECK` behavior for reads and writes. Include tests for inserts, updates, deletes, no matching policy, cross-tenant keys, and each role that can access the table.
- Never treat an application-set custom setting as proof of identity when an untrusted party can issue arbitrary SQL under the same database role. A setting such as `app.tenant_id` is only a trustworthy policy input when a protected application boundary derives it from authenticated identity and controls the database session.
- RLS does not replace ordinary grants, authentication, network controls, or application authorization. Document and test the combined boundary.

```text
Privilege review checklist, not a ready-to-run grant script:
- owner role: owns application objects; does not serve normal requests
- migration role: can perform approved schema changes
- runtime role: receives only the object privileges required by the application
- reporting role: receives only approved read access, if reporting is separate
```

Role design and authentication vary with server version and hosting model. See [database roles](../sources.md#roles-authentication-and-security), [client authentication](../sources.md#roles-authentication-and-security), [TLS](../sources.md#roles-authentication-and-security), and [row security policies](../sources.md#roles-authentication-and-security).

# Data API Grants and Row Security

## Check Both Access Layers

For Data API access, PostgreSQL privileges determine whether a role may reach an object. RLS policies then restrict the rows visible or writable by an eligible role. A missing grant normally produces a permission error; a policy that matches no rows can return an empty result [4][5][26].

Review schema exposure, role grants, RLS, views, functions, and request identity as separate controls. A table outside an exposed schema may still be reachable through another connection path. A table in an exposed schema without RLS can expose every row to any role with a grant [5][6].

- Enable RLS on every exposed table that is reachable by client roles and needs row authorization.
- Grant only the operations and objects the application needs.
- Write an explicit policy for each operation and intended role.
- Review default privileges and grants on newly created objects.
- Test every allowed and denied role against realistic but synthetic rows.

## Write Policies That Fail Closed

Use USING to restrict existing rows and WITH CHECK to constrain rows created or changed by INSERT and UPDATE. Policies are table-scoped; a policy on one table does not secure another table, a storage object, a Realtime channel, or an Edge Function.

An unauthenticated request has no user ID for auth.uid(). A comparison with NULL does not match rows. Do not add an auth.uid() is null allowance to make an unauthenticated request succeed. Scope policies to explicit roles and assert the intended owner, tenant, or membership relationship [5].

PostgreSQL combines permissive policies with OR by default and restrictive policies with AND. Adding a broad permissive policy can expand access even when a restrictive policy exists. Check policy composition against the target PostgreSQL version and role membership rules [26].

```sql
-- Conceptual policy expressions from a reviewed table design.
USING (owner_id = (select auth.uid()))
WITH CHECK (owner_id = (select auth.uid()))
```

See examples/migrations/notes-policies.sql for a complete fictional table example. It is static teaching material and must only be applied to a disposable local database.

## Review Views, Functions, and Elevated Roles

RLS is not a complete application security boundary. Table owners can bypass row policies unless the database design applies the relevant owner and FORCE ROW LEVEL SECURITY rules. Supabase secret keys and the legacy service_role resolve to a privileged role that bypasses RLS [2][26].

Review views, security-definer functions, RPC endpoints, triggers, and service clients for alternate privilege paths. View behavior depends on PostgreSQL version and security-invoker settings [7]. A privileged function must validate its caller, constrain its input, and access only the intended data.

Keep the Augx guidance for shared PostgreSQL privilege and policy mechanics synchronized with domain-rules/postgresql. Use this module for Supabase role mapping, API exposure, and platform-specific behavior.

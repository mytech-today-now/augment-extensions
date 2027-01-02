# Scope, Owners, and Inventory

Start from an authorized scope and the consuming organization's existing inventory. The inventory may be a repository, service, environment, credential class, or a connected set of systems. Record its source, freshness, owner, and known gaps.

## Identify relevant credential types

Consider only types relevant to the project, such as passwords, API tokens, database credentials, session-signing keys, OAuth client secrets, SSH keys, private certificates, service-account credentials, encryption keys, recovery codes, and deploy credentials. Keep credential values out of the inventory. An approved name, type, owner, access scope, rotation process, and safe reference are usually more useful than the value.

Distinguish secrets from public configuration such as a public service URL or a documented public key. A test fixture is not automatically safe: confirm that it is clearly synthetic and cannot authenticate. Use placeholders like `EXAMPLE_ONLY_NOT_A_SECRET`, not copied production values or realistic-looking tokens.

## Map locations and boundaries

For each in-scope credential class, identify relevant repositories and branches, services, environments, trust boundaries, build and deployment paths, and authorized sources of inventory evidence. Consider source files, local configuration, development tooling, CI settings, package and image builds, runtime delivery, logs, backups, and external copies where the local review scope permits.

Do not query a credential store or scan an external system merely because it might contain useful context. Use only sources the owner and local policy authorize. Record omitted sources as gaps rather than assuming they are clean.

## Establish ownership and local policy

Identify who owns the credential, the consuming service, access approval, response coordination, revocation, replacement, verification, and records. Follow the local incident, change, privacy, access-control, and retention processes. Do not invent severity labels, deadlines, approval roles, or exceptions.

If ownership, authorization, or policy is missing, record the gap and route it to the locally accountable authority. A missing owner or undocumented credential is not permission to inspect or change it.

## Inventory checklist

1. Name the authorized repository, service, environment, and trust boundary.
2. Identify relevant credential types and the approved source for each inventory fact.
3. Assign a credential owner, service owner, and response route.
4. Record safe metadata and mark inaccessible sources as unknown.

## Maintain the inventory

Use a system approved by the organization. Record only useful metadata: type, purpose, owner, consuming services, environments, access scope, lifecycle state, safe location reference, last reviewed time, and rotation or revocation owner. Restrict access to metadata when it reveals sensitive architecture or operations. Update the inventory when services, owners, boundaries, or credential use changes.

Synthetic metadata example. This is not a credential or a live inventory record:

```yaml
service: EXAMPLE_ONLY
credential_type: service API token
credential_owner: EXAMPLE_TEAM
credential_value: EXAMPLE_ONLY_NOT_A_SECRET
inventory_source: approved-reference
```

# Proposal

## Why

Consuming projects need focused, cross-language guidance for designing and reviewing authorization across users, services, resources, tenants, policy inputs, and asynchronous work. Existing broad security and data-protection guidance does not provide a complete, reusable treatment of RBAC, ABAC, ReBAC, object-level checks, privilege changes, revocation, and policy lifecycle.

## What Changes

- Add a versioned `coding-standards/access-control` module with actionable rules, synthetic pseudocode examples, source references, and a module-specific review checklist.
- Cover trusted server-side enforcement, deny-by-default, RBAC, ABAC, ReBAC, policy-as-code, object and tenant authorization, privilege escalation, caching, revocation, and privacy-conscious decision logs.
- Integrate the module through the existing manifest-driven CLI and GUI discovery, search, detail, static asset browsing, and link flows.
- Add focused integration and packaged-consumer coverage, maintain the catalogs and inventories, and document the capability in OpenSpec and the coordination manifest.
- Keep the module as static developer guidance. Do not add authorization enforcement, a provider, a policy engine, a framework dependency, or a module-specific GUI branch to Augx.

## Capabilities

### New Capabilities

- `coding-standards/access-control`: Project-agnostic guidance for designing, implementing, testing, and reviewing authorization controls.

### Modified Capabilities

None.

## Impact

The change adds module documentation, examples, metadata, OpenSpec records, a focused CLI integration test, and maintained catalog and package-verifier entries. It relies on the current manifest-driven module discovery and GUI asset contract. It introduces no runtime API, dependency, authentication system, authorization enforcement, policy language, or provider integration.

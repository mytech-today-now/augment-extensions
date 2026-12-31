# Access Control and Authorization Guidance

## Overview

Project-agnostic guidance for authorization policy design, threat modeling, zero-trust access, session and token security, enforcement, and operations. Use it when deciding who or what may perform a specific action on a particular resource and under which trusted conditions.

This module complements `domain-rules/security` with access-control decisions and complements `domain-rules/api-design` with policy and resource-boundary guidance. Use `domain-rules/database` and `domain-rules/postgresql` for database design and engine-specific controls, and `domain-rules/supabase` for Supabase behavior. This module does not replace those sources or make their platform claims.

## Contents

- Six numbered rules cover policy foundations, threat modeling, zero-trust patterns, session lifecycle, token security and binding, and enforcement, testing, and operations.
- Static examples include a fictional multi-tenant threat model, a policy decision table, and an authorization test matrix.
- [sources.md](sources.md) lists direct primary references checked on 2026-12-31. Recheck version-sensitive guidance before adopting it.

## Scope and limitations

The guidance applies across languages, frameworks, identity systems, and deployment models. It explains RBAC, ABAC, and relationship-based access as design choices without requiring a policy language, service, or vendor. It does not implement an authorization engine, identity provider, session manager, or token client. Static guidance and examples do not establish that a consuming application is secure.

The guidance complements language- and framework-specific coding standards without prescribing implementation patterns. It focuses on architecture, authorization threat analysis, trust boundaries, sessions and tokens, and operating the controls.

## Installation

Install the Augx CLI globally if it is not already available:

```bash
npm install --global @mytechtoday/augment-extensions
```

## Usage

From a project with Augx installed:

```bash
augx search authorization
augx show domain-rules/access-control
augx validate domain-rules/access-control
augx link domain-rules/access-control
augx list --linked
```

Use `augx unlink domain-rules/access-control` to remove the guidance. Open `augx gui`, search for access control or authorization, select this module, then browse its README, rules, sources, or examples. The generic GUI shows these files as static text. Browsing or linking does not execute examples, contact an identity provider, configure a policy, or change application access.

## Adaptation

Choose controls from the consuming system's threat model, authoritative identity and policy sources, supported protocol versions, availability requirements, and revocation goals. Keep authentication, authorization, and enforcement responsibilities clear. Test both grants and denials at every relevant resource boundary, including background and administrative paths.

## Character count

The verified recursive character count is 46,824 characters.

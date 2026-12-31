# Access Control Review Workflow

Project-agnostic workflow guidance for taking authorization from design through implementation review, automated and manual assessment, monitoring, and reassessment.

## Overview

Authentication establishes or verifies identity. Authorization determines whether a subject may perform an action on a resource under stated conditions. Use this workflow to make the authorization requirements, enforcement, evidence, and operational review fit together across the consuming project's lifecycle.

This module is static guidance. It does not enforce authorization, configure an identity system, provision or revoke permissions, run scanners, monitor a live service, or certify security or compliance. The consuming project's policies and risk decisions remain authoritative.

## Workflow

1. **Scope and design:** identify protected resources, actions, subjects, service identities, tenants, access paths, trust boundaries, policy inputs, owners, and expected allow and deny behavior. Select a suitable model based on demonstrated requirements.
2. **Implementation:** enforce policy at trusted points that protect the real operation or resource. Cover relevant object, function, tenant, background, and alternate access paths. Treat client-controlled policy inputs as untrusted.
3. **Automated review and testing:** inspect policy and enforcement changes and test both permitted and denied operations, including relevant failure, cross-resource, cross-tenant, and privilege-change cases.
4. **Manual review:** compare intent with implementation, tests, and evidence. Record scope, evidence, findings, unresolved risks, outcome, and follow-up using the consuming project's existing terms.
5. **Monitoring and reassessment:** choose signals and review triggers in proportion to local risk. Minimize sensitive log data and use monitoring to inform incident handling and reassessment, not replace periodic access or policy review.

## Contents

- [Scope and authorization design](rules/01-scope-and-authorization-design.md)
- [Implementation review](rules/02-implementation-review.md)
- [Automated review and testing](rules/03-automated-review-and-testing.md)
- [Manual review](rules/04-manual-review.md)
- [Monitoring and reassessment](rules/05-monitoring-and-reassessment.md)
- [Synthetic authorization review record](examples/authorization-review-record.md)
- [Optional references](sources.md)

## Related guidance

Use the [Security Review Workflow](../security-review/README.md) for broader change-level security review topics. Pair this workflow with the consuming project's chosen application security and access-control implementation guidance where available. This module focuses on lifecycle coordination and evidence rather than duplicating implementation-specific rules.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/access-control-review
```

No runtime, provider, identity system, policy engine, scanner, or additional dependency is required to read or link the module.

## Usage

Search for authorization guidance, inspect the module, and link it if useful:

```sh
augx search authorization
augx show workflows/access-control-review README.md
augx link workflows/access-control-review
```

In `augx gui`, search for access control or authorization, inspect this module's details, and browse its declared rules, example, and source list. Browsing and linking display static text; they do not run a review or change project policy or permissions.

## Limitations

This workflow does not prescribe mandatory review roles, approval chains, risk scores, regulatory scope, vendors, tools, monitoring intervals, or log retention periods. Select them under the consuming project's policy and applicable requirements. Following this guidance does not guarantee a secure system or regulatory compliance.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains 23,279 characters. The declared count is maintained in [module.json](module.json).

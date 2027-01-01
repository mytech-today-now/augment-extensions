# Authorization, Scope, and Rules of Engagement

## Obtain explicit authority

Do not begin testing until the appropriate asset owner and organizational authority have explicitly authorized the engagement through the organization's process. The authorization should identify what is approved, by whom under local policy, for what period, and with what limits. Confirm that the people granting approval have authority for the assets and activities involved.

Keep authorization evidence in the organization's approved record system. This module, an assessment plan, a vendor agreement, an email that does not meet local approval rules, or permission for one asset does not by itself establish authority for every target or method.

If ownership, approval, the authorized period, or an action boundary is uncertain, pause the affected activity and seek direction from the responsible organization. Do not treat silence as approval.

## Make scope precise

Record in-scope and excluded items in terms that the responsible people and testers can distinguish before activity begins. As applicable, identify:

- asset names or identifiers, owner, environment, region, tenant, account, network, application, and relevant address or endpoint ranges;
- whether production, staging, development, shared, or customer environments are included;
- third-party services, hosting, identity, payment, telecom, cloud, or integration dependencies and the permission required for each;
- test identities and their permitted privileges, data, and lifecycle;
- excluded assets, actions, data, tenants, users, and environments;
- known ownership gaps, ambiguous boundaries, and discovery conditions.

Do not infer permission to test a neighbor, shared address, tenant, provider, or linked service from proximity or common branding. If an in-scope asset resolves to an excluded or third-party service, stop that path and use the agreed escalation process.

## Record rules of engagement

The approved rules of engagement should specify, in language each participant can follow:

- the assessment window, start and end conditions, and timezone;
- allowed and prohibited method categories, including any special limits for validation;
- test intensity, concurrency, request rates, resource limits, or other impact boundaries where relevant;
- approved test accounts, source addresses, connection paths, and access restrictions where relevant;
- which data may be accessed as proof, and the minimum collection and storage needed;
- how testers, asset owners, operations, monitoring teams, provider contacts, and escalation responders communicate;
- the agreed escalation contact or route, including how urgent safety or exposure concerns are raised;
- objective stop conditions such as unexpected service instability, exposure of sensitive data, an out-of-scope asset, an unexpected third-party system, or a direction from an authorized contact;
- how activity pauses, who can direct a stop, and what decision is needed before any resumption;
- cleanup, access removal, evidence transfer or deletion, reporting, retesting, and closure expectations under local policy.

Do not invent universal approval roles, severity thresholds, response deadlines, retention periods, or incident contacts. Use the organization's actual rules and records. The [checklist](../examples/rules-of-engagement-checklist.md) is a prompt to review omissions, not an approval.

## Control changes

Any change to targets, methods, intensity, timing, data handling, provider personnel, or other agreed boundary must be reviewed and authorized before the changed activity proceeds. Record the updated decision using the organization's process and make sure affected participants receive it. If the change is pending, continue only work that remains clearly covered by the existing approval.

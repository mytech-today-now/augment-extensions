# Synthetic Review Scope Worksheet

**Illustrative only.** This worksheet is fictional and is not evidence of an actual assessment.

## Review record

- **Example system:** Paper Basket Demo, a made-up note-organizing service.
- **Review question:** Illustrate how an owner might scope a code and design review before selecting individual ASVS expectations.
- **ASVS reference:** ASVS v5.0.0 is shown only as a synthetic example. A real review must confirm the stable release and project-selected version when work begins.
- **Verification level:** Not selected in this fictional record. The example intentionally leaves this as an owner decision.
- **Review date and source revision:** Not established. No repository or application was inspected for this example.

## Illustrative boundary

- **Included in the hypothetical review:** a fictional browser interface, a fictional service API, and the hypothetical application source and test fixtures in `src/`, `api/`, and `tests/`.
- **Architecture and data:** the fictional service stores notes under a fictional account boundary. No real data, account, or deployment is involved.
- **Interfaces:** hypothetical browser sessions and an API used by that browser.
- **Trust boundaries:** fictional user-to-service traffic and service-to-storage access.
- **Deployment context:** not included. No cloud, network, identity provider, production environment, or runtime system was inspected.

## Illustrative evidence list

These are invented artifact names to show a record format. They do not exist as evidence for this worksheet.

| Evidence | Hypothetical use | Limitation |
|---|---|---|
| `docs/example-architecture.md` | Sketch the fictional components and flows. | Does not prove deployed topology. |
| `src/example-api/` | Review hypothetical request handling. | Static source review only. |
| `tests/example-api/` | Identify hypothetical test coverage. | No test was run for this worksheet. |
| `deploy/example-policy.yaml` | Would inform a configuration review if supplied. | Not supplied or inspected. |

## Open decisions and exclusions

- The level and exact applicable expectations require an owner decision.
- Deployment, production behavior, third-party services, and external security testing are excluded from this illustration.
- If configuration or runtime evidence becomes necessary, record it as **Needs evidence** until it is supplied and reviewed.

## Example completion note

This worksheet demonstrates scope fields only. It reaches no security, ASVS, or compliance conclusion.

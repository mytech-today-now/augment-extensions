# Synthetic Example: Next.js Pages Router to App Router

**Illustrative planning example only.** `Cedar Market` is fictional. Its route list and release plan are synthetic. No Next.js command or migration was run, no target API is prescribed, and no test result is claimed.

## Goal and version gate

The fictional team wants to move selected routes from the Pages Router to the App Router while preserving user-visible contracts and its release recovery path. The example intentionally does not name a Next.js release. Before planning implementation, the team reads the exact `next`, React, and related package resolutions from its manifest and lockfile, records the candidate target release, and checks the official migration and API documentation for that target. If the candidate does not support a required behavior or the documentation is ambiguous, the route remains blocked for an owner decision.

The official Next.js migration guide describes incremental adoption. The team must still verify the behavior for its pinned target and check which router owns each route before relying on coexistence.

## Synthetic inventory and route contracts

| Route or shared surface | Current behavior to record | Target questions before moving |
|---|---|---|
| `/` | Static landing page, global navigation, title and social metadata | Which layout owns shared UI? Does the new route render the same language, links, metadata, and accessibility behavior? |
| `/catalog/[slug]` | Dynamic item route with build-time path selection and a defined missing-item response | How are parameters discovered and validated? What do caching, freshness, revalidation, and unavailable-item behavior need to remain? |
| `/account` | Authenticated request-time content and account-specific data | Which work must remain server-side? How are cookies, headers, redirects, and unauthorized states handled in the pinned target? |
| `/api/search` | Existing API endpoint with request and response contract consumed by an older client | Is it still needed? If moved, can the target preserve method, status, body, authentication, rate limits, CORS, and client compatibility? |
| Shared application shell | Providers, global CSS, fonts, error handling, and analytics currently registered in shared Pages Router files | Which pieces belong in a root or nested layout? Which depend on client-only behavior? What stays in place for unmigrated routes? |
| Request interception | One synthetic locale redirect and security-header rule | Confirm the target release's supported request-interception mechanism and runtime. Keep redirect and header tests for both migrated and unmigrated paths. |

The team also inventories environment variables, build and deploy settings, middleware or equivalent request interception, API consumers, route-level tests, analytics, search indexing, accessibility expectations, monitoring, and rollback ownership.

## Incremental migration plan

1. **Baseline and version evidence:** Record the lockfile resolutions, source route behavior, build output, user flows, metadata, cache and freshness expectations, request contracts, and available test results. Review version-matched official documentation for route conventions, layouts, loading and error behavior, rendering boundaries, data fetching and caching, metadata, request interception, and route handlers.
2. **Prepare the root shell:** Draft the target layout and provider placement in a reviewable change. Verify document language, shared styles, fonts, auth boundary, analytics, and global error behavior. Keep the current shell for pages still owned by the Pages Router. Do not delete or move shared files until the team confirms which router consumes them.
3. **Move one low-risk route:** Select `/` only if the owners confirm its dependencies and route ownership are understood. Keep its existing acceptance checks. Compare canonical URL, content, navigation, metadata, accessibility, loading behavior, and production-like rendering before moving another route.
4. **Move the dynamic catalog route:** Map the existing path source and missing-item behavior to the selected target version. Test known, unknown, malformed, and newly published slugs. Verify whether data is static, request-time, or cached and whether refresh behavior matches the source contract. Do not infer cache defaults from a later release's documentation.
5. **Move the authenticated route and endpoint only if justified:** Check server and client boundaries, auth, cookies, headers, redirects, secrets, and request-scoped data. Preserve the endpoint if existing consumers still depend on it. If a new route-handler or request-interception form is proposed, confirm the exact target version and its contracts before implementation.
6. **Cut over by reviewed route ownership:** Ensure only the intended router owns each public path. Deploy to the project's staging path, monitor agreed signals, compare route and data outcomes, and keep unmigrated Pages routes operating as planned. Proceed only after the owner accepts the evidence.

## Validation gates

For each moved route, choose and record the applicable checks:

- Unit and contract tests for route parameters, data transforms, status codes, and error mapping.
- Integration and end-to-end checks for navigation across both router areas, auth, redirects, missing content, search, and browser history.
- Loading, error, not-found, and retry behavior under slow or unavailable dependencies.
- Cache, freshness, revalidation, and build-time versus request-time expectations using the team's actual pinned version and deployment configuration.
- Client and server boundaries, hydration, secret exposure, session behavior, and network permissions.
- Metadata and canonical URL behavior, accessibility, performance, security, logs, and operational alerts where relevant.
- Deployment build, smoke checks, route ownership, rollback rehearsal, and data reconciliation if the change affects persisted state.

Every result is pending until the fictional team runs it. A successful build would not establish route parity, accessibility, freshness, security, or production readiness.

## Rollback and delayed cleanup

Before cutover, identify the last known deployable source release, how traffic or routing returns to it, and what happens to writes accepted by the target. Test the actual recovery path in an environment approved by the project. If target writes cannot safely be replayed or reversed, do not cut over until the owner accepts and tests a reconciliation or forward-fix plan.

Keep the old path, compatibility code, and source release available until the agreed observation and reconciliation gates pass. Retire old route files and shared configuration in a separate change after confirming no consumer, job, monitoring rule, or rollback path still depends on them.

## Evidence status

This example is a plan template. All version checks, route tests, deployment checks, owner approvals, and recovery exercises are pending for any real project.

# Official sources

Next.js and React documentation checked on 2026-12-10. Version-sensitive guidance follows these official pages and the consuming project's pinned dependencies.

## Versions and routers

- [Next.js support policy](https://nextjs.org/support-policy): supported release lines and lifecycle status.
- [Next.js 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16): request API, caching, routing, image, runtime, and command changes for Next.js 16.
- [Next.js 15 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-15): version-specific changes from the prior release line.
- [App Router documentation](https://nextjs.org/docs/app): App Router conventions and APIs.
- [Pages Router documentation](https://nextjs.org/docs/pages): supported Pages Router conventions and APIs.
- [Pages Router data fetching](https://nextjs.org/docs/pages/building-your-application/data-fetching): static generation, server rendering, and revalidation patterns.

## Components, rendering, and data

- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components): component environments, composition, data, and client boundaries.
- [React `use client`](https://react.dev/reference/rsc/use-client): Client Component boundaries and serializable values across server and client modules.
- [Next.js caching without Cache Components](https://nextjs.org/docs/app/guides/caching-without-cache-components): the previous App Router cache model.
- [Next.js revalidating with Cache Components](https://nextjs.org/docs/app/getting-started/revalidating): `cacheLife`, tags, and revalidation when the opt-in model is enabled.
- [Next.js loading file convention](https://nextjs.org/docs/app/api-reference/file-conventions/loading): streaming fallbacks and status-code behavior.
- [Next.js route and file conventions](https://nextjs.org/docs/app/api-reference/file-conventions): route, layout, error, loading, and not-found conventions.

## Requests and security

- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers): Web Request and Response APIs for App Router endpoints.
- [Next.js data security](https://nextjs.org/docs/app/guides/data-security): server/client data boundaries, public Server Action surfaces, input validation, and authorization checks.
- [Next.js forms](https://nextjs.org/docs/app/guides/forms): form submission and pending-state patterns.
- [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables): private server values and `NEXT_PUBLIC_` behavior.
- [Next.js Content Security Policy](https://nextjs.org/docs/app/guides/content-security-policy): CSP configuration and trade-offs.
- [Next.js redirects](https://nextjs.org/docs/app/api-reference/functions/redirect): redirect behavior and router APIs.

## UI, assets, and verification

- [Next.js error handling](https://nextjs.org/docs/app/getting-started/error-handling): error boundaries, `notFound`, and expected versus unexpected errors.
- [Next.js Image component](https://nextjs.org/docs/app/api-reference/components/image): dimensions, responsive sizes, remote patterns, and version-specific options.
- [Next.js Font module](https://nextjs.org/docs/app/api-reference/components/font): local and Google font build behavior and self-hosting.
- [Next.js testing guide](https://nextjs.org/docs/app/guides/testing): unit, component, integration, and end-to-end testing guidance.
- [Next.js accessibility guide](https://nextjs.org/learn/dashboard-app/improving-accessibility): semantic form controls, labels, and visible focus.
- [React Server Components](https://react.dev/reference/rsc/server-components): server rendering behavior and component boundaries.

These references document framework behavior, not a promise that all releases expose identical APIs. Recheck the exact installed version and its configuration before adopting version-specific features.

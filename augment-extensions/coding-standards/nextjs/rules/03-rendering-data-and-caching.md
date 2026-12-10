# Rendering, Data, and Caching

Choose rendering and freshness behavior from the route's data contract. Decide whether content can be built ahead of time, must be rendered for each request, or can be cached and refreshed. Avoid relying on a default remembered from a different Next.js release.

## Fetch data from the right owner

- In the App Router, prefer direct server-side data access from the Server Component or data-access layer over making an extra request from the server to the same app's Route Handler.
- In the Pages Router, follow the data functions supported for page modules, such as `getStaticProps` or `getServerSideProps`, and pass serializable page props.
- Keep credentials and privileged clients on the server. Do not move a server fetch into a Client Component only to reuse an existing API route.
- Validate external responses at runtime before trusting their shape. Type assertions do not validate remote JSON.
- Use the consuming project's approved request client, cancellation, timeout, and error conventions.

## Make freshness and caching explicit

Next.js caching and rendering defaults have changed across versions and configuration models. Consult the [previous cache model](https://nextjs.org/docs/app/guides/caching-without-cache-components), the [Cache Components revalidation guide](https://nextjs.org/docs/app/getting-started/revalidating), and the exact installed release before choosing an API. Do not state that every `fetch` is cached or uncached by default.

The Cache Components model is opt-in through `cacheComponents` in Next.js 16. APIs such as `use cache`, `cacheLife`, and `cacheTag` belong to that configured model. Keep examples and migrations conditional on the release and configuration that support them. Do not combine new and previous cache recipes without understanding which model the project is running.

For any cached value, record what it depends on, how long it may be reused, and what operation invalidates it. Do not place per-user, permission-dependent, or request-specific data in a shared cache unless the cache key and isolation policy prove that it cannot cross users. Test cache behavior after mutations and permission changes.

Next.js 16 gives `revalidateTag` a cache profile argument and provides `updateTag` for immediate read-your-own-writes behavior in Server Actions. These are version-specific choices. Use stale-while-revalidate only where a short delay is acceptable, and use an immediate refresh policy where the user contract requires seeing their own change. Verify behavior against the installed version before adopting either API.

## Stream meaningful states

Use `loading.tsx` or a deliberately placed React Suspense boundary when a route can show useful content while independent asynchronous work continues. Keep the fallback fast, stable, and meaningful. Do not add a spinner that hides useful already-rendered content or imply that a request succeeded before it has.

Streaming can commit response headers before the full route is available. In the App Router, a streamed not-found or redirect state may not change an already-sent HTTP status. If a downstream contract requires a particular status code, resolve that condition before the response starts streaming. Test the actual route and deployment runtime when status behavior matters.

## Keep hydration deterministic

The first server output and the first browser render must agree. Avoid rendering different initial values from local time, random values, browser storage, viewport state, or browser-only APIs. Read browser state after hydration using the project's established client lifecycle, or pass a stable server value. Fix hydration warnings at their source instead of suppressing them broadly.

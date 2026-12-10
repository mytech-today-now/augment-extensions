# Assets and Performance

Keep rendering work on the server unless client execution is needed for interaction. Measure performance on representative routes before adding memoization, dynamic imports, a cache layer, or a third-party optimizer.

## Load images with known bounds

- Use the project's configured image component or native image strategy consistently. Provide meaningful alternative text; use empty alt text for decorative images.
- Supply intrinsic dimensions or an appropriately constrained fill layout to reserve space and reduce layout shift.
- For responsive fill images, provide accurate `sizes` so the browser does not download a viewport-sized asset for a small card.
- Restrict remote image hosts and path patterns to the sources the feature needs. Do not accept arbitrary image URLs from a user.
- Preload only a measured likely Largest Contentful Paint image. Do not preload every hero candidate or below-the-fold image.

Image defaults and accepted configuration change over time. The Next.js 16 upgrade guide lists changes including its image cache default, and the current Image API has a quality allowlist. Check the versioned documentation before adjusting `minimumCacheTTL`, `qualities`, remote patterns, or other image options.

## Use fonts with an explicit build boundary

The `next/font` APIs self-host font files. Google font files are fetched at build time, so a build needs suitable network access unless the project uses another supported local font approach. Use a local font when reproducible offline builds, licensing, or network policy requires it. Define shared fonts once and check subsets and weights to avoid shipping unused files.

## Keep client work and rendering costs bounded

- Preserve Server Components for static rendering and data access. Avoid moving a whole route to the client for one interactive control.
- Check client imports and route bundle output when adding a package. Split code only when measurement shows that route-level or interaction-level loading helps.
- Avoid duplicate server calls through a Route Handler when the Server Component can use the same data-access function directly.
- Use caching only with an explicit freshness and user-isolation policy. A faster stale response is not correct if it discloses or misrepresents data.
- Track production performance with the consuming project's Web Vitals, tracing, bundle analysis, or browser tooling. Compare representative cold and warm navigations.

Do not infer a performance improvement from a smaller source file, a memoization wrapper, or a development-mode result. Retain an optimization only when a production-like measurement supports it and the behavior remains correct.

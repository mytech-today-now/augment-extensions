# Testing and Maintenance

Use the consuming project's configured test runner, adapters, browser setup, and scripts. Do not add a second test framework only to match a module example. Next.js examples and router conventions do not replace the application's own compatibility matrix.

## Test at useful boundaries

- Unit-test deterministic parsing, validation, permissions, formatting, and domain rules without starting a Next.js server.
- Test Route Handlers and Pages API routes for methods, status codes, malformed input, authorization failures, and safe response bodies.
- Test Server Actions for input validation, repeated submissions, caller permissions, mutation effects, and cache refresh behavior.
- Test Client Component interactions by user-visible behavior and accessible roles rather than private implementation details.
- Use end-to-end tests for routing, navigation, async Server Components, streaming, hydration, and flows that depend on framework runtime behavior when the project's tools support them.
- Include keyboard, responsive, and accessible-name checks in the project's existing UI verification strategy.

Next.js documents that some unit tools have limits with async Server Components. Check the current adapter guidance and prefer an end-to-end check when a unit harness cannot represent the framework behavior being tested. A parser or type check does not prove streaming, caching, status codes, or browser hydration.

## Verify the real production path

Use the repository's scripts for type checking, linting, tests, and `next build`. Run the production server and browser checks in the supported runtime when the change affects request APIs, images, fonts, streaming, cache behavior, or metadata. Keep environment and service requirements explicit, and use local fixtures where live services are unnecessary.

Next.js 16 removed `next lint`; use the consuming project's configured lint script and the tool it declares. Do not assume a framework command exists because it appears in a tutorial for another release.

## Upgrade deliberately

Before changing Next.js or React, review the official support policy, version-specific upgrade guide, Node.js and TypeScript ranges, release notes, and lockfile. Apply codemods on a clean working branch, inspect every changed file, and run the project's full validation. An automated migration does not prove runtime or data compatibility.

Preserve the project's current router, compatibility commitments, and package manager unless the user or project plan authorizes a migration. Record the exact tested versions and distinguish a compile check from a production build, browser test, and deployment check.

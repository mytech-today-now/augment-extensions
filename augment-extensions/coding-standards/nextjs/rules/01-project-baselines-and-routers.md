# Project Baselines and Routers

Use the consuming project as the compatibility contract. Before changing a route or framework setting, inspect its package manifest and lockfile, `next.config.*`, Node.js runtime, TypeScript settings, router tree, scripts, and deployment assumptions. A globally installed CLI or a nearby example does not establish the versions used by the app.

## Confirm the route model

Next.js supports two router models:

- **App Router** uses `app/` or `src/app/`, route segments, layouts, Server and Client Components, and React Suspense conventions.
- **Pages Router** uses `pages/` or `src/pages/`, page components, `_app`, `_document`, API routes, and its own data fetching functions.

An application can contain both trees during an existing incremental migration, but a route should follow the model that owns its URL. Check the project's routing conventions before adding a file, and do not create a conflicting route at the same pathname. Do not migrate a working Pages Router route simply to follow a newer example.

## Check versions and configuration

Use API references and migration notes for the exact installed major and minor versions. At the 2026-12-10 documentation check, the official support policy listed Next.js 16.x as Active LTS and 15.x as Maintenance LTS through 2027-01-31. This is a dated snapshot, not a future support promise. Recheck the [support policy](https://nextjs.org/support-policy) before making a support decision.

Next.js 16 has notable compatibility boundaries: request-time APIs such as `cookies`, `headers`, `draftMode`, `params`, and page `searchParams` are asynchronous; the `middleware` convention is renamed to `proxy`; and `next lint` was removed. Next.js 16 also changes parts of image and cache configuration. Follow the [version 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16) when maintaining a project on that version. Do not copy these conventions into an older app without checking its version.

For each API, confirm its introduction, stability, deprecation, and runtime requirements. Check the exact Node.js and TypeScript ranges for the selected Next.js release. A Next.js release may support only a subset of Node, browser, and TypeScript versions that work with neighboring dependencies.

## Keep project structure consistent

- Keep route files in the router tree the project already uses. Follow its `src/` convention and import aliases rather than adding a second layout.
- Put reusable code in existing project-owned locations. A `lib/`, `components/`, or feature-directory convention is a project decision, not a framework requirement.
- Keep framework config changes small and review them with the current toolchain. Do not replace existing compiler, bundler, test, or lint settings merely to match a tutorial.
- Treat authentication, database, form, UI, CSS, logging, and deployment packages as optional. Check what the project already uses before introducing another abstraction.
- Keep server and client code clearly named and located so reviewers can see which side owns each responsibility.

## Choose only supported APIs

The App Router and Pages Router expose different route, rendering, error, and data APIs. Use `getStaticProps`, `getServerSideProps`, and `getStaticPaths` only in Pages Router pages. Use App Router conventions in `app/` and avoid assuming that a Pages API exists there. When a code sample and the consuming project disagree, the project's locked dependency version and official versioned documentation take precedence.

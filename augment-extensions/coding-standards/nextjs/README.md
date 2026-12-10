# Next.js Coding Standards

Project-agnostic guidance for building, reviewing, testing, securing, and maintaining Next.js applications. This module focuses on framework behavior and complements general React, JavaScript, and TypeScript guidance without copying those modules' broader rules.

## Overview

Use the rules for Next.js-specific routing, server rendering, request handling, data freshness, and framework conventions. The module does not prescribe an application architecture, hosting provider, database, authentication service, UI kit, CSS framework, or deployment platform.

## Scope and compatibility

Inspect the consuming project's lockfile, runtime requirements, router, `next.config` file, build scripts, and test setup before applying an API. No consumer version is imposed, no router migration is required, and no framework upgrade is recommended by this module.

The official Next.js support policy checked on 2026-12-10 lists Next.js 16.x as Active LTS and 15.x as Maintenance LTS through 2027-01-31. This is a dated snapshot. Recheck the [official support policy](https://nextjs.org/support-policy) when making release or support decisions. Next.js 16 has version-specific changes to request APIs, `middleware` naming, image configuration, and caching. The rules identify those boundaries and point to the relevant upgrade guide.

App Router and Pages Router are both covered. First identify the router used by the route being changed, then follow APIs supported by that router and the project's installed version. The examples show small App Router patterns documented for Next.js 15.x and 16.x; they avoid version-sensitive request props, cache APIs, and Server Actions. They do not establish a required minimum framework or React version.

## Installation

Link this module to provide static guidance. It does not install or configure Next.js.

## Usage

```sh
augx search Next.js
augx show coding-standards/nextjs
augx show coding-standards/nextjs README.md
augx link coding-standards/nextjs
augx gui
```

Search also matches `NextJS`, `nextjs`, `next-js`, and the router-specific aliases in the module metadata. The canonical ID is `coding-standards/nextjs`.

## Contents

The nine rules cover project baselines, component boundaries, rendering and caching, request handling, security, routing and states, accessibility, performance, testing, and maintenance.

## Rules

| Rule | Use it for |
|---|---|
| [Project baselines and routers](rules/01-project-baselines-and-routers.md) | Configured versions, supported APIs, directory layout, and App Router versus Pages Router |
| [Server, client, and serialization](rules/02-server-client-and-serialization.md) | Component boundaries, client bundle scope, serializable data, and server-only modules |
| [Rendering, data, and caching](rules/03-rendering-data-and-caching.md) | Server rendering, streaming, data access, cache models, revalidation, and hydration |
| [Routes, actions, and errors](rules/04-routes-actions-and-errors.md) | Route handlers, API routes, actions, validation, authorization, redirects, and failures |
| [Security and trust boundaries](rules/05-security-and-trust-boundaries.md) | Secrets, untrusted HTML and URLs, server requests, authorization, and public configuration |
| [Routing, metadata, and states](rules/06-routing-metadata-and-states.md) | File conventions, navigation, layouts, metadata, loading, errors, and not-found behavior |
| [Accessibility and forms](rules/07-accessibility-and-forms.md) | Semantic controls, labels, keyboard use, focus, validation feedback, and responsive forms |
| [Assets and performance](rules/08-assets-and-performance.md) | Images, fonts, client work, bundle size, and measurement |
| [Testing and maintenance](rules/09-testing-and-maintenance.md) | Consumer-selected tests, upgrades, support windows, and release checks |

## Examples

See [Examples README](examples/README.md) for each example's router and version assumptions, static validation guidance, and limitations.

- [Server-rendered page](examples/server-page.tsx) uses local data in a default App Router Server Component.
- [Bounded filter](examples/bounded-filter.tsx) keeps a small interactive filter in a Client Component.
- [Validated route](examples/validated-route.ts) checks query input before returning a local example response.
- [Accessible loading state](examples/loading.tsx) and [error state](examples/error.tsx) show user-visible route feedback.

Augx displays examples as static text. It does not compile or execute them.

## Applying the guidance

1. Identify whether the affected route uses App Router or Pages Router.
2. Check the exact Next.js, React, TypeScript, and Node.js versions and project configuration.
3. Keep server-only access, validation, authorization, and mutations on trusted server boundaries.
4. Make loading, empty, validation, success, not-found, and error states understandable and accessible.
5. Validate with the consuming project's own tests, type checks, build, and supported runtime.

## Official references

See [sources.md](sources.md) for official Next.js and React references checked on 2026-12-10.

## Version

Module version: 1.0.0. See [CHANGELOG](CHANGELOG.md) for the initial release.

## Character count

Verified recursive character count: 47,362. It includes every file in this directory, including this README and both manifests.

# Server, Client, and Serialization Boundaries

In the App Router, layouts and pages are Server Components by default. Keep data access, secret-bearing configuration, and non-interactive rendering on the server where that fits the route. Add a Client Component only where browser state, event handlers, effects, or browser APIs are required.

## Keep client boundaries small

- Put `'use client'` at the top of the smallest module that needs client behavior. The directive marks a module boundary, and its imported dependency graph is included in the client graph.
- Pass interactive components as children or narrow props so a client boundary does not wrap an otherwise static layout or page.
- Do not mark a whole route or shared layout as a Client Component for one button, input, or menu.
- Keep data fetching in a server owner when possible. A Server Component can render a Client Component and pass only the values that component needs.
- Measure bundle effects before adding a large client-side package or duplicating server-rendered work in the browser.

## Respect both rendering environments

Client Components can be rendered on the server during an initial page response and then hydrated in the browser. A Client Component is not a safe place for private values, nor is it safe to read `window`, `document`, or storage at module initialization. Put browser-only effects behind the project's supported client lifecycle and make the server output deterministic.

Server Components do not use client state, event handlers, or browser APIs. Client Components do not import database clients, filesystem code, server credentials, or privileged data access. If the project uses the `server-only` guard, apply it to server data modules and keep the package version compatible with the app.

## Define the boundary data contract

Treat every value crossing from a Server Component to a Client Component as public data. Pass the smallest plain data shape needed for rendering. Check the current React and Next.js serialization rules for the installed versions; do not pass arbitrary class instances, database handles, request objects, secrets, or closures. Server Functions have framework-specific serialization and invocation behavior and require their own security review.

Filter sensitive fields in the data access layer before constructing client props. Types document compile-time expectations but do not remove secret fields at runtime. Avoid spreading a full database record or session object into a client component.

## Keep providers and context deliberate

React context is a Client Component capability. If shared client state requires a provider, create a small provider boundary and place it as deep as practical. Avoid wrapping the entire application in client state when only a leaf needs it. Keep user-specific or request-specific state scoped to its request or component owner rather than sharing mutable module globals across server requests.

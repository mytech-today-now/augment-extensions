# Routing, Metadata, and Route States

Use the conventions belonging to the route's router. App Router files and Pages Router files can look similar while having different data, layout, and error contracts. Check the official file conventions for the installed Next.js version before adding or renaming a route file.

## Organize routes and shared layouts

- Let route files describe URL ownership and keep shared page structure in the router's supported layout mechanism.
- Use route groups or nested directories when they clarify ownership without changing public URLs unexpectedly.
- Keep data access and presentation close to the feature that owns them while following the repository's existing structure.
- Use `next/link` for ordinary in-app navigation and the router's navigation API only when imperative behavior is required.
- Preserve browser back and forward behavior. Do not turn simple navigation into local state that diverges from the URL.

## Provide loading, error, and not-found states

In the App Router, `loading.tsx` provides a segment fallback, `error.tsx` creates a segment error boundary, and `not-found.tsx` handles the router's not-found condition. Error boundary components have client requirements that vary by convention, so check the current docs before copying a signature. Pages Router projects use their own error and not-found patterns.

Design these states as real user interfaces: describe what happened in plain language, provide a safe next step, and retain enough surrounding context to continue. Use loading states only for work that is actually pending. Keep a retry action idempotent and safe. Do not expose internal stack traces or private resource identifiers.

## Declare route metadata safely

Use the router's supported static metadata or metadata-generation API. Keep metadata public, stable, and appropriate for the current route. Never include secrets, private account data, access tokens, or internal URLs. When metadata depends on user-controlled route values, validate and encode those values before rendering them.

Metadata may be generated or streamed differently by framework version and user-agent handling. If a crawler, social preview, or compliance workflow requires a specific response shape, test the rendered HTML and headers for the exact deployed version rather than assuming metadata timing.

## Separate route state from application state

Keep shareable filters, pagination, and selected resources in the URL when that matches the product behavior. Keep transient UI state local to its owner. Avoid duplicating one value in route parameters, server data, global client state, and form state without defining which copy is authoritative.

When a resource is missing or a caller cannot access it, choose deliberately between not-found and forbidden behavior based on the product's privacy model. Apply the same check in the server data path, even when navigation already hides the link.

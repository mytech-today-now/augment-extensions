# GraphQL Examples

These files are static review examples for the GraphQL Coding Standards module. They do not start a server, contact a service, fetch a schema, or execute an operation.

- schema.graphql is an illustrative SDL contract. Its custom DateTime scalar still needs a documented serializer and parser in a real service. Its pagination default is not a server-side maximum.
- operations.graphql uses named operations and variables. Example variables are not included because a consumer must supply values appropriate to its own test fixture.
- resolver-boundaries.ts is framework-neutral TypeScript with local interfaces. It is illustrative rather than a GraphQL server integration. A real server must create a new context and loader set per request and pass cancellation through its data-access layer.
- testing-matrix.md is a static checklist, not an executable test suite.

Use these files as starting points only after validating them with the GraphQL implementation and versions selected by the consuming project.

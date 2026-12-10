# Next.js Coding Standards Specification

## Purpose

Provides project-agnostic Next.js application guidance, version boundaries, and inspectable examples while leaving each consuming project's framework and router choices authoritative.

## Requirements

### Requirement: Next.js guidance follows consumer baselines and router choice

The module SHALL require engineers to inspect the consuming project's configured Next.js, React, TypeScript, Node.js, router, build, and test versions before adopting APIs. It SHALL cover App Router and Pages Router behavior, mark version-sensitive features, and SHALL NOT require an upgrade or router migration.

#### Scenario: Work in an existing router model
- **GIVEN** a project uses either App Router or Pages Router
- **WHEN** an engineer applies the module
- **THEN** the project's existing router and supported APIs determine the guidance used
- **AND** the module does not prescribe a router migration

### Requirement: Component boundaries protect server code and client payloads

The module SHALL explain server and client component responsibilities, serializable boundary data, safe server-only imports, and the effect of client boundaries on shipped JavaScript.

#### Scenario: Add interaction to a server-rendered route
- **GIVEN** a route needs browser state or event handlers
- **WHEN** an engineer adds an interactive component
- **THEN** the client boundary is limited to the interactive subtree and receives only required serializable data
- **AND** private server code and values remain unavailable to client modules

### Requirement: Rendering and caching match the configured framework model

The module SHALL explain rendering, streaming, data fetching, caching, revalidation, and hydration using behavior verified for the relevant Next.js version and configuration.

#### Scenario: Choose a cache policy
- **GIVEN** a route uses a cache or rendering API whose defaults vary by framework version or configuration
- **WHEN** an engineer chooses its freshness behavior
- **THEN** the installed Next.js version and project configuration are checked against official documentation before relying on a default
- **AND** dynamic or user-specific data is not shared through an unintended cache

### Requirement: Requests and mutations validate input and authorization

The module SHALL require runtime validation of untrusted request, route, and form values and authorization at each server-side data access or mutation boundary.

#### Scenario: Invoke a route or server action
- **GIVEN** a request or server action accepts client-controlled values
- **WHEN** the handler reads or mutates data
- **THEN** it validates the values and rechecks the caller's authorization before performing the operation
- **AND** a server action is treated as a public request boundary

### Requirement: Server boundaries protect secrets and outbound requests

The module SHALL distinguish private server configuration from public environment variables and guide safe handling of user-controlled HTML, URLs, redirects, and server-side outbound requests.

#### Scenario: Handle an untrusted URL or redirect target
- **GIVEN** a request supplies a URL, redirect destination, or HTML content
- **WHEN** server or UI code uses that value
- **THEN** the destination is constrained and validated, unsafe HTML is not rendered without an explicit sanitization boundary, and private environment values are not exposed to client code

### Requirement: Routes expose complete navigation and request states

The module SHALL cover route conventions, layouts, navigation, metadata, redirects, not-found behavior, loading states, and error handling for the consuming project's router.

#### Scenario: A route is missing or waiting for data
- **GIVEN** a route cannot find its resource or must wait for asynchronous work
- **WHEN** the route renders
- **THEN** it uses the router's supported not-found, loading, or error convention and presents a useful user-facing state
- **AND** metadata describes the route without leaking private data

### Requirement: User-facing interfaces remain accessible and responsive

The module SHALL guide semantic controls, labelled forms, keyboard use, visible focus, validation and submission feedback, intentional focus management, and responsive layouts.

#### Scenario: Submit an invalid form without a pointer
- **GIVEN** a user submits invalid values using a keyboard or assistive technology
- **WHEN** validation prevents the operation
- **THEN** errors are associated with their fields, announced or discoverable, and keyboard focus remains usable
- **AND** the layout remains usable at narrow viewport widths

### Requirement: Assets and client work are measured

The module SHALL cover framework image and font features, client bundle boundaries, and performance measurement without requiring a provider, UI framework, or styling system.

#### Scenario: Optimize a slow route
- **GIVEN** route or interaction performance is a concern
- **WHEN** an engineer proposes an optimization
- **THEN** it is tied to a measured user-facing bottleneck and the project's existing runtime and build configuration
- **AND** unnecessary client JavaScript and unbounded image sources are avoided

### Requirement: Examples and verification remain safe and consumer-specific

The module SHALL provide documented, static examples of representative Next.js patterns and require verification with the consuming project's configured tools without installing dependencies or contacting live services.

#### Scenario: Browse or adopt an example
- **GIVEN** a user browses an example through Augx or adapts it to a project
- **WHEN** the content is displayed or copied
- **THEN** Augx presents it as static text, its compatibility assumptions and checks are documented, and project-supported tests and builds remain authoritative

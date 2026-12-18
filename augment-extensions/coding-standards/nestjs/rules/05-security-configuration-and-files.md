# Security, Configuration, and Files

Use Nest's framework hooks to enforce the consuming application's security policy. The framework supplies extension points, but the project remains responsible for selecting and configuring authentication, authorization, secrets, origins, storage, and deployment controls.

## Validate configuration before serving traffic

Load configuration from the project's approved environment or secret provider. Nest's `@nestjs/config` package is optional. Validate required values and parse their types during application startup so invalid configuration fails before the service accepts requests. Do not trust that a value exists because a typed `ConfigService` call or a TypeScript assertion was used.

Keep secret values out of source control, module examples, exception text, health response bodies, and logs. Avoid broad configuration objects passed through unrelated providers. Inject only the settings a component needs, and redact values at diagnostics boundaries.

## Enforce authentication and authorization

Use the project's selected authentication integration to establish an authenticated principal, then use a guard or equivalent policy boundary to check access. Authentication and authorization are distinct. A valid credential does not prove a caller owns the resource referenced by a route.

Apply a default-deny policy where the application's route model supports it. Mark intentionally public routes clearly and test them alongside protected routes. Check resource ownership and tenant boundaries with trusted application state. Do not infer authorization from a client-supplied role, identifier, header, or body property.

## Configure browser security intentionally

CORS is a browser cross-origin policy, not API authorization. Enable it only when a browser client needs it. List the required origins, methods, and headers for the selected adapter. Do not reflect arbitrary request origins when credentials are enabled. Keep cookie, CSRF, and bearer-token choices consistent with the application's threat model.

Use security headers that match the application's content and adapter. Some Nest versions expose a built-in security-header method; otherwise use the documented integration for the installed adapter. Verify headers for success, not-found, and error responses. Do not assume one adapter's middleware defaults apply to another.

Apply rate limiting only when its threat model and deployment topology are understood. An in-process counter may not coordinate across replicas. Configure trusted proxy behavior before deriving client addresses, and test limits through the real adapter configuration.

## Treat uploads as hostile input

File upload interceptors and storage integrations can be adapter- and version-specific. Confirm that the project's chosen Nest platform supports the exact upload API before using it. Enforce request, file-count, and file-size limits before buffering large content. Choose bounded memory or streaming storage deliberately.

Do not trust the supplied filename, extension, or declared MIME type. Validate content using an appropriate signature or parser, generate a server-owned storage key, and keep uploaded files outside executable or public paths unless the product explicitly serves them. Add malware inspection or quarantine when required by the data and operational policy. Test rejected, oversized, malformed, and duplicate-file cases.

## Keep output and errors safe

Return only fields required by the response contract. Use DTOs or an explicit serializer boundary rather than returning credential-bearing entities. Never include tokens, secret configuration, internal stacks, or sensitive uploaded file paths in a client error or public health response.

Use the broader [security rules](../../../domain-rules/security/README.md) for general secure coding, authentication threats, input handling, encryption, and web risks. Use the [API design rules](../../../domain-rules/api-design/README.md) for transport-independent API contracts and documentation.

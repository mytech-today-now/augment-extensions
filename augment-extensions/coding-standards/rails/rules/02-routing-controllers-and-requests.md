# Routing, Controllers, and Requests

Use this rule for HTTP entry points and controller behavior. Rails routes requests to controller actions, but application authentication, authorization, validation, and response contracts still need to be explicit. See sources 5 to 7 and 10 in `sources.md`.

## Routes and HTTP contracts

- Inspect existing routes and consumers before changing paths, names, verbs, or formats. Route names and URL helpers are application interfaces that views, jobs, tests, and external clients may rely on.
- Declare only the resource actions the application supports. Use the correct HTTP method and avoid exposing write actions just because a resource route generator can create them.
- Prefer named route helpers over hand-built URLs. Keep custom route constraints and catch-all routes ordered so they do not shadow specific routes.
- Keep API versioning, authentication middleware, CORS, and serialization consistent with the existing API contract. Rails can render JSON, but that does not choose a schema or authorization policy for the application.
- Do not trust a route parameter because it is numeric or because a record was found. Every record lookup must be constrained by the user's or tenant's authorized scope when the application has that boundary.

## Request parameters and validation

- Treat `params` as untrusted nested request data. Route, query-string, form, and JSON values enter the same parameter object, and scalar input commonly arrives as strings.
- Permit only attributes needed for the requested action. On versions that support it, `expect` expresses required parameters and their permitted shape together:

```ruby
def article_params
  params.expect(article: [:title, :body])
end
```

- For Rails versions without `expect`, use the matching version's documented `require` and `permit` pattern. Explicitly describe nested hashes and arrays. Avoid `permit!`, unrestricted empty-hash permits, or passing request parameters directly to mass assignment.
- Strong parameters constrain assignable fields. They do not validate business rules, authenticate a user, or authorize access to a record. Keep those checks in their appropriate application boundaries.
- Validate format, range, enum membership, and allowed sort or filter names before using request values. Do not interpolate a request value into SQL, a file path, a constant name, or a redirect target.
- Use model validation for model-level invariants and controller or request validation for request-specific contracts. Return a clear client error for invalid input and preserve the application's established error format.

## Authentication and authorization

- Use the application's selected authentication integration or built-in facility. Do not assume a particular gem, helper, session model, or policy library is installed.
- Authenticate before protected actions and authorize every operation against the specific resource. Scope lookup through the current account or user when that is the application's existing ownership boundary.
- Check authorization for reads, updates, deletes, downloads, nested resources, background-job initiation, and API requests. A hidden button or unguessable ID is not authorization.
- Use the application's established policy or authorization service. Avoid adding a second authorization mechanism for one controller action.
- Test both allowed and denied cases, including attempts to access another user's or tenant's identifier.

## Responses, errors, and redirects

- Keep response formats and status codes stable. Render validation failures with the project's expected status, JSON shape, and template behavior.
- Let expected record-not-found and parameter errors follow the application's configured Rails handling. Rescue narrowly when the action can translate the error to a useful response. Avoid broad `rescue StandardError` handling that hides programming or infrastructure failures.
- Use `head` or explicit render/redirect behavior where the response contract calls for it. Avoid rendering twice or continuing work after a response has been performed.
- Redirect with named local route helpers. If a redirect destination comes from a request, validate it against an allowlist or use the version-appropriate safe redirect behavior. Never accept arbitrary external destinations by default.
- Filter sensitive request fields using the application's Rails parameter-filter configuration. Do not log whole request objects, cookies, tokens, credentials, or private records to diagnose a failure.

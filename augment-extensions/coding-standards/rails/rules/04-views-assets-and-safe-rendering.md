# Views, Assets, and Safe Rendering

Use this rule for Action View templates, layouts, helpers, forms, and assets. Rails escaping and sanitizer behavior is versioned; preserve the framework's safe defaults and the application's content policy. See sources 8, 9, and 10 in `sources.md`.

## Templates and output safety

- Keep presentation in the existing template and helper conventions. Use partials for repeated markup when doing so makes ownership and data flow clearer.
- Ordinary ERB output escapes HTML by default. Keep user-controlled strings in ordinary escaped output and do not call `html_safe`, `raw`, or equivalent wrappers on untrusted content.
- If the product intentionally supports limited user-authored markup, use Rails sanitization with an explicit allowed tag and attribute policy. Test disallowed tags, attributes, URLs, and malformed input against the Rails version in use.
- Treat helper return values marked HTML-safe as trusted code. Do not concatenate untrusted strings into an HTML-safe buffer or rely on a helper name as evidence of escaping.
- Keep JSON or JavaScript data serialization in the application's established encoding path. Do not interpolate arbitrary values directly into inline script or style contexts.
- Use `content_for`, layouts, and partial locals according to existing patterns. Avoid broad view state hidden in shared instance variables or implicit global helpers.

## Forms and navigation

- Use Rails form and URL helpers where they match existing project conventions. Keep labels, error summaries, buttons, and links meaningful to keyboard and assistive technology users.
- Preserve Rails authenticity-token behavior for browser forms. Do not remove or disable CSRF protection to make a request test pass.
- Show validation errors without exposing internal exception details or secrets. Retain user input only when it is safe and appropriate for the field.
- Use URL helpers for local navigation. Validate external destinations and avoid turning user-controlled data into an open redirect or unsafe link.
- Add explicit accessibility semantics when the native element does not communicate the interaction. ARIA does not replace semantic HTML or keyboard behavior.

## Assets and frontend boundaries

- Inspect the current asset pipeline, bundler, import maps, or frontend build setup before moving or adding assets. Rails applications can use different supported frontend stacks.
- Preserve existing fingerprinting, cache headers, content security policy, and deployment behavior. Do not add a second asset tool without a concrete requirement.
- Avoid generating HTML, CSS, or JavaScript that includes untrusted data without the correct context-specific escaping.
- Keep environment-specific endpoints and feature flags in the application's configuration system. Avoid hard-coded production hosts in templates or JavaScript.
- Verify rendered output and relevant browser behavior with the tests already selected by the consuming project.

Keep ordinary ERB output escaped:

```erb
<%= article.title %>
```

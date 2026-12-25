# Templates and Static Assets

Use this rule for Jinja templates, template context, HTML output, and static files. See sources 12, 13, and 22 in `sources.md`.

## Preserve Autoescaping

- Keep autoescaping enabled for HTML templates. Flask configures Jinja for common HTML template names, but a project's custom environment or template suffix may change the behavior. Check its configuration.
- Treat values from users, databases, external APIs, and configuration as untrusted when inserting them into HTML.
- Do not apply Jinja's `safe` filter or disable autoescaping to make markup render. First determine whether the content needs to be markup at all.
- Use a sanitizer designed for the permitted markup if the product explicitly accepts user-authored HTML. Only mark the sanitized output as safe at the narrow point where it is rendered.
- Do not treat `Markup` as a sanitizer. It marks text as trusted HTML and must not be applied to unsanitized input.
- For JavaScript, CSS, URL, or attribute contexts, use context-appropriate encoding and validation. HTML escaping alone does not make a value safe for every syntactic context.

```html
<h1>{{ title }}</h1>
<p>{{ description }}</p>
```

Use ordinary template interpolation for untrusted text. Add raw HTML only when the application has a reviewed sanitization and trust boundary.

## Keep Template Context Deliberate

- Pass the values a template needs instead of exposing entire user or persistence objects without review.
- Avoid adding secrets, authorization internals, or data the current user may not view to a template context.
- Remember that imported Jinja macros do not automatically receive all context unless the project explicitly imports them with context or passes values as arguments.
- Generate internal links with `url_for` so route changes do not require duplicated path strings.
- Escape values rendered in email or non-HTML contexts according to that output format, not the HTML template rules.

## Static Files and Downloads

- Generate references to application static assets using the existing static endpoint and URL-building pattern.
- Never join a client-supplied path directly to a filesystem path for `send_file` or an equivalent helper.
- For user-selected downloads, resolve an authorized application record to a server-owned path, enforce containment within the approved storage root, and test traversal attempts.
- Treat a filename as display metadata, not as proof of file type or ownership.
- Follow the deployment's caching and content-type policy for public assets and user downloads.

## Change Checklist

- Confirm autoescape behavior for the actual template environment and file suffix.
- Trace every untrusted value to its output context.
- Review any `safe`, `Markup`, autoescape override, or user-selected file path.
- Test script-like and attribute-like input as rendered text where applicable.

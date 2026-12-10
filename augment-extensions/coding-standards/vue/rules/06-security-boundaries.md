# Security boundaries

Use this rule whenever external data can affect a Vue template, DOM attribute, URL, HTML fragment, or dynamic component.

## Keep templates trusted

Never construct or compile Vue templates from user-controlled strings. A Vue template is executable application code. Keep templates in reviewed source files and pass user content as data.

Text interpolation and normal bound attributes are escaped by Vue. Preserve that default. Avoid `v-html` and other direct HTML insertion for untrusted data. If a product genuinely needs rich user-authored HTML, define and test a sanitizer policy at a trusted boundary and use isolation where the threat model calls for it.

## Validate URLs and dynamic choices

- Validate URL schemes and destinations at a trusted service boundary before storing or rendering user-supplied links. Vue escaping does not make a `javascript:` destination safe.
- Bind only allowlisted values to security-sensitive attributes. Do not bind user-controlled event-handler code, arbitrary CSS, or script text.
- Map dynamic component identifiers to a finite allowlist of imported components. Do not resolve a user-provided string into arbitrary modules or templates.
- Validate external JSON and browser storage at runtime before treating it as a domain object.

Client-side checks improve the interface but do not replace server authorization, input validation, CSRF protection, output encoding, or safe API design.

## Review rendering and dependencies

Do not mount Vue over a DOM region containing server-rendered untrusted content that Vue will interpret as a template. In SSR applications, follow the server renderer's escaping and serialization rules and review any deliberate HTML insertion separately.

Review the source and update policy of dependencies that process HTML, URLs, templates, or DOM content. Record the trust boundary and negative tests for any feature that intentionally renders rich content.

## Example: render untrusted text as text

Interpolation preserves Vue's normal text escaping. Do not replace it with `v-html` for user-controlled values.

```vue
<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <p>{{ message }}</p>
</template>
```

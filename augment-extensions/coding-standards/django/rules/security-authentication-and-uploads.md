# Security, Authentication, and Uploads

Identify trust boundaries before changing request handling. Browser input, cookies, headers, uploaded files, database content, background messages, and external services can all carry untrusted data.

## Separate identity from permission

- Authentication answers who is making the request. Authorization answers whether that identity may perform this action on this object.
- Use Django's authentication system and permission APIs where they fit the project. Check object ownership, tenant membership, and role policy on every path that reads or changes protected data.
- Scope lookups to the caller's authorized queryset when possible, and return the project's chosen not-found or forbidden response for inaccessible objects. Do not rely on an unguessable identifier or a hidden form field.
- Recheck policy for admin actions, background work, API endpoints, exports, and file downloads. A template hiding a button is not access control.
- Use the configured password hashing and session mechanisms. Do not store raw passwords, invent password hashing, or expose session and reset tokens in logs or URLs.

## Preserve CSRF and session protections

- Keep Django's CSRF middleware enabled for browser sessions and include `{% csrf_token %}` in internal POST forms.
- Do not exempt a view from CSRF checks just to make a request work. First determine the request's authentication method, origin model, and cross-site threat. Token-based APIs may need a different design, not an unexplained exemption.
- Protect state-changing actions from GET requests. SameSite cookies and frontend conventions are not substitutes for the framework's CSRF validation.
- Use HTTPS in production and configure secure session and CSRF cookies for the actual deployment. Check trusted origins, proxy headers, and host validation against the deployed proxy chain.

## Keep data safe across output and queries

- Rely on template autoescaping for normal HTML output. Avoid `safe`, `mark_safe`, unescaped template engines, or hand-built HTML with values supplied by users.
- Use form or serializer validation for input and database constraints for persisted invariants. Validation is not a replacement for authorization.
- Use QuerySets or parameterized database APIs instead of SQL string interpolation. Allowlist dynamic ordering or field names separately because SQL parameters cannot bind identifiers.
- Do not expose detailed exception pages, secrets, password reset data, access tokens, or sensitive personal data in logs and error messages shown to users.

## Handle uploaded content as hostile

- Restrict size and accepted formats according to the application. A filename extension or browser-provided content type does not prove the content is safe.
- Use the project's storage backend and keep uploads away from executable application code. Configure the serving layer so uploaded files cannot run as scripts.
- Consider malware scanning, image re-encoding, content-disposition, private download views, and retention policy according to data sensitivity and operational needs.
- Never assume Django's `FileField` validates content safety or access rights by itself.

For a browser form that changes state, keep the CSRF token in the form and keep access checks in the view:

```django
<form method="post">
  {% csrf_token %}
  {{ form.as_p }}
  <button type="submit">Save</button>
</form>
```

## Review security settings for the deployed environment

- Keep `DEBUG` off in production, use a private random `SECRET_KEY`, configure `ALLOWED_HOSTS`, and review HTTPS, cookie, clickjacking, and content security behavior for the actual architecture.
- Enable security middleware and headers that match the application. Do not copy proxy or HSTS settings without confirming HTTPS termination, subdomains, and rollback requirements.
- Run `python manage.py check --deploy` with the same production settings and configuration that the deployment will use. Resolve or document every finding.
- Review Django security releases and all installed package advisories as part of maintenance.

## References

- [Django security](https://docs.djangoproject.com/en/6.1/topics/security/)
- [CSRF protection](https://docs.djangoproject.com/en/6.1/howto/csrf/) and [sessions](https://docs.djangoproject.com/en/6.1/topics/http/sessions/)
- [Authentication and permissions](https://docs.djangoproject.com/en/6.1/topics/auth/default/)
- [User-uploaded content](https://docs.djangoproject.com/en/6.1/topics/security/#user-uploaded-content)
- [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)

# Views, Forms, Templates, and Admin

Follow the project's existing view style and response conventions. Check how URLs, authentication, templates, forms, and tests fit together before moving behavior across apps.

## Handle requests by method and intent

- Make each view's accepted HTTP methods clear. Use Django's method decorators or an explicit method check for endpoints that mutate state.
- Bind request data to a Django `Form` or `ModelForm` and act only after `is_valid()`. Include uploaded files from `request.FILES` when the form accepts them.
- Use explicit `ModelForm.Meta.fields` allowlists. Do not use `fields = "__all__"` for user-editable forms, because new model fields could become writable without review.
- Set server-owned values such as the current user, tenant, or approval state in the view after validation. Do not trust hidden form fields to establish ownership or authorization.
- Return status codes and redirects consistent with the existing route contract. For browser forms, redirect after a successful POST when that fits the flow; keep invalid form errors attached to the rendered form.
- Use function-based or class-based views according to the existing code and the complexity of the request. Generic views are useful when their behavior fits, but do not force every request into them.

## Keep routing reversible

- Give routes stable names and reference them with `reverse()` or `{% url %}` rather than copying paths into views and templates.
- Use namespaces when apps can have overlapping route names. Test that URLs resolve to the intended view and that views reverse the expected route.
- Validate identifiers from the route against the caller's allowed queryset. A valid URL does not imply permission to access the object.

## Render output safely

- Let Django template autoescaping handle ordinary variable output. Do not apply `safe`, `mark_safe`, or custom HTML construction to untrusted values without a narrowly reviewed sanitization step.
- Keep presentation in templates and reusable data preparation in view/query code. Avoid template logic that hides database access or authorization decisions.
- Use the configured static file helpers for CSS, JavaScript, and images. Do not construct file paths from request values.
- Treat file upload forms and templates as a trust boundary. Configure size limits, storage, validation, and authorized download behavior for the project's threat model.

## Use forms for validation and rendering

- Put input normalization and validation messages shown to users in form fields, `clean_<field>()`, or `Form.clean()` when appropriate.
- Keep invariants that cover every database write in database constraints as well as form checks. Form validation alone cannot prevent a concurrent conflicting write.
- Pass `request` or the current user to a form only when needed for choices or policy, and still enforce authorization at the view or query boundary.
- Use Django's form handling unless the project already uses a selected form library or API framework.

An explicit field allowlist keeps a later model field from silently becoming editable:

```python
from django import forms

from .models import Book


class BookForm(forms.ModelForm):
    class Meta:
        model = Book
        fields = ("title",)
```

The view should assign `owner` from the authenticated request after validation, as shown in the examples.

## Customize the admin carefully

- Register models and configure `ModelAdmin` for staff workflows that benefit from the admin. Use `list_display`, `search_fields`, filters, and `readonly_fields` that match real operational needs.
- Treat admin access as privileged but still apply project permissions and object scoping. Default staff status may reveal data that should be restricted by tenant or ownership.
- Avoid expensive per-row queries in admin methods; apply `select_related()` or `prefetch_related()` after measuring and reviewing the queryset.
- Do not treat the admin as a substitute for product workflows for users or as a place to bypass validation rules.

## References

- [Working with forms](https://docs.djangoproject.com/en/6.1/topics/forms/) and [form validation](https://docs.djangoproject.com/en/6.1/ref/forms/validation/)
- [URL dispatcher](https://docs.djangoproject.com/en/6.1/topics/http/urls/)
- [Templates](https://docs.djangoproject.com/en/6.1/topics/templates/) and [Django template language](https://docs.djangoproject.com/en/6.1/ref/templates/language/)
- [Admin site](https://docs.djangoproject.com/en/6.1/ref/contrib/admin/)
- [File uploads](https://docs.djangoproject.com/en/6.1/topics/http/file-uploads/)

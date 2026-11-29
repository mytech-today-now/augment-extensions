# Async, Caching, Tasks, and Locales

Use these features only when the project needs them. Inspect the Django version, server interface, database backend, cache or task integration, and user requirements before adopting a feature.

## Choose sync or async from the work being done

- Keep a view synchronous when its work and dependencies are synchronous. Async syntax alone does not improve latency or throughput.
- Consider an async view under the project's ASGI deployment when it spends significant time waiting on async-compatible network or I/O operations. Avoid blocking calls inside the event loop.
- Check the selected Django release for async ORM coverage and backend support. Do not call synchronous-only ORM or libraries directly from an active async context.
- In the Django 6.1 docs, transaction behavior is not supported in async mode. Keep transaction-dependent ORM work inside a synchronous helper and cross the boundary once with a supported adapter. Verify current docs before relying on this in a later release.
- Do not set `DJANGO_ALLOW_ASYNC_UNSAFE` in production to silence an async-safety error. Fix the boundary or execution model.
- Compare complete request paths and deployment modes under realistic load before choosing ASGI for performance. Middleware and sync/async transitions affect the result.

When a write needs transaction semantics, keep the transaction inside one synchronous function and cross the async boundary around that function:

```python
from asgiref.sync import sync_to_async
from django.db import transaction


def save_order(order):
    with transaction.atomic():
        order.save()

async def persist_order(order):
    await sync_to_async(save_order, thread_sensitive=True)(order)
```

## Add caching only with a correctness plan

- Cache a demonstrated expensive or repeated computation. Identify the cache backend, key scope, expiration, invalidation path, and behavior when the cache is unavailable.
- Include tenant, locale, permissions, and other response-varying context in the cache design. Never put private user data in a shared cache key that omits identity or authorization context.
- Avoid caching mutable ORM objects or arbitrary request objects. Prefer stable serialized values or framework-supported response caching.
- Test a cache hit, a cache miss, expiry or invalidation, and separation between users or tenants when those behaviors matter.

## Make background work explicit and durable

- Keep slow or retryable work outside the request when the product needs it, but define failure reporting, idempotency, retries, queue visibility, and ownership first.
- Django's Tasks framework was added in Django 6.0. It defines and enqueues tasks, but does not provide a worker; execution needs configured infrastructure. Older releases do not provide that core API, so inspect the project's version and installed backend before using it.
- Celery, RQ, Dramatiq, and other queues are optional integrations, not implicit Django dependencies. Reuse only what the project has chosen.
- Enqueue database-dependent work after commit when it must not observe uncommitted state. Make retries safe if a worker can execute a task more than once.

## Apply translations and time zones consistently

- Use Django's translation and formatting tools when the project supports multiple languages or localized output. Mark strings shown to users consistently and keep language selection within the project's locale policy.
- Store stable, language-neutral values in the database where possible. Avoid persisting already-localized labels when they can be rendered from canonical values.
- When time-zone support is enabled, use aware datetimes and understand how the project handles UTC storage, user-local display, scheduled jobs, and daylight-saving transitions.
- Treat a local wall-clock time as ambiguous or nonexistent around daylight-saving changes. Define the product behavior rather than silently guessing.
- Configure supported languages, locale paths, and time-zone defaults based on the users and deployment rather than copying another application's settings.

## References

- [Async support](https://docs.djangoproject.com/en/6.1/topics/async/)
- [Tasks framework](https://docs.djangoproject.com/en/6.1/topics/tasks/) and [cache framework](https://docs.djangoproject.com/en/6.1/topics/cache/)
- [Internationalization](https://docs.djangoproject.com/en/6.1/topics/i18n/) and [time zones](https://docs.djangoproject.com/en/6.1/topics/i18n/timezones/)

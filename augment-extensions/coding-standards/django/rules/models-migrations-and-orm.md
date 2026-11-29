# Models, Migrations, and ORM

Treat the model layer as the database contract of the app. Inspect existing rows, migrations, backend capabilities, and write paths before changing fields or constraints.

## Design fields and relationships

- Choose field types and nullability from the domain's persisted meaning. Use `null=True` only when the database must distinguish missing from empty, and decide deliberately whether blank form input is accepted.
- Define relationship direction, `on_delete`, reverse names, and deletion behavior from domain ownership. Avoid cascades that can remove records users expect to retain.
- Use `settings.AUTH_USER_MODEL` for user relationships in reusable app code. If a project needs a custom user model, confirm that choice before its first migration; changing user models later can require substantial data and dependency work.
- Keep model methods and managers focused on behavior that belongs to the model or its query interface. Do not move every operation into a generic repository or create a service layer without a concrete need.

## Validate at the right boundary

- Validate untrusted input in forms or serializers before persistence. Reuse field validators where they express a true field-level rule.
- Model validation methods such as `clean()` are not automatically run by every call to `save()`. Identify which callers invoke model validation and which invariants must be enforced by the database.
- Use `UniqueConstraint`, `CheckConstraint`, foreign keys, and other database constraints for invariants that must survive concurrent writes or alternate write paths. Check whether the selected backend supports the required constraint.
- Translate expected validation or integrity failures into a useful response at the boundary. Do not hide unexpected database failures with a broad exception handler.

## Treat migrations as an ordered deployment artifact

- Run `makemigrations` using the project's pinned Django version, inspect the generated operations, and commit migrations with the model change.
- Check migration dependencies and the database backend before adding database-specific operations. Never assume DDL transaction behavior is identical across database engines.
- Write data migrations as historical-model operations through the migration app registry. Make backfills safe for existing data, large tables, retries, and deployment order.
- Avoid editing an already-applied migration. If a migration is incorrect, add a corrective migration using the project's migration policy.
- Before destructive or locking changes, plan data preservation, rollout order, backup and restore, and compatibility between old and new application versions.
- Use `makemigrations --check --dry-run` and the project's migration tests or staging process to detect model and migration drift.

## Make transaction boundaries explicit

- Django normally uses autocommit. Group writes in `transaction.atomic()` when an operation must succeed or fail as one unit.
- Keep network calls, file uploads, and long computations outside a database transaction when possible. Use `transaction.on_commit()` for effects that should happen only after the database commit.
- Understand whether transactions wrapped around every request, nested savepoints, and other transaction behavior are enabled for the project's database and request stack. They have performance and failure-mode tradeoffs.
- Do not catch a database error inside an atomic block and continue issuing queries unless the transaction has been recovered according to Django's transaction rules.

## Use QuerySets safely and measure query behavior

- Prefer ORM filters and expressions for values originating in requests. Never build SQL by interpolating user input. If raw SQL is required, use the backend's parameter mechanism and keep identifiers from a fixed allowlist.
- Restrict filters, ordering, and field selection supplied by users to explicit allowed values. ORM parameterization does not make arbitrary field names or authorization rules safe.
- Inspect query count and returned data shape on realistic paths. A loop that reads an unloaded relation can cause one extra query per row.
- Use `select_related()` for a known foreign key or one-to-one relation. Use `prefetch_related()` for many-to-many and reverse relations. Add either only when the response reads those relations, and measure the result.
- Paginate unbounded result sets. Use `values()` or `values_list()` when model behavior is unnecessary, and avoid premature `only()` or `defer()` calls that trigger later fetches.
- Prefer conditional `update()` or locking only when the project needs the relevant concurrency semantics. Understand that bulk `update()` and `delete()` do not follow every per-instance save or signal path.

For a list that displays each book's owner, load that related object with the primary query:

```python
books = Book.objects.filter(owner=request.user).select_related("owner")
for book in books:
    print(book.owner.get_username())
```

For a list of users whose books will also be read, batch the reverse relation:

```python
users = get_user_model().objects.prefetch_related("books")
for user in users:
    titles = [book.title for book in user.books.all()]
```

These calls help only when the response consumes those relations. Confirm the resulting query count and memory use with representative data.

## Avoid hidden coupling

- Do not use signals as the default location for core domain behavior. A signal can obscure when writes occur and which side effects they trigger. Prefer an explicit call unless decoupled event handling is a real project requirement.
- Do not add raw SQL, custom managers, generic repository classes, or database abstraction layers without a measured or domain-specific reason.

## References

- [Models](https://docs.djangoproject.com/en/6.1/topics/db/models/)
- [Model validation](https://docs.djangoproject.com/en/6.1/ref/models/instances/#validating-objects)
- [Constraints](https://docs.djangoproject.com/en/6.1/ref/models/constraints/)
- [Migrations](https://docs.djangoproject.com/en/6.1/topics/migrations/) and [transactions](https://docs.djangoproject.com/en/6.1/topics/db/transactions/)
- [Database optimization](https://docs.djangoproject.com/en/6.1/topics/db/optimization/) and [QuerySet API](https://docs.djangoproject.com/en/6.1/ref/models/querysets/)

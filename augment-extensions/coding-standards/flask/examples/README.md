# Flask Example Notes

These files are static review examples. They use a small built-in Flask factory and synthetic local data. They make no network, database, queue, filesystem-write, or credential calls.

## Files and Destination

- `application_factory.py`: Example app module. In a consumer project, place it in the existing Flask package or beside the current app factory, then adapt its import path to that package.
- `templates/item_preview.html`: Place under the configured template directory for that app module. The example factory uses the `templates/` directory next to `application_factory.py`.
- `test_application_factory.py`: Example test-client checks. Place it with the consumer's tests and update the factory import to the package path used by that project.

Do not replace an existing application factory or route tree just to copy the example. Keep only the patterns that fit the current application.

## Prerequisites and Optional Execution

The example test requires Flask and pytest already installed in the consumer's environment. It does not declare or install them. From this directory, run `python -m pytest test_application_factory.py` only when those packages are already available and the project intends to execute the example.

The example's HTML route demonstrates Jinja autoescaping for untrusted query text. Its in-memory catalog is fixed synthetic data and has no authentication or persistence behavior. It is not a production application.

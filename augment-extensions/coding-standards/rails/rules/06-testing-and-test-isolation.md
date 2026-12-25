# Testing and Test Isolation

Use the testing approach already chosen by the consuming application. Rails supplies test support, while RSpec, factory libraries, browser drivers, and service fakes are optional choices. See source 17 and the component-specific references in `sources.md`.

## Test observable behavior

- Inspect `test/`, `spec/`, the test configuration, and package lock before choosing a test command or style. Do not add a competing test framework for one change.
- Test model invariants at the model boundary, request behavior through the app's request or integration tests, and browser workflows only where browser behavior matters.
- Prefer tests that assert status, rendered data, persistence, authorization, and externally visible side effects over tests coupled to private callback order or framework internals.
- Cover valid, invalid, unauthorized, missing, duplicate, and boundary values that matter to the contract. Include an attempt to access another user's or tenant's record when authorization is relevant.
- Keep assertions deterministic. Control time, randomness, ordering, and asynchronous completion where those affect the behavior.

## Database and fixture isolation

- Use the project's established fixtures or factories. Keep test data small, named by its role, and valid under current constraints.
- Retain the Rails test database transaction behavior unless a test specifically requires cross-process visibility or non-transactional behavior. Document and clean up any test that disables transactional isolation.
- Do not share live or production credentials with tests. Use the project's configured test adapters, local fake services, or test doubles for external boundaries.
- Run persistence-sensitive checks against the same database family used in production when behavior depends on adapter-specific SQL, constraints, indexes, locking, or migration semantics.
- Clear or namespace shared cache entries, temporary files, and local service state between tests. Avoid parallel tests that mutate a shared resource without isolation.

## Jobs, mailers, and system tests

- Test that a job is enqueued separately from testing its `perform` behavior when those are distinct contracts. Use the queue test adapter already configured by the application.
- Test mailer recipients, subject, body, and delivery scheduling without contacting a real mail server. Keep production credentials out of the test process.
- Use system tests for a small number of critical user workflows or browser-dependent behavior. They are slower and can be more sensitive to timing and markup changes than request tests.
- Wait for asynchronous work through explicit test helpers or bounded polling. Avoid arbitrary sleeps that can be flaky or make failures slow.
- Make test cleanup explicit for caches, callbacks, stubs, time helpers, sockets, and spawned processes. Ensure cleanup runs on assertion failure.

## Failure diagnosis

- Reproduce a failure with the narrowest test command supported by the repository, then run the directly affected neighboring tests.
- Distinguish application failures from unavailable databases, services, browsers, credentials, or host toolchains. Do not report a skipped integration as passing.
- Avoid weakening an assertion or increasing a timeout until the contract and failure cause are understood. Fix test isolation or product behavior where evidence supports it.
- When Rails, a test database, or optional service is unavailable, validate static module assets and report the missing runtime boundary accurately.

Keep request behavior assertions focused on the public response contract:

```ruby
test "index is public" do
  get articles_url
  assert_response :success
end
```

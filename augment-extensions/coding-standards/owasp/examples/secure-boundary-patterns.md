# Secure Boundary Patterns

These short patterns illustrate separation of data from executable syntax and safe output handling. They are examples, not complete application code or claims of exhaustive language support. Use APIs and framework versions supported by the consuming project.

## TypeScript and PostgreSQL values

Use a bound parameter for a value. Identifiers such as table and column names usually cannot be bound as values, so select them from fixed application-owned choices.

```ts
// Safe: the driver sends the value separately from SQL syntax.
const result = await db.query(
  'SELECT id, display_name FROM accounts WHERE account_id = $1',
  [accountId],
);
```

```ts
// Unsafe: input becomes part of the SQL program.
const result = await db.query(
  `SELECT id, display_name FROM accounts WHERE account_id = '${accountId}'`,
);
```

## Python and SQLite values

```python
# Safe: sqlite3 binds the value separately from the SQL statement.
cursor.execute(
    "SELECT id, display_name FROM accounts WHERE account_id = ?",
    (account_id,),
)
```

```python
# Unsafe: the value is interpolated into SQL syntax.
cursor.execute(
    f"SELECT id, display_name FROM accounts WHERE account_id = '{account_id}'"
)
```

## Node.js process arguments

Use a fixed executable, separate arguments, no shell, and explicit resource bounds. Validate that the selected executable and arguments are appropriate for the operation.

```js
import { execFile } from 'node:child_process';

execFile('/usr/bin/tool', ['--input', inputPath], {
  shell: false,
  timeout: 5_000,
  maxBuffer: 64 * 1024,
}, (error, stdout) => {
  if (error) {
    handleToolFailure(error);
    return;
  }
  consumeOutput(stdout);
});
```

```js
// Unsafe: shell syntax and input are combined into one command string.
exec(`tool --input ${inputPath}`, handleResult);
```

## Browser output

Use a text sink for plain text. If rich HTML is a product requirement, use a maintained sanitizer configured for the required content instead of assigning untrusted data directly.

```js
// Safe for plain text.
messageElement.textContent = untrustedMessage;
```

```js
// Unsafe: the browser parses untrusted data as markup.
messageElement.innerHTML = untrustedMessage;
```

## Review these boundaries

- Identify where each untrusted value enters and which parser or interpreter consumes it.
- Prefer parameterized or structured APIs over escaping by hand.
- Confirm resource limits and error paths for external process calls.
- Test representative hostile values in a disposable environment.
- Consult [05. Keep untrusted data out of executable syntax](../rules/05-injection-and-output.md) for URL, SSRF, template, and deserialization boundaries.

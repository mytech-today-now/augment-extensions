# SQL Injection

## Application context and trust boundary

A Node.js service searches a PostgreSQL inventory by a title supplied in an HTTP query parameter. The request value is untrusted data crossing into the database query parser.

## Vulnerable code: unsafe educational snippet

**UNSAFE, EDUCATIONAL ONLY. DO NOT RUN OR COPY INTO PRODUCTION.**

```javascript
const sql = `SELECT item_id FROM inventory WHERE title = '${title}'`;
const result = await db.query(sql);
```

## Why it is vulnerable

The request value is inserted into SQL source text. A quote or other syntax-bearing value can change the query grammar instead of remaining a data value. Validation or escaping done by hand is not a substitute for the database driver's parameter binding.

## Fixed code

```javascript
const result = await db.query(
  'SELECT item_id FROM inventory WHERE title = $1',
  [title]
);
```

The PostgreSQL driver sends the title separately from the SQL structure, so the value is interpreted as data.

## Limits and conditions

This placeholder form is specific to PostgreSQL drivers that support `$1` parameters. Use the equivalent parameter API for the actual driver. Bind every dynamic data value, including values that passed input validation. Parameters cannot stand for table names, column names, or sort directions; map those structural choices to fixed application-owned constants. Parameter binding does not authorize the current user to read a row, and it does not make unsafe dynamic SQL inside a stored procedure safe.

## Safe synthetic verification

Use a disposable local fixture with two synthetic inventory titles, `O'Neil notebook` and `marker row`. Search for `O'Neil notebook`. Verify the query text remains constant, the value appears only in the driver's parameter array, and only the matching synthetic row is returned. Do not execute the unsafe snippet.

## Authoritative references

- [OWASP A05:2025 Injection](https://top10.owasp.org/2025/A05_2025-Injection/)
- [OWASP SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)

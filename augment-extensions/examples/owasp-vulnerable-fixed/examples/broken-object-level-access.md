# Broken Object-Level Access Control

## Application context and trust boundary

An authenticated API route reads a document selected by an identifier in the URL. Authentication establishes the caller's identity, but the requested document identifier is still untrusted and the caller may not be allowed to read that object.

## Vulnerable code: unsafe educational snippet

**UNSAFE, EDUCATIONAL ONLY. DO NOT RUN OR COPY INTO PRODUCTION.**

```javascript
const document = await repository.findById(request.params.documentId);
if (!document) return response.sendStatus(404);
return response.json({ title: document.title, body: document.body });
```

## Why it is vulnerable

The lookup checks that an object exists, but never checks whether the authenticated principal may access it. A caller who learns or changes an identifier can receive another user's document. Hiding or randomizing identifiers does not provide authorization.

## Fixed code

```javascript
const result = await db.query(
  `SELECT document_id, title, body
     FROM documents
    WHERE document_id = $1
      AND tenant_id = $2
      AND owner_id = $3`,
  [
    request.params.documentId,
    request.auth.tenantId,
    request.auth.subjectId,
  ]
);

if (result.rowCount === 0) return response.sendStatus(404);
return response.json(result.rows[0]);
```

The query scopes the lookup to the object identifier and tenant and owner values from trusted authentication context. The client cannot choose its own `subjectId` or tenant by changing the document ID.

## Limits and conditions

This example assumes authentication middleware has verified the session or token and populated `request.auth` from trusted claims. If access is shared with a group, delegated, or role-based, replace the owner predicate with the application's explicit object policy, while retaining tenant or equivalent resource scope. Apply the same authorization boundary to updates, deletes, exports, and background jobs. A 404 can reduce object-existence disclosure; a 403 may be appropriate when policy permits revealing existence.

## Safe synthetic verification

Create two local principals and synthetic documents in one disposable fixture. Verify principal A can read A's document, cannot read B's document, and receives no document fields for the denied read. Repeat with a document in another synthetic tenant. Check that changing the identifier never changes the trusted principal or tenant used by the policy. No live account or service is involved.

## Authoritative references

- [OWASP A01:2025 Broken Access Control](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/)
- [OWASP Insecure Direct Object Reference Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html)
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

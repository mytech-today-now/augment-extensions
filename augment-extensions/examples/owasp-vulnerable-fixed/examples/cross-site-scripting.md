# Cross-Site Scripting

## Application context and trust boundary

A browser displays comments returned by an application API. Comment text is untrusted even when it came from another authenticated user. The value crosses from data into a browser DOM sink.

## Vulnerable code: unsafe educational snippet

**UNSAFE, EDUCATIONAL ONLY. DO NOT RUN OR COPY INTO PRODUCTION.**

```javascript
const comment = comments[0].body;
feed.innerHTML = `<li>${comment}</li>`;
```

## Why it is vulnerable

`innerHTML` parses the interpolated string as markup. A comment that should be shown as text can instead create browser-parsed elements or script-bearing markup in the site's origin.

## Fixed code

```javascript
const item = document.createElement('li');
item.textContent = comments[0].body;
feed.replaceChildren(item);
```

The element name is fixed by application code and the comment is assigned as a text value. The browser creates a text node rather than parsing the comment as HTML.

## Limits and conditions

This fix is for untrusted text in an ordinary DOM element. Do not put untrusted data into script or style elements. URL-bearing attributes need URL validation and attribute handling for their actual context. If users must submit rich HTML, use a maintained sanitizer with a narrow allow-list and review the resulting DOM; `textContent` intentionally does not preserve rich formatting. Do not pre-encode text before assigning it to `textContent`.

## Safe synthetic verification

In a local DOM component test, render the harmless synthetic string `<b>sample</b>`. Verify it appears literally as the element's text, the text value matches the input, and no `b` child element is created. The test does not execute script content or contact a website.

## Authoritative references

- [OWASP A05:2025 Injection](https://top10.owasp.org/2025/A05_2025-Injection/)
- [OWASP Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [OWASP JavaScript and TypeScript Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JavaScript_and_TypeScript_Security_Cheat_Sheet.html)

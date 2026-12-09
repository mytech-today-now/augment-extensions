# Security and platform boundaries

## Keep secrets and private data out of source

Do not commit credentials, tokens, private URLs, local machine paths, or personal data in source, examples, logs, or package metadata. Read secrets from the consuming application's approved secret source and restrict access to the smallest required scope. Redact sensitive fields before logging exceptions or request details.

Do not treat an obfuscated value or a compiled client application as a safe place for a secret. Client applications distribute code to the client environment; use a trusted service boundary for credentials that must remain private.

```dart
String credentialStatus(String? credential) =>
    credential == null ? 'not configured' : 'configured';
```

## Constrain dynamic and executable behavior

Avoid `eval`-style behavior, unsafe deserialization, and dynamic invocation of untrusted names. Parse external data into typed values with explicit size and shape checks. Do not allow untrusted input to select arbitrary files, packages, process executables, or native libraries.

For process execution, use a fixed executable and a structured argument list through the platform API. Never construct a shell command from user-controlled input. Verify path containment and symlink behavior when the application accesses files under a restricted root.

## Keep target-specific APIs behind clear boundaries

Check whether an API is available on every supported target. `dart:io` and isolates are not available in every Dart environment. Separate platform-specific code from reusable domain logic and test each supported target in the project's own matrix.

Flutter is conditional context only. Shared Dart libraries should avoid importing Flutter UI packages unless Flutter is an explicit dependency and platform contract. Flutter applications must follow their own widget lifecycle, rendering, and platform guidance; those details are outside this language module.

## Protect privacy in diagnostics and telemetry

Collect only data required for a documented product purpose. Avoid logging full payloads, credentials, identifiers, or file contents by default. Set retention, access, and redaction rules at the application boundary, and make diagnostic failures safe when storage or network access is unavailable.

## Review checklist

- Can untrusted data select code, paths, processes, or native resources?
- Do logs and exceptions exclude secrets and unnecessary personal data?
- Are SDK and platform-specific APIs isolated behind supported targets?
- Are Flutter concerns conditional on an actual Flutter dependency?

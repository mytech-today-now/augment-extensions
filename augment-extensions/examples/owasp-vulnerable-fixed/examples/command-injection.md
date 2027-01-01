# OS Command Injection

## Application context and trust boundary

A report service returns a digest for one of its own reports. The request supplies a report key, but the key is not a shell command or a filesystem path.

## Vulnerable code: unsafe educational snippet

**UNSAFE, EDUCATIONAL ONLY. DO NOT RUN OR COPY INTO PRODUCTION.**

```python
import subprocess

report = request.query["report"]
result = subprocess.run(
    "sha256sum " + report,
    shell=True,
    check=True,
    capture_output=True,
    text=True,
)
```

## Why it is vulnerable

The service constructs shell source from an externally controlled value. Shell metacharacters and quoting rules can make the interpreter treat part of the value as syntax. Shell quoting or character removal is difficult to apply correctly and does not address argument injection or unintended file selection.

## Fixed code

```python
import hashlib

SYNTHETIC_REPORTS = {
    "monthly-summary": b"synthetic report text",
}

report_key = request.query.get("report")
content = SYNTHETIC_REPORTS.get(report_key)
if content is None:
    raise NotFound()

digest = hashlib.sha256(content).hexdigest()
```

The fixed example limits lookup to an application-owned key and computes the digest with the language's hashing library. It does not invoke a shell or operating-system process.

## Limits and conditions

The mapping contains synthetic bytes to keep the example self-contained. In an application, load the selected object through a storage API that enforces the caller's authorization and canonical resource scope. If a system command is genuinely required, use a fixed executable and pass separate validated arguments with shell execution disabled, then apply least privilege and suitable process isolation. Argument separation alone does not prevent a program from interpreting an option or path as a dangerous argument.

## Safe synthetic verification

In a local unit fixture, request `monthly-summary` and verify its digest equals the built-in library's digest for the synthetic bytes. Request an unknown key such as `missing-report`; verify the service rejects it and a process-launch spy records no call. Do not run either snippet or start an external command.

## Authoritative references

- [OWASP A05:2025 Injection](https://top10.owasp.org/2025/A05_2025-Injection/)
- [OWASP OS Command Injection Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html)

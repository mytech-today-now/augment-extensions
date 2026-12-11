# Tasks

## 1. Enforce the endpoint policy

- [x] 1.1 Update shared MCP HTTP endpoint parsing to reject non-loopback `http:` URLs while allowing HTTPS, `localhost`, IPv4 loopback, and IPv6 loopback; verify each parser case and clear validation output.
- [x] 1.2 Add request-level regression coverage proving rejected remote HTTP never calls the HTTP request API, HTTPS requests keep certificate verification enabled, and loopback HTTP remains usable; verify with the focused transport tests.
- [x] 1.3 Cover registration and existing-config validation so a rejected remote HTTP URL leaves configuration bytes unchanged and cannot send a request; verify with MCP integration tests.
- [x] 1.4 Document the remote HTTPS requirement, loopback HTTP exception, and cleartext exposure in README; verify the examples and warning match the implemented policy.

## 2. Verify the change

- [x] 2.1 Build the CLI and run focused MCP HTTP and config tests, lint, strict OpenSpec validation, and relevant-path diff checks; record exact results and the repository-wide diff-check finding.

## Workflow follow-up

- Archive the completed OpenSpec change and validate the archived change and updated specs.

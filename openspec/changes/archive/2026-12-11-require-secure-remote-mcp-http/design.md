# Design

## Context

See `proposal.md` for the motivation. `parseMCPHttpEndpoint` is shared by registration, configuration loading, and the HTTP client constructor, so one policy check can reject unsafe endpoints before request creation. The client already verifies HTTPS certificates and refuses redirects.

## Goals / Non-Goals

**Goals:**

- Apply one consistent protocol and host policy at endpoint parsing.
- Keep local HTTP fixtures and development servers usable.
- Prove rejected endpoints cannot reach Node's HTTP request function.

**Non-Goals:**

- Add an insecure-transport flag, authentication headers, credentials, or DNS pinning.
- Change HTTPS certificate validation, redirects, query handling, or MCP protocol behavior.

## Decisions

- Reject `http:` unless the normalized host is exactly `localhost`, an IPv4 address in `127.0.0.0/8`, or IPv6 `::1`. Use `node:net` IP parsing for literal addresses. Other names require HTTPS. This avoids treating arbitrary DNS names as local and does not perform DNS lookups as a validation side effect.
- Enforce the rule through `parseMCPHttpEndpoint`, which runs during registration, configuration validation, and transport construction. This gives existing saved configurations the same guard before request creation. An explicit insecure opt-in was considered but rejected because it would preserve the exposure and add an ongoing warning and consent contract.
- Keep the existing protocol dispatch and `rejectUnauthorized: true` HTTPS option unchanged. Add parser tests, a request spy for remote HTTP rejection, an HTTPS request-options assertion, and retain loopback HTTP integration coverage.

## Risks / Trade-offs

- [Existing remote HTTP registrations stop working] -> Tell users to configure HTTPS with a valid certificate; local development remains available on the documented loopback hosts.
- [Hostname policy cannot verify a custom hosts-file mapping for `localhost`] -> Restrict exceptions to the reserved `localhost` name and numeric loopback addresses; do not allow arbitrary DNS suffixes.

## Migration Plan

Change remote endpoint URLs from `http://` to `https://` and configure a certificate trusted by the Node runtime. Existing loopback HTTP URLs need no migration. Reverting the code restores remote cleartext behavior and should only be considered with the associated network exposure understood.

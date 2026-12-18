# Redis examples

These files are static teaching examples. They use fictional keys and data and require no Redis installation to read.

## Files

- [`patterns/cache-aside.redis`](patterns/cache-aside.redis): illustrates a value write with an explicit expiry and read-only inspection commands.
- [`patterns/fixed-window-rate-limit.lua`](patterns/fixed-window-rate-limit.lua): a short, state-changing Lua example for a single-key fixed-window counter.
- [`messaging/stream-consumer-group.redis`](messaging/stream-consumer-group.redis): illustrates adding and reading synthetic stream entries and acknowledging work.
- [`security/least-privilege.acl`](security/least-privilege.acl): an example ACL user definition with a clearly marked secret placeholder.
- [`review/data-lifecycle-checklist.md`](review/data-lifecycle-checklist.md): review prompts for data role, expiry, recovery, and test boundaries.

## Safety and prerequisites

Every Redis command shown here is illustrative. Commands that write keys, create groups, change ACLs, or run a Lua script mutate Redis state if they are sent to a server. Review the command and target version first, then use only an approved disposable environment with synthetic data. Do not point examples at a production or shared service. None of the samples contains a host, port, URL, credential, or real application identifier.

The ACL password is a placeholder, not a usable secret. Replace it only through an approved secret-management process if adapting the example. Do not commit the replacement value.

## Validation

Repository tests validate files, metadata, search, static asset browsing, and packaged access. They do not execute these commands or validate live Redis behavior.

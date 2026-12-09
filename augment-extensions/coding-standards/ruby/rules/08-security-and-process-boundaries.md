# Security and process boundaries

## Do not execute data as Ruby

Never pass untrusted or user-controlled input to eval, class_eval, module_eval, or instance_eval. Do not build a mini-language by filtering input and evaluating the result. Map external choices to explicit, allowlisted operations.

Do not use Marshal.load for user-supplied or otherwise untrusted bytes. Marshal can instantiate arbitrary Ruby objects and may execute code during deserialization. Ruby's security guidance also warns against unsafe YAML deserialization. Use JSON or another format limited to primitive values, then validate each field and convert it explicitly into domain objects.

JSON parsing is not complete validation. Enforce size limits before parsing, reject unexpected structure, check numeric ranges and allowed values, and avoid letting external data choose arbitrary class names or constants.

## Avoid shell and command injection

Do not interpolate untrusted values into a command string passed to a shell. Prefer Open3 or Process APIs with an explicit executable and separate argument values. Keep command names and flags on an allowlist, validate each argument for the target program, and capture output and exit status deliberately.

```ruby
require "open3"

stdout, stderr, status = Open3.capture3("ruby", "--version")
unless status.success?
  warn "ruby version check failed with exit status #{status.exitstatus}"
  exit status.exitstatus || 1
end

print stdout
```

Separate arguments reduce shell parsing risk but do not make every target program safe. A program may interpret an argument as an option, path, or expression. Use an explicit executable path where the deployment requires it, pass a terminator such as -- only when the target documents it, and set a controlled environment and working directory.

Do not log full captured output by default. Bound output size and use a timeout policy for commands that can hang. Ensure child processes are reaped and terminated according to the application's platform and lifecycle requirements.

## Constrain filesystem access

Treat paths from users, archives, repositories, and network requests as untrusted. Validate them against an intended root and account for path separators, absolute paths, dot segments, symbolic links, and platform-specific path rules. A lexical prefix check alone can be unsafe when a path or its parent can be replaced with a symlink.

Use a dedicated directory with restrictive permissions for temporary or uploaded data. Avoid predictable shared temporary names and avoid following attacker-controlled symlinks. Do not overwrite files outside an approved directory. For sensitive writes, use a safe temporary file and an atomic replacement strategy supported by the target platform.

Avoid using the current working directory as an implicit trust boundary. Resolve configured roots deliberately and test path behavior on each supported operating system.

## Protect secrets and logs

Keep secrets in the project's approved secret manager or deployment configuration. Do not commit credentials, print them in exceptions, or include them in command arguments when the process list could expose them. Environment variables may be visible to child processes and diagnostics, so pass only what the child needs.

Redact secrets and personal data before logging. Avoid logging raw query strings, tokens, session identifiers, or uploaded content. Keep diagnostic access and retention consistent with the consuming project's policy.

## Review regular expressions and input bounds

For whole-string validation, prefer Ruby's \\A and \\z anchors over ^ and $, which match line boundaries. Validate encoding and bound input size before running expensive regular expressions. Review patterns for catastrophic backtracking when input can be attacker-controlled.

## Review checklist

- Can external data reach eval or an arbitrary deserializer?
- Are commands launched without shell interpolation and with validated arguments?
- Are child process output, timeouts, exit status, and cleanup handled?
- Can untrusted paths escape the intended root through separators or symlinks?
- Are secrets, user content, and high-cardinality values excluded from logs?

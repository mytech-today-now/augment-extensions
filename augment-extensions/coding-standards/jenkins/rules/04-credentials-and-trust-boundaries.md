# Credentials and Trust Boundaries

## Bind the smallest credential scope

Use Jenkins credentials by ID and limit each credential to the folder, job, branch, or operation that requires it. Prefer a short binding block over exposing a credential across an entire Pipeline. Do not store secret values in a Jenkinsfile, SCM configuration, build parameter, repository variable file, generated artifact, or command output.

Credential masking reduces accidental disclosure in console output; it is not a security boundary. A build script or tool running while a credential is available can read, transform, transmit, or write it. Keep trusted credentials unavailable to untrusted code, including pull requests that can change a Jenkinsfile, build script, package hook, or test.

## Avoid interpolation and logging leaks

Groovy double-quoted strings interpolate variables before the command reaches the agent. Do not interpolate a credential or user-controlled value into a shell, batch, PowerShell, or other interpreter command. Pass a literal script string and expand the environment variable in that shell only when necessary. Validate values and quote them according to the destination shell.

Disable shell tracing around secret handling where the shell supports it. Never dump the environment, print a credential, include a secret in an error message, or collect a secret-bearing file as an artifact. Be aware that tools can log arguments, environment, or request details independently of Jenkins masking. Avoid commands that accept a secret as a visible process argument when a safer supported interface exists.

Treat credential-bearing logs and artifacts as sensitive. Use the narrowest retention and access policy that still supports diagnosis. Redact values before writing status or failure details.

## Separate untrusted changes from privileged jobs

An untrusted pull request may change the Jenkinsfile and all scripts it invokes. Design validation jobs so they do not receive deployment credentials, controller secrets, shared writable caches, or privileged agent access. Do not infer that code is trusted because Jenkins discovered it through a multibranch project. Follow the SCM source plugin's trust configuration and verify how forks and internal branches are classified.

Keep privileged release and deployment stages behind trusted branch rules, reviewed configuration, and narrowly scoped credentials. Do not let a user-controlled parameter select an arbitrary URL or host to which a trusted credential is sent.

## Preserve sandbox and approval boundaries

Jenkins Pipeline scripts normally use the Groovy sandbox. A rejected method is a signal to review the operation and its authority. Explain the exact method, data access, and trust boundary before requesting administrative approval. Script approvals can apply beyond one job, so reviewers must understand the wider effect.

Do not disable the sandbox, weaken controller permissions, turn off agent-to-controller protections, or broadly approve methods as a shortcut for an unexplained build failure. If a change truly requires privileged controller behavior, move it to administrator-owned configuration or a reviewed trusted library with a defined interface.

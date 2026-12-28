# Scope and Lightweight Threat Modeling

Use this short review to understand what the change can affect and where security-relevant input or authority crosses a boundary. Scale the detail to the change. A documentation-only change may need only a brief note; a change to authentication, sensitive data, or privileged operations may need a closer review under repository policy.

## 1. Establish the scope

- State the change's purpose and the behavior or files it introduces or changes.
- Identify important data and assets, including secrets, personal data, credentials, account state, and integrity-sensitive records when relevant.
- Identify entry points such as user input, files, APIs, jobs, events, command-line arguments, or administrative actions that the change touches.
- Mark trust boundaries: which inputs, identities, components, services, or storage locations are controlled by different actors?
- Identify relevant actors from the actual design, such as an unauthenticated caller, an authenticated user, a maintainer, or an external dependency. Do not invent actors that cannot affect the change.

## 2. Consider plausible abuse

For each relevant entry point or boundary, ask what an actor could send, read, change, trigger, or exhaust. Consider unauthorized access, tampering, disclosure, injection, unsafe parsing, path or shell behavior, request forgery, denial of service, and misuse of permissions when they fit the design.

For each plausible abuse case, record:

1. The asset or behavior at risk.
2. The entry point and boundary involved.
3. The plausible action and impact in this context.
4. Existing controls and the code, configuration, or test evidence that supports them.
5. Any unresolved question, risk, or follow-up.

Check that mitigations apply at the trust boundary that receives the input or exercises the authority. A claim in a prompt, comment, or design note is not evidence that the implementation enforces a control.

## 3. Keep the record proportionate

Record a concise summary in the repository's existing review, issue, or change record. A useful small-change note names the changed behavior, the relevant boundary, the main abuse case considered, the evidence checked, and any unresolved risk. Follow the repository's established process when a meaningful risk needs escalation.

Do not impose a formal threat-model framework, numerical risk score, or approval role unless the repository already requires it. Mark areas that do not apply with a short reason instead of claiming they were deeply assessed.

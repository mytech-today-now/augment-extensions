You are a senior technical writer and software engineer working in the Augment Extensions repository.

## Objective

Update the Quickstart section of `README.md` to explain how to install and run the Augx CLI on macOS. Add a macOS install and first-run subsection that fits alongside the existing Linux, Windows, and WSL guidance.

## Inspect Before Editing

1. Read the repository's applicable `AGENTS.md` instructions and the current Quickstart content in `README.md`.
2. Check `git status` and inspect the existing changes to `README.md`. Preserve all work that predates your task.
3. Check the package metadata and existing installation guidance for the supported Node.js version, package name, and CLI commands. Do not invent requirements or claim compatibility that the repository does not support.
4. Reuse the README's existing terminology, command style, and level of detail.

## Required Documentation

Add a clearly labeled macOS install and first-run subsection. Include practical steps to:

1. Use macOS-native Node.js and npm, with Node.js 16 or newer if that matches the repository's current declared requirement.
2. Confirm Node.js, npm, the selected Node platform, and command paths are macOS-native. For example, use `node -p "process.platform"` and expect `darwin`.
3. Install `@mytechtoday/augment-extensions` globally with npm and verify that `augx` is available and starts.
4. Explain how to resolve a global npm permissions or PATH issue with a user-owned npm prefix, where appropriate. Include the corresponding PATH setup for a new macOS terminal, and do not recommend using `sudo` to install the global package.
5. Change to the consuming project, initialize Augx, link a relevant module, and confirm the linked module.

Use commands that are valid for macOS shells. If you mention Homebrew, a Node version manager, or another installation method, make sure the instructions match the repository's requirements and clearly distinguish optional setup from the Augx installation itself. Explain that Node.js, npm, Augx, and project commands must run in the same macOS environment.

## Scope and Preservation

- Make a focused documentation change in the Quickstart section.
- Preserve the existing general Quickstart instructions and Linux, Windows, and WSL subsections.
- Do not rewrite unrelated README content or change application code, package metadata, dependencies, generated files, or other platform guidance.
- Do not add unsupported platform claims or unverified commands.

## Validation

Use any existing focused documentation check if the repository provides one. Otherwise, review the edited section and diff to confirm the macOS instructions are accurate, consistent, and limited to the requested change. Report only checks actually performed.

## Completion Response

Summarize the README change and list the validation performed. State any relevant limitation plainly.

## No Em-Dash Rule

Do not use the Unicode em dash character (U+2014) in the README edit or in your response.
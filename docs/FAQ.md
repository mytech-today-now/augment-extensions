# Frequently Asked Questions

## What is Augment Extensions?

Augment Extensions is a library of versioned coding standards, domain rules, workflows, and examples, together with the `augx` CLI for finding and distributing that guidance.

## Who is it for?

It is for developers and teams who want to keep project guidance in one source and use it across supported AI coding tools.

## Which AI coding tools are supported?

The repository supports Augment Code, Claude Code, Cursor, Windsurf, and GitHub Copilot. Use `augx link <module>` for project modules, `augx link <module> --mirror` for per-module tool rules, or `augx export --target <tool>` for bundled tool-native files. See the [cross-platform guide](../README.md#cross-platform-distribution) for target paths and options.

## What is a module?

A module is a versioned directory of reusable guidance. It can include coding standards, domain rules, workflows, examples, and metadata. Browse the [module catalog](../modules.md), or use `augx list`, `augx search <term>`, and `augx show <module>`.

## How do I get started?

Install Node.js 16 or newer and npm, then install the published CLI:

```bash
npm install --global @mytechtoday/augment-extensions
augx --version
```

From the project where you want to use modules, initialize Augx and link relevant guidance:

```bash
augx init
augx link coding-standards/typescript
augx list --linked
```

The root README has full [Linux](../README.md#linux-install-and-first-run), [Windows](../README.md#windows-install-and-first-run), and [WSL](../README.md#wsl-install-and-first-run) instructions.

## Where can I find commands, releases, and contribution guidance?

- [CLI reference](../README.md#cli-reference)
- [Release history](../CHANGELOG.md)
- [Contribution guide](../CONTRIBUTING.md)
- [Report a problem](https://github.com/mytech-today-now/augment-extensions/issues)

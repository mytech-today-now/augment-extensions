# Reddit post drafts for Augx

**Status:** Draft copy, not submitted

**Canonical Augx page:** <https://mytech.today/tools/augx/augx.html>

All files in `docs/marketing/` publish under <https://mytech.today/tools/augx/>. Keep future page, media-kit, and asset URLs under this directory.

**Community and page check:** December 31, 2026

These drafts introduce Augment Extensions (Augx) in a maintainer voice. Keep the affiliation disclosure if the post comes from the maintainer. Tailor each post to its subreddit, check the current rules and pinned threads, and be ready to answer comments. Reddit's guidance recommends learning each community's norms before promoting a project.[^reddit-business]

## Suggested subreddits

### r/SideProject

Good fit for a project showcase and requests for constructive feedback. Its submission guidance asks for link-post titles in the form `[Project name] - [Short description]`.[^sideproject]

### r/LLMDevs

Good fit for a technical discussion about reusable, versioned agent instructions. A moderator rule update says free open-source projects can be shared without prior approval and prohibits disguised advertising. Recheck the current rules before posting.[^llmdevs]

### r/ChatGPTCoding

Use the weekly Self-Promotion thread. Rule 5 directs project promotion there; its removal guidance says GitHub links are acceptable and personal websites are not.[^chatgptcoding]

### Communities to approach conditionally

Only post in r/ClaudeAI if Claude Code was genuinely central to building Augx and the post can explain Claude's role. Its showcase guidance asks for Claude to be the focus, a description of the work, and a free-to-try base project.[^claudeai]

## Draft 1: r/SideProject

**Title**

> Augment Extensions (Augx) - reusable project guidance for AI coding tools

**Post**

> Hey folks, full disclosure: I maintain Augx. It's an MIT-licensed project for keeping AI coding instructions in reusable, versioned modules, instead of hand-copying the same guidance into every tool.
>
> You pick the modules that fit a repo (language standards, domain rules, workflows, examples), link them, then export or mirror them into supported assistants' instruction files.
>
> A basic setup looks like:
>
> ```bash
> npm install --global @mytechtoday/augment-extensions
> augx init
> augx link coding-standards/typescript
> augx export --target all
> ```
>
> Repo: https://github.com/mytech-today-now/augment-extensions
>
> I'd especially like feedback on the first-run flow. Would you rather start from a suggested set of modules, or search and add them one at a time?

## Draft 2: r/LLMDevs

**Title**

> I made Augx to keep AI coding guidance modular and versioned

**Post**

> I maintain Augx, an MIT-licensed module library and CLI for project-level guidance. The problem I'm trying to solve is keeping standards and workflows in one place instead of maintaining slightly different copies for each coding tool.
>
> The flow is: choose modules, link them to a repo, then export or mirror them into supported tools' instruction files.
>
> ```bash
> augx search typescript
> augx link coding-standards/typescript
> augx export --target all
> ```
>
> Repo: https://github.com/mytech-today-now/augment-extensions
>
> I'm curious about the versioning tradeoff: would you manage guidance module by module, or commit one rendered snapshot to each repo and update it less often?

## Draft 3: r/ChatGPTCoding weekly Self-Promotion thread

Post this as a comment in the weekly thread, not as a standalone promotion post.

> I maintain Augx, an MIT-licensed CLI and module library for reusable project instructions across coding assistants. You can pick versioned guidance modules, then export them to supported instruction files, including `AGENTS.md`.
>
> Repo: https://github.com/mytech-today-now/augment-extensions
>
> I'd be glad to hear what you'd simplify in the setup.

## Social preview status

- The canonical landing page is <https://mytech.today/tools/augx/augx.html>; its social image is <https://mytech.today/tools/augx/augx-social-preview.png>.
- The checked-in landing page and media-kit metadata use the `/tools/augx/` directory for the pages and their assets.
- On December 31, 2026, the new landing page, media-kit page, and linked artwork URLs responded with HTTP 200. The hosted HTML still advertised the previous `/tools/augx.html`, `/tools/media-kit.html`, and `/tools/augx-social-preview.png` URLs.
- Recheck the hosted metadata after publishing these source updates. A social crawler refresh has not been verified.

## References

[^reddit-business]: [Reddit for Business: How to work with moderators](https://www.business.reddit.com/learning-hub/articles/how-to-work-with-moderators-on-reddit)
[^sideproject]: [r/SideProject submission guidance](https://www.reddit.com/r/SideProject/comments/1rmuggo/i_built_an_app_with_my_son_so_were_not_always/)
[^llmdevs]: [r/LLMDevs rule update](https://www.reddit.com/r/LLMDevs/comments/1mvuw5x/community_rule_update_clarifying_our/)
[^chatgptcoding]: [r/ChatGPTCoding Rule 5 example](https://www.reddit.com/r/ChatGPTCoding/comments/1yc4vjx/removed/)
[^claudeai]: [r/ClaudeAI Rule 7 showcase guidance](https://www.reddit.com/r/ClaudeAI/comments/1qe5wtt/rule_7_is_getting_a_glowup_less_spam_more_how_the/)

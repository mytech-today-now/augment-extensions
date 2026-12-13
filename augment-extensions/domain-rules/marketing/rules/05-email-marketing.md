# Email Marketing

Purpose: Create wanted, readable email that respects recipient choice and protects the sending domain.

## Build a permission-aware program

- Explain what a person is signing up for, who will send it, and how often it is expected.
- Record the source, date, notice version, and status for each subscription. Use confirmation steps where useful to prevent address errors and abuse.
- Keep marketing permission distinct from account, service, and event notices. Do not add people from purchased, scraped, or unrelated lists.
- Provide a working unsubscribe action and honor it across the systems that can send the same category of marketing.
- Suppress hard bounces and repeated soft bounces. Remove invalid addresses and review inactive segments using a documented, respectful policy.

## Write for inbox and reader

Use a descriptive sender name and a subject that accurately represents the email. Preview text should add context rather than repeat the subject. There is no universal subject-line character limit that guarantees full display; check mobile and desktop previews and put the key meaning early.

Write one main message per email. Use clear headings, short paragraphs, descriptive links, useful plain-text content, and a visible way to manage or stop marketing messages. Do not rely on images for essential information. Give informative images alternative text and test layout with images disabled.

Personalize only with data that the recipient expects you to use. Review every merge field and fallback. Never include sensitive information in subject lines, preview text, URLs, or tracking labels.

## Protect deliverability

Configure sender-domain authentication and monitor delivery, bounces, complaints, and unsubscribe processing. Keep sending identity stable and investigate unusual volume or complaint changes before increasing traffic.

Google's current sender guidance, checked 2026-12-13, says all senders need SPF or DKIM and bulk senders need SPF, DKIM, and DMARC. A sender reaching 5,000 or more messages per day to personal Gmail accounts is treated as a bulk sender. Marketing and subscribed messages from bulk senders must support one-click unsubscribe using the List-Unsubscribe and List-Unsubscribe-Post headers under RFC 8058. Read the current [Gmail sender requirements](https://support.google.com/mail/answer/81126) and [sender FAQ](https://support.google.com/mail/answer/14229414) before changing infrastructure.

## Test before sending

Render representative clients and screen sizes. Check sender, subject, preview, links, images, text alternative, opt-out path, and merge data. Send a proof to reviewers. For an experiment, change one planned variable at a time and keep a stable holdout where appropriate.

Follow the rules in rules/09-legal-compliance-and-ethics.md for jurisdiction-specific email requirements, disclosures, and privacy notices.

## Quick check

Send only to a permitted audience. Confirm that the message is truthful, accessible, technically authenticated, easy to unsubscribe from, and consistent with the subscription expectation.
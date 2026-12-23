# Forms, Localization, and User Feedback

Make input controls understandable before submission. Provide visible labels, appropriate input actions and keyboards, focus behavior, and validation messages that explain how to correct an error. Validate on a user-appropriate event rather than interrupting every keystroke without reason. Keep entered values when validation fails and avoid moving focus unexpectedly. Flutter's [form validation recipe](https://docs.flutter.dev/cookbook/forms/validation) uses `Form`, `TextFormField`, and a `FormState` key; other form approaches remain valid when selected by the project.

Treat client validation as a usability aid, not a trust boundary. Validate and authorize again at the server or durable data boundary. Represent submission progress explicitly, prevent accidental duplicate actions where necessary, and expose success or failure without relying on color alone.

Design data-driven screens for their actual states. Show a clear loading state, a useful empty state with an available next action, successful content, and recoverable errors with retry or correction where safe. Distinguish offline, permission denied, missing data, and server failure when those outcomes require different user action. Do not show internal exception text, secrets, or raw backend responses.

Use Flutter's localization workflow for user-visible text, plural forms, dates, numbers, and direction. Avoid concatenating translated fragments or formatting locale-sensitive values with hardcoded assumptions. Include supported locales, right-to-left layout, and localized validation in test coverage. Follow the project's `gen-l10n` setup and current design-package delegates; the [internationalization guide](https://docs.flutter.dev/ui/internationalization) documents the supported setup.

Allow platform text scaling to work. Layout must accommodate large text, translated labels, validation messages, and the on-screen keyboard without clipping or hiding the action users need.

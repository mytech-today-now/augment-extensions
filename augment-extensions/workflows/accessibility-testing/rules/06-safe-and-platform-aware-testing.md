# Safe and Platform-Aware Testing

Use approved data and environments for accessibility evaluation. Protect source code, customer information, and production content under the consuming project's security and privacy rules.

## Use Safe Test Data and Environments

- Prefer synthetic or otherwise approved representative data.
- Use an isolated test environment with the access and accounts required for the planned flow.
- Follow the project's authorization and change-control process before any check could alter shared or production state.
- Do not copy secrets, personal data, customer content, or production artifacts into a report unless project policy explicitly permits it.
- Before sending source code, customer data, or production content to a third-party evaluation service, obtain the authorization required by the project.

If safe data, isolation, or authorization is missing, stop the affected check and report it as blocked. Do not replace real-user or production evidence with a claim based on a mock or fixture. Label substitutes and explain what they cannot demonstrate.

## Apply the Correct Platform Standard

WCAG defines accessibility requirements for web content. Use the version and conformance target selected by the project and verify exact criterion text in the authoritative W3C Recommendation. For a native interface, follow the project's applicable platform standard and testing procedure instead of assuming a WCAG success criterion applies directly.

Products with web and native surfaces need separately scoped evidence. State which surface and environment were evaluated and which remain outside scope.

## Use Supporting Material Carefully

W3C WAI evaluation guidance explains that tools assist evaluation but no tool alone determines whether a site meets accessibility standards; knowledgeable human evaluation is required. Use WAI evaluation resources to plan work, and use normative requirements and project policy to decide what must be tested. Informative techniques and tool suggestions are aids, not a replacement for exact criteria or human judgment.

Sources:

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [Evaluating Web Accessibility Overview](https://www.w3.org/WAI/test-evaluate/)

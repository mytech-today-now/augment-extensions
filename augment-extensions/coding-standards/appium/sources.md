# Appium Standards Sources

Sources were checked on **2026-12-26**. Appium's latest documentation and driver repositories can change independently. These links are authoritative starting points, not a promise that every client, driver, operating system, SDK, device, or provider combination is compatible. Recheck the exact versions selected by the consuming project.

## Appium architecture, setup, and compatibility

- [Appium introduction](https://appium.io/docs/en/latest/intro/): Appium's client-server architecture and general automation model.
- [Appium clients](https://appium.io/docs/en/latest/intro/clients/): client responsibilities, language choices, and differences between independently maintained clients.
- [Appium client ecosystem](https://appium.io/docs/en/latest/ecosystem/clients/): current client project links. Client APIs and release status belong to each client project.
- [Appium system requirements](https://appium.io/docs/en/latest/quickstart/requirements/): current server prerequisites and the need to consult selected driver requirements.
- [Installing Appium](https://appium.io/docs/en/latest/quickstart/install/): server installation and the fact that a server install does not include a driver.
- [Appium drivers](https://appium.io/docs/en/latest/ecosystem/drivers/): known drivers, targets, modes, and driver documentation links.
- [Managing drivers and plugins](https://appium.io/docs/en/latest/guides/managing-exts/): extension CLI and project-local extension management options.

## Sessions, capabilities, contexts, and gestures

- [Session capabilities guide](https://appium.io/docs/en/latest/guides/caps/): W3C capabilities, Appium extensions, and driver-specific options.
- [Appium server capabilities](https://appium.io/docs/en/latest/reference/session/caps/): capabilities recognized or validated by the server and where driver behavior remains authoritative.
- [Managing contexts](https://appium.io/docs/en/latest/guides/context/): context commands and driver-dependent native and web behavior.
- [Automating gestures](https://appium.io/docs/en/latest/guides/gestures/): W3C Actions and driver-provided gesture extensions.
- [WebDriver protocol in Appium](https://appium.io/docs/en/latest/reference/api/webdriver/): Appium's proxied WebDriver endpoints and supported timeout fields.
- [Appium server security](https://appium.io/docs/en/latest/guides/security/): protected server environments, insecure features, and remote application URL controls.
- [Appium server arguments](https://appium.io/docs/en/latest/cli/args/): server launch and network binding configuration.

## Platform drivers

- [UiAutomator2 driver](https://github.com/appium/appium-uiautomator2-driver): Android driver requirements, supported capabilities, locators, contexts, and platform extensions.
- [XCUITest driver](https://github.com/appium/appium-xcuitest-driver): Apple platform driver requirements, WebDriverAgent setup, capabilities, contexts, and platform extensions.

Driver repository links may point to moving documentation. For version-sensitive claims, inspect documentation for the exact driver release used by the project.

## Protocol and platform accessibility

- [W3C WebDriver](https://www.w3.org/TR/webdriver2/): protocol sessions, capabilities, commands, and timeouts.
- [Android accessibility testing](https://developer.android.com/guide/topics/ui/accessibility/testing): Android testing approaches and platform accessibility guidance.
- [Apple accessibility audits](https://developer.apple.com/documentation/accessibility/performing-accessibility-audits-for-your-app): automated XCTest accessibility audits and their limits.

## Example client

- [Appium Python Client](https://github.com/appium/python-client): client setup, options, locator helpers, and lifecycle examples. The optional sample pins version 6.7.11, which was the current release observed on the source check date. Confirm it against the consuming project's selected server and driver before use.

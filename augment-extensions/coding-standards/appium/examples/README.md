# Appium Examples

These files are static reference material. Augx does not install the Python client, start a server, install a driver or SDK, launch an application, or access a device when the module is linked or browsed.

## Optional local Android session smoke example

`python/session-smoke.py` demonstrates a bounded explicit wait and guaranteed session cleanup with the Appium Python Client. The example shows one client binding only. The module rules remain cross-language and do not require Python or a specific runner.

Prerequisites for a deliberate local run:

1. Python and a locked dependency environment compatible with the selected [Appium Python Client](https://github.com/appium/python-client). `python/requirements.txt` pins the client version observed on 2026-12-26. Resolve and lock its transitive dependencies in the consuming project.
2. An Appium server version and UiAutomator2 driver version that the current Appium compatibility documentation says can work together.
3. An Android SDK and a local emulator configured for the selected driver. The example does not download or provision them.
4. A synthetic Android test app package accessible to the Appium server host. It must expose the accessibility identifier `demo.status` on a visible element.
5. `APPIUM_SERVER_URL`, `APPIUM_APP_PATH`, and `APPIUM_DEVICE_NAME` set by the local test environment. The app path must be readable by the server host. Do not place credentials or private app data in these variables or in source control.

The optional `capabilities/android-local.json` file shows the W3C platform capability and Appium-prefixed driver capabilities with unmistakable placeholders. It is a template, not a universally valid device configuration. Verify names and values against the selected driver and client.

`python -c "from pathlib import Path; compile(Path('examples/python/session-smoke.py').read_text(), 'session-smoke.py', 'exec')"` checks Python syntax in memory. It does not import the Appium client, create a bytecode file, open a session, or validate an Android environment. See [sources.md](../sources.md) for source dates and compatibility limits.

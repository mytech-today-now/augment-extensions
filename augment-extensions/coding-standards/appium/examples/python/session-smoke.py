"""Optional local Android session example. Requires a configured Appium host."""

from os import environ

from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support import expected_conditions
from selenium.webdriver.support.wait import WebDriverWait


options = UiAutomator2Options()
options.load_capabilities(
    {
        "platformName": "Android",
        "appium:automationName": "UiAutomator2",
        "appium:deviceName": environ["APPIUM_DEVICE_NAME"],
        "appium:app": environ["APPIUM_APP_PATH"],
    }
)

driver = None
try:
    driver = webdriver.Remote(
        command_executor=environ["APPIUM_SERVER_URL"],
        options=options,
    )
    status = WebDriverWait(driver, 10).until(
        expected_conditions.visibility_of_element_located(
            (AppiumBy.ACCESSIBILITY_ID, "demo.status")
        )
    )
    assert status.is_displayed(), "The synthetic app status element is not visible"
finally:
    if driver is not None:
        driver.quit()

# Cordova Examples

These small examples are static review material. Augx does not install Cordova, compile them, execute them, access a project device, or change app configuration.

## `www/js/lifecycle-state.js`

An illustrative WebView pattern that waits for `deviceready`, stores one allowlisted UI screen, and saves or restores it on `pause` and `resume`. The hosting page must define matching `data-screen` sections and load Cordova's platform-generated `cordova.js`. The value is a non-sensitive interface choice only. `localStorage` is not secret storage, and lifecycle event timing varies by platform.

## `decision/platform-validation-matrix.md`

A fillable review template for recording the project's actual CLI, platform, plugin, native toolchain, OS, permission, and test evidence. It contains placeholders rather than a recommended version matrix.

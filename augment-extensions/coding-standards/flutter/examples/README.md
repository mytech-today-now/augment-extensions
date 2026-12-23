# Flutter Examples

These examples target Flutter 3.50.3 stable with bundled Dart 3.14.3, checked on 2026-12-19. They use Flutter framework APIs and the official standalone `material_ui` package used by new Flutter projects. They do not use a third-party state-management, routing, networking, storage, or code-generation package.

## Setup

Create a local application with an installed Flutter SDK. No SDK or package is installed by Augx:

```bash
flutter create flutter_standards_example
cd flutter_standards_example
```

Flutter 3.50+ project templates include `material_ui`. In a project created with an earlier release, add the official package using the version supported by that project's SDK:

```bash
flutter pub add material_ui
```

Copy one app example to `lib/main.dart`, then run it on a configured device or desktop target:

```bash
dart format lib/main.dart
flutter analyze
flutter run
```

To run the form test, copy `validated_contact_form.dart` to `lib/validated_contact_form.dart` and `accessible_contact_form_test.dart` to `test/accessible_contact_form_test.dart`:

```bash
flutter test test/accessible_contact_form_test.dart
```

The test uses `flutter_test`, which is provided by a generated Flutter application. A target device, simulator, platform permissions, and native build tools are required only for running or building the selected target, not for browsing these files.

## Files

- **adaptive_notes_app.dart** - Switches between a compact bottom navigation layout and a wide navigation rail using available width.
- **validated_contact_form.dart** - Implements a labeled form, user-facing validation, and a successful submission state.
- **async_task_list_app.dart** - Demonstrates loading, error, empty, populated, and retry states around an asynchronous repository.
- **resource_timer_app.dart** - Owns a timer in a state object and cancels it during disposal.
- **accessible_contact_form_test.dart** - Checks the form's semantic button, validation feedback, and successful submit behavior.

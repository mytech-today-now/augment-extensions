# Spec Delta

## MODIFIED Requirements

### Requirement: GUI can search and link the requested coding standards

The GUI SHALL expose canonical modules `coding-standards/cordova`, `coding-standards/cpp`, `coding-standards/csharp`, `coding-standards/django`, `coding-standards/fortran`, `coding-standards/java`, `coding-standards/jest`, `coding-standards/playwright`, `coding-standards/spring`, and `coding-standards/swift` for search, selection, and project linking.

#### Scenario: Search and link every requested coding standard

- **GIVEN** the installed Augx package contains all ten requested module manifests
- **WHEN** a user finds each module through GUI search and selects it for linking
- **THEN** each module is linked under its canonical ID and unrelated existing links remain intact

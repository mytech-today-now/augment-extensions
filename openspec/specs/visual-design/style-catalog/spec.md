# Visual Design Style Catalog Specification

## Purpose

Provides source-grounded web-page style guidance that callers can discover by stable theme ID while keeping vendor design-system selection independent.

## Requirements

### Requirement: Complete source-grounded web-page style catalog

The Visual Design module MUST provide one distinct, usable entry for every theme ID in the pinned Provider Hub stylesheet revision. Entries MUST preserve exact IDs and source token values where present, and provide actionable interpretation for layout, component treatment, interaction, focus, motion, and supported modes. Unspecified source details MUST remain unspecified.

#### Scenario: Every pinned source theme has one catalog entry
- **WHEN** a caller lists the catalog for Provider Hub CSS commit `d89081fd67cb13532b57981b87fd587adcd5a9dc`
- **THEN** the catalog contains exactly one complete entry for each of that revision's 41 theme IDs and no duplicate IDs

#### Scenario: Similar named styles retain separate guidance
- **WHEN** a caller looks up `material-design`, `material-you`, `fluent-design`, or an existing vendor style
- **THEN** each identifier resolves to its own design guidance and is not merged solely because its name resembles another entry

#### Scenario: Source evidence limits a style detail
- **WHEN** the stylesheet does not specify a design dimension or mode for an entry
- **THEN** the entry identifies no invented source value and presents any additional direction as design interpretation

### Requirement: Predictable web-page style lookup

The catalog MUST expose all entries and support lookup by ID without selecting an unrelated style when an identifier is invalid or unknown.

#### Scenario: Case-insensitive lookup of a known ID
- **WHEN** a caller looks up a known ID using different letter casing
- **THEN** the catalog returns the same entry while preserving its canonical source ID

#### Scenario: Unknown or malformed ID
- **WHEN** a caller looks up an empty, non-string, malformed, or unsupported identifier
- **THEN** lookup returns `undefined` without throwing or falling back to a vendor style

### Requirement: Vendor selection remains compatible

The web-page style catalog MUST remain separate from vendor selection and MUST NOT alter existing vendor exports, lookup, default priority, custom priority, or fallback behavior.

#### Scenario: Existing vendor selection paths
- **WHEN** a caller uses the existing vendor APIs with default or custom vendor preferences
- **THEN** the same Google, Microsoft, or Amazon style and fallback behavior is returned as before the catalog was added

#### Scenario: Catalog lookup does not affect vendor fallback
- **WHEN** a caller looks up a web-page theme ID that is not a vendor name
- **THEN** catalog lookup returns the matching theme or `undefined` and does not invoke vendor fallback

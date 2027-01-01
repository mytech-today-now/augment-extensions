# Spec Delta

## Purpose

Provide versioned, project-agnostic secure implementation guidance mapped to OWASP awareness categories and relevant, verifiable ASVS requirements.

## ADDED Requirements

### Requirement: OWASP mappings identify verified versions and sources

The module SHALL record the exact OWASP Top 10 and stable ASVS releases, official source URLs, access date, and mapping basis. Each rule SHALL identify applicable Top 10 category codes and only relevant ASVS identifiers in the version-qualified `v<version>-<identifier>` format. A coverage table SHALL include an actionable rule and verified ASVS reference for every category in the selected Top 10 release.

#### Scenario: Verify current category and requirement coverage
- **GIVEN** a module release states its OWASP source versions and requirement mappings
- **WHEN** a maintainer checks the coverage table, rules, and source record
- **THEN** all Top 10 categories in that release have an actionable rule
- **AND** every cited ASVS identifier exists in the selected stable release and includes its version
- **AND** unsupported or irrelevant mappings are not implied

### Requirement: Secure coding rules are actionable and reviewable

Each rule SHALL state the secure behavior, applicable boundary, common unsafe pattern, and a practical way to verify the implementation. Guidance SHALL begin with language-neutral behavior and use concise, clearly labeled examples in multiple representative languages when language behavior matters.

#### Scenario: Apply an implementation rule
- **GIVEN** a developer is implementing or changing an application security control
- **WHEN** they use a module rule relevant to that behavior
- **THEN** the rule explains what to do, where it applies, what to avoid, and how to review the result
- **AND** examples are illustrative and do not imply exhaustive language or framework support

### Requirement: Security guidance remains project-agnostic and bounded

The module SHALL defer supported languages, frameworks, identity systems, cryptographic libraries, deployment settings, and security policy to the consuming project. It SHALL describe the Top 10 as an awareness taxonomy and ASVS as verifiable requirements, without claiming certification, complete security coverage, or that module use proves an application secure.

#### Scenario: Use the module in a consuming project
- **GIVEN** a project has its own supported technologies and security requirements
- **WHEN** a developer applies this module
- **THEN** the project remains authoritative for technology and policy choices
- **AND** the module does not present its guidance as enforcement, certification, or proof of security

### Requirement: Adjacent security guidance keeps distinct responsibilities

The module SHALL focus on secure implementation practices and standard mappings. It SHALL link to related general security and data-protection guidance where useful without replacing or duplicating those modules' distinct responsibilities.

#### Scenario: Find related domain guidance
- **GIVEN** a developer needs broader security or data lifecycle guidance
- **WHEN** they follow a related-resource link
- **THEN** the linked material is identified as a separate module with its own scope
- **AND** this module remains focused on coding standards

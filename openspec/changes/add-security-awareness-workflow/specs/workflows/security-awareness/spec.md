# Spec Delta

## Purpose

Provides static, project-agnostic guidance for ongoing security learning and safely bounded awareness activities for developers and operators, with local owners retaining authority over policy and consequential decisions.

## ADDED Requirements

### Requirement: Program ownership and scope follow local authority
The module SHALL guide teams to define objectives, accountable owners, participant groups, approved systems, boundaries, local policy references, and decisions needing owner approval. It SHALL leave cadence, legal obligations, retention periods, severity labels, and approval roles to the consuming organization.

#### Scenario: A team has no training policy
- **WHEN** a team plans an awareness activity without an applicable local policy
- **THEN** the guidance prompts it to identify the accountable owner and record the decision needed
- **AND** it does not invent a binding cadence, retention period, legal obligation, severity, or approval role

### Requirement: Learning is role-relevant and accessible
The module SHALL guide teams to set observable learning objectives for developers and operators, account for varied experience, languages, accessibility needs, and work contexts, and reinforce secure habits over time.

#### Scenario: A team plans learning for mixed roles
- **WHEN** a team selects material for developers and operators with different experience and work contexts
- **THEN** it maps each activity to a learning objective, adapts examples and delivery for the audience, and identifies accessibility or language needs
- **AND** it plans reinforcement and feedback instead of relying on one event

### Requirement: Simulation suitability and authorization are explicit
The module SHALL guide an owner to decide whether a phishing simulation is appropriate and, if so, to define its objective, authorization, scope, safeguards, communication and debrief plan, and limitations before operation.

#### Scenario: A proposed simulation lacks approval
- **WHEN** an exercise lacks explicit authorization, a bounded scope, or a responsible owner
- **THEN** the guidance directs the team to pause the exercise and obtain the missing decision
- **AND** it identifies a tabletop or other no-send activity as an option when simulation is unsuitable

### Requirement: Exercises use safe, synthetic boundaries
The module SHALL require clear stop conditions and a way to report unintended impact. Its examples SHALL be synthetic and SHALL NOT collect secrets, compromise accounts or systems, or send exercises to real recipients or external systems.

#### Scenario: An exercise might capture a secret or affect a system
- **WHEN** an exercise design could request a password, MFA code, session token, or other secret, or could cause an unintended impact
- **THEN** the guidance directs the owner to remove that collection or effect, establish stop and reporting steps, and reassess authorization before proceeding
- **AND** the module itself performs no send, login, provider call, or system action

### Requirement: Privacy and fairness protect participant trust
The module SHALL guide collection of the minimum data needed for a stated learning objective, limit access under local policy, and treat results as contextual program evidence. It SHALL discourage public shaming, punitive leaderboards, and unsupported individual rankings.

#### Scenario: Results could affect an individual
- **WHEN** a team considers using exercise or training results to judge an individual's character, competence, or employment
- **THEN** the guidance describes the results' context and limitations and routes any consequential decision to the consuming organization's authority and policy
- **AND** it does not present a click or report count as proof of an individual's character or competence

### Requirement: Reporting and reinforcement support learning
The module SHALL guide teams to make suspicious-activity reporting understandable and accessible, provide constructive feedback and debriefs, support participants, and reinforce expected behavior through managers and leadership.

#### Scenario: A participant makes a mistake during an exercise
- **WHEN** a participant interacts with a synthetic or authorized exercise in an unexpected way
- **THEN** the guidance calls for a respectful explanation, a clear reporting path, and follow-up tied to the learning objective
- **AND** it does not recommend public shaming or punitive scoring

### Requirement: Measurement and revision reflect program limits
The module SHALL guide teams to evaluate learning and safe behavior over time, explain the limits of click rates and other single measures, and revise activities using feedback, false positives, accessibility gaps, threat changes, and organizational context.

#### Scenario: A click rate improves while reporting does not
- **WHEN** a team reviews a single exercise metric that does not show the full learning objective
- **THEN** the guidance prompts it to review complementary evidence such as reporting behavior, retention, reach, participant feedback, and limitations
- **AND** it does not claim that one metric proves secure behavior or program success

### Requirement: Guidance remains static and project-agnostic
The module SHALL provide reusable written guidance and clearly synthetic examples. It SHALL NOT provide a live training service, campaign-sending tool, security monitoring implementation, or compliance guarantee.

#### Scenario: A consumer reads an example
- **WHEN** a reader opens an example through Augx
- **THEN** the content is static, fictional, and usable without credentials, personal data, external services, or changes to a real system
- **AND** the example states its limitations and leaves policy decisions with the consuming organization

### Requirement: Augx discovers and browses the canonical module
The module SHALL use the canonical ID `workflows/security-awareness` and declare its complete file inventory and contained static GUI assets so existing Augx discovery and GUI behavior can list, search, inspect, validate, and browse it without a module-specific registry.

#### Scenario: A user browses the workflow in Augx GUI
- **WHEN** a user finds the security-awareness workflow and opens its details
- **THEN** the GUI displays the module once and offers the declared README, rules, and examples as static content
- **AND** existing GUI behavior for other modules remains unchanged

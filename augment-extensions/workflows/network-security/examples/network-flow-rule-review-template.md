# Network Flow and Rule Review Record Template

Adapt this outline to the consuming project's approved record, data classification, and change process. Fields are optional unless local policy makes them required. Do not collect unnecessary or unauthorized topology, identifiers, or evidence.

## Review scope and authority

- Record or change reference:
- Review purpose:
- Systems, environments, and boundaries in scope:
- Exclusions:
- Accountable service owner:
- Network or control owner:
- Authority and applicable local policy:
- Evidence sources examined and dates:
- Assumptions:
- Open questions:
- Reviewer and status:

## Flow inventory

Use one row per relevant flow. Include allowed, denied, or intentionally absent paths where they help explain the decision.

| Field | Value |
|---|---|
| Flow identifier | |
| Source service, identity, zone, or range | |
| Destination service, identity, zone, or range | |
| Direction and relevant connection behavior | |
| Protocol and port | |
| Purpose and data sensitivity | |
| Owner | |
| Decision and rationale | |
| Enforcement point and evidence | |
| Identity, authentication, authorization, and transport expectations | |
| Validation status and review status | |
| Assumptions, exceptions, or unanswered questions | |

## Segmentation and dependencies

- Relevant ingress and egress paths:
- Relevant east-west paths:
- Management, control-plane, deployment, and recovery paths:
- Trust boundaries and enforcement points:
- Shared identity, DNS, logging, monitoring, backup, or other dependencies:
- Routing, failover, discovery, and health-check assumptions:
- Meaningful denied or intentionally absent paths:
- Exceptions, owners, and local review conditions:

## Rule review

| Field | Value |
|---|---|
| Rule or policy reference | |
| Purpose and accountable owner | |
| Source and destination scope | |
| Direction, protocol, port, and decision | |
| Enforcement point and rule-order context | |
| Stateful behavior, translation, and routing context | |
| Logging purpose and approved data handling | |
| Duplicates, shadowing, broad match, or stale references | |
| Exception, local expiry or review condition | |
| Supporting evidence and its date | |
| Authorized change, validation, and rollback reference | |
| Current disposition and unresolved risk | |

## Service-to-service controls

- Caller and service identity:
- Authentication and peer validation:
- Authorized operations and enforcement point:
- Transport protection and each termination hop:
- Certificate or workload-identity lifecycle:
- Service discovery, DNS, gateway, or mesh behavior where applicable:
- Secret handling:
- Failure, retry, redirect, and recovery behavior:
- Security and reliability signals with privacy limits:

## Validation and disposition

- Authorized environment and method:
- Prerequisites and scope:
- Expected allowed outcomes:
- Expected denied outcomes:
- Success evidence and evidence owner:
- Failure or inconclusive handling:
- Rollback or recovery plan and owner:
- Observed result, if a locally authorized check occurred:
- Residual uncertainty and limitations:
- Decision, reviewer, and follow-up:

Keep a static review, a policy fixture result, a staged result, and a verified live result distinct. A fixture or design review does not prove production enforcement. Retain this record only as allowed by local policy.

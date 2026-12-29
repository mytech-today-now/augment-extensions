# Generic Cost Control Policy Record Template

This is a documentation worksheet, not a provider API, standard schema, executable configuration, or recommendation for specific values. Replace every placeholder and review the policy with its owners before any implementation or activation.

```yaml
policy_id: REPLACE_WITH_STABLE_LOCAL_IDENTIFIER
policy_version: REPLACE_WITH_REVIEWED_VERSION
status: draft
purpose: REPLACE_WITH_THE_COST_OR_RISK_THIS_POLICY_ADDRESSES
owner: REPLACE_WITH_ACCOUNTABLE_SERVICE_OWNER
approver: REPLACE_WITH_AUTHORIZED_REVIEW_ROLE

scope:
  projects: REPLACE_WITH_EXPLICIT_PROJECT_SCOPE
  environments: REPLACE_WITH_EXPLICIT_ENVIRONMENT_SCOPE
  workloads: REPLACE_WITH_ELIGIBLE_WORKLOADS
  request_classes: REPLACE_WITH_ELIGIBLE_REQUEST_CLASSES
  exclusions: REPLACE_WITH_PROTECTED_OR_UNSUPPORTED_WORK

signal:
  evidence_class: REPLACE_WITH_ESTIMATE_PROVIDER_REPORTED_OR_CONFIRMED
  source: REPLACE_WITH_AUTHORITATIVE_SOURCE_REFERENCE
  dimensions: REPLACE_WITH_AVAILABLE_ATTRIBUTION_DIMENSIONS
  currency_and_window: REPLACE_WITH_APPROVED_CURRENCY_AND_PERIOD
  freshness_and_coverage: REPLACE_WITH_SOURCE_SPECIFIC_REQUIREMENTS
  minimum_context: REPLACE_WITH_REQUIRED_SAMPLE_AND_ATTRIBUTION_QUALITY
  known_gaps: REPLACE_WITH_MISSING_OR_PROVISIONAL_DATA

trigger:
  baseline: REPLACE_WITH_LIKE_FOR_LIKE_BASELINE_METHOD
  condition: REPLACE_WITH_OPERATOR_APPROVED_WORKLOAD_SPECIFIC_CONDITION
  persistence: REPLACE_WITH_REVIEWED_OBSERVATION_REQUIREMENT

response:
  allowed_actions: REPLACE_WITH_BOUNDED_AND_AUTHORIZED_ACTIONS
  maximum_scope_and_duration: REPLACE_WITH_REVIEWED_BOUNDS
  user_and_operator_notice: REPLACE_WITH_COMMUNICATION_PLAN
  model_candidates: REPLACE_WITH_EVALUATED_ELIGIBLE_SET_OR_NONE

requirements:
  quality_safety_latency_availability: REPLACE_WITH_PROTECTED_SERVICE_REQUIREMENTS
  privacy_residency_and_governance: REPLACE_WITH_APPLICABLE_CONSTRAINTS
  human_review_cases: REPLACE_WITH_CASES_REQUIRING_A_DECISION

unreliable_data:
  action: REPLACE_WITH_EXPLICIT_POLICY_CHOICE
  escalation: REPLACE_WITH_OWNER_AND_RUNBOOK

recovery:
  clear_condition: REPLACE_WITH_SEPARATE_RECOVERY_CONDITION
  hold_or_cooldown: REPLACE_WITH_WORKLOAD_SPECIFIC_STABILITY_RULE
  rollback: REPLACE_WITH_TESTED_RESTORE_PROCEDURE
  disable_control: REPLACE_WITH_OPERATOR_ACTION_AND_AUTHORITY

audit:
  record_fields: REPLACE_WITH_MINIMUM_DECISION_PROVENANCE
  retention_and_access: REPLACE_WITH_APPROVED_LOCAL_POLICY
  notifications: REPLACE_WITH_OPERATOR_AND_USER_ROUTES

validation:
  simulation_evidence: REPLACE_WITH_TEST_OR_REPLAY_REFERENCE
  quality_review: REPLACE_WITH_REVIEW_EVIDENCE
  activation_approval: REPLACE_WITH_CHANGE_RECORD
  next_review: REPLACE_WITH_OWNER_DEFINED_REVIEW_POINT
```

Every `REPLACE_WITH_...` value is intentionally incomplete. Do not infer an acceptable default from the template.

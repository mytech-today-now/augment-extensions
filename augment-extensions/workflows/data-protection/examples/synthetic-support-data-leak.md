# Synthetic Support Data Leak: End-to-End Example

**FABRICATED SCENARIO ONLY.** The organization, reference, message, data path, labels, checks, and events below are invented for this example. They do not describe a real customer, system, provider, or completed production review.

## 1. Ownership and purpose

"Example Service Team" supports a fictional device. Its approved purpose is to answer support requests and diagnose reported faults. For this example, the fictional organization has an approved scheme that labels free-text support messages `Restricted` and requires limited support access and approved fields in analytics. That label and those rules belong only to this fictional organization's scheme.

The data owner role approves the purpose and classification. The service owner maps the application and storage path. A support operator owns access changes. A reviewer checks evidence. The organization's incident authority is the escalation destination for a suspected leak.

## 2. Data inventory and classification

The invented ticket reference is `DEMO-704`. Its fabricated message is: "Sample device stops after step two." It contains no name, contact detail, account credential, or actual customer information. The data category is support free text. The fictional owner applies the local `Restricted` label because real messages might contain identifiers even though this sample does not.

The owner records the scope as the support form, application service, primary ticket store, analytics event path, and backup process. A future machine-learning feature is explicitly out of scope and not present in this example's data path.

## 3. Purpose, minimization, and flow

The mapped path is: support form, service validation, ticket store, a limited support view, analytics event, and backup. The owner finds that fault category and ticket state are sufficient for analytics. Sending the full message body is unnecessary for that purpose, so the design is changed to omit it. The store and backup remain in scope for their separately approved support purpose and retention decisions.

The review records the analytics receiver and backup owner. It does not assume that removing a field from new events removes old analytics events or backup copies.

## 4. Control selection and verification

The fictional owner selects role-limited support access, an analytics field allowlist, approved log fields, a local retention decision, and review of backup deletion behavior. These are example decisions, not universal safeguards.

In a disposable synthetic test, a marker placed only in a fabricated message body does not appear in the analytics event or application log. An authorized negative access test confirms a test account without the support role cannot open the synthetic ticket. The reviewer records the test scope, date, result, and fixture reference. The access and field checks are confirmed for those test conditions. The backup deletion behavior has not been checked, so that item remains `not verified` with an owner assigned. No production control is claimed by this scenario.

## 5. Suspected leak and response

During a later synthetic regression review, a fabricated analytics event contains the test marker from the message body. The reviewer treats this as a suspected leak because the event path was intended to exclude free text. The example's authorized operator disables that analytics field mapping through the fictional service's documented operator process, then records the action and test evidence. The example does not claim that a real system has such a control.

The reviewer notifies the fictional incident authority using its established route and preserves the synthetic event reference in the approved incident record. The incident owner checks whether prior events, exports, or downstream copies could contain the field. Confirmed scope and unknown copies are kept separate. The privacy and security authorities decide which additional reviews or communications are appropriate under the fictional organization's process. No legal or notification decision is inferred here.

After the mapping is corrected, a second synthetic negative test finds no marker in new analytics events. The service owner leaves the path disabled until the authorized owner accepts the evidence and approves the next step. The historical event retention and backup deletion checks remain open. The review is therefore partial, and the remaining copies and decisions stay assigned for follow-up.

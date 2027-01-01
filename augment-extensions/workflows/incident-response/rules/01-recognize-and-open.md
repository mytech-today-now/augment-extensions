# Prepare, Recognize, Open, and Triage

Use the consuming organization's incident process. This rule combines readiness and initial triage so that a concern can be reported promptly without waiting for complete proof.

## Stage 1: Prepare and recognize

Before an incident, learn where to report a concern, who owns affected systems and data, who can authorize containment or recovery, and how to reach specialist functions under local policy. Know which response records and evidence stores are approved, who may access them, and what retention or deletion rules apply. Keep a current description of available controls and their service or evidence consequences where the organization maintains one. Do not assume every organization needs the same roles or records.

Signals that may warrant local intake include:

- A phishing attempt, suspicious sign-in, account takeover, unexpected privilege change, or unauthorized access.
- Malware, ransomware, unexpected code execution, altered files, exposed secrets, or unusual data transfer.
- A service interruption, unexplained resource use, or activity that continues beyond its approved scope.
- Suspected compromise of a software component, supplier, model, integration, or update path.
- Data that may have been disclosed, altered, destroyed, or accessed by an unauthorized person.
- An AI system or agent affected by prompt injection that causes an unauthorized action or disclosure, unsafe tool use, exposure of protected data, a compromised integration, or runaway activity.

Treat a signal as a concern to assess, not automatic proof of a confirmed incident. Report credible concerns through local routes. If ongoing harm is plausible, notify the authorized response owner promptly and follow local containment procedures while facts are gathered.

## Stage 2: Open and triage

Create or update the approved response record with the minimum facts needed to coordinate:

- What was observed, what was expected, and whether the report is confirmed or suspected.
- When the event occurred and when it was noticed. Include timezone or mark the time approximate.
- The affected service, system, identity, data, model, tool, integration, supplier, or workflow, using approved references.
- Whether activity is continuing, stopped, paused, or unknown.
- Possible people, records, services, and downstream actions affected.
- Who is coordinating, who owns the affected system, and what authorized actions already occurred.
- The next decision needed, its authorized owner, and what is still unknown.

Separate:

- **Confirmed facts:** directly observed or supported by a recorded source.
- **Working hypotheses:** plausible explanations that still need checking.
- **Unknowns:** information not yet available or reliable.

Use local severity definitions, escalation rules, and decision authority. Do not invent a severity score, numeric threshold, or response deadline. If classification is uncertain, say so and contact the designated local owner. Reassess when material evidence changes.

Do not put credentials, raw secrets, unnecessary personal data, or unredacted harmful content into ordinary notes. Link to an approved, access-controlled evidence record when permitted.

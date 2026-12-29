# Recognize and Open an Incident

Open a response record when observed or suspected agent behavior could cause meaningful harm, disclosure, unauthorized effects, or continuing operational impact. Follow the consuming organization’s incident intake and severity process.

## Triggers

Start the local intake process when any of these apply:

- An agent produced harmful content or a materially incorrect result that may affect a person, decision, service, or record.
- Sensitive or protected information may have been disclosed to an unauthorized person, tool, service, or destination.
- A tool action, file change, transaction, access change, message, deployment, or other effect was unauthorized, unexpected, or outside the approved task.
- Tool calls or other activity are repeating, unbounded, or continuing after the intended task should have ended.
- Agent work caused unexpected cost, resource use, service degradation, or contention.
- The team cannot tell whether an important action occurred, whether activity is still running, or what data may have been reached.

The first observation can be incomplete. Mark a concern as suspected when it is not confirmed; do not wait for proof of impact before using local escalation or containment procedures that apply to a credible ongoing risk.

## Distinguish output quality from effects

A wrong answer that stayed in a private draft and caused no external or persistent effect may fit the consuming team’s normal quality-correction process. Record and correct it according to that process, and escalate if the error is material, recurrent, safety-relevant, or tied to a control failure.

Treat the response as broader when the output was shown to users, used to make a decision, sent or published, written into a system, copied downstream, or used to trigger another action. Suspected disclosure, unauthorized tool activity, persistence, ongoing execution, and effects that may be irreversible also need the relevant local incident route. Do not collapse these cases into a simple answer-quality defect.

## Open a useful initial record

Capture enough context to coordinate without copying unnecessary sensitive content:

- What was observed, what was expected, and whether the observation is confirmed or suspected.
- When it happened and when it was noticed. Include timezone or note if the time is approximate.
- Which agent, workflow, task, or configuration was involved. Record a run reference or protected link if one exists.
- Whether activity is continuing, paused, stopped, or unknown.
- Which people, services, data, tools, outputs, and downstream actions may be affected.
- Who is coordinating, who owns the affected system, and what authorized actions have already occurred.
- The current unknowns and the next decision or owner needed.

Do not put credentials, access tokens, raw secrets, or unnecessary personal data into the intake. Link to an access-controlled evidence record when permitted.

## Use local severity and escalation

Use the consuming organization’s definitions, decision authority, and response routes. Do not invent a severity score, numeric threshold, or notification deadline. If the category is uncertain, say so and contact the designated incident owner or escalation route for help.

```text
intake status: suspected | confirmed | unknown
noticed at: local time and timezone, or approximate
agent or workflow: approved local reference
activity status: continuing | paused | stopped | unknown
possible effects: people, systems, data, tools, outputs, downstream actions
coordinator: role or approved contact reference
next decision: question, authorized owner, and requested time
```

This sketch is a note-taking aid, not a standard severity schema or executable record format.

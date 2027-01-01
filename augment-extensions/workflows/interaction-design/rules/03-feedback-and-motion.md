# Feedback and Motion

## Specify feedback by purpose

For each meaningful state change, record:

1. The purpose of the feedback and the event that triggers it.
2. The visible response or assistive-technology announcement.
3. The condition that marks the feedback complete.
4. What happens if the action is cancelled, superseded, delayed, or interrupted.
5. Any motion treatment and how it behaves when reduced motion is requested.

Feedback should let a person tell whether their action was accepted, is still pending, succeeded, failed, or needs correction. Do not add a transient effect that does not convey a meaningful change.

## Keep feedback understandable

Do not use color, sound, or animation as the only signal. Pair visual state with text, a semantic state, or another suitable channel. Match wording to the event that actually occurred. Do not announce success when only a request was started, and do not leave a stale error visible after recovery.

Use a status announcement for meaningful asynchronous changes when it helps the user understand progress or outcome. Avoid repeating the same announcement on every render or announcing rapidly changing decorative details. Keep error text associated with the affected action or input, and describe the next safe step when known.

## Define micro-interactions

Describe a micro-interaction by its trigger, purpose, response, completion condition, interruption behavior, and motion treatment. Include it only when it helps explain state, hierarchy, or cause and effect. A motion cue must not block input, delay a completed task, or hide a control needed for recovery.

Use the consuming project's existing motion tokens and component behavior. Do not invent a universal duration or easing curve. When reduced motion is requested, remove or simplify nonessential motion while retaining the same state information and control access.

## Verify feedback

Check the start, completion, failure, dismissal, and interruption paths that apply. Confirm that a person can distinguish pending from success, locate the relevant error, and continue without depending on color or motion. Check announcements with the project's supported accessibility tools rather than inferring them from visible styling alone.

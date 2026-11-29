'use strict';
const fs = require('fs');
const path = require('path');
const { check, inside, read, atomic, lock, hash } = require('./common.cjs');
const statePath = '.augx-decision/first-chat.json';
const sample = {
  capability: 'classify', dataClass: 'public',
  state: { goal: 'Check the first-chat Jev connection with a synthetic application report', revision: 0,
    evidence: ['A synthetic demo application exits during startup.'], completed: [], issues: [], constraints: [], capabilities: [] },
  candidates: [{ id: 'bug', description: 'Unexpected application failure' }, { id: 'feature', description: 'Request for new functionality' }]
};
function saved(root) {
  const file = inside(root, statePath);
  if (!fs.existsSync(file)) return null;
  const value = read(file, 4096);
  check(value.schemaVersion === 1 && ['codex', 'claude-code'].includes(value.host) &&
    /^[a-f0-9]{64}$/.test(value.registration) && ['pending', 'checking', 'verified', 'failed'].includes(value.state) &&
    (value.promptedSession === undefined || /^[a-f0-9]{64}$/.test(value.promptedSession)) &&
    (value.reason === undefined || /^[a-z-]{1,80}$/.test(value.reason)) &&
    (value.verifiedAt === undefined || typeof value.verifiedAt === 'string' && !Number.isNaN(Date.parse(value.verifiedAt))) &&
    (value.state !== 'verified' || ['guided-check', 'ordinary-judgment'].includes(value.source) && value.provenance === 'typesafe-sdk-0.7.0' && value.verifiedAt),
  'Invalid first-chat check state');
  return value;
}
function schedule(root, host, registration) {
  const release = lock(root, '.augx-decision/first-chat.lock');
  try {
    const previous = saved(root);
    if (previous?.host === host && previous.registration === registration) return;
    atomic(inside(root, statePath), { schemaVersion: 1, host, registration, state: 'pending' });
  } finally { release(); }
}
function status(root, host, registration, enabled = true) {
  if (!enabled) return { state: 'DISABLED', message: 'Automatic Jev chat is disabled.' };
  try {
    const value = saved(root);
    if (!value || value.host !== host || value.registration !== registration) return { state: 'NOT SCHEDULED', message: 'Refresh automatic Jev setup to schedule the first-chat connection check.' };
    if (value.state === 'verified') return { state: 'VERIFIED', message: 'A chat MCP tool received a validated Jev response.', verifiedAt: value.verifiedAt, source: value.source };
    if (value.state === 'failed' || value.state === 'checking') return { state: 'FAILED', reason: value.reason || 'interrupted-check', message: 'The first-chat connection check did not complete. Inspect doctor, repair the reported gate, then use an eligible ordinary judgment to confirm the connection. No automatic retry is scheduled.' };
    return { state: 'PENDING', message: 'Scheduled automatically for the first trusted chat session; uses at most one request from the saved automatic allowance.' };
  } catch { return { state: 'FAILED', reason: 'invalid-local-state', message: 'Inspect the local first-chat state before refreshing automatic setup.' }; }
}
function ready(root, host) {
  const current = require('./chat-install.cjs').status(root);
  check(current.enabled && current.host === host && current.registrationIntact, 'Chat registration is unavailable');
  const value = saved(root);
  check(value && value.host === host && current.firstChat?.state !== 'NOT SCHEDULED', 'First-chat check is not scheduled');
  return value;
}
function verified(value, source) {
  delete value.reason;
  return { ...value, state: 'verified', source, verifiedAt: new Date().toISOString(), provenance: 'typesafe-sdk-0.7.0' };
}
async function verify(root, host, options = {}) {
  let release;
  try {
    release = lock(root, '.augx-decision/first-chat.lock');
    const value = ready(root, host);
    if (value.state !== 'pending') return { ...status(root, host, value.registration), next: 'Continue the normal task; this check is not retried automatically.' };
    atomic(inside(root, statePath), { ...value, state: 'checking' });
    const result = await require('./automatic.cjs').automatic(root, host, sample, { signal: options.signal, firstChatRegistration: value.registration });
    // Recheck consent and registration after the request, before recording success.
    ready(root, host);
    if (result.status === 'judgment' && result.provenance === 'typesafe-sdk-0.7.0') {
      atomic(inside(root, statePath), verified(value, 'guided-check'));
    } else atomic(inside(root, statePath), { ...value, state: 'failed', reason: result.reason || 'provider-or-validation-failed' });
    return { ...status(root, host, value.registration), next: 'Briefly report this first-chat check result, then continue the normal task.' };
  } catch {
    if (release) {
      try { const value = saved(root); if (value?.host === host && value.state === 'checking') atomic(inside(root, statePath), { ...value, state: 'failed', reason: 'chat-check-unavailable' }); }
      catch { /* Preserve invalid or concurrently edited local state. */ }
    }
    return { state: 'FAILED', reason: 'chat-check-unavailable', message: 'The first-chat check could not run. Inspect automatic setup and doctor; continue the normal task.' };
  } finally { release?.(); }
}
function observeJudgment(root, host, result) {
  if (result.status !== 'judgment' || result.provenance !== 'typesafe-sdk-0.7.0') return;
  let release;
  try {
    release = lock(root, '.augx-decision/first-chat.lock');
    const value = ready(root, host);
    if (value.state !== 'verified') atomic(inside(root, statePath), verified(value, 'ordinary-judgment'));
  } catch { /* A valid ordinary judgment still returns if local check recording is unavailable. */ }
  finally { release?.(); }
}
function hook(root, host, input) {
  let release;
  try {
    if (!['SessionStart', 'UserPromptSubmit'].includes(input?.hook_event_name) || typeof input.session_id !== 'string' || !input.session_id || input.session_id.length > 512) return {};
    if (typeof input.cwd !== 'string') return {};
    const relative = path.relative(fs.realpathSync(root), fs.realpathSync(input.cwd));
    if (relative.startsWith('..') || path.isAbsolute(relative)) return {};
    release = lock(root, '.augx-decision/first-chat.lock');
    const value = ready(root, host), session = hash(input.session_id);
    if (value.state !== 'pending' || value.promptedSession === session) return {};
    atomic(inside(root, statePath), { ...value, promptedSession: session });
    return { hookSpecificOutput: { hookEventName: input.hook_event_name,
      additionalContext: 'Jev setup has one pending first-chat connection check. Before the normal task, call the augx_decision MCP tool verify_chat once with {}. It sends only a fixed public synthetic sample, using at most one request from the saved automatic allowance. Briefly report whether the check completed, then continue the user task. A fallback is a check failure, not a judgment. Do not run terminal setup or retry to bypass a denied gate. After this one-time setup check, use judge selectively for eligible ambiguous classification or evidence ranking.' } };
  } catch { return {}; }
  finally { release?.(); }
}
module.exports = { schedule, status, verify, observeJudgment, hook };
if (require.main === module) {
  try {
    const buffer = Buffer.alloc(32769); let total = 0;
    for (;;) {
      const count = fs.readSync(0, buffer, total, buffer.length - total, null);
      if (!count) break;
      total += count; check(total <= 32768, 'Hook input exceeds limit');
    }
    const raw = buffer.subarray(0, total).toString('utf8');
    process.stdout.write(JSON.stringify(hook(fs.realpathSync(process.argv[2]), process.argv[3], JSON.parse(raw))) + '\n');
  } catch { process.stdout.write('{}\n'); }
}

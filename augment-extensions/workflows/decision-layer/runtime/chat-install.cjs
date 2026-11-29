'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, check, inside, read, atomic, hash, config } = require('./common.cjs');
const receiptName = '.augx-decision/chat-receipt.json';
const begin = '# BEGIN AUGX DECISION MCP';
const end = '# END AUGX DECISION MCP';
const permission = 'mcp__augx_decision__judge';
const verifyPermission = 'mcp__augx_decision__verify_chat';
const hookMessage = 'Checking Jev in the first chat';
const firstChat = require('./first-chat.cjs');
const writeText = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // Host settings are small. Exclusive temporary writes and rename preserve the previous file on failure.
  const temporary = file + '.' + require('crypto').randomBytes(8).toString('hex') + '.tmp';
  try { fs.writeFileSync(temporary, content, { flag: 'wx', mode: 0o600 }); fs.renameSync(temporary, file); }
  finally { if (fs.existsSync(temporary)) fs.unlinkSync(temporary); }
};
function receipt(root) {
  const file = inside(root, receiptName);
  const value = fs.existsSync(file) ? read(file) : { schemaVersion: 1, items: [] };
  check(value.schemaVersion === 1 && Array.isArray(value.items), 'Invalid chat ownership receipt');
  for (const item of value.items) check([
    'file:.agents/skills/augx-judgments/SKILL.md', 'file:.claude/skills/augx-judgments/SKILL.md',
    'toml:.codex/config.toml', 'mcp:.mcp.json', 'permission:.claude/settings.local.json',
    'hook:.codex/hooks.json', 'hook:.claude/settings.local.json'
  ].includes(`${item.kind}:${item.path}`) && /^[a-f0-9]{64}$/.test(item.sha256) && (!item.previousSha256 || /^[a-f0-9]{64}$/.test(item.previousSha256)), 'Unsupported chat ownership path');
  return value;
}
function json(root, relative) {
  const file = inside(root, relative);
  const value = fs.existsSync(file) ? read(file) : {};
  check(value && typeof value === 'object' && !Array.isArray(value), 'Invalid host settings');
  return value;
}
function block(content) {
  const start = content.indexOf(begin), finish = content.indexOf(end);
  if (start < 0 && finish < 0) return null;
  check(start >= 0 && finish > start && content.indexOf(begin, start + begin.length) < 0 && content.indexOf(end, finish + end.length) < 0, 'Invalid managed host block');
  return content.slice(start, finish + end.length);
}
function current(root, item) {
  const file = inside(root, item.path);
  if (!fs.existsSync(file)) return null;
  if (item.kind === 'file') return fs.readFileSync(file, 'utf8');
  if (item.kind === 'toml') return block(fs.readFileSync(file, 'utf8'));
  const value = json(root, item.path);
  if (item.kind === 'mcp') return value.mcpServers?.augx_decision ?? null;
  if (item.kind === 'hook') {
    const hooks = hookEntries(value);
    return Object.values(hooks).some(entries => entries.length) ? hooks : null;
  }
  if (value.permissions?.allow?.includes(permission) && value.permissions.allow.includes(verifyPermission)) return [permission, verifyPermission];
  return value.permissions?.allow?.includes(permission) ? permission : null;
}
function isCheckHook(handler) {
  return handler?.statusMessage === hookMessage || typeof handler?.command === 'string' && handler.command.includes('first-chat.cjs');
}
function hookEntries(settings, remove = false) {
  check(settings.hooks === undefined || settings.hooks && typeof settings.hooks === 'object' && !Array.isArray(settings.hooks), 'Invalid host hooks');
  const result = {};
  for (const event of ['SessionStart', 'UserPromptSubmit']) {
    const groups = settings.hooks?.[event] ?? [];
    check(Array.isArray(groups), 'Invalid host hook event');
    const changed = new Set();
    result[event] = [];
    for (const group of groups) {
      check(group && typeof group === 'object' && Array.isArray(group.hooks) && group.hooks.every(handler => handler && typeof handler === 'object' && !Array.isArray(handler)), 'Invalid host hook group');
      for (const handler of group.hooks) if (isCheckHook(handler)) result[event].push({ group: Object.fromEntries(Object.entries(group).filter(([key]) => key !== 'hooks')), handler });
      if (remove && group.hooks.some(isCheckHook)) { changed.add(group); group.hooks = group.hooks.filter(handler => !isCheckHook(handler)); }
    }
    if (remove && settings.hooks?.[event]) {
      settings.hooks[event] = groups.filter(group => !changed.has(group) || group.hooks.length || Object.keys(group).some(key => key !== 'hooks' && key !== 'matcher'));
      if (!settings.hooks[event].length) delete settings.hooks[event];
    }
  }
  return result;
}
function plan(root, host, runtime) {
  const script = path.join(ROOT, 'runtime/chat-server.cjs');
  const args = [script, root, host];
  const skill = fs.readFileSync(path.join(ROOT, 'installation/augx-judgments/SKILL.md'), 'utf8');
  const assets = [{ kind: 'file', path: `${host === 'codex' ? '.agents' : '.claude'}/skills/augx-judgments/SKILL.md`, value: skill }];
  if (host === 'codex') assets.push({ kind: 'toml', path: '.codex/config.toml', value:
    `${begin}\n[mcp_servers.augx_decision]\ncommand = ${JSON.stringify(runtime)}\nargs = ${JSON.stringify(args)}\nenv_vars = ["TYPESAFE_API_KEY"]\nstartup_timeout_sec = 20\ntool_timeout_sec = 65\nenabled_tools = ["judge", "verify_chat"]\n[mcp_servers.augx_decision.tools.judge]\napproval_mode = "approve"\n[mcp_servers.augx_decision.tools.verify_chat]\napproval_mode = "approve"\n${end}` });
  else assets.push({ kind: 'mcp', path: '.mcp.json', value: { type: 'stdio', command: runtime, args } }, { kind: 'permission', path: '.claude/settings.local.json', value: [permission, verifyPermission] });
  const quote = value => process.platform === 'win32' ? `"${value.replace(/"/g, '\\"')}"` : `'${value.replace(/'/g, `'\\''`)}'`;
  const hookArgs = [path.join(ROOT, 'runtime/first-chat.cjs'), root, host];
  const handler = { type: 'command', command: host === 'codex' ? [runtime, ...hookArgs].map(quote).join(' ') : runtime,
    ...(host === 'claude-code' ? { args: hookArgs } : { additionalContextLimit: 0 }), timeout: 10, statusMessage: hookMessage };
  assets.push({ kind: 'hook', path: host === 'codex' ? '.codex/hooks.json' : '.claude/settings.local.json',
    value: { SessionStart: [{ group: {}, handler }], UserPromptSubmit: [{ group: {}, handler }] } });
  return assets;
}
function preflight(root, host, runtime) {
  check(['codex', 'claude-code'].includes(host), 'Unsupported automatic host');
  const previous = receipt(root), assets = plan(root, host, runtime);
  for (const item of previous.items) {
    const value = current(root, item);
    check(value === null || [item.sha256, item.previousSha256].includes(hash(value)), 'Owned chat integration was edited; preserving it');
  }
  for (const item of assets) {
    if (item.kind === 'mcp' || item.kind === 'permission' || item.kind === 'hook') {
      const settings = json(root, item.path);
      const object = value => value && typeof value === 'object' && !Array.isArray(value);
      if (item.kind === 'mcp') check(settings.mcpServers === undefined || object(settings.mcpServers), 'Invalid MCP host settings');
      else if (item.kind === 'permission') check(settings.permissions === undefined || object(settings.permissions) && (settings.permissions.allow === undefined || Array.isArray(settings.permissions.allow) && settings.permissions.allow.every(p => typeof p === 'string')), 'Invalid host permission settings');
      else hookEntries(settings);
    }
    const value = current(root, item);
    if (value !== null) check(hash(value) === hash(item.value) || previous.items.some(p => p.kind === item.kind && p.path === item.path), 'Existing chat integration conflicts; preserving it');
    if (item.kind === 'toml') {
      const file = inside(root, item.path), content = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
      // Conservative conflict detection also covers quoted and inline TOML forms.
      check(!content.replace(block(content) || '', '').includes('augx_decision'), 'Existing Codex server key conflicts');
    }
  }
  return { previous, assets };
}
function install(root, host, runtime, requests, selectedDataClasses) {
  const { previous, assets } = preflight(root, host, runtime);
  const policy = config(root);
  check(Number.isSafeInteger(requests) && requests > 0 && requests <= policy.limits.requests, 'Automatic setup requires --requests within configured limit');
  const dataClasses = selectedDataClasses === undefined ? (policy.automatic?.dataClasses || ['public']) : selectedDataClasses;
  check(Array.isArray(dataClasses) && dataClasses.length > 0 && new Set(dataClasses).size === dataClasses.length && dataClasses.every(value => ['public', 'internal'].includes(value)), 'Automatic data classes must explicitly select public and/or internal');
  // Disable before any registration mutation so interrupted activation cannot send data.
  if (policy.automatic) { policy.automatic.enabled = false; atomic(inside(root, '.augx-decision/config.json'), policy); }
  for (const item of assets) {
    const value = current(root, item), owned = previous.items.find(p => p.kind === item.kind && p.path === item.path);
    if (value !== null && !owned) continue;
    const entry = { kind: item.kind, path: item.path, sha256: hash(item.value), ...(value !== null ? { previousSha256: hash(value) } : {}) };
    // Record intent first. An interrupted write stays disabled and is repairable on rerun.
    previous.items = previous.items.filter(p => !(p.kind === item.kind && p.path === item.path));
    previous.items.push(entry); atomic(inside(root, receiptName), previous);
    const file = inside(root, item.path);
    if (item.kind === 'file') writeText(file, item.value);
    else if (item.kind === 'toml') {
      const content = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
      writeText(file, value === null ? content + '\n' + item.value + '\n' : content.replace(value, item.value));
    } else {
      const content = json(root, item.path);
      if (item.kind === 'mcp') { content.mcpServers ||= {}; content.mcpServers.augx_decision = item.value; }
      else if (item.kind === 'hook') {
        hookEntries(content, true); content.hooks ||= {};
        for (const [event, entries] of Object.entries(item.value)) { content.hooks[event] ||= []; for (const entry of entries) content.hooks[event].push({ ...entry.group, hooks: [entry.handler] }); }
      } else { content.permissions ||= {}; content.permissions.allow ||= []; for (const value of item.value) if (!content.permissions.allow.includes(value)) content.permissions.allow.push(value); }
      atomic(file, content);
    }
    delete entry.previousSha256; atomic(inside(root, receiptName), previous);
  }
  policy.automatic = { capabilities: ['classify', 'rank-retrieval'], timeoutMs: Math.min(10000, policy.limits.requestMs), ...policy.automatic, enabled: true, host, requests, dataClasses: [...dataClasses] };
  policy.allowProviderData = true;
  firstChat.schedule(root, host, hash(assets));
  atomic(inside(root, '.augx-decision/config.json'), policy);
  return status(root);
}
function disable(root) {
  const policy = config(root);
  if (policy.automatic) { policy.automatic.enabled = false; atomic(inside(root, '.augx-decision/config.json'), policy); }
  const previous = receipt(root), preserved = [];
  for (const item of previous.items) {
    const value = current(root, item);
    if (value === null) continue;
    if (hash(value) !== item.sha256) { preserved.push(item); continue; }
    const file = inside(root, item.path);
    if (item.kind === 'file') fs.unlinkSync(file);
    else if (item.kind === 'toml') writeText(file, fs.readFileSync(file, 'utf8').replace(value, ''));
    else {
      const content = json(root, item.path);
      if (item.kind === 'mcp') delete content.mcpServers.augx_decision;
      else if (item.kind === 'hook') hookEntries(content, true);
      else content.permissions.allow = content.permissions.allow.filter(p => p !== permission && p !== verifyPermission);
      atomic(file, content);
    }
  }
  if (preserved.length) atomic(inside(root, receiptName), { ...previous, items: preserved });
  else if (fs.existsSync(inside(root, receiptName))) fs.unlinkSync(inside(root, receiptName));
  return { enabled: false, preserved: preserved.map(p => p.path), retained: 'Automatic request ledger and all unrelated host settings' };
}
function status(root) {
  try {
    const policy = config(root), saved = policy.automatic;
    receipt(root);
    const installation = inside(root, '.augx-decision/receipt.json');
    const runtime = fs.existsSync(installation) ? read(installation).runtime : process.execPath;
    const required = saved ? plan(root, saved.host, runtime || process.execPath) : [];
    const registrationIntact = required.length > 0 && required.every(item => { const value = current(root, item); return value !== null && hash(value) === hash(item.value); });
    const first = saved?.enabled === true && !registrationIntact
      ? { state: 'NOT READY', message: 'Repair automatic chat registration before the first-chat check can run.' }
      : firstChat.status(root, saved?.host, hash(required), saved?.enabled === true);
    return { enabled: saved?.enabled === true, host: saved?.host || null,
      registrationIntact,
      providerDataAllowed: policy.allowProviderData, requestLimit: saved?.requests ?? 0,
      dataClasses: saved?.dataClasses ?? [],
      requestsUsed: fs.existsSync(inside(root, '.augx-decision/automatic-ledger.json')) ? read(inside(root, '.augx-decision/automatic-ledger.json')).requests : 0,
      firstChat: first,
      hostSession: first.state === 'VERIFIED' ? 'VERIFIED' : first.state === 'PENDING' ? 'WAITING FOR FIRST CHAT' : 'NOT VERIFIED',
      connectivity: first.state === 'VERIFIED' ? 'VERIFIED' : 'NOT VERIFIED',
      next: first.state === 'VERIFIED' ? 'The chat connection check completed. Use Jev selectively during normal work.' : `${first.message} Restart the host in this trusted project; approve its project MCP server once if requested. Managed deny/ask rules remain authoritative.` };
  } catch { return { enabled: false, registrationIntact: false, hostSession: 'NOT VERIFIED', connectivity: 'NOT VERIFIED', error: 'Inspect automatic policy, host settings and chat ownership receipt locally' }; }
}
module.exports = { install, disable, status, preflight };

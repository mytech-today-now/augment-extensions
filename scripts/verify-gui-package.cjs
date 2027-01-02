'use strict';
// Disposable installed-package checks. Never installs decision software or calls a provider.
const fs = require('fs');
const path = require('path');
const os = require('os');
const cp = require('child_process');
const assert = require('assert');
const crypto = require('crypto');
const sourceRoot = path.resolve(__dirname, '..');
const rustId = 'coding-standards/rust';
const awsId = 'coding-standards/aws';
const azureId = 'coding-standards/azure';
const googleCloudId = 'coding-standards/google-cloud';
const graphqlId = 'coding-standards/graphql';
const terraformId = 'coding-standards/terraform';
const cordovaId = 'coding-standards/cordova';
const appiumId = 'coding-standards/appium';
const rntlId = 'coding-standards/react-native-testing-library';
const sqlId = 'coding-standards/sql';
const aiDevelopmentId = 'domain-rules/ai-development';
const dockerId = 'domain-rules/docker';
const kubernetesId = 'domain-rules/kubernetes';
const postgresqlId = 'domain-rules/postgresql';
const supabaseId = 'domain-rules/supabase';
const redisId = 'domain-rules/redis';
const mongodbId = 'domain-rules/mongodb';
const elasticsearchId = 'domain-rules/elasticsearch';
const seoId = 'domain-rules/seo';
const pythonId = 'coding-standards/python';
const pythonMlAiId = 'coding-standards/python-ml-ai';
const angularId = 'coding-standards/angular';
const ansibleId = 'coding-standards/ansible';
const flaskId = 'coding-standards/flask';
const vueId = 'coding-standards/vue';
const nodejsId = 'coding-standards/nodejs';
const nextjsId = 'coding-standards/nextjs';
const rubyId = 'coding-standards/ruby';
const railsId = 'coding-standards/rails';
const dartId = 'coding-standards/dart';
const flutterId = 'coding-standards/flutter';
const svelteId = 'coding-standards/svelte';
const scalaId = 'coding-standards/scala';
const kotlinId = 'coding-standards/kotlin';
const assemblyId = 'coding-standards/assembly';
const rId = 'coding-standards/r';
const luaId = 'coding-standards/lua';
const nestjsId = 'coding-standards/nestjs';
const jenkinsId = 'coding-standards/jenkins';
const powershellId = 'coding-standards/powershell';
const fsharpId = 'coding-standards/fsharp';
const leanId = 'coding-standards/lean';
const qsharpId = 'coding-standards/q';
const haskellId = 'coding-standards/haskell';
const tensorflowId = 'coding-standards/tensorflow';
const matlabId = 'coding-standards/matlab';
const dataProtectionId = 'coding-standards/data-protection';
const accessControlId = 'coding-standards/access-control';
const owaspId = 'coding-standards/owasp';
const privacyEngineeringId = 'domain-rules/data-protection';
const domainAccessControlId = 'domain-rules/access-control';
const asvsId = 'domain-rules/owasp-asvs';
const expected = ['coding-standards/java', 'coding-standards/spring', 'workflows/decision-layer', 'workflows/agent-engineering', 'workflows/cross-platform', 'coding-standards/cpp', 'coding-standards/csharp', 'coding-standards/swift', 'coding-standards/jest', jenkinsId, 'coding-standards/playwright', 'coding-standards/django', flaskId, 'coding-standards/fortran', rustId, awsId, azureId, googleCloudId, graphqlId, terraformId, cordovaId, appiumId, aiDevelopmentId, dockerId, elasticsearchId, kubernetesId, mongodbId, postgresqlId, redisId, seoId, supabaseId, sqlId, pythonMlAiId, angularId, ansibleId, vueId, nodejsId, nextjsId, nestjsId, assemblyId, rubyId, railsId, dartId, flutterId, svelteId, scalaId, kotlinId, rId, fsharpId, luaId, leanId, matlabId, dataProtectionId, accessControlId, privacyEngineeringId];
expected.push(domainAccessControlId);
expected.push(asvsId);
expected.push(owaspId);
const openSpecId = 'workflows/openspec';
expected.push(openSpecId);
const tokenBudgetId = 'workflows/token-budget';
expected.push(tokenBudgetId);
const toolCallingId = 'workflows/tool-calling';
expected.push(toolCallingId);
const promptEngineeringId = 'workflows/prompt-engineering';
expected.push(promptEngineeringId);
const agentMemoryId = 'workflows/agent-memory';
expected.push(agentMemoryId);
const releasePipelineId = 'workflows/release-pipeline';
expected.push(releasePipelineId);
const beadsId = 'workflows/beads';
expected.push(beadsId);
const securityReviewId = 'workflows/security-review';
expected.push(securityReviewId);
const securityAwarenessId = 'workflows/security-awareness';
expected.push(securityAwarenessId);
const aiContentPipelineId = 'workflows/ai-content-pipeline';
expected.push(aiContentPipelineId);
const agentSelfCritiqueId = 'workflows/agent-self-critique';
expected.push(agentSelfCritiqueId);
const qualityGatesId = 'workflows/quality-gates';
expected.push(qualityGatesId);
const e2eOrchestrationId = 'workflows/e2e-orchestration';
expected.push(e2eOrchestrationId);
const testStrategyId = 'workflows/test-strategy';
expected.push(testStrategyId);
const mutationTestingId = 'workflows/mutation-testing';
expected.push(mutationTestingId);
const coverageEnforcementId = 'workflows/coverage-enforcement';
expected.push(coverageEnforcementId);
const testReviewId = 'workflows/test-review';
expected.push(testReviewId);
const testGenerationId = 'workflows/test-generation';
expected.push(testGenerationId);
const flakyTestId = 'workflows/flaky-test';
expected.push(flakyTestId);
const codeReviewId = 'workflows/code-review';
expected.push(codeReviewId);
const supplyChainSecurityId = 'workflows/supply-chain-security';
expected.push(supplyChainSecurityId);
const networkSecurityId = 'workflows/network-security';
expected.push(networkSecurityId);
const secretsHygieneId = 'workflows/secrets-hygiene';
expected.push(secretsHygieneId);
const experimentationId = 'workflows/experimentation';
expected.push(experimentationId);
const observabilityId = 'workflows/observability';
expected.push(observabilityId);
const performanceTestingId = 'workflows/performance-testing';
expected.push(performanceTestingId);
const accessibilityTestingId = 'workflows/accessibility-testing';
expected.push(accessibilityTestingId);
const penetrationTestingId = 'workflows/penetration-testing';
expected.push(penetrationTestingId);
const releaseNotesId = 'workflows/release-notes';
expected.push(releaseNotesId);
const knowledgeSyncId = 'workflows/knowledge-sync';
expected.push(knowledgeSyncId);
const documentationId = 'workflows/documentation';
expected.push(documentationId);
const migrationId = 'workflows/migration';
expected.push(migrationId);
const localAiStackId = 'workflows/local-ai-stack';
expected.push(localAiStackId);
const costControlId = 'workflows/cost-control';
expected.push(costControlId);
const incidentResponseId = 'workflows/incident-response';
expected.push(incidentResponseId);
const dataProtectionWorkflowId = 'workflows/data-protection';
expected.push(dataProtectionWorkflowId);
const cloudSecurityPostureId = 'workflows/cloud-security-posture';
expected.push(cloudSecurityPostureId);
const complianceEvidenceId = 'workflows/compliance-evidence';
expected.push(complianceEvidenceId);
const humanInLoopId = 'workflows/human-in-the-loop';
expected.push(humanInLoopId);
const responsiveDesignId = 'workflows/responsive-design';
expected.push(responsiveDesignId);
const informationArchitectureId = 'workflows/information-architecture';
expected.push(informationArchitectureId);
const productDiscoveryId = 'workflows/product-discovery';
expected.push(productDiscoveryId);
const interactionDesignId = 'workflows/interaction-design';
expected.push(interactionDesignId);
const uiDesignReviewId = 'workflows/ui-design-review';
expected.push(uiDesignReviewId);
const designCritiqueId = 'workflows/design-critique';
expected.push(designCritiqueId);
const personaJourneyId = 'workflows/persona-journey';
expected.push(personaJourneyId);
const userResearchId = 'workflows/user-research';
expected.push(userResearchId);
const designSystemId = 'workflows/design-system';
expected.push(designSystemId);
const designDebtId = 'workflows/design-debt';
expected.push(designDebtId);
const visualDesignWorkflowId = 'workflows/visual-design';
expected.push(visualDesignWorkflowId);
const accessibilityDesignId = 'workflows/accessibility-design';
expected.push(accessibilityDesignId);
const componentDesignId = 'workflows/component-design';
expected.push(componentDesignId);
const brandConsistencyId = 'workflows/brand-consistency';
expected.push(brandConsistencyId);
const mcpServerId = 'examples/mcp-server';
expected.push(mcpServerId);
const owaspExamplesId = 'examples/owasp-vulnerable-fixed';
expected.push(owaspExamplesId);
const requestedCodingStandards = [
  'coding-standards/aws', 'coding-standards/azure', 'coding-standards/bash', 'coding-standards/c',
  cordovaId, dartId, flutterId, svelteId, scalaId, kotlinId, luaId, 'coding-standards/cpp', 'coding-standards/csharp', 'coding-standards/css', sqlId,
  'coding-standards/django', flaskId, 'coding-standards/fortran', fsharpId, 'coding-standards/go', googleCloudId, terraformId,
  'coding-standards/html', 'coding-standards/html-css-js', 'coding-standards/java', 'coding-standards/jest', jenkinsId, nestjsId,
  'coding-standards/js', 'coding-standards/nodejs', 'coding-standards/perl', 'coding-standards/php', 'coding-standards/playwright',
  powershellId, pythonId, pythonMlAiId, 'coding-standards/q', leanId, rId, 'coding-standards/react',
  rustId, rubyId, railsId, 'coding-standards/spring', 'coding-standards/swift', 'coding-standards/typescript', angularId, ansibleId, vueId, nextjsId, assemblyId, graphqlId, matlabId, dataProtectionId, accessControlId
];
requestedCodingStandards.push(owaspId);
expected.push(haskellId);
requestedCodingStandards.push(haskellId);
expected.push(tensorflowId);
requestedCodingStandards.push(tensorflowId);
expected.push(appiumId);
requestedCodingStandards.push(appiumId);
expected.push(rntlId);
requestedCodingStandards.push(rntlId);
const env = { ...process.env, TYPESAFE_API_KEY: '' };
const checks = [];
function check(name, callback) { const value = callback(); checks.push(name); return value; }

function discoverModuleIds(modulesRoot) {
  const ids = [];
  const visit = directory => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        const rootSegment = path.relative(modulesRoot, entryPath).split(path.sep)[0];
        if (rootSegment !== 'collections') visit(entryPath);
      } else if (entry.isFile() && entry.name === 'module.json') {
        const id = path.relative(modulesRoot, directory).split(path.sep).join('/');
        if (id) ids.push(id);
      }
    }
  };
  visit(modulesRoot);
  return [...new Set(ids)].sort();
}

function listModuleFiles(root, current = root) {
  return fs.readdirSync(current, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(current, entry.name);
    if (entry.isDirectory()) return listModuleFiles(root, entryPath);
    return [path.relative(root, entryPath).split(path.sep).join('/')];
  });
}

function compactText(value) {
  return value.replace(/[\s·]+/g, '');
}

function resolveNpmCli() {
  const candidates = [];
  const addCommand = commandPath => {
    if (!fs.existsSync(commandPath)) return;
    candidates.push(commandPath);
    try { candidates.push(fs.realpathSync(commandPath)); } catch {}
    for (const directory of [path.dirname(commandPath), path.dirname(candidates[candidates.length - 1])]) {
      candidates.push(path.join(directory, 'node_modules/npm/bin/npm-cli.js'));
    }
  };

  if (process.env.npm_execpath) addCommand(process.env.npm_execpath);
  const nodeDirectory = path.dirname(process.execPath);
  candidates.push(path.join(nodeDirectory, 'node_modules/npm/bin/npm-cli.js'));
  candidates.push(path.resolve(nodeDirectory, '../lib/node_modules/npm/bin/npm-cli.js'));
  for (const directory of (process.env.PATH || '').split(path.delimiter)) {
    addCommand(path.join(directory, process.platform === 'win32' ? 'npm.cmd' : 'npm'));
  }

  const found = candidates.find(candidate => path.basename(candidate).toLowerCase() === 'npm-cli.js' && fs.existsSync(candidate));
  if (!found) throw new Error('Could not resolve npm CLI from this Node installation. Set npm_execpath or install npm alongside Node.js.');
  return fs.realpathSync(found);
}

async function verify(consumer, packageRoot) {
  process.chdir(consumer);
  const cli = path.join(packageRoot, 'cli/dist/cli.js');
  const { filterModulesForGui, getGuiModuleAssets } = require(path.join(packageRoot, 'cli/dist/commands/gui-module-manager.js'));
  const { discoverModules, loadModule } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
  const { guiCommand } = require(path.join(packageRoot, 'cli/dist/commands/gui.js'));
  const { Worker } = require('worker_threads');
  const sharedBuffer = new SharedArrayBuffer(16 * 1024 * 1024 + 8);
  const hadDecisionKey = Object.prototype.hasOwnProperty.call(process.env, 'TYPESAFE_API_KEY');
  const previousDecisionKey = process.env.TYPESAFE_API_KEY;
  process.env.TYPESAFE_API_KEY = '';
  const commandWorker = new Worker(path.join(sourceRoot, 'scripts/verify-gui-package-command-worker.cjs'), {
    workerData: { packageRoot, sharedBuffer }
  });
  if (hadDecisionKey) process.env.TYPESAFE_API_KEY = previousDecisionKey;
  else delete process.env.TYPESAFE_API_KEY;
  commandWorker.unref();
  const workerState = new Int32Array(sharedBuffer, 0, 2);
  const cliDispatchVerified = new Set();
  const commandExecution = {
    process: { calls: 0, milliseconds: 0, byCommand: {} },
    inProcess: { calls: 0, milliseconds: 0, byCommand: {} }
  };
  const addCommandTime = (mode, name, start) => {
    const milliseconds = Number(process.hrtime.bigint() - start) / 1e6;
    const group = commandExecution[mode];
    group.calls += 1;
    group.milliseconds += milliseconds;
    const item = group.byCommand[name] || (group.byCommand[name] = { calls: 0, milliseconds: 0 });
    item.calls += 1;
    item.milliseconds += milliseconds;
  };
  const dependenciesDirectory = path.join(consumer, 'node_modules');
  let dependenciesBefore = listModuleFiles(dependenciesDirectory).sort();
  const assertDependenciesUnchanged = () => assert.deepStrictEqual(
    listModuleFiles(dependenciesDirectory).sort(), dependenciesBefore,
    'Augx unexpectedly changed the installed consumer package files'
  );
  const logs = [], errors = [];
  const originalLog = console.log, originalError = console.error;
  const session = async (answers, inspect) => {
    const sessionProject = process.cwd();
    console.log = (...args) => logs.push(args.join(' ')); console.error = (...args) => errors.push(args.join(' '));
    try {
      await guiCommand({}, { prompt: async questions => {
        if (inspect) inspect(questions);
        assert(answers.length, 'Unexpected extra prompt in installed manager');
        return answers.shift();
      } });
      assert.strictEqual(answers.length, 0, 'Manager returned before consuming the intended flow');
      assert.deepStrictEqual(errors, [], `Installed manager diagnostics for ${sessionProject}: ${errors.join('\n')}`);
    } finally { console.log = originalLog; console.error = originalError; }
  };
  const runCliProcess = (args, success) => {
    const started = process.hrtime.bigint();
    const result = cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: consumer,
      env,
      encoding: 'utf8',
      shell: false,
      windowsHide: true,
      timeout: 30000,
      maxBuffer: 16 * 1024 * 1024
    });
    addCommandTime('process', args[0] || '(empty)', started);
    if (success) assert.strictEqual(result.status, 0, `${args.join(' ')}: ${result.stderr}`);
    return result;
  };
  const runPackagedReadOnlyCommand = args => {
    const started = process.hrtime.bigint();
    Atomics.store(workerState, 0, 0);
    Atomics.store(workerState, 1, 0);
    commandWorker.postMessage({ args });
    const waitResult = Atomics.wait(workerState, 0, 0, 30000);
    if (waitResult === 'timed-out') throw new Error(`Installed ${args[0]} handler did not finish within 30 seconds.`);
    if (Atomics.load(workerState, 0) !== 1) throw new Error(`Installed ${args[0]} handler returned an invalid worker state.`);
    const length = Atomics.load(workerState, 1);
    if (length <= 0 || length > sharedBuffer.byteLength - 8) throw new Error(`Installed ${args[0]} handler returned an invalid result length.`);
    const result = JSON.parse(Buffer.from(new Uint8Array(sharedBuffer, 8, length)).toString('utf8'));
    addCommandTime('inProcess', args[0] || '(empty)', started);
    return result;
  };
  const command = (args, success = true) => {
    const operation = args[0];
    if (success && ['list', 'search', 'show', 'validate'].includes(operation)) {
      if (!cliDispatchVerified.has(operation)) {
        cliDispatchVerified.add(operation);
        return runCliProcess(args, success);
      }
      // Keep one real binary dispatch per read-only command, then use installed handlers for exhaustive cases.
      const result = runPackagedReadOnlyCommand(args);
      if (success) assert.strictEqual(result.status, 0, `${args.join(' ')}: ${result.stderr}`);
      return result;
    }
    return runCliProcess(args, success);
  };
  const config = path.join(consumer, '.augment/extensions.json');
  fs.mkdirSync(path.dirname(config), { recursive: true });
  const initial = [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 }];
  fs.writeFileSync(config, JSON.stringify({ version: 'legacy', modules: initial, settings: { custom: true } }));
  const read = () => JSON.parse(fs.readFileSync(config, 'utf8'));
  const packageMetadata = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
  const sourceVersion = fs.readFileSync(path.join(sourceRoot, 'VERSION'), 'utf8').trim();
  const sourcePackage = JSON.parse(fs.readFileSync(path.join(sourceRoot, 'package.json'), 'utf8'));
  const sourceLock = JSON.parse(fs.readFileSync(path.join(sourceRoot, 'package-lock.json'), 'utf8'));
  check('packed package does not declare itself as a runtime dependency', () => {
    for (const section of ['dependencies', 'optionalDependencies']) {
      const dependencies = packageMetadata[section] || {};
      assert(!Object.prototype.hasOwnProperty.call(dependencies, packageMetadata.name),
        `Packed manifest declares itself under ${section}`);
    }
  });
  check('installed package version matches authoritative VERSION and root lockfile', () => {
    assert.strictEqual(packageMetadata.version, sourceVersion, 'Packed package.json version differs from VERSION');
    assert.strictEqual(sourcePackage.version, sourceVersion, 'Root package.json version differs from VERSION');
    assert.strictEqual(sourceLock.version, sourceVersion, 'Root package-lock.json version differs from VERSION');
    assert.strictEqual(sourceLock.packages?.['']?.version, sourceVersion, 'Root package-lock.json packages[""] version differs from VERSION');
  });
  check('ordinary startup and declared package engine', () => {
    const help = command(['--help']).stdout;
    assert.match(help, /decision/);
    assert.match(help, /integrations/);
    assert.strictEqual(require(path.join(packageRoot, 'package.json')).engines.node, '>=16.0.0');
  });
  check('installed integrations command exposes all requested targets', () => {
    const integrations = JSON.parse(command(['integrations', '--json']).stdout);
    assert.deepStrictEqual(integrations.map(item => item.id), [
      'claude-code', 'openclaw', 'codex-cli', 'hermes-agent', 'droid', 'cline',
      'oh-my-pi', 'qwen-code', 'opencode', 'hermes-desktop', 'pi',
      'deepseek-harness', 'terminal'
    ]);
    const droid = JSON.parse(command(['integrations', 'droid', '--json']).stdout);
    assert.strictEqual(droid.contextHost, 'droid');
    assert(droid.sources.some(source => source.url === 'https://docs.factory.com/harness/hooks'));
    const supportMatrix = path.join(packageRoot, 'docs/host-integrations.md');
    assert(fs.existsSync(supportMatrix), 'Packaged host integration support matrix is missing');
    const matrixText = fs.readFileSync(supportMatrix, 'utf8');
    assert(matrixText.includes('Checked against official documentation on 2026-12-30'));
    assert(matrixText.includes('| DeepSeek Harness |'));
  });
  const listed = check('recent canonical additions packaged and discoverable', () => JSON.parse(command(['list', '--json']).stdout));
  for (const id of expected) assert(listed.some(m => m.name === id), `Packaged discovery is missing ${id}`);
  const packagedUserResearch = discoverModules().find(module => module.fullName === userResearchId);
  check('installed user-research metadata, assets, search, and CLI reads survive packaging', () => {
    assert(packagedUserResearch, 'Packaged user-research workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === userResearchId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedUserResearch.path, 'module.json'), 'utf8'));
    const moduleSystem = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'user-research');
    assert.strictEqual(manifest.displayName, 'User Research Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(packagedUserResearch.metadata.description, manifest.description);
    assert.deepStrictEqual(manifest.guiAssets.slice().sort(), getGuiModuleAssets(packagedUserResearch));
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'));
    assert(moduleSystem.validateModuleMetadata(manifest).valid, 'Packaged user-research metadata is invalid');
    assert.strictEqual(moduleSystem.calculateModuleCharacterCount(packagedUserResearch.path), manifest.augment.characterCount);
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === userResearchId).length, 1);
    assert(command(['validate', userResearchId]).stdout.includes('Character count matches declaration'));
    assert(command(['list']).stdout.includes(userResearchId));
    const details = JSON.parse(command(['show', userResearchId, '--json']).stdout);
    assert.strictEqual(details.name, userResearchId);
    assert.strictEqual(details.type, 'workflows');
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedUserResearch.path, asset), 'utf8');
      assert(content.trim().length > 0, 'Packaged user-research asset was empty: ' + asset);
      assert(command(['show', userResearchId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged user-research asset was not readable: ' + asset);
    }
    for (const query of [userResearchId, 'user research', 'interviews', 'participant recruitment', 'usability testing']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + userResearchId), 'Packaged user-research search missed ' + query);
      assert.strictEqual(result.split('Module: ' + userResearchId).length - 1, 1,
        'Packaged user-research search returned a duplicate for ' + query);
      assert(moduleSystem.moduleMatchesSearch(packagedUserResearch, query),
        'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated imaginary module query']).stdout.includes('Module: ' + userResearchId),
      'Unrelated search unexpectedly returned the user-research workflow');
    const malformed = { ...packagedUserResearch, metadata: { ...packagedUserResearch.metadata, guiAssets: 'README.md' } };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0,
      'Malformed user-research GUI metadata remained browseable');
  });

  const packagedPersonaJourney = discoverModules().find(module => module.fullName === personaJourneyId);
  check('installed persona-journey metadata, assets, search, and CLI reads survive packaging', () => {
    assert(packagedPersonaJourney, 'Packaged persona-journey workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === personaJourneyId).length, 1);
    const personaManifest = JSON.parse(fs.readFileSync(path.join(packagedPersonaJourney.path, 'module.json'), 'utf8'));
    const moduleSystem = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(personaManifest.name, 'persona-journey');
    assert.strictEqual(personaManifest.displayName, 'Persona and Journey Workflow');
    assert.strictEqual(personaManifest.type, 'workflows');
    assert.strictEqual(personaManifest.augment.category, 'workflows');
    assert.strictEqual(packagedPersonaJourney.metadata.description, personaManifest.description);
    assert.deepStrictEqual(personaManifest.files.slice().sort(), listModuleFiles(packagedPersonaJourney.path).sort());
    assert.deepStrictEqual(personaManifest.guiAssets.slice().sort(), getGuiModuleAssets(packagedPersonaJourney));
    assert(personaManifest.guiAssets.every(asset => personaManifest.files.includes(asset)));
    assert(personaManifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!personaManifest.guiAssets.includes('module.json'));
    assert(moduleSystem.validateModuleMetadata(personaManifest).valid, 'Packaged persona-journey metadata is invalid');
    assert.strictEqual(
      moduleSystem.calculateModuleCharacterCount(packagedPersonaJourney.path),
      personaManifest.augment.characterCount
    );
    assert(command(['validate', personaJourneyId]).stdout.includes('Character count matches declaration'));
    assert(command(['list']).stdout.includes(personaJourneyId));
    assert.strictEqual(filterModulesForGui(discoverModules())
      .filter(module => module.fullName === personaJourneyId).length, 1);
    const details = JSON.parse(command(['show', personaJourneyId, '--json']).stdout);
    assert.strictEqual(details.name, personaJourneyId);
    assert.strictEqual(details.type, 'workflows');
    for (const asset of personaManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedPersonaJourney.path, asset), 'utf8');
      assert(content.trim().length > 0, 'Packaged persona-journey asset was empty: ' + asset);
      assert(command(['show', personaJourneyId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged persona-journey asset was not readable: ' + asset);
    }
    for (const query of [
      personaJourneyId, 'user personas', 'journey mapping', 'evidence traceability', 'feature prioritization'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + personaJourneyId), 'Packaged persona-journey search missed ' + query);
      assert.strictEqual(result.split('Module: ' + personaJourneyId).length - 1, 1,
        'Packaged persona-journey search returned a duplicate for ' + query);
      assert(moduleSystem.moduleMatchesSearch(packagedPersonaJourney, query),
        'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated imaginary module query']).stdout.includes('Module: ' + personaJourneyId),
      'Unrelated search unexpectedly returned the persona-journey workflow');
    assertDependenciesUnchanged();
  });
  await (async () => {
    const project = path.join(consumer, 'persona journey gui fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserved', custom: 7 }],
      settings: { custom: true },
      custom: { source: 'persona journey GUI fixture' }
    };
    const personaManifest = JSON.parse(fs.readFileSync(path.join(packagedPersonaJourney.path, 'module.json'), 'utf8'));
    const guiAssets = getGuiModuleAssets(packagedPersonaJourney);
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const originalDirectory = process.cwd();
    const logOffset = logs.length;
    let selectionCount = 0;
    try {
      process.chdir(project);
      await session([
        { action: 'search' }, { searchTerm: 'persona journey' }, { linkNow: false }, { viewDetails: true },
        { moduleId: personaJourneyId }, ...guiAssets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [personaJourneyId] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [personaJourneyId] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' }
      ], questions => {
        const actionQuestion = questions.find(question => question.name === 'action');
        if (actionQuestion) assert(actionQuestion.choices.some(choice => choice.value === 'link-workflows'));
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) {
          assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === personaJourneyId).length, 1);
        }
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of guiAssets) {
          assert(assetQuestion.choices.some(choice => choice.value === asset),
            'Installed GUI omitted persona-journey asset ' + asset);
        }
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) {
          selectionCount += 1;
          assert(selectionQuestion.choices.some(choice => choice.value === personaJourneyId));
          const state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
          assert.strictEqual(state.modules.some(module => module.name === personaJourneyId),
            [false, false, true][selectionCount - 1]);
        }
      });
    } finally {
      process.chdir(originalDirectory);
    }
    assert.strictEqual(selectionCount, 3);
    const output = logs.slice(logOffset).join('\n');
    assert(output.includes('ID: ' + personaJourneyId));
    assert(output.includes('Linking module: ' + personaJourneyId));
    assert(output.includes('Unlinking module: ' + personaJourneyId));
    const normalizedOutput = output.replace(/\s+/g, ' ');
    for (const asset of personaManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedPersonaJourney.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display persona-journey asset ' + asset);
    }
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  })();
  checks.push('installed persona-journey GUI browses static assets and manages links in a consumer fixture');
  const responsiveDesign = discoverModules().find(module => module.fullName === responsiveDesignId);
  const accessibilityDesign = discoverModules().find(module => module.fullName === accessibilityDesignId);
  check('installed accessibility-design workflow metadata, assets, search, details, and validation survive packaging', () => {
    assert(accessibilityDesign, 'Packaged accessibility-design workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(accessibilityDesign.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === accessibilityDesignId).length, 1);
    assert.strictEqual(manifest.name, 'accessibility-design');
    assert.strictEqual(manifest.displayName, 'Accessibility Design Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(accessibilityDesign.metadata.name, manifest.name);
    assert.strictEqual(accessibilityDesign.metadata.description, manifest.description);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(accessibilityDesign.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(accessibilityDesign), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'), 'Accessibility-design GUI assets exposed module metadata');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert.strictEqual(calculateModuleCharacterCount(accessibilityDesign.path), manifest.augment.characterCount);
    assert(command(['validate', accessibilityDesignId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === accessibilityDesignId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(accessibilityDesign.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged accessibility-design asset was empty: ' + asset);
      assert(command(['show', accessibilityDesignId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged accessibility-design asset was not readable: ' + asset);
    }
    for (const query of [accessibilityDesignId, manifest.displayName, 'inclusive design', 'WCAG 2.2', 'design handoff']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + accessibilityDesignId), 'Packaged accessibility-design search missed ' + query);
      assert.strictEqual(result.split('Module: ' + accessibilityDesignId).length - 1, 1,
        'Packaged accessibility-design search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(accessibilityDesign, query), 'Generic module search did not match ' + query);
    }
    const details = JSON.parse(command(['show', accessibilityDesignId, '--json']).stdout);
    assert.strictEqual(details.name, accessibilityDesignId);
    assertDependenciesUnchanged();
  });
  check('installed accessibility-design link and unlink preserve consumer configuration', () => {
    const project = path.join(consumer, 'accessibility design fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
      settings: { custom: true },
      custom: { source: 'accessibility design fixture' }
    };
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const run = args => cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: project, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    const link = run(['link', accessibilityDesignId]);
    assert.strictEqual(link.status, 0, 'Installed accessibility-design link failed: ' + link.stderr);
    let state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === accessibilityDesignId).length, 1);
    assert.deepStrictEqual(state.modules.slice(0, before.modules.length), before.modules);
    const repeated = run(['link', accessibilityDesignId]);
    assert.strictEqual(repeated.status, 0, 'Repeated installed accessibility-design link failed: ' + repeated.stderr);
    state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === accessibilityDesignId).length, 1);
    const unlink = run(['unlink', accessibilityDesignId]);
    assert.strictEqual(unlink.status, 0, 'Installed accessibility-design unlink failed: ' + unlink.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  check('installed responsive-design workflow metadata, assets, and CLI reads survive packaging', () => {
    assert(responsiveDesign, 'Packaged responsive-design workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(responsiveDesign.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === responsiveDesignId).length, 1);
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(responsiveDesign.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(responsiveDesign), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'Responsive-design GUI assets exposed module metadata');
    assert.strictEqual(calculateModuleCharacterCount(responsiveDesign.path), manifest.augment.characterCount);
    assert(command(['validate', responsiveDesignId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === responsiveDesignId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(responsiveDesign.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged responsive-design asset was empty: ' + asset);
      assert(command(['show', responsiveDesignId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged responsive-design asset was not readable: ' + asset);
    }
    for (const query of [responsiveDesignId, manifest.displayName, 'breakpoints', 'content reflow']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + responsiveDesignId), 'Packaged responsive-design search missed ' + query);
      assert.strictEqual(result.split('Module: ' + responsiveDesignId).length - 1, 1,
        'Packaged responsive-design search returned a duplicate for ' + query);
    }
  });
  const designSystem = discoverModules().find(module => module.fullName === designSystemId);
  check('installed design-system workflow metadata, assets, search, and details survive packaging', () => {
    assert(designSystem, 'Packaged design-system workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(designSystem.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === designSystemId).length, 1);
    assert.strictEqual(manifest.name, 'design-system');
    assert.strictEqual(manifest.displayName, 'Design System Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(designSystem.metadata.name, manifest.name);
    assert.strictEqual(designSystem.metadata.description, manifest.description);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(designSystem.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(designSystem), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'), 'Design-system GUI assets exposed module metadata');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert.strictEqual(calculateModuleCharacterCount(designSystem.path), manifest.augment.characterCount);
    assert(command(['validate', designSystemId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === designSystemId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(designSystem.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged design-system asset was empty: ' + asset);
      assert(command(['show', designSystemId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged design-system asset was not readable: ' + asset);
    }
    for (const query of [designSystemId, manifest.displayName, 'design tokens', 'component library', 'design governance']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + designSystemId), 'Packaged design-system search missed ' + query);
      assert.strictEqual(result.split('Module: ' + designSystemId).length - 1, 1,
        'Packaged design-system search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(designSystem, query), 'Generic module search did not match ' + query);
    }
    assertDependenciesUnchanged();
  });
  check('installed design-system link and unlink preserve consumer configuration', () => {
    const project = path.join(consumer, 'design-system fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [
        { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
        { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
      ],
      settings: { custom: true },
      custom: { source: 'design-system fixture' }
    };
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const run = args => cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: project, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    const link = run(['link', designSystemId]);
    assert.strictEqual(link.status, 0, 'Installed design-system link failed: ' + link.stderr);
    let state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === designSystemId).length, 1);
    assert.deepStrictEqual(state.modules.slice(0, before.modules.length), before.modules);
    const repeated = run(['link', designSystemId]);
    assert.strictEqual(repeated.status, 0, 'Repeated installed design-system link failed: ' + repeated.stderr);
    state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === designSystemId).length, 1);
    const unlink = run(['unlink', designSystemId]);
    assert.strictEqual(unlink.status, 0, 'Installed design-system unlink failed: ' + unlink.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  const designDebt = discoverModules().find(module => module.fullName === designDebtId);
  check('installed design-debt workflow metadata, assets, search, and details survive packaging', () => {
    assert(designDebt, 'Packaged design-debt workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(designDebt.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === designDebtId).length, 1);
    assert.strictEqual(manifest.name, 'design-debt');
    assert.strictEqual(manifest.displayName, 'Design Debt Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(designDebt.metadata.name, manifest.name);
    assert.strictEqual(designDebt.metadata.description, manifest.description);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(designDebt.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(designDebt), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'), 'Design-debt GUI assets exposed module metadata');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert.strictEqual(calculateModuleCharacterCount(designDebt.path), manifest.augment.characterCount);
    assert(command(['validate', designDebtId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === designDebtId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(designDebt.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged design-debt asset was empty: ' + asset);
      assert(command(['show', designDebtId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged design-debt asset was not readable: ' + asset);
    }
    for (const query of [designDebtId, manifest.displayName, 'design debt', 'product inconsistency', 'intentional variation']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + designDebtId), 'Packaged design-debt search missed ' + query);
      assert.strictEqual(result.split('Module: ' + designDebtId).length - 1, 1,
        'Packaged design-debt search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(designDebt, query), 'Generic module search did not match ' + query);
    }
    assertDependenciesUnchanged();
  });
  check('installed design-debt link and unlink preserve consumer configuration', () => {
    const project = path.join(consumer, 'design-debt fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [
        { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
        { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
      ],
      settings: { custom: true },
      custom: { source: 'design-debt fixture' }
    };
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const run = args => cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: project, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    const link = run(['link', designDebtId]);
    assert.strictEqual(link.status, 0, 'Installed design-debt link failed: ' + link.stderr);
    let state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === designDebtId).length, 1);
    assert.deepStrictEqual(state.modules.slice(0, before.modules.length), before.modules);
    const repeated = run(['link', designDebtId]);
    assert.strictEqual(repeated.status, 0, 'Repeated installed design-debt link failed: ' + repeated.stderr);
    state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === designDebtId).length, 1);
    const unlink = run(['unlink', designDebtId]);
    assert.strictEqual(unlink.status, 0, 'Installed design-debt unlink failed: ' + unlink.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  const visualDesignWorkflow = discoverModules().find(module => module.fullName === visualDesignWorkflowId);
  check('installed visual-design workflow metadata, assets, search, and details survive packaging', () => {
    assert(visualDesignWorkflow, 'Packaged visual-design workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === visualDesignWorkflowId).length, 1);
    const existingVisualDesign = discoverModules().find(module => module.fullName === 'visual-design');
    assert(existingVisualDesign, 'Existing visual-design module was not discovered');
    assert.notStrictEqual(existingVisualDesign.fullName, visualDesignWorkflowId);
    const manifest = JSON.parse(fs.readFileSync(path.join(visualDesignWorkflow.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'visual-design');
    assert.strictEqual(manifest.displayName, 'Visual Design Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(visualDesignWorkflow.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(visualDesignWorkflow), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'), 'Visual-design GUI assets exposed module metadata');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert.strictEqual(calculateModuleCharacterCount(visualDesignWorkflow.path), manifest.augment.characterCount);
    assert(command(['validate', visualDesignWorkflowId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === visualDesignWorkflowId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(visualDesignWorkflow.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged visual-design asset was empty: ' + asset);
      assert(command(['show', visualDesignWorkflowId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged visual-design asset was not readable: ' + asset);
    }
    for (const query of [visualDesignWorkflowId, manifest.displayName, 'visual hierarchy', 'design review']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + visualDesignWorkflowId), 'Packaged visual-design search missed ' + query);
      assert.strictEqual(result.split('Module: ' + visualDesignWorkflowId).length - 1, 1,
        'Packaged visual-design search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(visualDesignWorkflow, query), 'Generic module search did not match ' + query);
    }
    const visualDesignDetails = JSON.parse(command(['show', visualDesignWorkflowId, '--json']).stdout);
    assert.strictEqual(visualDesignDetails.name, visualDesignWorkflowId);
  });
  check('installed visual-design workflow link and unlink preserve consumer configuration', () => {
    const project = path.join(consumer, 'visual-design fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
      settings: { custom: true },
      custom: { source: 'visual-design fixture' }
    };
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const run = args => cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: project, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    const link = run(['link', visualDesignWorkflowId]);
    assert.strictEqual(link.status, 0, 'Installed visual-design workflow link failed: ' + link.stderr);
    let state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === visualDesignWorkflowId).length, 1);
    assert.deepStrictEqual(state.modules.slice(0, before.modules.length), before.modules);
    const unlink = run(['unlink', visualDesignWorkflowId]);
    assert.strictEqual(unlink.status, 0, 'Installed visual-design workflow unlink failed: ' + unlink.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  const componentDesign = discoverModules().find(module => module.fullName === componentDesignId);
  check('installed component-design workflow metadata, assets, search, and details survive packaging', () => {
    assert(componentDesign, 'Packaged component-design workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(componentDesign.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === componentDesignId).length, 1);
    assert.strictEqual(manifest.name, 'component-design');
    assert.strictEqual(manifest.displayName, 'Component Design Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(componentDesign.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(componentDesign), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'), 'Component-design GUI assets exposed module metadata');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert.strictEqual(calculateModuleCharacterCount(componentDesign.path), manifest.augment.characterCount);
    assert(command(['validate', componentDesignId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === componentDesignId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(componentDesign.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged component-design asset was empty: ' + asset);
      assert(command(['show', componentDesignId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged component-design asset was not readable: ' + asset);
    }
    for (const query of [componentDesignId, manifest.displayName, 'component specification', 'component API', 'component states', 'implementation handoff']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + componentDesignId), 'Packaged component-design search missed ' + query);
      assert.strictEqual(result.split('Module: ' + componentDesignId).length - 1, 1,
        'Packaged component-design search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(componentDesign, query), 'Generic module search did not match ' + query);
    }
    for (const query of ['information architecture', 'responsive breakpoints', 'database migrations']) {
      assert(!command(['search', query]).stdout.includes('Module: ' + componentDesignId),
        'Unrelated search unexpectedly returned component-design for ' + query);
    }
    const componentDetails = JSON.parse(command(['show', componentDesignId, '--json']).stdout);
    assert.strictEqual(componentDetails.name, componentDesignId);
    assertDependenciesUnchanged();
  });
  check('installed component-design CLI link and unlink preserve consumer configuration', () => {
    const project = path.join(consumer, 'component-design fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
      settings: { custom: true },
      custom: { source: 'component-design fixture' }
    };
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const run = args => cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: project, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    const link = run(['link', componentDesignId]);
    assert.strictEqual(link.status, 0, 'Installed component-design link failed: ' + link.stderr);
    let state = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(state.modules.filter(module => module.name === componentDesignId).length, 1);
    assert.deepStrictEqual(state.modules.slice(0, before.modules.length), before.modules);
    const unlink = run(['unlink', componentDesignId]);
    assert.strictEqual(unlink.status, 0, 'Installed component-design unlink failed: ' + unlink.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  const packagedNetworkSecurity = discoverModules().find(module => module.fullName === networkSecurityId);
  const networkSecurityManifest = packagedNetworkSecurity && JSON.parse(fs.readFileSync(
    path.join(packagedNetworkSecurity.path, 'module.json'), 'utf8'
  ));
  const { calculateModuleCharacterCount: calculateNetworkSecurityCharacterCount,
    moduleMatchesSearch: networkSecurityMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
  check('installed network-security workflow inventory, search, show, validation, and bounded assets survive packaging', () => {
    assert(packagedNetworkSecurity, 'Packaged network-security workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === networkSecurityId).length, 1);
    assert.strictEqual(networkSecurityManifest.name, 'network-security');
    assert.strictEqual(networkSecurityManifest.displayName, 'Network Security Workflow');
    assert.strictEqual(networkSecurityManifest.type, 'workflows');
    assert.strictEqual(networkSecurityManifest.version, '1.0.0');
    assert.strictEqual(networkSecurityManifest.augment.category, 'workflows');
    assert.deepStrictEqual(
      networkSecurityManifest.files.slice().sort(),
      listModuleFiles(packagedNetworkSecurity.path).sort()
    );
    assert.deepStrictEqual(getGuiModuleAssets(packagedNetworkSecurity), networkSecurityManifest.guiAssets.slice().sort());
    assert.strictEqual(
      calculateNetworkSecurityCharacterCount(packagedNetworkSecurity.path),
      networkSecurityManifest.augment.characterCount
    );
    assert(JSON.parse(command(['list', '--json']).stdout).some(module => module.name === networkSecurityId));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === networkSecurityId).length, 1);
    for (const query of [networkSecurityId, 'network security', 'network-security', 'segmentation', 'firewall']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + networkSecurityId), 'Packaged network-security search missed ' + query);
      assert.strictEqual(result.split('Module: ' + networkSecurityId).length - 1, 1,
        'Packaged network-security search returned a duplicate for ' + query);
      assert(networkSecurityMatchesSearch(packagedNetworkSecurity, query),
        'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated imaginary network query']).stdout.includes('Module: ' + networkSecurityId),
      'Unsupported search unexpectedly returned the network-security workflow');
    for (const asset of networkSecurityManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedNetworkSecurity.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged network-security asset was empty: ' + asset);
      assert(command(['show', networkSecurityId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged network-security asset was not readable: ' + asset);
    }
    const validation = command(['validate', networkSecurityId]).stdout;
    assert(validation.includes('Character count matches declaration'));
    assert(validation.includes('Validation passed'));
    assert(!networkSecurityManifest.guiAssets.includes('module.json'));
    assert(!networkSecurityManifest.guiAssets.includes('metadata.json'));
    assert(networkSecurityManifest.guiAssets.every(asset => networkSecurityManifest.files.includes(asset)));
    const malformedMetadataAsset = {
      ...packagedNetworkSecurity,
      metadata: { ...packagedNetworkSecurity.metadata, guiAssets: [...networkSecurityManifest.guiAssets, 'module.json'] }
    };
    assert(!getGuiModuleAssets(malformedMetadataAsset).includes('module.json'),
      'GUI asset resolution exposed module metadata as guidance');
    const metadataAssetFixture = path.join(consumer, 'network-security malformed metadata assets');
    fs.mkdirSync(path.join(metadataAssetFixture, 'rules'), { recursive: true });
    for (const asset of ['module.json', 'metadata.json', 'README.md', 'rules/guidance.md']) {
      fs.writeFileSync(path.join(metadataAssetFixture, asset), '# ' + asset + '\n');
    }
    const malformedMetadataFiles = {
      ...packagedNetworkSecurity,
      path: metadataAssetFixture,
      metadata: {
        ...packagedNetworkSecurity.metadata,
        files: ['module.json', 'metadata.json', 'README.md', 'rules/guidance.md'],
        guiAssets: ['module.json', 'metadata.json', 'README.md', 'rules/guidance.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(malformedMetadataFiles), ['README.md', 'rules/guidance.md'],
      'Installed GUI asset resolution exposed module metadata files as guidance');
  });

  const networkSecurityProject = path.join(consumer, 'network security GUI fixture');
  const networkSecurityConfig = path.join(networkSecurityProject, '.augment', 'extensions.json');
  const networkSecurityHandwritten = path.join(networkSecurityProject, '.augment', 'rules', 'handwritten.md');
  const networkSecurityProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'network security GUI fixture' }
  };
  fs.mkdirSync(path.dirname(networkSecurityHandwritten), { recursive: true });
  fs.writeFileSync(networkSecurityConfig, JSON.stringify(networkSecurityProjectState));
  fs.writeFileSync(networkSecurityHandwritten, '# Keep this user file\n');
  let networkSecurityWorkflowSelectionCount = 0;
  const networkSecurityAssets = getGuiModuleAssets(packagedNetworkSecurity);
  let networkSecuritySelectionCount = 0;
  const networkSecurityLogStart = logs.length;
  const networkSecurityOriginalDirectory = process.cwd();
  try {
    process.chdir(networkSecurityProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [networkSecurityId] }, { confirm: false }, { action: 'exit' }
    ], questions => {
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        networkSecurityWorkflowSelectionCount += 1;
        const values = selectionQuestion.choices.map(choice => choice.value);
        assert(values.includes(networkSecurityId), 'Workflow filter omitted network-security');
        assert(values.every(value => value.startsWith('workflows/')), 'Workflow filter exposed a non-workflow module');
        assert.deepStrictEqual(JSON.parse(fs.readFileSync(networkSecurityConfig, 'utf8')), networkSecurityProjectState);
      }
    });
    await session([
      { action: 'search' }, { searchTerm: 'network security' }, { linkNow: false }, { viewDetails: true },
      { moduleId: networkSecurityId }, ...networkSecurityAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [networkSecurityId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === networkSecurityId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of networkSecurityAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        networkSecuritySelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === networkSecurityId));
        assert.strictEqual(
          JSON.parse(fs.readFileSync(networkSecurityConfig, 'utf8')).modules
            .some(module => module.name === networkSecurityId),
          networkSecuritySelectionCount % 2 === 0
        );
      }
    });
  } finally {
    process.chdir(networkSecurityOriginalDirectory);
  }
  check('installed network-security GUI browses assets, links and unlinks static guidance, and preserves consumer files', () => {
    const output = logs.slice(networkSecurityLogStart).join('\n');
    const normalizedOutput = output.replace(/\s+/g, ' ');
    assert.strictEqual(networkSecurityWorkflowSelectionCount, 1);
    assert.strictEqual(networkSecuritySelectionCount, 2);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(networkSecurityConfig, 'utf8')), networkSecurityProjectState);
    assert.strictEqual(fs.readFileSync(networkSecurityHandwritten, 'utf8'), '# Keep this user file\n');
    assert(!fs.existsSync(path.join(networkSecurityProject, 'node_modules')));
    assert(output.includes('ID: ' + networkSecurityId));
    assert(output.includes('Purpose: ' + packagedNetworkSecurity.metadata.description));
    for (const asset of networkSecurityManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedNetworkSecurity.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display network-security asset ' + asset);
    }
  });
  const packagedComplianceEvidence = discoverModules().find(module => module.fullName === complianceEvidenceId);
  const complianceEvidenceManifest = packagedComplianceEvidence && JSON.parse(fs.readFileSync(
    path.join(packagedComplianceEvidence.path, 'module.json'), 'utf8'
  ));
  const { calculateModuleCharacterCount: calculateComplianceEvidenceCount,
    moduleMatchesSearch: complianceEvidenceMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
  check('installed compliance-evidence inventory, search, static assets, and validation survive packaging', () => {
    assert(packagedComplianceEvidence, 'Packaged compliance-evidence workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === complianceEvidenceId).length, 1);
    assert.strictEqual(complianceEvidenceManifest.name, 'compliance-evidence-workflow');
    assert.strictEqual(complianceEvidenceManifest.displayName, 'Compliance Evidence Workflow');
    assert.strictEqual(complianceEvidenceManifest.type, 'workflows');
    assert.strictEqual(complianceEvidenceManifest.version, '1.0.0');
    assert.strictEqual(complianceEvidenceManifest.augment.category, 'workflows');
    assert.deepStrictEqual(
      complianceEvidenceManifest.files.slice().sort(),
      listModuleFiles(packagedComplianceEvidence.path).sort()
    );
    assert.deepStrictEqual(getGuiModuleAssets(packagedComplianceEvidence), complianceEvidenceManifest.guiAssets.slice().sort());
    assert.strictEqual(
      calculateComplianceEvidenceCount(packagedComplianceEvidence.path),
      complianceEvidenceManifest.augment.characterCount
    );
    assert(JSON.parse(command(['list', '--json']).stdout).some(module => module.name === complianceEvidenceId));
    assert.strictEqual(
      filterModulesForGui(discoverModules()).filter(module => module.fullName === complianceEvidenceId).length,
      1
    );
    for (const query of [complianceEvidenceId, 'audit evidence', 'evidence provenance', 'evidence gaps']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + complianceEvidenceId), 'Packaged compliance-evidence search missed ' + query);
      assert.strictEqual(result.split('Module: ' + complianceEvidenceId).length - 1, 1);
      assert(complianceEvidenceMatchesSearch(packagedComplianceEvidence, query));
    }
    for (const asset of complianceEvidenceManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedComplianceEvidence.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged compliance-evidence asset was empty: ' + asset);
      assert(command(['show', complianceEvidenceId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged compliance-evidence asset was not readable: ' + asset);
    }
    const validation = command(['validate', complianceEvidenceId]).stdout;
    assert(validation.includes('Character count matches declaration'));
    assert(validation.includes('Validation passed'));
    assert(!complianceEvidenceManifest.guiAssets.includes('module.json'));
    assert(complianceEvidenceManifest.guiAssets.every(asset => complianceEvidenceManifest.files.includes(asset)));
  });

  const complianceEvidenceProject = path.join(consumer, 'compliance evidence GUI fixture');
  const complianceEvidenceConfig = path.join(complianceEvidenceProject, '.augment', 'extensions.json');
  const complianceEvidenceHandwritten = path.join(complianceEvidenceProject, '.augment', 'rules', 'handwritten.md');
  const complianceEvidenceProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'compliance evidence GUI fixture' }
  };
  fs.mkdirSync(path.dirname(complianceEvidenceHandwritten), { recursive: true });
  fs.writeFileSync(complianceEvidenceConfig, JSON.stringify(complianceEvidenceProjectState));
  fs.writeFileSync(complianceEvidenceHandwritten, '# Keep this user file\n');
  const complianceEvidenceAssets = getGuiModuleAssets(packagedComplianceEvidence);
  let complianceEvidenceWorkflowSelectionCount = 0;
  let complianceEvidenceManageSelectionCount = 0;
  const complianceEvidenceGuiLogStart = logs.length;
  const complianceEvidenceOriginalDirectory = process.cwd();
  try {
    process.chdir(complianceEvidenceProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [complianceEvidenceId] }, { confirm: false }, { action: 'exit' }
    ], questions => {
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        complianceEvidenceWorkflowSelectionCount += 1;
        const values = selectionQuestion.choices.map(choice => choice.value);
        assert(values.includes(complianceEvidenceId), 'Workflow filter omitted compliance-evidence');
        assert(values.every(value => value.startsWith('workflows/')), 'Workflow filter exposed a non-workflow module');
        assert.deepStrictEqual(JSON.parse(fs.readFileSync(complianceEvidenceConfig, 'utf8')), complianceEvidenceProjectState);
      }
    });
    await session([
      { action: 'search' }, { searchTerm: 'audit evidence' }, { linkNow: false }, { viewDetails: true },
      { moduleId: complianceEvidenceId }, ...complianceEvidenceAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [complianceEvidenceId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === complianceEvidenceId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of complianceEvidenceAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        complianceEvidenceManageSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === complianceEvidenceId));
        assert.strictEqual(
          JSON.parse(fs.readFileSync(complianceEvidenceConfig, 'utf8')).modules
            .some(module => module.name === complianceEvidenceId),
          complianceEvidenceManageSelectionCount === 2
        );
      }
    });
  } finally {
    process.chdir(complianceEvidenceOriginalDirectory);
  }
  check('installed compliance-evidence GUI filters Workflows, browses assets, links, unlinks, and preserves consumer files', () => {
    const output = logs.slice(complianceEvidenceGuiLogStart).join('\n');
    const normalizedOutput = output.replace(/\s+/g, ' ');
    assert.strictEqual(complianceEvidenceWorkflowSelectionCount, 1);
    assert.strictEqual(complianceEvidenceManageSelectionCount, 2);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(complianceEvidenceConfig, 'utf8')), complianceEvidenceProjectState);
    assert.strictEqual(fs.readFileSync(complianceEvidenceHandwritten, 'utf8'), '# Keep this user file\n');
    assert(!fs.existsSync(path.join(complianceEvidenceProject, 'node_modules')));
    assert(output.includes('ID: ' + complianceEvidenceId));
    assert(output.includes('Purpose: ' + packagedComplianceEvidence.metadata.description));
    for (const asset of complianceEvidenceManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedComplianceEvidence.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display compliance-evidence asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const brandConsistency = discoverModules().find(module => module.fullName === brandConsistencyId);
  check('installed brand-consistency workflow metadata, assets, search, show, and validation survive packaging', () => {
    assert(brandConsistency, 'Packaged brand-consistency workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(brandConsistency.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === brandConsistencyId).length, 1);
    assert.strictEqual(manifest.name, 'brand-consistency');
    assert.strictEqual(manifest.displayName, 'Brand Consistency Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(brandConsistency.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(brandConsistency), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'));
    assert.strictEqual(calculateModuleCharacterCount(brandConsistency.path), manifest.augment.characterCount);
    assert(command(['validate', brandConsistencyId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === brandConsistencyId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(brandConsistency.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged brand-consistency asset was empty: ' + asset);
      assert(command(['show', brandConsistencyId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged brand-consistency asset was not readable: ' + asset);
    }
    for (const query of [brandConsistencyId, manifest.displayName, 'brand consistency workflow', 'brand guideline review', 'visual identity review']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + brandConsistencyId), 'Packaged brand-consistency search missed ' + query);
      assert.strictEqual(result.split('Module: ' + brandConsistencyId).length - 1, 1,
        'Packaged brand-consistency search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(brandConsistency, query));
    }
    assert(!command(['search', 'unrelated strawberry query']).stdout.includes('Module: ' + brandConsistencyId));
    const details = JSON.parse(command(['show', brandConsistencyId, '--json']).stdout);
    assert.strictEqual(details.name, brandConsistencyId);
    assertDependenciesUnchanged();
  });
  check('installed brand-consistency CLI link and unlink preserve consumer configuration', () => {
    const project = path.join(consumer, 'brand-consistency fixture');
    const configPath = path.join(project, '.augment', 'extensions.json');
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    const before = {
      version: 'fixture',
      modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
      settings: { custom: true },
      custom: { source: 'brand-consistency fixture' }
    };
    fs.mkdirSync(path.dirname(handwrittenPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(before));
    fs.writeFileSync(handwrittenPath, '# Keep this file\n');
    const run = args => cp.spawnSync(process.execPath, [cli, ...args], {
      cwd: project, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    const link = run(['link', brandConsistencyId]);
    assert.strictEqual(link.status, 0, 'Installed brand-consistency link failed: ' + link.stderr);
    const linked = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.strictEqual(linked.modules.filter(module => module.name === brandConsistencyId).length, 1);
    assert.deepStrictEqual(linked.modules.slice(0, before.modules.length), before.modules);
    const unlink = run(['unlink', brandConsistencyId]);
    assert.strictEqual(unlink.status, 0, 'Installed brand-consistency unlink failed: ' + unlink.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')), before);
    assert.strictEqual(fs.readFileSync(handwrittenPath, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  for (const query of ['OpenSpec', 'spec-driven development', openSpecId]) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(`Module: ${openSpecId}`)));
  }
  for (const query of [toolCallingId, 'function calling', 'tool contracts', 'least privilege', 'authorization', 'prompt injection']) {
    check(`search ${query}`, () => {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${toolCallingId}`), `Packaged tool-calling search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${toolCallingId}`).length - 1, 1,
        `Packaged tool-calling search returned duplicates for ${query}`);
    });
  }
  for (const query of ['Beads', 'BEADS', 'task tracking', 'issues', 'dependencies', 'task graph', beadsId]) {
    check(`search ${query}`, () => {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${beadsId}`), `Packaged Beads search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${beadsId}`).length - 1, 1, `Packaged Beads search returned duplicates for ${query}`);
    });
  }
  for (const query of [mcpServerId, 'MCP', 'Model Context Protocol', 'Streamable HTTP']) {
    check(`search ${query}`, () => {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${mcpServerId}`), `Packaged MCP example search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${mcpServerId}`).length - 1, 1,
        `Packaged MCP example search returned duplicates for ${query}`);
    });
  }
  for (const [query, id] of [['JAVA', expected[0]], ['java-standards', expected[0]], ['Spring Boot', expected[1]], ['Jev', expected[2]], ['TypeSafe', expected[2]], ['decision-layer', expected[2]], ['harness', expected[3]], ['loops', expected[3]], ['graphs', expected[3]], ['cross-platform', expected[4]], ['cpp', expected[5]], ['C++', expected[5]], ['C#', expected[6]], [' csharp ', expected[6]], ['C sharp', expected[6]], ['c-sharp', expected[6]], ['.NET', expected[6]], ['dotnet', expected[6]], ['F#', fsharpId], ['FSHARP', fsharpId], ['F sharp', fsharpId], ['f-sharp', fsharpId], [fsharpId, fsharpId], ['Lean', leanId], ['Lean 4', leanId], ['lean4', leanId], ['lean-standards', leanId], [leanId, leanId], [kotlinId, kotlinId], ['Kotlin', kotlinId], ['KOTLIN', kotlinId], ['Kotlin Coding Standards', kotlinId], ['kotlin-standards', kotlinId], ['kotlin-lang', kotlinId], ['kotlin-language', kotlinId], ['kotlin-coroutines', kotlinId], ['kotlin-jvm', kotlinId], ['kotlin-android', kotlinId], ['kotlin-multiplatform', kotlinId], ['NestJS', nestjsId], ['Nest.js', nestjsId], ['nest-js', nestjsId], ['nestjs-standards', nestjsId], [nestjsId, nestjsId], ['AWS', awsId], ['Amazon Web Services', awsId], ['aws-standards', awsId], ['IAM', awsId], ['well-architected', awsId], ['Azure', azureId], ['Microsoft Azure', azureId], ['azure-standards', azureId], ['Azure SDK', azureId], ['Azure RBAC', azureId], ['Azure security', azureId], ['Microsoft Entra', azureId], ['Key Vault', azureId], ['Bicep', azureId], ['Azure Monitor', azureId], ['Terraform', terraformId], ['HashiCorp Terraform', terraformId], ['HCL', terraformId], ['terraform-standards', terraformId], ['coding-standards/terraform', terraformId], ['GraphQL', graphqlId], ['graphql-standards', graphqlId], ['GraphQL schema', graphqlId], ['SDL', graphqlId], ['gql', graphqlId], [graphqlId, graphqlId], ['Apache Cordova', cordovaId], ['aPaChE cOrDoVa', cordovaId], ['cordova-android', cordovaId], ['cordova-ios', cordovaId], ['cordova-browser', cordovaId], ['cordova config.xml', cordovaId], ['cordova-standards', cordovaId], ['SQL', sqlId], ['PostgreSQL', sqlId], ['Postgres', postgresqlId], ['pgsql', postgresqlId], ['T-SQL', sqlId], ['SQLite', sqlId]]) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(id)));
  }
  check('GraphQL aliases resolve once and remain distinct from API design guidance', () => {
    for (const query of ['GraphQL', 'graphql-standards', 'GraphQL schema', 'SDL', 'gql', graphqlId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${graphqlId}`), `Packaged GraphQL search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${graphqlId}`).length - 1, 1, `Packaged GraphQL search returned duplicates for ${query}`);
    }
    assert(command(['search', 'GraphQL']).stdout.includes('Module: domain-rules/api-design'));
    assert(!command(['search', 'unlisted-graphql-alias']).stdout.includes(`Module: ${graphqlId}`));
  });
  check('PostgreSQL aliases resolve once and remain distinct from SQL coding standards', () => {
    for (const query of ['PostgreSQL', 'POSTGRESQL', 'Postgres', 'POSTGRES', 'pgsql', postgresqlId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${postgresqlId}`), `Packaged PostgreSQL search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${postgresqlId}`).length - 1, 1, `Packaged PostgreSQL search duplicated ${query}`);
      if (['postgresql', 'postgres'].includes(query.toLowerCase())) {
        assert(result.includes(`Module: ${sqlId}`), `PostgreSQL search lost existing SQL standards for ${query}`);
        assert.strictEqual(result.split(`Module: ${sqlId}`).length - 1, 1, `SQL standards search duplicated ${query}`);
      }
    }
    assert(!command(['search', 'unlisted-postgresql-alias']).stdout.includes(`Module: ${postgresqlId}`));
  });
  check('MongoDB aliases resolve once and remain distinct from broad database guidance', () => {
    for (const query of ['MongoDB', 'MONGODB', 'Mongo', 'Mongo DB', 'mongosh', 'BSON', 'MongoDB Atlas', mongodbId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${mongodbId}`), `Packaged MongoDB search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${mongodbId}`).length - 1, 1, `Packaged MongoDB search returned duplicates for ${query}`);
      assert(!result.includes(`Module: domain-rules/database`), `MongoDB search unexpectedly merged broad database guidance for ${query}`);
    }
    const broadDatabase = command(['search', 'database']).stdout;
    assert(broadDatabase.includes('Module: domain-rules/database'));
    assert(!broadDatabase.includes(`Module: ${mongodbId}`), 'Broad database search unexpectedly matched MongoDB guidance');
    assert(!command(['search', 'unlisted-mongodb-alias']).stdout.includes(`Module: ${mongodbId}`));
  });
  check('Elasticsearch aliases resolve once and remain distinct from broad database guidance', () => {
    for (const query of ['Elasticsearch', 'ELASTICSEARCH', 'Elastic Search', 'elasticsearch server', 'elasticsearch query dsl', elasticsearchId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${elasticsearchId}`), `Packaged Elasticsearch search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${elasticsearchId}`).length - 1, 1, `Packaged Elasticsearch search duplicated ${query}`);
      assert(!result.includes(`Module: domain-rules/database`), `Elasticsearch search unexpectedly merged broad database guidance for ${query}`);
    }
    const broadDatabase = command(['search', 'database']).stdout;
    assert(broadDatabase.includes('Module: domain-rules/database'));
    assert(!broadDatabase.includes(`Module: ${elasticsearchId}`), 'Broad database search unexpectedly matched Elasticsearch guidance');
    assert(!command(['search', 'unlisted-elasticsearch-alias']).stdout.includes(`Module: ${elasticsearchId}`));
  });
  check('Supabase aliases resolve once and remain distinct from PostgreSQL, SQL, and database guidance', () => {
    for (const query of [
      'Supabase', 'SUPABASE', 'supabase guidance', 'supabase platform',
      'supabase auth', 'supabase authorization', 'supabase rls', 'supabase storage',
      'supabase realtime', 'supabase edge functions', 'supabase migrations',
      'supabase local development', 'supabase api keys', 'supabase jwt', supabaseId
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + supabaseId), 'Packaged Supabase search missed ' + query);
      assert.strictEqual(result.split('Module: ' + supabaseId).length - 1, 1,
        'Packaged Supabase search returned duplicates for ' + query);
      assert(!result.includes('Module: domain-rules/database'), 'Supabase search matched generic database guidance for ' + query);
      assert(!result.includes('Module: ' + postgresqlId), 'Supabase search matched PostgreSQL guidance for ' + query);
      assert(!result.includes('Module: ' + sqlId), 'Supabase search matched SQL standards for ' + query);
    }
    const postgres = command(['search', 'PostgreSQL']).stdout;
    assert(postgres.includes('Module: ' + postgresqlId));
    assert(!postgres.includes('Module: ' + supabaseId));
    const sql = command(['search', 'SQL']).stdout;
    assert(sql.includes('Module: ' + sqlId));
    assert(!sql.includes('Module: ' + supabaseId));
    const database = command(['search', 'database']).stdout;
    assert(database.includes('Module: domain-rules/database'));
    assert(!database.includes('Module: ' + supabaseId));
    assert(!command(['search', 'unlisted-supabase-alias']).stdout.includes('Module: ' + supabaseId));
  });
  check('NestJS aliases resolve once and remain distinct from Node.js and Next.js', () => {
    for (const query of ['NestJS', 'Nest.js', 'nest-js', 'nestjs-standards', nestjsId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${nestjsId}`), `Packaged NestJS search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${nestjsId}`).length - 1, 1, `Packaged NestJS search duplicated ${query}`);
      assert(!result.includes(`Module: ${nodejsId}`), `NestJS search unexpectedly matched Node.js for ${query}`);
      assert(!result.includes(`Module: ${nextjsId}`), `NestJS search unexpectedly matched Next.js for ${query}`);
    }
    assert(!command(['search', 'unlisted-nest-alias']).stdout.includes(`Module: ${nestjsId}`));
  });
  for (const query of ['Docker', 'DOCKER', 'Dockerfile', 'Containerfile', 'containers', 'Docker Compose', 'docker-compose', 'compose.yaml', 'compose.yml']) {
    check(`search ${query}`, () => {
      const output = command(['search', query]).stdout;
      assert(output.includes(`Module: ${dockerId}`), `Packaged Docker search missed ${query}`);
      assert.strictEqual(output.split(`Module: ${dockerId}`).length - 1, 1, `Packaged Docker search returned duplicates for ${query}`);
    });
  }
  for (const query of ['Kubernetes', 'KUBERNETES', 'k8s', 'K8', 'kubectl', 'kubernetes yaml', 'Deployment', 'NetworkPolicy', 'Helm', 'Kustomize', 'RBAC']) {
    check(`search ${query}`, () => {
      const output = command(['search', query]).stdout;
      assert(output.includes(`Module: ${kubernetesId}`), `Packaged Kubernetes search missed ${query}`);
      assert.strictEqual(output.split(`Module: ${kubernetesId}`).length - 1, 1, `Packaged Kubernetes search returned duplicates for ${query}`);
    });
  }
  check('F# search aliases remain independent from C#, Q#, and Fortran', () => {
    for (const query of ['F#', 'fsharp', 'F sharp', 'f-sharp']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${fsharpId}`), `Search omitted ${fsharpId} for ${query}`);
      for (const unrelated of ['coding-standards/csharp', 'coding-standards/q', 'coding-standards/fortran']) {
        assert(!result.includes(`Module: ${unrelated}`), `Search ${query} returned unrelated ${unrelated}`);
      }
    }
  });
  check('Lean search aliases remain independent from Q#', () => {
    for (const query of ['Lean', 'Lean 4', 'lean4', 'lean-standards', leanId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${leanId}`), `Search omitted ${leanId} for ${query}`);
      assert.strictEqual(result.split(`Module: ${leanId}`).length - 1, 1, `Search ${query} returned Lean more than once`);
      assert(!result.includes(`Module: ${qsharpId}`), `Search ${query} returned Q#`);
    }
    const qsharp = command(['search', 'Q#']).stdout;
    assert(qsharp.includes(`Module: ${qsharpId}`), 'Q# search lost the existing module');
    assert(!qsharp.includes(`Module: ${leanId}`), 'Q# search unexpectedly matched Lean');
  });
  check('Kotlin search stays separate from Java and Spring', () => {
    for (const query of ['Kotlin', 'kotlin-standards', 'kotlin-lang', 'kotlin-language']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${kotlinId}`), `Search omitted ${kotlinId} for ${query}`);
      assert(!result.includes('Module: coding-standards/java'), `Search ${query} returned Java`);
      assert(!result.includes('Module: coding-standards/spring'), `Search ${query} returned Spring`);
      assert.strictEqual(result.split(`Module: ${kotlinId}`).length - 1, 1, `Search ${query} returned Kotlin more than once`);
    }
  });
  check('Python search shows both general and ML/AI standards', () => {
    const result = command(['search', 'Python']).stdout;
    assert(result.includes(`Module: ${pythonId}`), `Missing ${pythonId} from Python search`);
    assert(result.includes(`Module: ${pythonMlAiId}`), `Missing ${pythonMlAiId} from Python search`);
  });
  const toolCallingModule = discoverModules().find(module => module.fullName === toolCallingId);
  check('installed tool-calling manifest, inventory, GUI assets, search, show, and validation survive packaging', () => {
    assert(toolCallingModule, 'Packaged tool-calling workflow module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(toolCallingModule.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'tool-calling');
    assert.strictEqual(manifest.displayName, 'Tool Calling Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(toolCallingModule.path).sort());
    assert.strictEqual(calculateModuleCharacterCount(toolCallingModule.path), manifest.augment.characterCount);
    assert(!manifest.guiAssets.includes('module.json'), 'The manifest must not be browsable guidance');
    assert(manifest.guiAssets.every(file => manifest.files.includes(file)), 'Every GUI asset must be in the module inventory');
    const assets = getGuiModuleAssets(toolCallingModule).slice().sort();
    assert.deepStrictEqual(assets, manifest.guiAssets.slice().sort());
    for (const file of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(toolCallingModule.path, file), 'utf8');
      assert(content.length > 0, `Empty installed tool-calling asset: ${file}`);
      assert(command(['show', toolCallingId, file, '--format', 'text']).stdout.includes(content.trim()),
        `Packaged show could not read tool-calling GUI asset ${file}`);
    }
    assert(command(['validate', toolCallingId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === toolCallingId).length, 1);
  });
  const elasticsearchModule = discoverModules().find(module => module.fullName === elasticsearchId);
  check('installed Elasticsearch metadata, inventory, sources, static examples, GUI assets, and validation survive packaging', () => {
    assert(elasticsearchModule, 'Packaged Elasticsearch domain rules module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(elasticsearchModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(elasticsearchModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'elasticsearch');
    assert.strictEqual(manifest.displayName, 'Elasticsearch Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(elasticsearchModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(elasticsearchModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(elasticsearchModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(elasticsearchModule.path, file)).isFile(), `Unshipped Elasticsearch file: ${file}`);
    assert.deepStrictEqual(manifest.guiAssets, ['sources.md']);
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    const assets = getGuiModuleAssets(elasticsearchModule).slice().sort();
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file) || manifest.guiAssets.includes(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', elasticsearchId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', elasticsearchId, 'README.md', '--format', 'text']).stdout.includes('# Elasticsearch Guidance'));
    assert(command(['show', elasticsearchId, 'rules/04-query-design-and-pagination.md', '--format', 'text']).stdout.includes('# Query design and pagination'));
    assert(command(['show', elasticsearchId, 'examples/mapping-and-query.md', '--format', 'text']).stdout.includes('# Mapping and query example'));
    assert(command(['show', elasticsearchId, 'sources.md', '--format', 'text']).stdout.includes('https://www.elastic.co/docs/release-notes/elasticsearch'));
    const browsable = filterModulesForGui(discoverModules());
    assert.strictEqual(browsable.filter(module => module.fullName === elasticsearchId).length, 1);
  });
  const matlabModule = discoverModules().find(module => module.fullName === matlabId);
  check('installed MATLAB metadata, inventory, static assets, search separation, and validation survive packaging', () => {
    assert(matlabModule, 'Packaged MATLAB coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(matlabModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(matlabModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'matlab-standards');
    assert.strictEqual(manifest.displayName, 'MATLAB Coding Standards');
    assert.strictEqual(manifest.language, 'matlab');
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'matlab');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(matlabModule.path).sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(matlabModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(matlabModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(matlabModule.path, file)).isFile(), 'Unshipped MATLAB file: ' + file);
    const assets = getGuiModuleAssets(matlabModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || file === 'sources.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', matlabId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', matlabId, 'README.md', '--format', 'text']).stdout.includes('# MATLAB Coding Standards'));
    assert(command(['show', matlabId, 'sources.md', '--format', 'text']).stdout.includes('MathWorks pages currently identify themselves as R2026b'));
    assert(command(['show', matlabId, 'rules/03-data-shapes-and-indexing.md', '--format', 'text']).stdout.includes('Use length only when its largest-dimension behavior matches the data contract'));
    for (const query of ['MATLAB', 'matlab-language', 'matlab-standards', 'scientific-computing', 'matlab-unittest', matlabId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + matlabId), 'Packaged MATLAB search missed ' + query);
      assert.strictEqual(result.split('Module: ' + matlabId).length - 1, 1, 'MATLAB search returned duplicate modules for ' + query);
    }
    assert(!command(['search', 'Octave']).stdout.includes('Module: ' + matlabId), 'Octave search unexpectedly returned MATLAB');
    assert(!command(['search', 'Fortran']).stdout.includes('Module: ' + matlabId), 'Fortran search unexpectedly returned MATLAB');
    assert.strictEqual(discoverModules().filter(module => module.fullName === matlabId).length, 1);
  });
  const assemblyModule = discoverModules().find(module => module.fullName === assemblyId);
  check('installed Assembly metadata, complete inventory, static assets, search, and validation survive packaging', () => {
    assert(assemblyModule, 'Packaged Assembly coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(assemblyModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(assemblyModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'assembly-standards');
    assert.strictEqual(manifest.displayName, 'Assembly Coding Standards');
    assert.strictEqual(manifest.language, 'assembly');
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(assemblyModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(assemblyModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(assemblyModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(assemblyModule.path, file)).isFile(), `Unshipped Assembly file: ${file}`);
    const assets = getGuiModuleAssets(assemblyModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', assemblyId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', assemblyId, 'README.md', '--format', 'text']).stdout.includes('# Assembly Coding Standards'));
    assert(command(['show', assemblyId, 'examples/bounded_sum.asm', '--format', 'text']).stdout.includes('sum_u64'));
    for (const query of [assemblyId, 'Assembly', 'ASM', 'NASM', 'x86-64', 'AMD64', 'ELF64', 'System V ABI']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${assemblyId}`), `Packaged Assembly search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${assemblyId}`).length - 1, 1, `Assembly search returned duplicate modules for ${query}`);
    }
    const browsable = filterModulesForGui(discoverModules());
    assert.strictEqual(browsable.filter(module => module.fullName === assemblyId).length, 1);
  });
  const dartModule = discoverModules().find(module => module.fullName === dartId);
  check('installed Dart metadata, complete inventory, static assets, searches, and validation survive packaging', () => {
    assert(dartModule, 'Packaged Dart coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(dartModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(dartModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'dart-standards');
    assert.strictEqual(manifest.displayName, 'Dart Coding Standards');
    assert.strictEqual(manifest.language, 'dart');
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'dart');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(dartModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(dartModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(dartModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(dartModule.path, file)).isFile(), 'Unshipped Dart file: ' + file);
    const assets = getGuiModuleAssets(dartModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', dartId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', dartId, 'README.md', '--format', 'text']).stdout.includes('# Dart Coding Standards'));
    assert(command(['show', dartId, 'rules/07-security-and-platform-boundaries.md', '--format', 'text']).stdout.includes('compiled client application'));
    assert(command(['show', dartId, 'examples/isolated_checksum.dart', '--format', 'text']).stdout.includes('Isolate.run'));
    for (const query of ['Dart', 'dart-standards', 'dart-sdk', 'dart-3.0', 'dartlang', 'pub.dev', 'sound-null-safety', 'dart-analyzer']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + dartId), 'Packaged Dart search missed ' + query);
      assert.strictEqual(result.split('Module: ' + dartId).length - 1, 1, 'Dart search returned duplicate modules for ' + query);
    }
    assert(!command(['search', 'Flutter']).stdout.includes('Module: ' + dartId));
  });
  const flutterModule = discoverModules().find(module => module.fullName === flutterId);
  check('installed Flutter metadata, complete inventory, static assets, search separation, and validation survive packaging', () => {
    assert(flutterModule, 'Packaged Flutter coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(flutterModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(flutterModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'flutter-standards');
    assert.strictEqual(manifest.displayName, 'Flutter Coding Standards');
    assert.strictEqual(manifest.language, 'flutter');
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'flutter');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(flutterModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(flutterModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(flutterModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(flutterModule.path, file)).isFile(), 'Unshipped Flutter file: ' + file);
    const assets = getGuiModuleAssets(flutterModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', flutterId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', flutterId, 'README.md', '--format', 'text']).stdout.includes('# Flutter Coding Standards'));
    assert(command(['show', flutterId, 'rules/07-accessibility-and-input.md', '--format', 'text']).stdout.includes('Semantics'));
    assert(command(['show', flutterId, 'examples/adaptive_notes_app.dart', '--format', 'text']).stdout.includes('NavigationRail'));
    for (const query of ['Flutter', 'flutter-standards', 'flutter-ui', 'material-ui', 'adaptive-ui', 'widget-testing', flutterId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + flutterId), 'Packaged Flutter search missed ' + query);
      assert.strictEqual(result.split('Module: ' + flutterId).length - 1, 1, 'Flutter search returned duplicate modules for ' + query);
      assert(!result.includes('Module: ' + dartId), 'Flutter search unexpectedly returned Dart for ' + query);
    }
    const dartResult = command(['search', 'Dart']).stdout;
    assert(dartResult.includes('Module: ' + dartId));
    assert(!dartResult.includes('Module: ' + flutterId), 'Dart search unexpectedly returned Flutter');
  });
  const flutterAssets = getGuiModuleAssets(flutterModule);
  const matlabAssets = getGuiModuleAssets(matlabModule);
  const svelteModule = discoverModules().find(module => module.fullName === svelteId);
  check('installed Svelte metadata, complete inventory, static assets, search separation, and validation survive packaging', () => {
    assert(svelteModule, 'Packaged Svelte coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(svelteModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(svelteModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'svelte-standards');
    assert.strictEqual(manifest.displayName, 'Svelte Coding Standards');
    assert.strictEqual(manifest.framework, 'svelte');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.framework, 'svelte');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.guiAssets, ['sources.md']);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(svelteModule.path).sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(svelteModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(svelteModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(svelteModule.path, file)).isFile(), 'Unshipped Svelte file: ' + file);
    const assets = getGuiModuleAssets(svelteModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || file === 'sources.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', svelteId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', svelteId, 'README.md', '--format', 'text']).stdout.includes('# Svelte Coding Standards'));
    assert(command(['show', svelteId, 'rules/03-reactivity-runes-and-stores.md', '--format', 'text']).stdout.includes('$derived'));
    assert(command(['show', svelteId, 'sources.md', '--format', 'text']).stdout.includes('Svelte 5 migration guide'));
    assert(command(['show', svelteId, 'examples/SearchPanel.svelte', '--format', 'text']).stdout.includes('onsubmit={submitSearch}'));
    for (const query of ['Svelte', 'svelte-standards', 'svelte-framework', 'svelte-components', 'svelte-runes', svelteId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + svelteId), 'Packaged Svelte search missed ' + query);
      assert.strictEqual(result.split('Module: ' + svelteId).length - 1, 1, 'Svelte search returned duplicate modules for ' + query);
    }
    for (const query of ['SvelteKit', 'JavaScript', 'TypeScript', 'React']) {
      assert(!command(['search', query]).stdout.includes('Module: ' + svelteId), 'Unrelated search selected Svelte for ' + query);
    }
    assert.strictEqual(discoverModules().filter(module => module.fullName === svelteId).length, 1);
  });
  const svelteAssets = getGuiModuleAssets(svelteModule);
  const scalaModule = discoverModules().find(module => module.fullName === scalaId);
  check('installed Scala metadata, complete inventory, static assets, search, and validation survive packaging', () => {
    assert(scalaModule, 'Packaged Scala coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(scalaModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(scalaModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'scala-standards');
    assert.strictEqual(manifest.displayName, 'Scala Coding Standards');
    assert.strictEqual(manifest.language, 'scala');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'scala');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, { ...manifest.compatibility, augmentMinVersion: '1.0.0' });
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(scalaModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(scalaModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(scalaModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(scalaModule.path, file)).isFile(), 'Unshipped Scala file: ' + file);
    assert.deepStrictEqual(getGuiModuleAssets(scalaModule), manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort());
    assert(command(['validate', scalaId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', scalaId, 'README.md', '--format', 'text']).stdout.includes('# Scala Coding Standards'));
    assert(command(['show', scalaId, 'rules/07-scala-213-and-scala-3.md', '--format', 'text']).stdout.includes('Scala 2.13'));
    assert(command(['show', scalaId, 'examples/scala-3/AccountAndDelivery.scala', '--format', 'text']).stdout.includes('enum DeliveryState'));
    for (const query of ['Scala', 'scala-standards', 'Scala 2.13', 'Scala 3', scalaId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + scalaId), 'Packaged Scala search missed ' + query);
      assert.strictEqual(result.split('Module: ' + scalaId).length - 1, 1, 'Scala search returned duplicate modules for ' + query);
    }
  });
  const scalaAssets = getGuiModuleAssets(scalaModule);
  const haskellModule = discoverModules().find(module => module.fullName === haskellId);
  check('installed Haskell metadata, complete inventory, static assets, search, and validation survive packaging', () => {
    assert(haskellModule, 'Packaged Haskell coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(haskellModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(haskellModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'haskell-standards');
    assert.strictEqual(manifest.displayName, 'Haskell Coding Standards');
    assert.strictEqual(manifest.language, 'haskell');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'haskell');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, { ...manifest.compatibility, augmentMinVersion: '1.0.0' });
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(haskellModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(haskellModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(haskellModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(haskellModule.path, file)).isFile(), 'Unshipped Haskell file: ' + file);
    assert.deepStrictEqual(getGuiModuleAssets(haskellModule), manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort());
    assert(command(['validate', haskellId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', haskellId, 'README.md', '--format', 'text']).stdout.includes('# Haskell Coding Standards'));
    assert(command(['show', haskellId, 'rules/04-errors-io-and-resource-lifetimes.md', '--format', 'text']).stdout.includes('Either e a'));
    assert(command(['show', haskellId, 'examples/src/Quantity.hs', '--format', 'text']).stdout.includes('mkQuantity'));
    for (const query of ['Haskell', 'haskell-standards', 'Haskell 2010', 'GHC', 'Cabal', haskellId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + haskellId), 'Packaged Haskell search missed ' + query);
      assert.strictEqual(result.split('Module: ' + haskellId).length - 1, 1, 'Haskell search returned duplicate modules for ' + query);
    }
    assert.strictEqual(discoverModules().filter(module => module.fullName === haskellId).length, 1);
  });
  const haskellAssets = getGuiModuleAssets(haskellModule);
  const tensorflowModule = discoverModules().find(module => module.fullName === tensorflowId);
  check('installed TensorFlow metadata, complete inventory, static assets, search, and validation survive packaging', () => {
    assert(tensorflowModule, 'Packaged TensorFlow coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(tensorflowModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(tensorflowModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'tensorflow-standards');
    assert.strictEqual(manifest.displayName, 'TensorFlow Coding Standards');
    assert.strictEqual(manifest.language, 'python');
    assert.strictEqual(manifest.framework, 'tensorflow');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'python');
    assert.strictEqual(metadata.framework, 'tensorflow');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, { ...manifest.compatibility, augmentMinVersion: '1.0.0' });
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(tensorflowModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(tensorflowModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(tensorflowModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(tensorflowModule.path, file)).isFile(), 'Unshipped TensorFlow file: ' + file);
    assert.deepStrictEqual(getGuiModuleAssets(tensorflowModule), manifest.files.filter(file => file === 'README.md' ||
      file === 'sources.md' || /^(rules|examples)\//.test(file)).sort());
    const tensorflowValidation = command(['validate', tensorflowId]).stdout;
    assert(tensorflowValidation.includes('Character count matches declaration'));
    assert(!tensorflowValidation.includes('README.md missing Usage section'));
    assert(!tensorflowValidation.includes('README.md missing Installation or Setup section'));
    assert(command(['show', tensorflowId, 'README.md', '--format', 'text']).stdout.includes('# TensorFlow Coding Standards'));
    assert(command(['show', tensorflowId, 'rules/04-tf-data-pipelines.md', '--format', 'text']).stdout.includes('prefetch'));
    assert(command(['show', tensorflowId, 'examples/synthetic_regression.py', '--format', 'text']).stdout.includes('train_and_round_trip'));
    for (const query of ['TensorFlow', 'tensorflow-standards', 'Keras', 'tf.data', 'deep-learning', 'deep learning', tensorflowId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + tensorflowId), 'Packaged TensorFlow search missed ' + query);
      assert.strictEqual(result.split('Module: ' + tensorflowId).length - 1, 1, 'TensorFlow search returned duplicate modules for ' + query);
    }
    const deepLearningResults = command(['search', 'deep learning']).stdout;
    assert.strictEqual(deepLearningResults.split('Module: ' + tensorflowId).length - 1, 1);
    assert.strictEqual(deepLearningResults.split('Module: ' + pythonMlAiId).length - 1, 1);
    const generalMlResults = command(['search', 'Python ML']).stdout;
    assert(generalMlResults.includes('Module: ' + pythonMlAiId));
    assert(!generalMlResults.includes('Module: ' + tensorflowId));
    assert.strictEqual(discoverModules().filter(module => module.fullName === tensorflowId).length, 1);
  });
  const tensorflowAssets = getGuiModuleAssets(tensorflowModule);
  const ansibleModule = discoverModules().find(module => module.fullName === ansibleId);
  check('installed Ansible metadata, inventory, static assets, search separation, and validation survive packaging', () => {
    assert(ansibleModule, 'Packaged Ansible coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(ansibleModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(ansibleModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'ansible-standards');
    assert.strictEqual(manifest.displayName, 'Ansible Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, { augmentMinVersion: '1.0.0' });
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(ansibleModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(ansibleModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(ansibleModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(ansibleModule.path, file)).isFile(), 'Unshipped Ansible file: ' + file);
    assert.deepStrictEqual(manifest.guiAssets, ['sources.md']);
    assert.deepStrictEqual(getGuiModuleAssets(ansibleModule), manifest.files.filter(file => file === 'README.md' ||
      file === 'sources.md' || /^(rules|examples)\//.test(file)).sort());
    assert(command(['validate', ansibleId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', ansibleId, 'README.md', '--format', 'text']).stdout.includes('# Ansible Coding Standards'));
    assert(command(['show', ansibleId, 'sources.md', '--format', 'text']).stdout.includes('Official Ansible documentation was checked on 2026-12-20'));
    assert(command(['show', ansibleId, 'examples/roles/service_config/tasks/main.yml', '--format', 'text']).stdout.includes('ansible.builtin.template'));
    for (const query of ['Ansible', 'ansible-core', 'ansible-standards', 'ansible playbooks', 'ansible roles', ansibleId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + ansibleId), 'Packaged Ansible search missed ' + query);
      assert.strictEqual(result.split('Module: ' + ansibleId).length - 1, 1, 'Ansible search returned duplicate modules for ' + query);
    }
    for (const query of ['Terraform', 'Kubernetes', 'ansible-unrelated-no-match']) {
      assert(!command(['search', query]).stdout.includes('Module: ' + ansibleId), 'Ansible matched unrelated search ' + query);
    }
    assert.strictEqual(discoverModules().filter(module => module.fullName === ansibleId).length, 1);
  });
  const ansibleAssets = getGuiModuleAssets(ansibleModule);
  const flaskModule = discoverModules().find(module => module.fullName === flaskId);
  check('installed Flask metadata, inventory, static assets, search, and validation survive packaging', () => {
    assert(flaskModule, 'Packaged Flask coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(flaskModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(flaskModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'flask-standards');
    assert.strictEqual(manifest.displayName, 'Flask Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.language, 'python');
    assert.strictEqual(manifest.framework, 'flask');
    assert.strictEqual(manifest.augment.framework, 'flask');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'python');
    assert.strictEqual(metadata.framework, 'flask');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, { ...manifest.compatibility, augmentMinVersion: '1.0.0' });
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(flaskModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(flaskModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(flaskModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(flaskModule.path, file)).isFile(), 'Unshipped Flask file: ' + file);
    assert.deepStrictEqual(manifest.guiAssets, ['sources.md']);
    assert.deepStrictEqual(getGuiModuleAssets(flaskModule), manifest.files.filter(file => file === 'README.md' ||
      file === 'sources.md' || /^(rules|examples)\//.test(file)).sort());
    assert(command(['validate', flaskId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', flaskId, 'README.md', '--format', 'text']).stdout.includes('# Flask Coding Standards'));
    assert(command(['show', flaskId, 'sources.md', '--format', 'text']).stdout.includes('Sources were checked on 2026-12-24'));
    assert(command(['show', flaskId, 'rules/05-security-boundaries.md', '--format', 'text']).stdout.includes('signed cookie'));
    assert(command(['show', flaskId, 'examples/test_application_factory.py', '--format', 'text']).stdout.includes('test_preview_escapes_untrusted_html'));
    for (const query of ['Flask', 'flask-standards', 'flask-framework', 'flask-blueprints', 'python-flask', flaskId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + flaskId), 'Packaged Flask search missed ' + query);
      assert.strictEqual(result.split('Module: ' + flaskId).length - 1, 1, 'Flask search returned duplicate modules for ' + query);
    }
    const pythonResults = command(['search', 'Python']).stdout;
    assert(pythonResults.includes('Module: ' + pythonId), 'Python search lost the Python standards module');
    const djangoResults = command(['search', 'Django']).stdout;
    assert(djangoResults.includes('Module: coding-standards/django'), 'Django search lost the Django standards module');
    assert(!djangoResults.includes('Module: ' + flaskId), 'Django-only search returned Flask standards');
    assert.strictEqual(discoverModules().filter(module => module.fullName === flaskId).length, 1);
  });
  const kotlinModule = discoverModules().find(module => module.fullName === kotlinId);
  check('installed Kotlin metadata, complete inventory, static assets, and validation survive packaging', () => {
    assert(kotlinModule, 'Packaged Kotlin coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(kotlinModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(kotlinModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'kotlin-standards');
    assert.strictEqual(manifest.displayName, 'Kotlin Coding Standards');
    assert.strictEqual(manifest.language, 'kotlin');
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'kotlin');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(kotlinModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(kotlinModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(kotlinModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(kotlinModule.path, file)).isFile(), 'Unshipped Kotlin file: ' + file);
    const assets = getGuiModuleAssets(kotlinModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', kotlinId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', kotlinId, 'README.md', '--format', 'text']).stdout.includes('# Kotlin Coding Standards'));
    assert(command(['show', kotlinId, 'rules/05-concurrency-coroutines-and-flow.md', '--format', 'text']).stdout.includes('Structured concurrency'));
    assert(command(['show', kotlinId, 'examples/ScopedAggregation.kt', '--format', 'text']).stdout.includes('coroutineScope'));
    const listedKotlin = JSON.parse(command(['list', '--json']).stdout).filter(module => module.name === kotlinId);
    assert.strictEqual(listedKotlin.length, 1);
    for (const query of [kotlinId, 'Kotlin', 'KOTLIN', 'Kotlin Coding Standards', 'kotlin-standards', 'kotlin-lang', 'kotlin-language', 'kotlin-coroutines', 'kotlin-jvm', 'kotlin-android', 'kotlin-multiplatform']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + kotlinId), 'Packaged Kotlin search missed ' + query);
      assert.strictEqual(result.split('Module: ' + kotlinId).length - 1, 1, 'Packaged Kotlin search returned duplicates for ' + query);
      assert(!result.includes('Module: coding-standards/java'), 'Kotlin query returned Java: ' + query);
      assert(!result.includes('Module: coding-standards/spring'), 'Kotlin query returned Spring: ' + query);
    }
    assert(!command(['search', 'Java']).stdout.includes('Module: ' + kotlinId));
    assert(!command(['search', 'Spring']).stdout.includes('Module: ' + kotlinId));
  });
  const rModule = discoverModules().find(module => module.fullName === rId);
  check('installed R metadata, exact inventory, static assets, search, list, and validation survive packaging', () => {
    assert(rModule, 'Packaged R coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(rModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(rModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'r-standards');
    assert.strictEqual(manifest.displayName, 'R Coding Standards');
    assert.strictEqual(manifest.language, 'r');
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'r');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(rModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(rModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(rModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(rModule.path, file)).isFile(), 'Unshipped R file: ' + file);
    const assets = getGuiModuleAssets(rModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', rId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', rId, 'README.md', '--format', 'text']).stdout.includes('# R Coding Standards'));
    assert(command(['show', rId, 'rules/08-security-and-performance.md', '--format', 'text']).stdout.includes('Treat external input as untrusted'));
    assert(command(['show', rId, 'examples/validated_import.R', '--format', 'text']).stdout.includes('read.delim'));
    const listed = JSON.parse(command(['list', '--json']).stdout);
    assert.strictEqual(listed.filter(module => module.name === rId).length, 1);
    for (const query of [rId, 'r-standards', 'r-language', 'base-r', 'cran', 'data-import']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + rId), 'Packaged R search missed ' + query);
      assert.strictEqual(result.split('Module: ' + rId).length - 1, 1, 'R search returned duplicate modules for ' + query);
    }
    assert(!new RegExp('Module: ' + rId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9._-])')
      .test(command(['search', 'Rust']).stdout));
  });
  const luaModule = discoverModules().find(module => module.fullName === luaId);
  check('installed Lua metadata, compatibility, exact inventory, static assets, searches, and validation survive packaging', () => {
    assert(luaModule, 'Packaged Lua coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(luaModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(luaModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'lua-standards');
    assert.strictEqual(manifest.displayName, 'Lua Coding Standards');
    assert.strictEqual(manifest.language, 'lua');
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'lua');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.dependencies, manifest.dependencies);
    assert.deepStrictEqual(metadata.files.rules.map(file => 'rules/' + file).sort(),
      manifest.files.filter(file => file.startsWith('rules/')).sort());
    assert.deepStrictEqual(metadata.files.examples.map(file => 'examples/' + file).sort(),
      manifest.files.filter(file => file.startsWith('examples/')).sort());
    assert.deepStrictEqual([
      ...metadata.files.rules.map(file => 'rules/' + file),
      ...metadata.files.examples.map(file => 'examples/' + file),
      ...metadata.files.documentation,
      ...metadata.files.metadata
    ].sort(), manifest.files.slice().sort());
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(luaModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(luaModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(luaModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(luaModule.path, file)).isFile(), 'Unshipped Lua file: ' + file);
    const assets = getGuiModuleAssets(luaModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', luaId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', luaId, 'README.md', '--format', 'text']).stdout.includes('# Lua Coding Standards'));
    assert(command(['show', luaId, 'rules/07-security-and-untrusted-code.md', '--format', 'text']).stdout.includes('secure sandbox'));
    assert(command(['show', luaId, 'examples/catalog.lua', '--format', 'text']).stdout.includes('function Catalog.new(records)'));
    const listed = JSON.parse(command(['list', '--json']).stdout);
    assert.strictEqual(listed.filter(module => module.name === luaId).length, 1);
    for (const query of [luaId, 'lua-standards', 'Lua Coding Standards', 'LuaJIT', 'lua-programming', 'lua-c-api']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + luaId), 'Packaged Lua search missed ' + query);
      assert.strictEqual(result.split('Module: ' + luaId).length - 1, 1, 'Lua search returned duplicate modules for ' + query);
    }
    assert(!command(['search', 'Fortran']).stdout.includes('Module: ' + luaId));
  });
  const csharpModule = discoverModules().find(module => module.fullName === expected[6]);
  assert(csharpModule, 'Packaged C# standards module was not discovered');
  check('packaged C# examples cover .NET 10 and .NET 11', () => {
    const project = fs.readFileSync(path.join(csharpModule.path, 'examples', 'CSharpExamples.csproj'), 'utf8');
    assert(project.includes('<TargetFrameworks>net10.0;net11.0</TargetFrameworks>'));
    assert(!project.includes('<LangVersion>'), 'Examples should follow each TFM language default');
  });
  const fsharpModule = discoverModules().find(module => module.fullName === fsharpId);
  check('packaged F# manifest, complete inventory, static assets, and exact count survive installation', () => {
    assert(fsharpModule, 'Packaged F# standards module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(fsharpModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(fsharpModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = [];
    const collectFiles = directory => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) collectFiles(entryPath);
        else if (entry.isFile()) actualFiles.push(path.relative(fsharpModule.path, entryPath).split(path.sep).join('/'));
      }
    };
    collectFiles(fsharpModule.path);
    assert.strictEqual(manifest.name, 'fsharp-standards');
    assert.strictEqual(manifest.language, 'fsharp');
    assert.deepStrictEqual(manifest.tags.filter(tag => ['f#', 'fsharp', 'f sharp', 'f-sharp'].includes(tag)), ['f#', 'fsharp', 'f sharp', 'f-sharp']);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.language, manifest.language);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles.sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(fsharpModule.path), manifest.augment.characterCount);
    const assets = getGuiModuleAssets(fsharpModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', fsharpId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', fsharpId, 'README.md', '--format', 'text']).stdout.includes('# F# Coding Standards'));
    assert(command(['show', fsharpId, 'examples/Program.fs', '--format', 'text']).stdout.includes('let countWordsAsync'));
  });
  const leanModule = discoverModules().find(module => module.fullName === leanId);
  check('packaged Lean manifest, complete inventory, static example, and exact count survive installation', () => {
    assert(leanModule, 'Packaged Lean standards module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(leanModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(leanModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = [];
    const collectFiles = directory => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) collectFiles(entryPath);
        else if (entry.isFile()) actualFiles.push(path.relative(leanModule.path, entryPath).split(path.sep).join('/'));
      }
    };
    collectFiles(leanModule.path);
    assert.strictEqual(manifest.name, 'lean-standards');
    assert.strictEqual(manifest.language, 'lean');
    assert.deepStrictEqual(manifest.tags.filter(tag => ['lean', 'lean 4', 'lean4', 'lean-4', 'lean-standards'].includes(tag)),
      ['lean', 'lean 4', 'lean4', 'lean-4', 'lean-standards']);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.language, manifest.language);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles.sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(leanModule.path), manifest.augment.characterCount);
    const assets = getGuiModuleAssets(leanModule);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    const example = fs.readFileSync(path.join(leanModule.path, 'examples/LeanStandards.lean'), 'utf8');
    assert(!/\b(sorry|admit)\b/.test(example), 'Lean example contains an unfinished proof placeholder');
    assert(fs.readFileSync(path.join(leanModule.path, 'examples/lean-toolchain'), 'utf8').trim() === 'leanprover/lean4:v4.37.1');
    assert(command(['validate', leanId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', leanId, 'README.md', '--format', 'text']).stdout.includes('# Lean Coding Standards'));
    assert(command(['show', leanId, 'examples/LeanStandards.lean', '--format', 'text']).stdout.includes('def sumTo'));
  });
  check('installed manager exposes every valid packaged module and every declared browse asset', () => {
    const modulesRoot = path.join(packageRoot, 'augment-extensions');
    const packagedModules = discoverModuleIds(modulesRoot)
      .map(id => loadModule(path.join(modulesRoot, ...id.split('/'))))
      .filter(Boolean);
    const packageIds = filterModulesForGui(packagedModules).map(module => module.fullName).sort();
    const modules = filterModulesForGui(discoverModules());
    const installedIds = modules.map(module => module.fullName).sort();
    assert.deepStrictEqual(installedIds, packageIds, 'Installed GUI module inventory differs from packaged manifests');
    for (const installedModule of modules) {
      const manifest = JSON.parse(fs.readFileSync(path.join(installedModule.path, 'module.json'), 'utf8'));
      const assets = getGuiModuleAssets(installedModule);
      if (Array.isArray(manifest.files)) {
        const declaredAssets = new Set(manifest.files.filter(file => file === 'README.md'
          || /^(rules|examples|templates|schemas|scripts)\//.test(file)
          || file === 'runtime/contracts.d.ts'));
        if (fs.existsSync(path.join(installedModule.path, 'README.md'))) declaredAssets.add('README.md');
        for (const asset of declaredAssets) {
          assert(assets.includes(asset), `Declared installed GUI asset is not exposed for ${installedModule.fullName}: ${asset}`);
        }
      }
      const moduleRoot = path.resolve(installedModule.path);
      const modulePrefix = moduleRoot.endsWith(path.sep) ? moduleRoot : `${moduleRoot}${path.sep}`;
      for (const asset of assets) {
        const absoluteAsset = path.resolve(moduleRoot, asset);
        assert(absoluteAsset.startsWith(modulePrefix), `Installed GUI asset escapes ${installedModule.fullName}: ${asset}`);
        assert(fs.statSync(absoluteAsset).isFile(), `Missing installed GUI asset for ${installedModule.fullName}: ${asset}`);
      }
    }
  });
  check('installed privacy engineering module metadata, CLI, and all declared assets survive packaging', () => {
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const module = discoverModules().find(candidate => candidate.fullName === privacyEngineeringId);
    assert(module, 'Packaged privacy engineering module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    const actualFiles = listModuleFiles(module.path).sort();
    assert.deepStrictEqual(manifest.files.slice().sort(), actualFiles, 'Packaged privacy module inventory differs from its files');
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(module.path), manifest.augment.characterCount);
    assert(!manifest.guiAssets.includes('module.json'), 'Privacy module manifest must not be browsable guidance');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Privacy GUI assets must be declared in files');
    assert.deepStrictEqual(getGuiModuleAssets(module), manifest.guiAssets.slice().sort());

    const listed = JSON.parse(command(['list', '--json']).stdout);
    assert.strictEqual(listed.filter(item => item.name === privacyEngineeringId).length, 1);
    assert(listed.some(item => item.name === dataProtectionId), 'Coding standards counterpart must remain available');
    assert(command(['search', privacyEngineeringId]).stdout.includes(privacyEngineeringId));
    assert(command(['search', 'privacy by design']).stdout.includes(privacyEngineeringId));
    assert(command(['validate', privacyEngineeringId]).stdout.includes('Character count matches declaration'));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(module.path, asset), 'utf8').trim();
      const shown = command(['show', privacyEngineeringId, asset, '--format', 'text']);
      assert(shown.stdout.includes(content.slice(0, 80)), `Installed CLI could not show privacy asset ${asset}`);
    }
  });
  const jestId = 'coding-standards/jest';
  for (const query of ['JEST', 'jEsT-StAnDaRdS', jestId, 'Jest Testing Standards', 'fake-timers']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(jestId)));
  }
  check('installed Jest metadata, every asset and exact counts survive packaging', () => {
    const module = discoverModules().find(candidate => candidate.fullName === jestId);
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'jest-standards');
    assert.strictEqual(manifest.language, undefined);
    for (const file of manifest.files) assert(fs.statSync(path.join(module.path, file)).isFile(), `Unshipped Jest asset: ${file}`);
    assert.strictEqual(calculateModuleCharacterCount(module.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert(command(['validate', jestId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', 'module', jestId, 'examples/typescript/quantity.spec.ts', '--format', 'text']).stdout.includes('rejects invalid quantity'));
  });
  for (const query of ['PowerShell', 'pOwErShElL', 'Pester', 'Pester testing', powershellId]) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(powershellId)));
  }
  check('installed PowerShell Pester metadata, complete inventory, and exact counts survive packaging', () => {
    const module = discoverModules().find(candidate => candidate.fullName === powershellId);
    assert(module, 'Packaged PowerShell standards module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = [];
    const collectFiles = directory => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) collectFiles(entryPath);
        else if (entry.isFile()) actualFiles.push(path.relative(module.path, entryPath).split(path.sep).join('/'));
      }
    };
    collectFiles(module.path);
    assert.strictEqual(manifest.name, 'powershell-standards');
    assert.strictEqual(manifest.version, '1.1.0');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.version, manifest.version);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.strictEqual(manifest.toolRequirements.powershell.Pester, '>=5.0.0');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(module.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(module.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles.sort(), 'PowerShell manifest inventory must include every packaged module file');
    assert(command(['validate', powershellId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', 'module', powershellId, 'rules/testing-guidelines.md', '--format', 'text']).stdout.includes('Pester 5 and 6 compatibility'));
    assert(command(['show', 'module', powershellId, 'examples/pester/Get-InventoryRecord.Tests.ps1', '--format', 'text']).stdout.includes('rejects an invalid identifier'));
  });
  for (const query of ['Swift', 'swift-standards', expected[7], 'swiftpm', 'sendable']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(expected[7])));
  }
  check('installed Swift metadata and every declared asset match the recursive count', () => {
    const swift = discoverModules().find(module => module.fullName === expected[7]);
    const manifest = JSON.parse(fs.readFileSync(path.join(swift.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(swift.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    for (const file of manifest.files) assert(fs.statSync(path.join(swift.path, file)).isFile(), `Unshipped Swift file: ${file}`);
    assert.strictEqual(calculateModuleCharacterCount(swift.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(metadata.name, 'swift-standards');
    command(['validate', expected[7]]);
    assert(command(['show', expected[7], 'examples/Inventory.swift', '--format', 'text']).stdout.includes('actor Inventory'));
  });
  for (const query of ['Rust', 'rUsT-StAnDaRdS', rustId, 'ownership', 'unsafe-rust', 'msrv']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(rustId)));
  }
  check('installed Rust metadata, source inspection, and every declared asset match exact counts', () => {
    const rust = discoverModules().find(module => module.fullName === rustId);
    const manifest = JSON.parse(fs.readFileSync(path.join(rust.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(rust.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'rust-standards');
    assert.strictEqual(manifest.language, 'rust');
    assert.strictEqual(metadata.name, 'rust-standards');
    assert.strictEqual(metadata.language, 'rust');
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(rust.path), manifest.augment.characterCount);
    for (const file of manifest.files) assert(fs.statSync(path.join(rust.path, file)).isFile(), `Unshipped Rust file: ${file}`);
    assert(command(['validate', rustId]).stdout.includes('Character count matches declaration'));
    const shown = command(['show', rustId, 'examples/src/lib.rs', '--format', 'text']).stdout;
    assert(shown.includes('Language: Rust'));
    assert(shown.includes('pub fn receive'));
  });
  for (const query of ['AWS', 'aWs-StAnDaRdS', awsId, 'Amazon Web Services', 'IAM', 'well-architected']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(awsId)));
  }
  check('installed AWS metadata, static assets, and exact recursive count survive packaging', () => {
    const aws = discoverModules().find(module => module.fullName === awsId);
    assert(aws, 'Packaged AWS module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(aws.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(aws.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'aws-standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(metadata.name, 'aws-standards');
    assert.strictEqual(metadata.language, undefined);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(aws.path), manifest.augment.characterCount);
    for (const file of manifest.files) assert(fs.statSync(path.join(aws.path, file)).isFile(), `Unshipped AWS file: ${file}`);
    const assets = getGuiModuleAssets(aws);
    for (const asset of ['README.md', 'rules/01-account-boundaries-and-identity.md', 'rules/06-operations-cost-and-validation.md',
      'examples/iam/scoped-s3-read.json', 'examples/cloudformation/s3-ingest-bucket.yaml']) {
      assert(assets.includes(asset), `Missing packaged AWS GUI asset ${asset}`);
    }
    assert(command(['validate', awsId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', awsId, 'examples/iam/scoped-s3-read.json', '--format', 'text']).stdout.includes('s3:GetObject'));
    assert(command(['show', awsId, 'examples/cloudformation/s3-ingest-bucket.yaml', '--format', 'text']).stdout.includes('BlockPublicAcls'));
  });
  check('installed Azure metadata, static assets, and exact recursive count survive packaging', () => {
    const azure = discoverModules().find(module => module.fullName === azureId);
    assert(azure, 'Packaged Azure module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(azure.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(azure.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'azure-standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.augment.language, undefined);
    assert.strictEqual(metadata.name, 'azure-standards');
    assert.strictEqual(metadata.language, undefined);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(azure.path), manifest.augment.characterCount);
    for (const file of manifest.files) assert(fs.statSync(path.join(azure.path, file)).isFile(), `Unshipped Azure file: ${file}`);
    const assets = getGuiModuleAssets(azure);
    for (const asset of ['README.md', 'rules/01-identity-and-authorization.md', 'rules/06-observability-cost-and-verification.md',
      'examples/authorization/workload-blob-reader.role.json', 'examples/arm/secure-storage-account.json']) {
      assert(assets.includes(asset), `Missing packaged Azure GUI asset ${asset}`);
    }
    assert(command(['validate', azureId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', azureId, 'README.md', '--format', 'text']).stdout.includes('# Azure Coding Standards'));
    assert(command(['show', azureId, 'rules/02-managed-identities-and-sdk-reliability.md', '--format', 'text']).stdout.includes('managed identity'));
    assert(command(['show', azureId, 'examples/authorization/workload-blob-reader.role.json', '--format', 'text']).stdout.includes('DataActions'));
    assert(command(['show', azureId, 'examples/arm/secure-storage-account.json', '--format', 'text']).stdout.includes('allowSharedKeyAccess'));
  });
  for (const query of ['Google Cloud', 'google cloud services', 'GCP', 'GCS', 'gOoGlE-cLoUd-StAnDaRdS', 'coding-standards/google-cloud']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(googleCloudId)));
  }
  check('installed Google Cloud metadata, static assets, and exact recursive count survive packaging', () => {
    const googleCloud = discoverModules().find(module => module.fullName === googleCloudId);
    assert(googleCloud, 'Packaged Google Cloud module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(googleCloud.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(googleCloud.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'google-cloud-standards');
    assert.strictEqual(manifest.displayName, 'Google Cloud Coding Standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.augment.language, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.language, undefined);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(googleCloud.path), manifest.augment.characterCount);
    for (const file of manifest.files) assert(fs.statSync(path.join(googleCloud.path, file)).isFile(), `Unshipped Google Cloud file: ${file}`);
    const assets = getGuiModuleAssets(googleCloud);
    const declaredBrowseAssets = manifest.files.filter(file => file === 'README.md'
      || /^(rules|examples|templates|schemas|scripts)\//.test(file)
      || file === 'runtime/contracts.d.ts').sort();
    assert.deepStrictEqual(assets, declaredBrowseAssets, 'Packaged Google Cloud GUI assets differ from its full manifest inventory');
    for (const asset of ['README.md', 'rules/01-resource-hierarchy-and-iam.md', 'rules/06-operations-observability-and-cost.md',
      'examples/README.md', 'examples/iam/project-log-writer.tf', 'examples/storage/private-object-ingest.tf']) {
      assert(assets.includes(asset), `Missing packaged Google Cloud GUI asset ${asset}`);
    }
    assert(command(['validate', googleCloudId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', googleCloudId, 'README.md', '--format', 'text']).stdout.includes('# Google Cloud Coding Standards'));
    assert(command(['show', googleCloudId, 'rules/02-authentication-and-api-reliability.md', '--format', 'text']).stdout.includes('Application Default Credentials'));
    assert(command(['show', googleCloudId, 'examples/iam/project-log-writer.tf', '--format', 'text']).stdout.includes('roles/logging.logWriter'));
    assert(command(['show', googleCloudId, 'examples/storage/private-object-ingest.tf', '--format', 'text']).stdout.includes('public_access_prevention'));
  });
  for (const query of ['Terraform', 'HashiCorp Terraform', 'HCL', 'terraform-standards', 'coding-standards/terraform']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(terraformId)));
  }
  check('installed Terraform metadata, static assets, and exact recursive count survive packaging', () => {
    const terraform = discoverModules().find(module => module.fullName === terraformId);
    assert(terraform, 'Packaged Terraform module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(terraform.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(terraform.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'terraform-standards');
    assert.strictEqual(manifest.displayName, 'Terraform Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.augment.language, undefined);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.type, manifest.type);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(terraform.path), manifest.augment.characterCount);
    const packagedFiles = listModuleFiles(terraform.path).sort();
    assert.deepStrictEqual(manifest.files.slice().sort(), packagedFiles, 'Packaged Terraform manifest inventory is incomplete');
    for (const file of manifest.files) assert(fs.statSync(path.join(terraform.path, file)).isFile(), `Unshipped Terraform file: ${file}`);
    const assets = getGuiModuleAssets(terraform);
    const declaredBrowseAssets = manifest.files.filter(file => file === 'README.md'
      || /^(rules|examples|templates|schemas|scripts)\//.test(file)
      || file === 'runtime/contracts.d.ts').sort();
    assert.deepStrictEqual(assets, declaredBrowseAssets, 'Packaged Terraform GUI assets differ from its full manifest inventory');
    for (const asset of ['README.md', 'rules/01-hcl-and-module-organization.md',
      'rules/06-validation-testing-and-operations.md', 'examples/README.md',
      'examples/module-interface/main.tf', 'examples/module-interface/example.tfvars']) {
      assert(assets.includes(asset), `Missing packaged Terraform GUI asset ${asset}`);
    }
    assert(command(['validate', terraformId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', terraformId, 'README.md', '--format', 'text']).stdout.includes('# Terraform Coding Standards'));
    assert(command(['show', terraformId, 'rules/04-state-secrets-and-environments.md', '--format', 'text']).stdout.includes('Assign state ownership'));
    assert(command(['show', terraformId, 'examples/module-interface/main.tf', '--format', 'text']).stdout.includes('required_version'));
  });
  for (const query of [
    'ai-development', 'AI Development', 'RAG', 'retrieval-augmented-generation',
    'HuggingFace', 'hugging face', 'Transformers', 'embeddings', 'vector-store', 'LLM',
  ]) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(aiDevelopmentId)));
  }
  check('installed AI Development metadata, static assets, and exact recursive count survive packaging', () => {
    const aiDevelopment = discoverModules().find(module => module.fullName === aiDevelopmentId);
    assert(aiDevelopment, 'Packaged AI Development module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(aiDevelopment.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(aiDevelopment.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'ai-development');
    assert.strictEqual(manifest.displayName, 'AI Development');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.augment.language, undefined);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(aiDevelopment.path), manifest.augment.characterCount);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    for (const file of manifest.files) assert(fs.statSync(path.join(aiDevelopment.path, file)).isFile(), `Unshipped AI Development file: ${file}`);
    const assets = getGuiModuleAssets(aiDevelopment);
    const declaredBrowseAssets = manifest.files.filter(file => file === 'README.md'
      || /^(rules|examples|templates|schemas|scripts)\//.test(file)
      || file === 'runtime/contracts.d.ts').sort();
    assert.deepStrictEqual(assets, declaredBrowseAssets, 'Packaged AI Development GUI assets differ from its full manifest inventory');
    for (const asset of [
      'README.md', 'rules/01-data-loading-and-chunking.md',
      'rules/08-project-organization-testing-and-observability.md', 'examples/README.md',
      'examples/rag-reference/rag_reference.py', 'examples/rag-reference/test_rag_reference.py',
      'examples/rag-reference/data/evaluation.jsonl',
    ]) assert(assets.includes(asset), `Missing packaged AI Development GUI asset ${asset}`);
    assert(command(['validate', aiDevelopmentId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', aiDevelopmentId, 'README.md', '--format', 'text']).stdout.includes('# AI Development'));
    const readme = fs.readFileSync(path.join(aiDevelopment.path, 'README.md'), 'utf8');
    for (const framework of ['LangChain', 'LlamaIndex', 'Haystack', 'Semantic Kernel']) {
      assert(readme.includes(framework), `Missing optional framework context ${framework}`);
    }
    assert(readme.includes('LangChain, LlamaIndex, Haystack, and Semantic Kernel are optional'));
    assert(command(['show', aiDevelopmentId, 'rules/04-huggingface-ecosystem.md', '--format', 'text']).stdout.includes('trust_remote_code'));
    assert(command(['show', aiDevelopmentId, 'examples/rag-reference/rag_reference.py', '--format', 'text']).stdout.includes('class ToyHashEmbedder'));
  });
  check('installed Cordova metadata, every GUI asset, aliases, validation, and examples survive packaging', () => {
    const cordova = discoverModules().find(module => module.fullName === cordovaId);
    assert(cordova, 'Packaged Cordova module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(cordova.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(cordova.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'cordova-standards');
    assert.strictEqual(manifest.displayName, 'Apache Cordova Coding Standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.augment.language, undefined);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.language, undefined);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(cordova.path), manifest.augment.characterCount);
    for (const file of manifest.files) assert(fs.statSync(path.join(cordova.path, file)).isFile(), `Unshipped Cordova file: ${file}`);
    const assets = getGuiModuleAssets(cordova);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples|templates|schemas|scripts)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets, 'Packaged Cordova GUI assets differ from its full manifest inventory');
    for (const asset of ['README.md', 'rules/01-project-structure-and-cli.md', 'rules/05-webview-content-security.md',
      'rules/07-release-and-signing.md', 'examples/README.md', 'examples/www/js/lifecycle-state.js',
      'examples/decision/platform-validation-matrix.md']) assert(assets.includes(asset), `Missing packaged Cordova GUI asset ${asset}`);
    assert(command(['validate', cordovaId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', cordovaId, 'README.md', '--format', 'text']).stdout.includes('# Apache Cordova Coding Standards'));
    assert(command(['show', cordovaId, 'rules/05-webview-content-security.md', '--format', 'text']).stdout.includes('plugin-enabled WebView'));
    assert(command(['show', cordovaId, 'examples/www/js/lifecycle-state.js', '--format', 'text']).stdout.includes('deviceready'));
  });
  check('packaged optional guidance, contracts and runtime assets are available', () => {
    const modules = discoverModules();
    for (const [id, assets] of [
      [expected[3], ['schemas/contracts.schema.json', 'templates/agent.json', 'examples/loop.cjs', 'examples/graphs.cjs', 'scripts/validate.cjs']],
      [expected[2], ['schemas/config.schema.json', 'runtime/contracts.d.ts', 'examples/config.json']],
      [expected[5], ['rules/ownership-and-lifetime.md', 'examples/CMakeLists.txt', 'examples/ownership.cpp', 'examples/quantity.hpp']],
      [expected[6], ['rules/async-and-concurrency.md', 'examples/CSharpExamples.csproj', 'examples/NuGet.Config', 'examples/Program.cs', 'examples/Verification.cs']],
      [pythonMlAiId, ['rules/03-data-preparation-and-splitting.md', 'examples/README.md', 'examples/tabular_pipeline.py', 'examples/llm_boundary.py']],
      [angularId, ['README.md', 'rules/04-state-signals-and-rxjs.md', 'examples/README.md', 'examples/search/catalog-api.service.ts', 'examples/search/catalog-search.component.html']],
      [vueId, ['README.md', 'rules/02-component-contracts.md', 'examples/README.md', 'examples/SelectableList.vue', 'examples/use-search.ts', 'examples/AccessibleSearchForm.vue']],
      [nextjsId, ['README.md', 'rules/03-rendering-data-and-caching.md', 'rules/05-security-and-trust-boundaries.md', 'examples/README.md', 'examples/server-page.tsx', 'examples/bounded-filter.tsx', 'examples/validated-route.ts', 'examples/loading.tsx', 'examples/error.tsx']],
      [rubyId, ['README.md', 'rules/08-security-and-process-boundaries.md', 'examples/README.md', 'examples/catalog.rb', 'examples/safe_line_count.rb']]
    ]) {
      const module = modules.find(m => m.fullName === id);
      for (const asset of assets) assert(getGuiModuleAssets(module).includes(asset), `Missing packaged guidance ${id}/${asset}`);
    }
    for (const asset of ['runtime/cli.cjs', 'runtime/runner.cjs', 'installation/package-lock.json']) {
      assert(fs.existsSync(path.join(packageRoot, 'augment-extensions', expected[2], asset)), `Missing optional runtime asset ${asset}`);
    }
    command(['validate', expected[4]]);
    command(['validate', expected[5]]);
    const cpp = modules.find(m => m.fullName === expected[5]);
    const manifest = JSON.parse(fs.readFileSync(path.join(cpp.path, 'module.json'), 'utf8'));
    for (const file of manifest.files) assert(fs.statSync(path.join(cpp.path, file)).isFile(), `Unshipped C++ file: ${file}`);
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(calculateModuleCharacterCount(cpp.path), manifest.augment.characterCount);
    assert(command(['show', expected[5], 'rules/ownership-and-lifetime.md', '--format', 'text']).stdout.includes('Make each resource'));
    command(['validate', expected[6]]);
    const csharp = modules.find(m => m.fullName === expected[6]);
    const csharpManifest = JSON.parse(fs.readFileSync(path.join(csharp.path, 'module.json'), 'utf8'));
    for (const file of csharpManifest.files) assert(fs.statSync(path.join(csharp.path, file)).isFile(), `Unshipped C# file: ${file}`);
    assert.strictEqual(calculateModuleCharacterCount(csharp.path), csharpManifest.augment.characterCount);
    assert(command(['show', expected[6], 'rules/async-and-concurrency.md', '--format', 'text']).stdout.includes('# Async, cancellation and concurrency'));
    command(['validate', sqlId]);
    const sql = modules.find(m => m.fullName === sqlId);
    assert(sql, 'Packaged SQL standards module was not discoverable');
    const sqlManifest = JSON.parse(fs.readFileSync(path.join(sql.path, 'module.json'), 'utf8'));
    for (const file of sqlManifest.files) assert(fs.statSync(path.join(sql.path, file)).isFile(), `Unshipped SQL file: ${file}`);
    assert.strictEqual(calculateModuleCharacterCount(sql.path), sqlManifest.augment.characterCount);
    assert(command(['show', sqlId, 'rules/security.md', '--format', 'text']).stdout.includes('Bind values'));
    assert(command(['show', sqlId, 'examples/parameterized-queries.sql', '--format', 'text']).stdout.includes('sp_executesql'));
    const pythonMlAi = modules.find(module => module.fullName === pythonMlAiId);
    assert(pythonMlAi, 'Packaged Python ML/AI standards module was not discoverable');
    const pythonMlAiManifest = JSON.parse(fs.readFileSync(path.join(pythonMlAi.path, 'module.json'), 'utf8'));
    const pythonMlAiMetadata = JSON.parse(fs.readFileSync(path.join(pythonMlAi.path, 'metadata.json'), 'utf8'));
    for (const file of pythonMlAiManifest.files) {
      assert(fs.statSync(path.join(pythonMlAi.path, file)).isFile(), `Unshipped Python ML/AI file: ${file}`);
    }
    assert.strictEqual(calculateModuleCharacterCount(pythonMlAi.path), pythonMlAiManifest.augment.characterCount);
    assert.strictEqual(pythonMlAiMetadata.characterCount, pythonMlAiManifest.augment.characterCount);
    assert.strictEqual(pythonMlAiMetadata.name, pythonMlAiManifest.name);
    assert.strictEqual(pythonMlAiManifest.name, 'python-ml-ai-standards');
    assert.notStrictEqual(pythonMlAiId, pythonId);
    assert(command(['validate', pythonMlAiId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', pythonMlAiId, 'examples/llm_boundary.py', '--format', 'text']).stdout.includes('class FakeCompletionClient'));
    const angular = modules.find(module => module.fullName === angularId);
    assert(angular, 'Packaged Angular coding standards module was not discoverable');
    const angularManifest = JSON.parse(fs.readFileSync(path.join(angular.path, 'module.json'), 'utf8'));
    const angularMetadata = JSON.parse(fs.readFileSync(path.join(angular.path, 'metadata.json'), 'utf8'));
    for (const file of angularManifest.files) {
      assert(fs.statSync(path.join(angular.path, file)).isFile(), `Unshipped Angular file: ${file}`);
    }
    assert.strictEqual(angularManifest.framework, 'angular');
    assert.strictEqual(angularManifest.language, undefined);
    assert.strictEqual(angularMetadata.framework, 'angular');
    assert.deepStrictEqual(angularManifest.files.slice().sort(), listModuleFiles(angular.path).sort());
    assert.strictEqual(calculateModuleCharacterCount(angular.path), angularManifest.augment.characterCount);
    assert.strictEqual(angularMetadata.characterCount, angularManifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(angular.path, 'VERSION'), 'utf8').trim(), angularManifest.version);
    for (const query of ['Angular', 'angular-standards', 'angular-framework', 'angular-21', 'rxjs']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${angularId}`), `Packaged search missed Angular for ${query}`);
      assert(!result.includes('Module: coding-standards/typescript'), `Angular search ${query} matched TypeScript unexpectedly`);
      assert(!result.includes('Module: coding-standards/react'), `Angular search ${query} matched React unexpectedly`);
    }
    assert(command(['validate', angularId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', angularId, 'README.md', '--format', 'text']).stdout.includes('# Angular Coding Standards'));
    assert(command(['show', angularId, 'rules/07-security-and-dom-boundaries.md', '--format', 'text']).stdout.includes('bypassSecurityTrustHtml'));
    assert(command(['show', angularId, 'examples/search/catalog-search.component.html', '--format', 'text']).stdout.includes('role="status"'));
  });
  check('installed Vue identity, compatibility, exact assets, aliases, and CLI validation survive packaging', () => {
    const vue = discoverModules().find(module => module.fullName === vueId);
    assert(vue, 'Packaged Vue coding standards module was not discoverable');
    const vueManifest = JSON.parse(fs.readFileSync(path.join(vue.path, 'module.json'), 'utf8'));
    const vueMetadata = JSON.parse(fs.readFileSync(path.join(vue.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(vueManifest.name, 'vue-standards');
    assert.strictEqual(vueManifest.displayName, 'Vue Coding Standards');
    assert.strictEqual(vueManifest.framework, 'vue');
    assert.strictEqual(vueManifest.language, undefined);
    assert.strictEqual(vueManifest.type, 'coding-standards');
    assert.deepStrictEqual(vueManifest.dependencies, []);
    assert.deepStrictEqual(vueManifest.compatibility, vueMetadata.compatibility);
    assert.strictEqual(vueMetadata.name, vueManifest.name);
    assert.strictEqual(vueMetadata.displayName, vueManifest.displayName);
    assert.strictEqual(vueMetadata.description, vueManifest.description);
    assert.strictEqual(vueMetadata.version, vueManifest.version);
    assert.strictEqual(vueMetadata.type, vueManifest.type);
    assert.strictEqual(vueMetadata.framework, 'vue');
    assert.deepStrictEqual(vueMetadata.tags, vueManifest.tags);
    assert.deepStrictEqual(vueMetadata.dependencies, vueManifest.dependencies);
    assert.deepStrictEqual(vueManifest.files.slice().sort(), listModuleFiles(vue.path).sort());
    assert.deepStrictEqual(vueMetadata.files.rules.map(file => 'rules/' + file).sort(),
      vueManifest.files.filter(file => file.startsWith('rules/')).sort());
    assert.deepStrictEqual(vueMetadata.files.examples.map(file => 'examples/' + file).sort(),
      vueManifest.files.filter(file => file.startsWith('examples/')).sort());
    assert.deepStrictEqual([
      ...vueMetadata.files.rules.map(file => 'rules/' + file),
      ...vueMetadata.files.examples.map(file => 'examples/' + file),
      ...vueMetadata.files.documentation, ...vueMetadata.files.metadata
    ].sort(), vueManifest.files.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(vue.path), vueManifest.augment.characterCount);
    assert.strictEqual(vueMetadata.characterCount, vueManifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(vue.path, 'VERSION'), 'utf8').trim(), vueManifest.version);
    for (const file of vueManifest.files) assert(fs.statSync(path.join(vue.path, file)).isFile(), `Unshipped Vue file: ${file}`);
    const assets = getGuiModuleAssets(vue);
    const declaredAssets = vueManifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    for (const asset of ['README.md', 'rules/02-component-contracts.md', 'rules/06-security-boundaries.md',
      'examples/README.md', 'examples/SelectableList.vue', 'examples/use-search.ts', 'examples/AccessibleSearchForm.vue']) {
      assert(assets.includes(asset), `Missing packaged Vue GUI asset ${asset}`);
    }
    assert(command(['validate', vueId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', vueId, 'README.md', '--format', 'text']).stdout.includes('# Vue Coding Standards'));
    assert(command(['show', vueId, 'rules/06-security-boundaries.md', '--format', 'text']).stdout.includes('v-html'));
    assert(command(['show', vueId, 'examples/AccessibleSearchForm.vue', '--format', 'text']).stdout.includes('role="status"'));
    for (const query of ['Vue', 'vue.js', 'vuejs', 'vue-standards', 'vue-framework', 'vue-3', 'vue 3', 'vue-sfc', 'vue sfc', 'vue-composition-api']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${vueId}`), `Packaged Vue search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${vueId}`).length - 1, 1, `Vue search returned duplicates for ${query}`);
      assert(!result.includes('Module: coding-standards/typescript'), `Vue search ${query} matched TypeScript unexpectedly`);
      assert(!result.includes('Module: coding-standards/react'), `Vue search ${query} matched React unexpectedly`);
    }
    for (const query of ['JavaScript', 'TypeScript', 'React', 'Angular']) {
      assert(!command(['search', query]).stdout.includes(`Module: ${vueId}`), `Vue appeared in unrelated search ${query}`);
    }
  });
  check('installed GraphQL metadata, complete inventory, static assets, exact count, aliases, and CLI validation survive packaging', () => {
    const graphql = discoverModules().find(module => module.fullName === graphqlId);
    assert(graphql, 'Packaged GraphQL standards module is missing');
    const manifest = JSON.parse(fs.readFileSync(path.join(graphql.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(graphql.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'graphql-standards');
    assert.strictEqual(manifest.displayName, 'GraphQL Coding Standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.augment.language, undefined);
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.installation.dependencies, []);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(graphql.path), manifest.augment.characterCount);
    assert.deepStrictEqual(listModuleFiles(graphql.path).sort(), manifest.files.slice().sort());
    for (const file of manifest.files) assert(fs.statSync(path.join(graphql.path, file)).isFile(), `Unshipped GraphQL file: ${file}`);
    const assets = getGuiModuleAssets(graphql);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets, 'Packaged GraphQL GUI assets differ from its declared static assets');
    for (const asset of ['README.md', 'rules/01-schema-and-type-system.md', 'rules/04-resolvers-context-and-data-access.md',
      'rules/09-testing-and-observability.md', 'examples/README.md', 'examples/operations.graphql',
      'examples/resolver-boundaries.ts', 'examples/schema.graphql', 'examples/testing-matrix.md']) {
      assert(assets.includes(asset), `Missing packaged GraphQL GUI asset ${asset}`);
    }
    assert(command(['validate', graphqlId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', graphqlId, 'README.md', '--format', 'text']).stdout.includes('# GraphQL Coding Standards'));
    assert(command(['show', graphqlId, 'rules/05-errors-and-null-propagation.md', '--format', 'text']).stdout.includes('request errors and execution errors'));
    assert(command(['show', graphqlId, 'examples/schema.graphql', '--format', 'text']).stdout.includes('scalar DateTime'));
  });
  check('installed Node.js identity, runtime policy, exact assets, aliases, and CLI validation survive packaging', () => {
    const matches = discoverModules().filter(module => module.fullName === nodejsId);
    assert.strictEqual(matches.length, 1, 'Packaged Node.js module must be discovered exactly once');
    const nodejs = matches[0];
    const nodeManifest = JSON.parse(fs.readFileSync(path.join(nodejs.path, 'module.json'), 'utf8'));
    const nodeMetadata = JSON.parse(fs.readFileSync(path.join(nodejs.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(nodeManifest.name, 'nodejs-standards');
    assert.strictEqual(nodeManifest.displayName, 'Node.js Coding Standards');
    assert.strictEqual(nodeManifest.runtime, 'nodejs');
    assert.strictEqual(nodeManifest.type, 'coding-standards');
    assert.deepStrictEqual(nodeManifest.dependencies, []);
    assert.deepStrictEqual(nodeManifest.compatibility, nodeMetadata.compatibility);
    assert.strictEqual(nodeMetadata.name, nodeManifest.name);
    assert.strictEqual(nodeMetadata.displayName, nodeManifest.displayName);
    assert.strictEqual(nodeMetadata.description, nodeManifest.description);
    assert.strictEqual(nodeMetadata.version, nodeManifest.version);
    assert.strictEqual(nodeMetadata.type, nodeManifest.type);
    assert.strictEqual(nodeMetadata.runtime, 'nodejs');
    assert.deepStrictEqual(nodeMetadata.tags, nodeManifest.tags);
    assert.deepStrictEqual(nodeMetadata.dependencies, nodeManifest.dependencies);
    assert.deepStrictEqual(nodeManifest.files.slice().sort(), listModuleFiles(nodejs.path).sort());
    assert.deepStrictEqual(nodeMetadata.files.rules.map(file => 'rules/' + file).sort(),
      nodeManifest.files.filter(file => file.startsWith('rules/')).sort());
    assert.deepStrictEqual(nodeMetadata.files.examples.map(file => 'examples/' + file).sort(),
      nodeManifest.files.filter(file => file.startsWith('examples/')).sort());
    assert.deepStrictEqual([
      ...nodeMetadata.files.rules.map(file => 'rules/' + file),
      ...nodeMetadata.files.examples.map(file => 'examples/' + file),
      ...nodeMetadata.files.documentation, ...nodeMetadata.files.metadata
    ].sort(), nodeManifest.files.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(nodejs.path), nodeManifest.augment.characterCount);
    assert.strictEqual(nodeMetadata.characterCount, nodeManifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(nodejs.path, 'VERSION'), 'utf8').trim(), nodeManifest.version);
    for (const file of nodeManifest.files) assert(fs.statSync(path.join(nodejs.path, file)).isFile(), `Unshipped Node.js file: ${file}`);
    const assets = getGuiModuleAssets(nodejs);
    const declaredAssets = nodeManifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    for (const asset of ['README.md', 'rules/02-modules-and-package-interfaces.md',
      'rules/05-filesystem-streams-and-process-boundaries.md', 'examples/README.md',
      'examples/modules/package.json', 'examples/safe-child-process.cjs']) {
      assert(assets.includes(asset), `Missing packaged Node.js GUI asset ${asset}`);
    }
    assert(command(['validate', nodejsId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', nodejsId, 'README.md', '--format', 'text']).stdout.includes('# Node.js Coding Standards'));
    assert(command(['show', nodejsId, 'rules/05-filesystem-streams-and-process-boundaries.md', '--format', 'text']).stdout.includes('shell interpretation'));
    assert(command(['show', nodejsId, 'examples/safe-child-process.cjs', '--format', 'text']).stdout.includes('shell: false'));
    for (const query of ['', 'nodej', 'nodejs', 'node-js', 'nodejs-standards', 'node-runtime', 'nodejs-runtime', 'server-side-js']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${nodejsId}`), `Packaged Node.js search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${nodejsId}`).length - 1, 1, `Node.js search returned duplicates for ${query}`);
      for (const unrelated of ['coding-standards/js', 'coding-standards/typescript', 'coding-standards/jest']) {
        if (query === '') {
          assert(result.includes(`Module: ${unrelated}`), `Empty search should retain full-catalog behavior for ${unrelated}`);
        } else {
          assert(!result.includes(`Module: ${unrelated}`), `Node.js search ${query} matched ${unrelated} unexpectedly`);
        }
      }
    }
    for (const query of ['Node.js', 'CommonJS', 'ecmascript-modules']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${nodejsId}`), `Packaged Node.js search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${nodejsId}`).length - 1, 1, `Node.js search returned duplicates for ${query}`);
    }
    for (const query of ['TypeScript', 'Jest', 'Next.js']) {
      assert(!command(['search', query]).stdout.includes(`Module: ${nodejsId}`), `Node.js appeared in unrelated search ${query}`);
    }
  });
  check('installed Next.js identity, compatibility, exact assets, aliases, and CLI validation survive packaging', () => {
    const nextjsModules = discoverModules().filter(module => module.fullName === nextjsId);
    assert.strictEqual(nextjsModules.length, 1, 'Packaged Next.js ID must be discovered exactly once');
    const nextjs = nextjsModules[0];
    const nextjsManifest = JSON.parse(fs.readFileSync(path.join(nextjs.path, 'module.json'), 'utf8'));
    const nextjsMetadata = JSON.parse(fs.readFileSync(path.join(nextjs.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(nextjsManifest.name, 'nextjs-standards');
    assert.strictEqual(nextjsManifest.displayName, 'Next.js Coding Standards');
    assert.strictEqual(nextjsManifest.framework, 'nextjs');
    assert.strictEqual(nextjsManifest.language, undefined);
    assert.strictEqual(nextjsManifest.type, 'coding-standards');
    assert.deepStrictEqual(nextjsManifest.dependencies, []);
    assert.deepStrictEqual(nextjsManifest.compatibility, nextjsMetadata.compatibility);
    assert.strictEqual(nextjsMetadata.name, nextjsManifest.name);
    assert.strictEqual(nextjsMetadata.displayName, nextjsManifest.displayName);
    assert.strictEqual(nextjsMetadata.description, nextjsManifest.description);
    assert.strictEqual(nextjsMetadata.version, nextjsManifest.version);
    assert.strictEqual(nextjsMetadata.type, nextjsManifest.type);
    assert.strictEqual(nextjsMetadata.framework, 'nextjs');
    assert.deepStrictEqual(nextjsMetadata.tags, nextjsManifest.tags);
    assert.deepStrictEqual(nextjsMetadata.dependencies, nextjsManifest.dependencies);
    assert.deepStrictEqual(nextjsManifest.files.slice().sort(), listModuleFiles(nextjs.path).sort());
    assert.deepStrictEqual(nextjsMetadata.files.rules.map(file => 'rules/' + file).sort(),
      nextjsManifest.files.filter(file => file.startsWith('rules/')).sort());
    assert.deepStrictEqual(nextjsMetadata.files.examples.map(file => 'examples/' + file).sort(),
      nextjsManifest.files.filter(file => file.startsWith('examples/')).sort());
    assert.deepStrictEqual([
      ...nextjsMetadata.files.rules.map(file => 'rules/' + file),
      ...nextjsMetadata.files.examples.map(file => 'examples/' + file),
      ...nextjsMetadata.files.documentation, ...nextjsMetadata.files.metadata
    ].sort(), nextjsManifest.files.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(nextjs.path), nextjsManifest.augment.characterCount);
    assert.strictEqual(nextjsMetadata.characterCount, nextjsManifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(nextjs.path, 'VERSION'), 'utf8').trim(), nextjsManifest.version);
    for (const file of nextjsManifest.files) assert(fs.statSync(path.join(nextjs.path, file)).isFile(), `Unshipped Next.js file: ${file}`);
    const assets = getGuiModuleAssets(nextjs);
    const declaredAssets = nextjsManifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    for (const asset of ['README.md', 'rules/03-rendering-data-and-caching.md', 'rules/04-routes-actions-and-errors.md',
      'rules/05-security-and-trust-boundaries.md', 'examples/README.md', 'examples/server-page.tsx',
      'examples/bounded-filter.tsx', 'examples/validated-route.ts', 'examples/loading.tsx', 'examples/error.tsx']) {
      assert(assets.includes(asset), `Missing packaged Next.js GUI asset ${asset}`);
    }
    assert(command(['validate', nextjsId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', nextjsId, 'README.md', '--format', 'text']).stdout.includes('# Next.js Coding Standards'));
    assert(command(['show', nextjsId, 'rules/04-routes-actions-and-errors.md', '--format', 'text']).stdout.includes('request boundary'));
    assert(command(['show', nextjsId, 'examples/validated-route.ts', '--format', 'text']).stdout.includes('export function GET'));
    for (const query of ['Next.js', 'NEXT.JS', 'NextJS', 'nextjs', 'next-js', 'nextjs-standards', 'app-router', 'pages-router', nextjsId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${nextjsId}`), `Packaged Next.js search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${nextjsId}`).length - 1, 1, `Next.js search returned duplicates for ${query}`);
      for (const unrelated of ['coding-standards/react', 'coding-standards/typescript', angularId]) {
        assert(!result.includes(`Module: ${unrelated}`), `Next.js search ${query} matched ${unrelated} unexpectedly`);
      }
    }
    for (const query of ['React', 'TypeScript', 'JavaScript', 'Angular']) {
      assert(!command(['search', query]).stdout.includes(`Module: ${nextjsId}`), `Next.js appeared in unrelated search ${query}`);
    }
  });
  check('installed Ruby metadata, exact static assets, searches, and CLI validation survive packaging', () => {
    const rubyModules = discoverModules().filter(module => module.fullName === rubyId);
    assert.strictEqual(rubyModules.length, 1, 'Packaged Ruby ID must be discovered exactly once');
    const ruby = rubyModules[0];
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert(ruby, 'Packaged Ruby coding standards module was not discoverable');
    const rubyManifest = JSON.parse(fs.readFileSync(path.join(ruby.path, 'module.json'), 'utf8'));
    const rubyMetadata = JSON.parse(fs.readFileSync(path.join(ruby.path, 'metadata.json'), 'utf8'));
    assert.strictEqual(rubyManifest.name, 'ruby-standards');
    assert.strictEqual(rubyManifest.displayName, 'Ruby Coding Standards');
    assert.strictEqual(rubyManifest.language, 'ruby');
    assert.strictEqual(rubyManifest.framework, undefined);
    assert.strictEqual(rubyMetadata.name, rubyManifest.name);
    assert.strictEqual(rubyMetadata.language, 'ruby');
    assert.strictEqual(rubyMetadata.framework, undefined);
    assert.deepStrictEqual(rubyManifest.files.slice().sort(), listModuleFiles(ruby.path).sort());
    assert.strictEqual(calculateModuleCharacterCount(ruby.path), rubyManifest.augment.characterCount);
    assert.strictEqual(rubyMetadata.characterCount, rubyManifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(ruby.path, 'VERSION'), 'utf8').trim(), rubyManifest.version);
    for (const file of rubyManifest.files) assert(fs.statSync(path.join(ruby.path, file)).isFile(), 'Unshipped Ruby file: ' + file);
    const assets = getGuiModuleAssets(ruby);
    for (const asset of ['README.md', 'rules/05-gems-and-public-apis.md', 'rules/08-security-and-process-boundaries.md',
      'examples/README.md', 'examples/catalog.rb', 'examples/safe_line_count.rb', 'examples/safe_process.rb']) {
      assert(assets.includes(asset), 'Missing packaged Ruby GUI asset ' + asset);
    }
    assert(command(['validate', rubyId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', rubyId, 'README.md', '--format', 'text']).stdout.includes('# Ruby Coding Standards'));
    assert(command(['show', rubyId, 'rules/08-security-and-process-boundaries.md', '--format', 'text']).stdout.includes('Marshal.load'));
    assert(command(['show', rubyId, 'examples/safe_process.rb', '--format', 'text']).stdout.includes('Open3.capture3'));
    for (const query of ['Ruby', 'ruby-standards', 'ruby-4.0', 'cruby', 'bundler']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + rubyId), 'Packaged Ruby search missed ' + query);
      assert.strictEqual(result.split('Module: ' + rubyId).length - 1, 1, 'Ruby search returned duplicate modules for ' + query);
      assert(!result.includes('Module: ' + pythonId), 'Ruby search unexpectedly matched Python for ' + query);
      assert(!result.includes('Module: coding-standards/perl'), 'Ruby search unexpectedly matched Perl for ' + query);
    }
    assert(!command(['search', 'Rails']).stdout.includes('Module: ' + rubyId));
  });
  const designSystemGuiManifest = JSON.parse(fs.readFileSync(path.join(designSystem.path, 'module.json'), 'utf8'));
  const designSystemGuiProject = path.join(consumer, 'design-system GUI fixture');
  const designSystemGuiConfig = path.join(designSystemGuiProject, '.augment', 'extensions.json');
  const designSystemGuiHandwritten = path.join(designSystemGuiProject, '.augment', 'rules', 'handwritten.md');
  const designSystemGuiBefore = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'design-system GUI fixture' }
  };
  fs.mkdirSync(path.dirname(designSystemGuiHandwritten), { recursive: true });
  fs.writeFileSync(designSystemGuiConfig, JSON.stringify(designSystemGuiBefore));
  fs.writeFileSync(designSystemGuiHandwritten, '# Keep this file\n');
  const designSystemGuiAssets = getGuiModuleAssets(designSystem);
  let designSystemGuiSelectionCount = 0;
  const designSystemGuiLogStart = logs.length;
  const designSystemGuiOriginalDirectory = process.cwd();
  try {
    process.chdir(designSystemGuiProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [designSystemId] }, { confirm: false }, { action: 'exit' }
    ], questions => {
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        designSystemGuiSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === designSystemId));
        const state = JSON.parse(fs.readFileSync(designSystemGuiConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === designSystemId), false);
      }
    });
    await session([
      { action: 'search' }, { searchTerm: 'design system' }, { linkNow: false }, { viewDetails: true },
      { moduleId: designSystemId }, ...designSystemGuiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [designSystemId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === designSystemId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of designSystemGuiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted design-system asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        designSystemGuiSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === designSystemId));
        const state = JSON.parse(fs.readFileSync(designSystemGuiConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === designSystemId), designSystemGuiSelectionCount === 3);
      }
    });
  } finally {
    process.chdir(designSystemGuiOriginalDirectory);
  }
  check('installed design-system GUI searches, browses assets, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(designSystemGuiLogStart).join('\n');
    assert.strictEqual(designSystemGuiSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(designSystemGuiConfig, 'utf8')), designSystemGuiBefore);
    assert.strictEqual(fs.readFileSync(designSystemGuiHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + designSystemId));
    for (const asset of designSystemGuiManifest.guiAssets) {
      const content = fs.readFileSync(path.join(designSystem.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed design-system GUI did not display asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const designDebtGuiManifest = JSON.parse(fs.readFileSync(path.join(designDebt.path, 'module.json'), 'utf8'));
  const designDebtGuiProject = path.join(consumer, 'design-debt GUI fixture');
  const designDebtGuiConfig = path.join(designDebtGuiProject, '.augment', 'extensions.json');
  const designDebtGuiHandwritten = path.join(designDebtGuiProject, '.augment', 'rules', 'handwritten.md');
  const designDebtGuiBefore = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'design-debt GUI fixture' }
  };
  fs.mkdirSync(path.dirname(designDebtGuiHandwritten), { recursive: true });
  fs.writeFileSync(designDebtGuiConfig, JSON.stringify(designDebtGuiBefore));
  fs.writeFileSync(designDebtGuiHandwritten, '# Keep this file\n');
  const designDebtGuiAssets = getGuiModuleAssets(designDebt);
  let designDebtGuiSelectionCount = 0;
  const designDebtGuiLogStart = logs.length;
  const designDebtGuiOriginalDirectory = process.cwd();
  try {
    process.chdir(designDebtGuiProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [designDebtId] }, { confirm: false }, { action: 'exit' }
    ], questions => {
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        designDebtGuiSelectionCount += 1;
        assert.strictEqual(selectionQuestion.choices.filter(choice => choice.value === designDebtId).length, 1);
        const state = JSON.parse(fs.readFileSync(designDebtGuiConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === designDebtId), false);
      }
    });
    await session([
      { action: 'search' }, { searchTerm: 'design debt' }, { linkNow: false }, { viewDetails: true },
      { moduleId: designDebtId }, ...designDebtGuiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [designDebtId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === designDebtId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of designDebtGuiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted design-debt asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        designDebtGuiSelectionCount += 1;
        assert.strictEqual(selectionQuestion.choices.filter(choice => choice.value === designDebtId).length, 1);
        const state = JSON.parse(fs.readFileSync(designDebtGuiConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === designDebtId), designDebtGuiSelectionCount === 3);
      }
    });
  } finally {
    process.chdir(designDebtGuiOriginalDirectory);
  }
  check('installed design-debt GUI searches, browses assets, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(designDebtGuiLogStart).join('\n');
    assert.strictEqual(designDebtGuiSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(designDebtGuiConfig, 'utf8')), designDebtGuiBefore);
    assert.strictEqual(fs.readFileSync(designDebtGuiHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + designDebtId));
    for (const asset of designDebtGuiManifest.guiAssets) {
      const content = fs.readFileSync(path.join(designDebt.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed design-debt GUI did not display asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const componentDesignGuiManifest = JSON.parse(fs.readFileSync(path.join(componentDesign.path, 'module.json'), 'utf8'));
  const componentDesignGuiProject = path.join(consumer, 'component-design GUI fixture');
  const componentDesignGuiConfig = path.join(componentDesignGuiProject, '.augment', 'extensions.json');
  const componentDesignGuiHandwritten = path.join(componentDesignGuiProject, '.augment', 'rules', 'handwritten.md');
  const componentDesignGuiBefore = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'component-design GUI fixture' }
  };
  fs.mkdirSync(path.dirname(componentDesignGuiHandwritten), { recursive: true });
  fs.writeFileSync(componentDesignGuiConfig, JSON.stringify(componentDesignGuiBefore));
  fs.writeFileSync(componentDesignGuiHandwritten, '# Keep this file\n');
  const componentDesignGuiAssets = getGuiModuleAssets(componentDesign);
  let componentDesignGuiSelectionCount = 0;
  const componentDesignGuiLogStart = logs.length;
  const componentDesignGuiOriginalDirectory = process.cwd();
  try {
    process.chdir(componentDesignGuiProject);
    await session([
      { action: 'search' }, { searchTerm: 'component specification' }, { linkNow: false }, { viewDetails: true },
      { moduleId: componentDesignId }, ...componentDesignGuiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [componentDesignId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === componentDesignId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of componentDesignGuiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted component-design asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        componentDesignGuiSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === componentDesignId));
        const state = JSON.parse(fs.readFileSync(componentDesignGuiConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === componentDesignId), componentDesignGuiSelectionCount === 2);
      }
    });
  } finally {
    process.chdir(componentDesignGuiOriginalDirectory);
  }
  check('installed component-design GUI searches, browses assets, links, unlinks, and preserves user files', () => {
    const output = logs.slice(componentDesignGuiLogStart).join('\n');
    assert.strictEqual(componentDesignGuiSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(componentDesignGuiConfig, 'utf8')), componentDesignGuiBefore);
    assert.strictEqual(fs.readFileSync(componentDesignGuiHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + componentDesignId));
    for (const asset of componentDesignGuiManifest.guiAssets) {
      const content = fs.readFileSync(path.join(componentDesign.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed component-design GUI did not display asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const accessibilityDesignGuiManifest = JSON.parse(fs.readFileSync(path.join(accessibilityDesign.path, 'module.json'), 'utf8'));
  const accessibilityDesignGuiProject = path.join(consumer, 'accessibility design GUI fixture');
  const accessibilityDesignGuiConfig = path.join(accessibilityDesignGuiProject, '.augment', 'extensions.json');
  const accessibilityDesignGuiHandwritten = path.join(accessibilityDesignGuiProject, '.augment', 'rules', 'handwritten.md');
  const accessibilityDesignGuiBefore = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'accessibility design GUI fixture' }
  };
  fs.mkdirSync(path.dirname(accessibilityDesignGuiHandwritten), { recursive: true });
  fs.writeFileSync(accessibilityDesignGuiConfig, JSON.stringify(accessibilityDesignGuiBefore));
  fs.writeFileSync(accessibilityDesignGuiHandwritten, '# Keep this file\n');
  const accessibilityDesignGuiAssets = getGuiModuleAssets(accessibilityDesign);
  let accessibilityDesignGuiSelectionCount = 0;
  const accessibilityDesignGuiLogStart = logs.length;
  const accessibilityDesignGuiOriginalDirectory = process.cwd();
  try {
    process.chdir(accessibilityDesignGuiProject);
    await session([
      { action: 'search' }, { searchTerm: 'accessibility design' }, { linkNow: false }, { viewDetails: true },
      { moduleId: accessibilityDesignId }, ...accessibilityDesignGuiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [accessibilityDesignId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [accessibilityDesignId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === accessibilityDesignId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of accessibilityDesignGuiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted accessibility-design asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        accessibilityDesignGuiSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === accessibilityDesignId));
      }
    });
  } finally {
    process.chdir(accessibilityDesignGuiOriginalDirectory);
  }
  check('installed accessibility-design GUI searches, browses, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(accessibilityDesignGuiLogStart).join('\n');
    assert.strictEqual(accessibilityDesignGuiSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(accessibilityDesignGuiConfig, 'utf8')), accessibilityDesignGuiBefore);
    assert.strictEqual(fs.readFileSync(accessibilityDesignGuiHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('Cancelled.'), 'Installed accessibility-design GUI did not report the declined change');
    assert.strictEqual((output.match(/Module operations: 1 succeeded, 0 failed\./g) || []).length, 2,
      'Installed accessibility-design GUI did not successfully apply both link and unlink changes');
    assert(output.includes('ID: ' + accessibilityDesignId));
    for (const asset of accessibilityDesignGuiManifest.guiAssets) {
      const content = fs.readFileSync(path.join(accessibilityDesign.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed accessibility-design GUI did not display asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const packagedHumanInLoop = discoverModules().find(module => module.fullName === humanInLoopId);
  check('installed human-in-the-loop manifest, inventory, assets, searches, and validation survive packaging', () => {
    assert(packagedHumanInLoop, 'Packaged human-in-the-loop workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === humanInLoopId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedHumanInLoop.path, 'module.json'), 'utf8'));
    const metadata = packagedHumanInLoop.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'human-in-the-loop');
    assert.strictEqual(manifest.displayName, 'Human-in-the-Loop Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedHumanInLoop.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedHumanInLoop), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert.strictEqual(calculateModuleCharacterCount(packagedHumanInLoop.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', humanInLoopId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === humanInLoopId).length, 1);
    const unsafeAssets = {
      ...packagedHumanInLoop,
      metadata: { ...metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedHumanInLoop.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged human-in-the-loop asset was empty: ' + asset);
      assert(command(['show', humanInLoopId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged human-in-the-loop asset was not readable: ' + asset);
    }
    for (const query of [humanInLoopId, manifest.displayName, 'human-in-the-loop', 'escalation', 'approval', 'human judgment']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + humanInLoopId), 'Packaged human-in-the-loop search missed ' + query);
      assert.strictEqual(result.split('Module: ' + humanInLoopId).length - 1, 1,
        'Packaged human-in-the-loop search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedHumanInLoop, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'volcano taxonomy']).stdout.includes('Module: ' + humanInLoopId),
      'Unsupported search unexpectedly returned the human-in-the-loop module');
  });
  const humanInLoopManifest = JSON.parse(fs.readFileSync(
    path.join(packagedHumanInLoop.path, 'module.json'), 'utf8'
  ));
  const humanInLoopProject = path.join(consumer, 'human-in-the-loop fixture');
  const humanInLoopConfig = path.join(humanInLoopProject, '.augment', 'extensions.json');
  const humanInLoopHandwritten = path.join(humanInLoopProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(humanInLoopHandwritten), { recursive: true });
  const humanInLoopProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'human-in-the-loop fixture' }
  };
  fs.writeFileSync(humanInLoopConfig, JSON.stringify(humanInLoopProjectState));
  fs.writeFileSync(humanInLoopHandwritten, '# Keep this file\n');
  const humanInLoopAssets = getGuiModuleAssets(packagedHumanInLoop);
  let humanInLoopSelectionCount = 0;
  const humanInLoopLogStart = logs.length;
  const humanInLoopOriginalDirectory = process.cwd();
  try {
    process.chdir(humanInLoopProject);
    await session([
      { action: 'search' }, { searchTerm: 'approval' }, { linkNow: false }, { viewDetails: true },
      { moduleId: humanInLoopId }, ...humanInLoopAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [humanInLoopId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) assert(actionQuestion.choices.some(choice => choice.value === 'link-workflows'));
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === humanInLoopId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of humanInLoopAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        humanInLoopSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === humanInLoopId));
        const state = JSON.parse(fs.readFileSync(humanInLoopConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === humanInLoopId),
          humanInLoopSelectionCount === 2
        );
      }
    });
  } finally {
    process.chdir(humanInLoopOriginalDirectory);
  }
  check('installed human-in-the-loop GUI searches, browses, links, unlinks, and preserves user files', () => {
    const output = logs.slice(humanInLoopLogStart).join('\n');
    assert.strictEqual(humanInLoopSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(humanInLoopConfig, 'utf8')), humanInLoopProjectState);
    assert.strictEqual(fs.readFileSync(humanInLoopHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + humanInLoopId));
    assert(output.includes('Purpose: ' + humanInLoopManifest.description));
    for (const asset of humanInLoopAssets) {
      const content = fs.readFileSync(path.join(packagedHumanInLoop.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display human-in-the-loop asset ' + asset);
    }
  });
  const packagedInformationArchitecture = discoverModules().find(module => module.fullName === informationArchitectureId);
  check('installed information-architecture metadata, inventory, assets, search, and validation survive packaging', () => {
    assert(packagedInformationArchitecture, 'Packaged information-architecture workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === informationArchitectureId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedInformationArchitecture.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'information-architecture');
    assert.strictEqual(manifest.displayName, 'Information Architecture Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedInformationArchitecture.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedInformationArchitecture), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'), 'Information-architecture GUI assets exposed module metadata');
    assert.strictEqual(calculateModuleCharacterCount(packagedInformationArchitecture.path), manifest.augment.characterCount);
    assert(command(['validate', informationArchitectureId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === informationArchitectureId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedInformationArchitecture.path, asset), 'utf8');
      assert(content.trim().length > 0, 'Packaged information-architecture asset was empty: ' + asset);
      assert(command(['show', informationArchitectureId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged information-architecture asset was not readable: ' + asset);
    }
    for (const query of [informationArchitectureId, manifest.displayName, 'content inventory', 'tree testing', 'findability validation']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + informationArchitectureId), 'Packaged information-architecture search missed ' + query);
      assert.strictEqual(result.split('Module: ' + informationArchitectureId).length - 1, 1,
        'Packaged information-architecture search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedInformationArchitecture, query), 'Generic module search did not match ' + query);
    }
    for (const query of ['interaction states', 'visual design', 'API design', 'unrelated strawberry query']) {
      assert(!command(['search', query]).stdout.includes('Module: ' + informationArchitectureId),
        'Unrelated search unexpectedly returned information-architecture for ' + query);
    }
    const malformed = {
      ...packagedInformationArchitecture,
      metadata: { ...packagedInformationArchitecture.metadata, guiAssets: 'README.md' }
    };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0,
      'Malformed information-architecture GUI metadata remained browseable');
    const outsideAssets = {
      ...packagedInformationArchitecture,
      metadata: {
        ...packagedInformationArchitecture.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(outsideAssets), manifest.guiAssets.slice().sort());
  });
  const informationArchitectureManifest = JSON.parse(fs.readFileSync(
    path.join(packagedInformationArchitecture.path, 'module.json'), 'utf8'
  ));
  const informationArchitectureProject = path.join(consumer, 'information-architecture fixture');
  const informationArchitectureConfig = path.join(informationArchitectureProject, '.augment', 'extensions.json');
  const informationArchitectureHandwritten = path.join(informationArchitectureProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(informationArchitectureHandwritten), { recursive: true });
  const informationArchitectureProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
    settings: { custom: true },
    custom: { source: 'information-architecture fixture' }
  };
  fs.writeFileSync(informationArchitectureConfig, JSON.stringify(informationArchitectureProjectState));
  fs.writeFileSync(informationArchitectureHandwritten, '# Keep this file\n');
  const informationArchitectureAssets = getGuiModuleAssets(packagedInformationArchitecture);
  let informationArchitectureSelectionCount = 0;
  const informationArchitectureLogStart = logs.length;
  const informationArchitectureOriginalDirectory = process.cwd();
  try {
    process.chdir(informationArchitectureProject);
    await session([
      { action: 'search' }, { searchTerm: 'information architecture' }, { linkNow: false }, { viewDetails: true },
      { moduleId: informationArchitectureId }, ...informationArchitectureAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [informationArchitectureId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [informationArchitectureId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === informationArchitectureId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of informationArchitectureAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        informationArchitectureSelectionCount += 1;
        const state = JSON.parse(fs.readFileSync(informationArchitectureConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === informationArchitectureId),
          informationArchitectureSelectionCount === 3
        );
        assert(selectionQuestion.choices.some(choice => choice.value === informationArchitectureId));
      }
    });
  } finally {
    process.chdir(informationArchitectureOriginalDirectory);
  }
  check('installed information-architecture GUI searches, browses, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(informationArchitectureLogStart).join('\n');
    assert.strictEqual(informationArchitectureSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(informationArchitectureConfig, 'utf8')), informationArchitectureProjectState);
    assert.strictEqual(fs.readFileSync(informationArchitectureHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + informationArchitectureId));
    assert(output.includes('Purpose: ' + informationArchitectureManifest.description));
    for (const asset of informationArchitectureAssets) {
      const content = fs.readFileSync(path.join(packagedInformationArchitecture.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display information-architecture asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const packagedProductDiscovery = discoverModules().find(module => module.fullName === productDiscoveryId);
  check('installed product-discovery metadata, inventory, assets, search, and validation survive packaging', () => {
    assert(packagedProductDiscovery, 'Packaged product-discovery workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === productDiscoveryId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedProductDiscovery.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'product-discovery');
    assert.strictEqual(manifest.displayName, 'Product Discovery Workflow');
    assert.strictEqual(manifest.description, 'Structured discovery process to identify real user problems, opportunities, and constraints before solution design begins.');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedProductDiscovery.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedProductDiscovery), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'), 'Product-discovery GUI assets exposed module metadata');
    assert.strictEqual(calculateModuleCharacterCount(packagedProductDiscovery.path), manifest.augment.characterCount);
    assert(command(['validate', productDiscoveryId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === productDiscoveryId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedProductDiscovery.path, asset), 'utf8');
      assert(content.trim().length > 0, 'Packaged product-discovery asset was empty: ' + asset);
      assert(command(['show', productDiscoveryId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged product-discovery asset was not readable: ' + asset);
    }
    for (const query of [productDiscoveryId, manifest.displayName, 'user problems', 'evidence planning', 'opportunity assessment']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + productDiscoveryId), 'Packaged product-discovery search missed ' + query);
      assert.strictEqual(result.split('Module: ' + productDiscoveryId).length - 1, 1,
        'Packaged product-discovery search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedProductDiscovery, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated strawberry query']).stdout.includes('Module: ' + productDiscoveryId),
      'Unrelated search unexpectedly returned product-discovery');
    const malformed = {
      ...packagedProductDiscovery,
      metadata: { ...packagedProductDiscovery.metadata, guiAssets: 'README.md' }
    };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0,
      'Malformed product-discovery GUI metadata remained browseable');
    const outsideAssets = {
      ...packagedProductDiscovery,
      metadata: {
        ...packagedProductDiscovery.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(outsideAssets), manifest.guiAssets.slice().sort());
  });
  const productDiscoveryManifest = JSON.parse(fs.readFileSync(
    path.join(packagedProductDiscovery.path, 'module.json'), 'utf8'
  ));
  const productDiscoveryProject = path.join(consumer, 'product-discovery fixture');
  const productDiscoveryConfig = path.join(productDiscoveryProject, '.augment', 'extensions.json');
  const productDiscoveryHandwritten = path.join(productDiscoveryProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(productDiscoveryHandwritten), { recursive: true });
  const productDiscoveryProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
    settings: { custom: true },
    custom: { source: 'product-discovery fixture' }
  };
  fs.writeFileSync(productDiscoveryConfig, JSON.stringify(productDiscoveryProjectState));
  fs.writeFileSync(productDiscoveryHandwritten, '# Keep this file\n');
  const productDiscoveryAssets = getGuiModuleAssets(packagedProductDiscovery);
  let productDiscoverySelectionCount = 0;
  const productDiscoveryLogStart = logs.length;
  const productDiscoveryOriginalDirectory = process.cwd();
  try {
    process.chdir(productDiscoveryProject);
    await session([
      { action: 'search' }, { searchTerm: 'product discovery' }, { linkNow: false }, { viewDetails: true },
      { moduleId: productDiscoveryId }, ...productDiscoveryAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [productDiscoveryId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [productDiscoveryId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === productDiscoveryId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of productDiscoveryAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        productDiscoverySelectionCount += 1;
        const state = JSON.parse(fs.readFileSync(productDiscoveryConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === productDiscoveryId),
          productDiscoverySelectionCount === 3
        );
        assert(selectionQuestion.choices.some(choice => choice.value === productDiscoveryId));
      }
    });
  } finally {
    process.chdir(productDiscoveryOriginalDirectory);
  }
  check('installed product-discovery GUI searches, browses, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(productDiscoveryLogStart).join('\n');
    assert.strictEqual(productDiscoverySelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(productDiscoveryConfig, 'utf8')), productDiscoveryProjectState);
    assert.strictEqual(fs.readFileSync(productDiscoveryHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + productDiscoveryId));
    assert(output.includes('Purpose: ' + productDiscoveryManifest.description));
    for (const asset of productDiscoveryAssets) {
      const content = fs.readFileSync(path.join(packagedProductDiscovery.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display product-discovery asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const packagedInteractionDesign = discoverModules().find(module => module.fullName === interactionDesignId);
  check('installed interaction-design metadata, inventory, assets, search, and validation survive packaging', () => {
    assert(packagedInteractionDesign, 'Packaged interaction-design workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === interactionDesignId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedInteractionDesign.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'interaction-design');
    assert.strictEqual(manifest.displayName, 'Interaction Design Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedInteractionDesign.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedInteractionDesign), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert.strictEqual(calculateModuleCharacterCount(packagedInteractionDesign.path), manifest.augment.characterCount);
    assert(command(['validate', interactionDesignId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === interactionDesignId).length, 1);
    const unsafeAssets = {
      ...packagedInteractionDesign,
      metadata: { ...packagedInteractionDesign.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedInteractionDesign.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged interaction-design asset was empty: ' + asset);
      assert(command(['show', interactionDesignId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged interaction-design asset was not readable: ' + asset);
    }
    for (const query of [interactionDesignId, manifest.displayName, 'interaction states', 'micro-interactions', 'keyboard interaction']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + interactionDesignId), 'Packaged interaction-design search missed ' + query);
      assert.strictEqual(result.split('Module: ' + interactionDesignId).length - 1, 1,
        'Packaged interaction-design search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedInteractionDesign, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated strawberry query']).stdout.includes('Module: ' + interactionDesignId),
      'Unsupported search unexpectedly returned the interaction-design module');
  });
  const interactionDesignManifest = JSON.parse(fs.readFileSync(
    path.join(packagedInteractionDesign.path, 'module.json'), 'utf8'
  ));
  const interactionDesignProject = path.join(consumer, 'interaction-design fixture');
  const interactionDesignConfig = path.join(interactionDesignProject, '.augment', 'extensions.json');
  const interactionDesignHandwritten = path.join(interactionDesignProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(interactionDesignHandwritten), { recursive: true });
  const interactionDesignProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 7 }],
    settings: { custom: true },
    custom: { source: 'interaction-design fixture' }
  };
  fs.writeFileSync(interactionDesignConfig, JSON.stringify(interactionDesignProjectState));
  fs.writeFileSync(interactionDesignHandwritten, '# Keep this file\n');
  const interactionDesignAssets = getGuiModuleAssets(packagedInteractionDesign);
  let interactionDesignSelectionCount = 0;
  const interactionDesignLogStart = logs.length;
  const interactionDesignOriginalDirectory = process.cwd();
  try {
    process.chdir(interactionDesignProject);
    await session([
      { action: 'search' }, { searchTerm: 'interaction states' }, { linkNow: false }, { viewDetails: true },
      { moduleId: interactionDesignId }, ...interactionDesignAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [interactionDesignId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [interactionDesignId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === interactionDesignId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of interactionDesignAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        interactionDesignSelectionCount += 1;
        const state = JSON.parse(fs.readFileSync(interactionDesignConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === interactionDesignId),
          interactionDesignSelectionCount === 3
        );
        assert(selectionQuestion.choices.some(choice => choice.value === interactionDesignId));
      }
    });
  } finally {
    process.chdir(interactionDesignOriginalDirectory);
  }
  check('installed interaction-design GUI searches, browses, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(interactionDesignLogStart).join('\n');
    assert.strictEqual(interactionDesignSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(interactionDesignConfig, 'utf8')), interactionDesignProjectState);
    assert.strictEqual(fs.readFileSync(interactionDesignHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + interactionDesignId));
    assert(output.includes('Purpose: ' + interactionDesignManifest.description));
    for (const asset of interactionDesignAssets) {
      const content = fs.readFileSync(path.join(packagedInteractionDesign.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display interaction-design asset ' + asset);
    }
  });
  const packagedLocalAiStack = discoverModules().find(module => module.fullName === localAiStackId);
  check('installed local-ai-stack workflow metadata, inventory, assets, search, and CLI use survive packaging', () => {
    assert(packagedLocalAiStack, 'Packaged local-ai-stack workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === localAiStackId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedLocalAiStack.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'local-ai-stack');
    assert.strictEqual(manifest.displayName, 'Local AI Stack Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedLocalAiStack.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedLocalAiStack), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedLocalAiStack.path), manifest.augment.characterCount);
    assert(command(['validate', localAiStackId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === localAiStackId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedLocalAiStack.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged local-ai-stack asset was empty: ' + asset);
      assert(command(['show', localAiStackId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged local-ai-stack asset was not readable: ' + asset);
    }
    for (const query of [localAiStackId, 'local AI stack', 'Ollama', 'Continue.dev', 'ComfyUI']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + localAiStackId), 'Packaged local-ai-stack search missed ' + query);
      assert.strictEqual(result.split('Module: ' + localAiStackId).length - 1, 1,
        'Packaged local-ai-stack search returned a duplicate for ' + query);
    }
    const malformed = { ...packagedLocalAiStack, metadata: { ...packagedLocalAiStack.metadata, guiAssets: 'README.md' } };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0, 'Malformed local-ai-stack GUI metadata remained browseable');
    const outsideAssets = {
      ...packagedLocalAiStack,
      metadata: {
        ...packagedLocalAiStack.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(outsideAssets), manifest.guiAssets.slice().sort());
  });
  const localAiStackProject = path.join(consumer, 'local-ai-stack fixture');
  const localAiStackConfig = path.join(localAiStackProject, '.augment', 'extensions.json');
  const localAiStackHandwritten = path.join(localAiStackProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(localAiStackHandwritten), { recursive: true });
  const localAiStackProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(localAiStackConfig, JSON.stringify(localAiStackProjectState));
  fs.writeFileSync(localAiStackHandwritten, '# Keep this file\n');
  const localAiStackAssets = getGuiModuleAssets(packagedLocalAiStack);
  const localAiStackOriginalDirectory = process.cwd();
  const localAiStackLogStart = logs.length;
  try {
    process.chdir(localAiStackProject);
    await session([
      { action: 'search' }, { searchTerm: 'local AI stack' }, { linkNow: false }, { viewDetails: true },
      { moduleId: localAiStackId }, ...localAiStackAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [localAiStackId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === localAiStackId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of localAiStackAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === localAiStackId));
    });
  } finally {
    process.chdir(localAiStackOriginalDirectory);
  }
  check('installed local-ai-stack GUI browses every asset, links, unlinks, and preserves user files', () => {
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(localAiStackConfig, 'utf8')), localAiStackProjectState);
    assert.strictEqual(fs.readFileSync(localAiStackHandwritten, 'utf8'), '# Keep this file\n');
    const output = logs.slice(localAiStackLogStart).join('\n');
    assert(output.includes('ID: ' + localAiStackId));
    assert(output.includes('Purpose: ' + packagedLocalAiStack.metadata.description));
    for (const asset of localAiStackAssets) {
      const content = fs.readFileSync(path.join(packagedLocalAiStack.path, asset), 'utf8');
      const snippet = content.split(/\r?\n/).find(line => line.trim())?.trim();
      assert(snippet && output.includes(snippet.slice(0, 80)),
        'Installed GUI did not display local-ai-stack asset ' + asset);
    }
  });
  const packagedCostControl = discoverModules().find(module => module.fullName === costControlId);
  check('installed cost-control workflow metadata, inventory, assets, search, and CLI use survive packaging', () => {
    assert(packagedCostControl, 'Packaged cost-control workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === costControlId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedCostControl.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'cost-control');
    assert.strictEqual(manifest.displayName, 'AI Workload Cost Control Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedCostControl.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedCostControl), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert.strictEqual(calculateModuleCharacterCount(packagedCostControl.path), manifest.augment.characterCount);
    assert(command(['validate', costControlId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === costControlId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedCostControl.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged cost-control asset was empty: ' + asset);
      assert(command(['show', costControlId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged cost-control asset was not readable: ' + asset);
    }
    for (const query of [costControlId, 'cost anomaly', 'AI workload costs', 'model downgrade', 'throttling']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + costControlId), 'Packaged cost-control search missed ' + query);
      assert.strictEqual(result.split('Module: ' + costControlId).length - 1, 1,
        'Packaged cost-control search returned a duplicate for ' + query);
    }
    const malformed = { ...packagedCostControl, metadata: { ...packagedCostControl.metadata, guiAssets: 'README.md' } };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0, 'Malformed cost-control GUI metadata remained browseable');
    const outsideAssets = {
      ...packagedCostControl,
      metadata: {
        ...packagedCostControl.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(outsideAssets), manifest.guiAssets.slice().sort());
  });
  const costControlProject = path.join(consumer, 'cost-control fixture');
  const costControlConfig = path.join(costControlProject, '.augment', 'extensions.json');
  const costControlHandwritten = path.join(costControlProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(costControlHandwritten), { recursive: true });
  const costControlProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(costControlConfig, JSON.stringify(costControlProjectState));
  fs.writeFileSync(costControlHandwritten, '# Keep this file\n');
  const costControlAssets = getGuiModuleAssets(packagedCostControl);
  const costControlOriginalDirectory = process.cwd();
  const costControlLogStart = logs.length;
  try {
    process.chdir(costControlProject);
    await session([
      { action: 'search' }, { searchTerm: 'cost anomaly' }, { linkNow: false }, { viewDetails: true },
      { moduleId: costControlId }, ...costControlAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [costControlId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === costControlId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of costControlAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === costControlId));
    });
  } finally {
    process.chdir(costControlOriginalDirectory);
  }
  check('installed cost-control GUI browses every asset, links, unlinks, and preserves user files', () => {
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(costControlConfig, 'utf8')), costControlProjectState);
    assert.strictEqual(fs.readFileSync(costControlHandwritten, 'utf8'), '# Keep this file\n');
    const output = logs.slice(costControlLogStart).join('\n');
    assert(output.includes('ID: ' + costControlId));
    assert(output.includes('Purpose: ' + packagedCostControl.metadata.description));
    for (const asset of costControlAssets) {
      const content = fs.readFileSync(path.join(packagedCostControl.path, asset), 'utf8');
      const snippet = content.split(/\r?\n/).find(line => line.trim())?.trim();
      assert(snippet && output.includes(snippet.slice(0, 80)),
        'Installed GUI did not display cost-control asset ' + asset);
    }
  });
  const packagedOpenSpec = discoverModules().find(module => module.fullName === openSpecId);
  check('installed OpenSpec manifest, exact inventory, static assets and validation survive packaging', () => {
    assert(packagedOpenSpec, 'Packaged OpenSpec workflow module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === openSpecId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedOpenSpec.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'openspec');
    assert.strictEqual(manifest.displayName, 'OpenSpec Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedOpenSpec.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedOpenSpec), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedOpenSpec.path), manifest.augment.characterCount);
    assert(command(['validate', openSpecId]).stdout.includes('Character count matches declaration'));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedOpenSpec.path, asset), 'utf8');
      assert(command(['show', openSpecId, asset, '--format', 'text']).stdout.includes(content), `Packaged OpenSpec asset was not readable: ${asset}`);
    }
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === openSpecId).length, 1);
  });
  const openspecBeforeGuiModules = read().modules;
  const openspecBeforeGuiSettings = read().settings;
  const openspecGuiLogStart = logs.length;
  const openspecManifest = JSON.parse(fs.readFileSync(path.join(packagedOpenSpec.path, 'module.json'), 'utf8'));
  await session([
    { action: 'search' }, { searchTerm: openSpecId }, { linkNow: false }, { viewDetails: true },
    { moduleId: openSpecId }, ...openspecManifest.guiAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [openSpecId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === openSpecId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of openspecManifest.guiAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset));
    }
    const selectionQuestion = questions.find(question => question.name === 'selectedModules');
    if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === openSpecId));
  });
  check('installed GUI searches, browses, links, and unlinks OpenSpec while preserving sibling configuration', () => {
    const output = logs.slice(openspecGuiLogStart).join('\n');
    for (const asset of openspecManifest.guiAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedOpenSpec.path, asset), 'utf8')),
        `Installed GUI did not display OpenSpec asset ${asset} as static text`);
    }
    assert.deepStrictEqual(read().modules, openspecBeforeGuiModules);
    assert.deepStrictEqual(read().settings, openspecBeforeGuiSettings);
    assertDependenciesUnchanged();
  });
  const packagedTokenBudget = discoverModules().find(module => module.fullName === tokenBudgetId);
  check('installed token-budget manifest, exact inventory, static assets, and validation survive packaging', () => {
    assert(packagedTokenBudget, 'Packaged token-budget workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === tokenBudgetId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedTokenBudget.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'token-budget');
    assert.strictEqual(manifest.displayName, 'Token Budget Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedTokenBudget.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedTokenBudget), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert.strictEqual(calculateModuleCharacterCount(packagedTokenBudget.path), manifest.augment.characterCount);
    assert(command(['validate', tokenBudgetId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === tokenBudgetId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedTokenBudget.path, asset), 'utf8');
      assert(command(['show', tokenBudgetId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged token-budget asset was not readable: ' + asset);
    }
    for (const query of [tokenBudgetId, 'Token Budget Workflow', 'cost estimation', 'context compaction', 'budget-aware review']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + tokenBudgetId), 'Packaged token-budget search missed ' + query);
      assert.strictEqual(result.split('Module: ' + tokenBudgetId).length - 1, 1,
        'Packaged token-budget search returned a duplicate for ' + query);
    }
  });
  const tokenBudgetBeforeModules = read().modules;
  const tokenBudgetBeforeSettings = read().settings;
  const tokenBudgetLogStart = logs.length;
  const tokenBudgetManifest = JSON.parse(fs.readFileSync(path.join(packagedTokenBudget.path, 'module.json'), 'utf8'));
  await session([
    { action: 'search' }, { searchTerm: tokenBudgetId }, { linkNow: false }, { viewDetails: true },
    { moduleId: tokenBudgetId }, ...tokenBudgetManifest.guiAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === tokenBudgetId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of tokenBudgetManifest.guiAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset));
    }
    const selectionQuestion = questions.find(question => question.name === 'selectedModules');
    if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === tokenBudgetId));
  });
  check('installed GUI browses, links, and unlinks token-budget while preserving sibling configuration', () => {
    const output = logs.slice(tokenBudgetLogStart).join('\n');
    assert(output.includes('ID: ' + tokenBudgetId), 'Installed GUI did not show the canonical token-budget ID');
    assert(output.includes('Manifest name: token-budget'), 'Installed GUI did not show the token-budget manifest name');
    assert(output.includes('Purpose: ' + tokenBudgetManifest.description), 'Installed GUI did not show the token-budget description');
    for (const asset of tokenBudgetManifest.guiAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedTokenBudget.path, asset), 'utf8')),
        'Installed GUI did not display token-budget asset ' + asset + ' as static text');
    }
    assert.deepStrictEqual(read().modules, tokenBudgetBeforeModules);
    assert.deepStrictEqual(read().settings, tokenBudgetBeforeSettings);
    assertDependenciesUnchanged();
  });
  const toolCallingBeforeModules = read().modules;
  const toolCallingBeforeSettings = read().settings;
  const toolCallingLogStart = logs.length;
  const toolCallingManifest = JSON.parse(fs.readFileSync(path.join(toolCallingModule.path, 'module.json'), 'utf8'));
  await session([
    { action: 'search' }, { searchTerm: 'function calling' }, { linkNow: false }, { viewDetails: true },
    { moduleId: toolCallingId }, ...toolCallingManifest.guiAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [toolCallingId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === toolCallingId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of toolCallingManifest.guiAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset));
    }
    const selectionQuestion = questions.find(question => question.name === 'selectedModules');
    if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === toolCallingId));
  });
  check('installed GUI searches, browses, links, and unlinks tool-calling while preserving sibling configuration', () => {
    const output = logs.slice(toolCallingLogStart).join('\n');
    assert(output.includes('ID: ' + toolCallingId), 'Installed GUI did not show the canonical tool-calling ID');
    assert(output.includes('Tool Calling Workflow'), 'Installed GUI did not show tool-calling metadata');
    for (const asset of toolCallingManifest.guiAssets) {
      assert(output.includes(fs.readFileSync(path.join(toolCallingModule.path, asset), 'utf8')),
        'Installed GUI did not display tool-calling asset ' + asset + ' as static text');
    }
    assert.deepStrictEqual(read().modules, toolCallingBeforeModules);
    assert.deepStrictEqual(read().settings, toolCallingBeforeSettings);
    assertDependenciesUnchanged();
  });
  const packagedPromptEngineering = discoverModules().find(module => module.fullName === promptEngineeringId);
  check('installed prompt-engineering manifest, exact inventory, static assets, and validation survive packaging', () => {
    assert(packagedPromptEngineering, 'Packaged prompt-engineering workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === promptEngineeringId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedPromptEngineering.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'prompt-engineering');
    assert.strictEqual(manifest.displayName, 'Prompt Engineering Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedPromptEngineering.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedPromptEngineering), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')), 'Prompt workflow GUI assets must be static Markdown');
    assert.strictEqual(calculateModuleCharacterCount(packagedPromptEngineering.path), manifest.augment.characterCount);
    assert(command(['validate', promptEngineeringId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === promptEngineeringId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedPromptEngineering.path, asset), 'utf8');
      assert(command(['show', promptEngineeringId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged prompt-engineering asset was not readable: ' + asset);
    }
    for (const query of [promptEngineeringId, 'Prompt Engineering Workflow', 'prompt contracts', 'evaluation cases', 'multi-tool rules']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + promptEngineeringId), 'Packaged prompt-engineering search missed ' + query);
      assert.strictEqual(result.split('Module: ' + promptEngineeringId).length - 1, 1,
        'Packaged prompt-engineering search returned a duplicate for ' + query);
    }
  });
  const promptEngineeringManifest = JSON.parse(fs.readFileSync(path.join(packagedPromptEngineering.path, 'module.json'), 'utf8'));
  const promptEngineeringProject = path.join(consumer, 'prompt-engineering fixture');
  const promptEngineeringConfig = path.join(promptEngineeringProject, '.augment', 'extensions.json');
  const promptEngineeringHandwritten = path.join(promptEngineeringProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(promptEngineeringHandwritten), { recursive: true });
  const promptEngineeringProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'prompt-engineering fixture' }
  };
  fs.writeFileSync(promptEngineeringConfig, JSON.stringify(promptEngineeringProjectState));
  fs.writeFileSync(promptEngineeringHandwritten, '# Keep this file\n');
  const promptEngineeringConsumerBefore = read();
  const promptEngineeringBeforeModules = promptEngineeringProjectState.modules;
  const promptEngineeringBeforeSettings = promptEngineeringProjectState.settings;
  const promptEngineeringBrowseLogStart = logs.length;
  const promptEngineeringOriginalDirectory = process.cwd();
  try {
    process.chdir(promptEngineeringProject);
    await session([
    { action: 'search' }, { searchTerm: 'prompt evaluation' }, { linkNow: false }, { viewDetails: true },
    { moduleId: promptEngineeringId }, ...promptEngineeringManifest.guiAssets.map(asset => ({ asset })),
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const actionQuestion = questions.find(question => question.name === 'action');
    if (actionQuestion) assert(actionQuestion.choices.some(choice => choice.value === 'link-workflows'));
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === promptEngineeringId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of promptEngineeringManifest.guiAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset));
    }
    });
  } finally {
    process.chdir(promptEngineeringOriginalDirectory);
  }
  check('installed GUI searches and browses prompt-engineering assets as static text', () => {
    const output = logs.slice(promptEngineeringBrowseLogStart).join('\n');
    assert(output.includes('ID: ' + promptEngineeringId), 'Installed GUI did not show the prompt-engineering ID');
    assert(output.includes('Purpose: ' + promptEngineeringManifest.description), 'Installed GUI did not show the module purpose');
    for (const asset of promptEngineeringManifest.guiAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedPromptEngineering.path, asset), 'utf8')),
        'Installed GUI did not display prompt-engineering asset ' + asset + ' as static text');
    }
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(promptEngineeringConfig, 'utf8')), promptEngineeringProjectState);
    assert.strictEqual(fs.readFileSync(promptEngineeringHandwritten, 'utf8'), '# Keep this file\n');
    assert.deepStrictEqual(read(), promptEngineeringConsumerBefore, 'Prompt-engineering browse fixture changed the shared consumer config');
    assertDependenciesUnchanged();
  });
  const promptEngineeringLinkLogStart = logs.length;
  try {
    process.chdir(promptEngineeringProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [promptEngineeringId] }, { confirm: true }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'selectedModules');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === promptEngineeringId));
    });
  } finally {
    process.chdir(promptEngineeringOriginalDirectory);
  }
  check('installed workflow menu links prompt-engineering only in its isolated fixture', () => {
    const output = logs.slice(promptEngineeringLinkLogStart).join('\n');
    assert(output.includes('Module operations: 1 succeeded, 0 failed.'), 'Installed workflow menu did not link prompt-engineering');
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(promptEngineeringConfig, 'utf8')).modules, [
      ...promptEngineeringBeforeModules,
      {
        name: promptEngineeringId,
        version: promptEngineeringManifest.version,
        type: 'workflows',
        description: promptEngineeringManifest.description
      }
    ]);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(promptEngineeringConfig, 'utf8')).settings, promptEngineeringBeforeSettings);
    assert.deepStrictEqual(read(), promptEngineeringConsumerBefore, 'Prompt-engineering link escaped its isolated fixture');
    assertDependenciesUnchanged();
  });
  const promptEngineeringUnlinkLogStart = logs.length;
  try {
    process.chdir(promptEngineeringProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [] }, { confirm: true }, { action: 'exit' }
    ]);
  } finally {
    process.chdir(promptEngineeringOriginalDirectory);
  }
  check('installed workflow menu unlinks prompt-engineering and restores its fixture config', () => {
    assert(logs.slice(promptEngineeringUnlinkLogStart).join('\n').includes('Module operations: 1 succeeded, 0 failed.'));
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(promptEngineeringConfig, 'utf8')), promptEngineeringProjectState);
    assert.strictEqual(fs.readFileSync(promptEngineeringHandwritten, 'utf8'), '# Keep this file\n');
    assert.deepStrictEqual(read(), promptEngineeringConsumerBefore, 'Prompt-engineering unlink changed the shared consumer config');
    assertDependenciesUnchanged();
  });
  const packagedAgentMemory = discoverModules().find(module => module.fullName === agentMemoryId);
  check('installed agent-memory manifest, exact inventory, static assets, and validation survive packaging', () => {
    assert(packagedAgentMemory, 'Packaged agent-memory workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === agentMemoryId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAgentMemory.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'agent-memory');
    assert.strictEqual(manifest.displayName, 'Agent Memory Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAgentMemory.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAgentMemory), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')), 'Agent Memory GUI assets must be static Markdown');
    assert.strictEqual(calculateModuleCharacterCount(packagedAgentMemory.path), manifest.augment.characterCount);
    assert(command(['validate', agentMemoryId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === agentMemoryId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAgentMemory.path, asset), 'utf8');
      assert(command(['show', agentMemoryId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged agent-memory asset was not readable: ' + asset);
    }
    for (const query of [agentMemoryId, 'Agent Memory Workflow', 'persistent memory', 'memory lifecycle', 'prompt injection']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + agentMemoryId), 'Packaged agent-memory search missed ' + query);
      assert.strictEqual(result.split('Module: ' + agentMemoryId).length - 1, 1,
        'Packaged agent-memory search returned a duplicate for ' + query);
    }
  });
  const agentMemoryManifest = JSON.parse(fs.readFileSync(path.join(packagedAgentMemory.path, 'module.json'), 'utf8'));
  const agentMemoryProject = path.join(consumer, 'agent-memory fixture');
  const agentMemoryConfig = path.join(agentMemoryProject, '.augment', 'extensions.json');
  const agentMemoryHandwritten = path.join(agentMemoryProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(agentMemoryHandwritten), { recursive: true });
  const agentMemoryProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'agent-memory fixture' }
  };
  fs.writeFileSync(agentMemoryConfig, JSON.stringify(agentMemoryProjectState));
  fs.writeFileSync(agentMemoryHandwritten, '# Keep this file\n');
  const agentMemoryAssets = getGuiModuleAssets(packagedAgentMemory);
  const agentMemoryOriginalDirectory = process.cwd();
  const agentMemoryLogStart = logs.length;
  try {
    process.chdir(agentMemoryProject);
    await session([
      { action: 'search' }, { searchTerm: 'agent memory' }, { linkNow: false }, { viewDetails: true },
      { moduleId: agentMemoryId }, ...agentMemoryAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [agentMemoryId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) assert(actionQuestion.choices.some(choice => choice.value === 'link-workflows'));
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === agentMemoryId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of agentMemoryAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === agentMemoryId));
    });
  } finally {
    process.chdir(agentMemoryOriginalDirectory);
  }
  check('installed agent-memory GUI searches and browses every asset, links and unlinks, and preserves user files', () => {
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(agentMemoryConfig, 'utf8')), agentMemoryProjectState);
    assert.strictEqual(fs.readFileSync(agentMemoryHandwritten, 'utf8'), '# Keep this file\n');
    const output = logs.slice(agentMemoryLogStart).join('\n');
    assert(output.includes('ID: ' + agentMemoryId));
    assert(output.includes('Purpose: ' + agentMemoryManifest.description));
    for (const asset of agentMemoryAssets) {
      const content = fs.readFileSync(path.join(packagedAgentMemory.path, asset), 'utf8');
      const snippet = content.split(/\r?\n/).find(line => line.trim())?.trim();
      assert(snippet && output.includes(snippet.slice(0, 80)),
        'Installed GUI did not display agent-memory asset ' + asset + ' as static text');
    }
    assertDependenciesUnchanged();
  });
  const packagedReleasePipeline = discoverModules().find(module => module.fullName === releasePipelineId);
  check('installed release-pipeline manifest, complete inventory, static assets, and validation survive packaging', () => {
    assert(packagedReleasePipeline, 'Packaged release-pipeline workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === releasePipelineId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedReleasePipeline.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'release-pipeline');
    assert.strictEqual(manifest.displayName, 'Release Pipeline Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedReleasePipeline.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedReleasePipeline), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert.strictEqual(calculateModuleCharacterCount(packagedReleasePipeline.path), manifest.augment.characterCount);
    assert(command(['validate', releasePipelineId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === releasePipelineId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedReleasePipeline.path, asset), 'utf8');
      assert(command(['show', releasePipelineId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged release-pipeline asset was not readable: ' + asset);
    }
    for (const query of [releasePipelineId, 'semantic versioning', 'changelog', 'dry-run safety', 'release readiness']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + releasePipelineId), 'Packaged release-pipeline search missed ' + query);
      assert.strictEqual(result.split('Module: ' + releasePipelineId).length - 1, 1,
        'Packaged release-pipeline search returned a duplicate for ' + query);
    }
  });
  const releasePipelineBeforeModules = read().modules;
  const releasePipelineBeforeSettings = read().settings;
  const releasePipelineLogStart = logs.length;
  const releasePipelineManifest = JSON.parse(fs.readFileSync(path.join(packagedReleasePipeline.path, 'module.json'), 'utf8'));
  await session([
    { action: 'search' }, { searchTerm: releasePipelineId }, { linkNow: false }, { viewDetails: true },
    { moduleId: releasePipelineId }, ...releasePipelineManifest.guiAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [releasePipelineId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === releasePipelineId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of releasePipelineManifest.guiAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset));
    }
    const selectionQuestion = questions.find(question => question.name === 'selectedModules');
    if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === releasePipelineId));
  });
  check('installed GUI browses, links, and unlinks release-pipeline by canonical ID while preserving sibling configuration', () => {
    const output = logs.slice(releasePipelineLogStart).join('\n');
    assert(output.includes('ID: ' + releasePipelineId), 'Installed GUI did not show the canonical module ID');
    assert(output.includes('Manifest name: release-pipeline'), 'Installed GUI did not show the manifest name');
    assert(output.includes('Purpose: ' + releasePipelineManifest.description), 'Installed GUI did not show the manifest description');
    for (const asset of releasePipelineManifest.guiAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedReleasePipeline.path, asset), 'utf8')),
        'Installed GUI did not display release-pipeline asset ' + asset + ' as static text');
    }
    assert.deepStrictEqual(read().modules, releasePipelineBeforeModules);
    assert.deepStrictEqual(read().settings, releasePipelineBeforeSettings);
    assertDependenciesUnchanged();
  });
  const packagedBeads = discoverModules().find(module => module.fullName === beadsId);
  check('installed Beads manifest, exact inventory, static assets, and validation survive packaging', () => {
    assert(packagedBeads, 'Packaged Beads workflow module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === beadsId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedBeads.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'beads');
    assert.strictEqual(manifest.displayName, 'Beads Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedBeads.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedBeads), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert.strictEqual(calculateModuleCharacterCount(packagedBeads.path), manifest.augment.characterCount);
    assert(command(['validate', beadsId]).stdout.includes('Character count matches declaration'));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedBeads.path, asset), 'utf8');
      assert(command(['show', beadsId, asset, '--format', 'text']).stdout.includes(content), `Packaged Beads asset was not readable: ${asset}`);
    }
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === beadsId).length, 1);
  });
  const beadsBeforeGuiModules = read().modules;
  const beadsBeforeGuiSettings = read().settings;
  const beadsGuiLogStart = logs.length;
  const beadsManifest = JSON.parse(fs.readFileSync(path.join(packagedBeads.path, 'module.json'), 'utf8'));
  await session([
    { action: 'search' }, { searchTerm: beadsId }, { linkNow: false }, { viewDetails: true },
    { moduleId: beadsId }, ...beadsManifest.guiAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [beadsId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === beadsId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of beadsManifest.guiAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset));
    }
    const selectionQuestion = questions.find(question => question.name === 'selectedModules');
    if (selectionQuestion) assert(selectionQuestion.choices.some(choice => choice.value === beadsId));
  });
  check('installed GUI searches, browses, links, and unlinks Beads while preserving sibling configuration', () => {
    const output = logs.slice(beadsGuiLogStart).join('\n');
    assert(output.includes(`ID: ${beadsId}`), 'Installed GUI did not show Beads identity');
    assert(output.includes('Beads Workflow'), 'Installed GUI did not show Beads display metadata');
    for (const asset of beadsManifest.guiAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedBeads.path, asset), 'utf8')),
        `Installed GUI did not display Beads asset ${asset} as static text`);
    }
    assert.deepStrictEqual(read().modules, beadsBeforeGuiModules);
    assert.deepStrictEqual(read().settings, beadsBeforeGuiSettings);
    assertDependenciesUnchanged();
  });
  const railsModule = discoverModules().find(module => module.fullName === railsId);
  check('installed Rails metadata, declared assets, discovery, search boundaries, and validation survive packaging', () => {
    assert(railsModule, 'Packaged Rails coding standards module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === railsId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(railsModule.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(railsModule.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'rails-standards');
    assert.strictEqual(manifest.displayName, 'Rails Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.language, 'ruby');
    assert.strictEqual(manifest.framework, 'rails');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.strictEqual(metadata.language, 'ruby');
    assert.strictEqual(metadata.framework, 'rails');
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(railsModule.path).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(railsModule.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(railsModule.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(railsModule.path, file)).isFile(), 'Unshipped Rails file: ' + file);
    const assets = getGuiModuleAssets(railsModule);
    assert.deepStrictEqual(assets, manifest.files.filter(file => file === 'README.md' || file === 'sources.md' || /^(rules|examples)\//.test(file)).sort());
    assert(command(['validate', railsId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', railsId, 'README.md', '--format', 'text']).stdout.includes('# Ruby on Rails Coding Standards'));
    assert(command(['show', railsId, 'rules/05-security-and-trust-boundaries.md', '--format', 'text']).stdout.includes('Authentication and authorization boundaries'));
    assert(command(['show', railsId, 'examples/app/controllers/articles_controller.rb', '--format', 'text']).stdout.includes('class ArticlesController'));
    for (const query of ['Rails', 'rails-standards', 'rails-framework', 'active-record', railsId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + railsId), 'Packaged Rails search missed ' + query);
      assert.strictEqual(result.split('Module: ' + railsId).length - 1, 1, 'Rails search returned duplicate modules for ' + query);
      assert(!result.includes('Module: ' + rubyId), 'Rails search unexpectedly matched Ruby for ' + query);
    }
    const rubySearch = command(['search', 'Ruby']).stdout;
    assert(rubySearch.includes('Module: ' + rubyId), 'Ruby search lost the Ruby standards module');
    assert(!rubySearch.includes('Module: ' + railsId), 'Ruby-only search unexpectedly matched Rails');
  });
  const railsAssets = getGuiModuleAssets(railsModule);
  const railsBeforeGui = read();
  const railsGuiLogStart = logs.length;
  await session([
    { action: 'browse-coding-standards' }, { moduleId: railsId },
    { asset: 'README.md' }, { asset: 'rules/05-security-and-trust-boundaries.md' },
    { asset: 'sources.md' }, { asset: 'examples/README.md' },
    { asset: 'examples/app/controllers/articles_controller.rb' },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Rails documentation and examples as static text without changing configuration', () => {
    for (const asset of ['README.md', 'sources.md', 'rules/05-security-and-trust-boundaries.md', 'examples/README.md', 'examples/app/controllers/articles_controller.rb']) {
      assert(railsAssets.includes(asset), `Missing packaged Rails GUI asset ${asset}`);
    }
    const output = logs.slice(railsGuiLogStart).join('\n');
    for (const text of ['ID: ' + railsId, 'Manifest name: rails-standards', '# Ruby on Rails Coding Standards', 'Authentication and authorization boundaries', '# Rails Documentation Sources', 'class ArticlesController']) {
      assert(output.includes(text), `Missing packaged Rails GUI content: ${text}`);
    }
    assert.deepStrictEqual(read(), railsBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: 'rails-standards' }, { linkNow: true },
    { selectedModules: [railsId] }, { confirm: false }, { action: 'exit' }
  ]);
  check('installed Rails GUI cancellation writes nothing', () => assert.deepStrictEqual(read(), railsBeforeGui));
  await session([
    { action: 'search' }, { searchTerm: 'rails-standards' }, { linkNow: true },
    { selectedModules: [railsId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed Rails GUI links exactly once and preserves unrelated configuration', () => {
    assert.strictEqual(read().modules.filter(record => record.name === railsId).length, 1);
    assert.deepStrictEqual(read().modules.filter(record => record.name !== railsId), railsBeforeGui.modules);
    assert.deepStrictEqual(read().settings, railsBeforeGui.settings);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: railsId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Rails GUI unlinks without changing prior configuration', () => assert.deepStrictEqual(read(), railsBeforeGui));
  command(['link', railsId]);
  command(['link', railsId]);
  check('repeated installed Rails CLI links remain exact-once', () => assert.strictEqual(read().modules.filter(record => record.name === railsId).length, 1));
  command(['unlink', railsId]);
  command(['unlink', railsId]);
  check('repeated installed Rails CLI unlink restores prior configuration', () => assert.deepStrictEqual(read(), railsBeforeGui));
  await session([
    { action: 'browse-modules' }, { moduleId: flutterId },
    ...flutterAssets.map(asset => ({ asset })),
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses every declared Flutter README, rule, and example as static content', () => {
    for (const text of ['ID: ' + flutterId, 'Manifest name: flutter-standards',
      '# Flutter Coding Standards', 'NavigationRail', 'FutureBuilder', 'Timer.periodic',
      'Semantics', 'text scaling']) {
      assert(logs.join('\n').includes(text), 'Missing packaged Flutter GUI content: ' + text);
    }
  });
  const linksBeforeFlutterGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'flutter-standards' }, { linkNow: true },
    { selectedModules: [flutterId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links Flutter exactly once while preserving prior links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === flutterId).length, 1);
    for (const existing of linksBeforeFlutterGui) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: flutterId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks Flutter without changing prior links', () => {
    assert.deepStrictEqual(read().modules, linksBeforeFlutterGui);
  });
  command(['link', flutterId]);
  command(['link', flutterId]);
  check('repeated installed Flutter CLI linking remains exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === flutterId).length, 1);
  });
  command(['unlink', flutterId]);
  command(['unlink', flutterId]);
  check('repeated installed Flutter CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read().modules, linksBeforeFlutterGui);
  });
  const svelteBeforeGui = read();
  const svelteGuiLogStart = logs.length;
  await session([
    { action: 'browse-coding-standards' }, { moduleId: svelteId },
    ...svelteAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses every Svelte README, rule, source, and example as static content', () => {
    const rendered = logs.slice(svelteGuiLogStart).join(String.fromCharCode(10));
    assert(rendered.includes('Manifest name: svelte-standards'));
    assert(rendered.includes('Available version: 1.0.0'));
    assert(rendered.includes('Characters: ' + svelteModule.metadata.augment.characterCount));
    assert(rendered.includes('# Svelte Coding Standards'));
    assert(rendered.includes('# Sources'));
    assert(rendered.includes('# Reactivity, runes, and stores'));
    assert(rendered.includes('<form onsubmit={submitSearch}>'));
    assert(rendered.includes('Cancel search'));
    assert.deepStrictEqual(read(), svelteBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: 'svelte-framework' }, { linkNow: true },
    { selectedModules: [svelteId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links Svelte exactly once while preserving prior project configuration', () => {
    assert.strictEqual(read().modules.filter(record => record.name === svelteId).length, 1);
    for (const existing of svelteBeforeGui.modules) assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing);
    assert.deepStrictEqual(read().settings, svelteBeforeGui.settings);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: svelteId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks Svelte without changing prior project configuration', () => {
    assert.deepStrictEqual(read(), svelteBeforeGui);
  });
  command(['link', svelteId]);
  command(['link', svelteId]);
  check('repeated installed Svelte CLI linking remains exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === svelteId).length, 1);
  });
  command(['unlink', svelteId]);
  command(['unlink', svelteId]);
  check('repeated installed Svelte CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read(), svelteBeforeGui);
  });
  const scalaBeforeGui = read().modules;
  const scalaGuiLogStart = logs.length;
  await session([
    { action: 'browse-coding-standards' }, { moduleId: scalaId },
    ...scalaAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses every declared Scala README, rule, and example as static content', () => {
    const rendered = logs.slice(scalaGuiLogStart).join('\n');
    assert(rendered.includes('Manifest name: scala-standards'));
    assert(rendered.includes('# Scala Coding Standards'));
    assert(rendered.includes('enum DeliveryState'));
    assert.deepStrictEqual(read().modules, scalaBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: 'Scala' }, { linkNow: true },
    { selectedModules: [scalaId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links Scala exactly once while preserving prior links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === scalaId).length, 1);
    for (const existing of scalaBeforeGui) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: scalaId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks Scala without changing prior links', () => {
    assert.deepStrictEqual(read().modules, scalaBeforeGui);
  });
  command(['link', scalaId]);
  command(['link', scalaId]);
  check('repeated installed Scala CLI linking remains exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === scalaId).length, 1);
  });
  command(['unlink', scalaId]);
  command(['unlink', scalaId]);
  check('repeated installed Scala CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read().modules, scalaBeforeGui);
  });
  const haskellBeforeGui = read();
  const haskellGuiLogStart = logs.length;
  await session([
    { action: 'browse-coding-standards' }, { moduleId: haskellId },
    ...haskellAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses every declared Haskell README, rule, and example as static content', () => {
    const rendered = logs.slice(haskellGuiLogStart).join('\n');
    assert(rendered.includes('Manifest name: haskell-standards'));
    assert(rendered.includes('# Haskell Coding Standards'));
    assert(rendered.includes('module Quantity'));
    assert(rendered.includes('cabal.project'));
    assert.deepStrictEqual(read(), haskellBeforeGui);
  });
  let haskellSearchChoice = false;
  await session([
    { action: 'search' }, { searchTerm: 'Haskell' }, { linkNow: true },
    { selectedModules: [haskellId] }, { confirm: false }, { action: 'exit' }
  ], questions => {
    const checkbox = questions.find(question => question.name === 'selectedModules');
    if (checkbox) haskellSearchChoice = checkbox.choices.some(choice => choice.value === haskellId);
  });
  check('installed Haskell GUI search offers its canonical choice and cancellation writes nothing', () => {
    assert(haskellSearchChoice);
    assert.deepStrictEqual(read(), haskellBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: haskellId }, { linkNow: true },
    { selectedModules: [haskellId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links Haskell exactly once while preserving prior links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === haskellId).length, 1);
    for (const existing of haskellBeforeGui.modules) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: haskellId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks Haskell without changing prior project configuration', () => {
    assert.deepStrictEqual(read(), haskellBeforeGui);
  });
  command(['link', haskellId]);
  command(['link', haskellId]);
  check('repeated installed Haskell CLI linking remains exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === haskellId).length, 1);
  });
  command(['unlink', haskellId]);
  command(['unlink', haskellId]);
  check('repeated installed Haskell CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read(), haskellBeforeGui);
  });
  const tensorflowBeforeGui = read();
  const tensorflowGuiLogStart = logs.length;
  await session([
    { action: 'browse-coding-standards' }, { moduleId: tensorflowId },
    ...tensorflowAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses TensorFlow rules, examples, source links, and instructions as static content', () => {
    const rendered = logs.slice(tensorflowGuiLogStart).join('\n');
    assert(rendered.includes('Manifest name: tensorflow-standards'));
    assert(rendered.includes('# TensorFlow Coding Standards'));
    assert(rendered.includes('train_and_round_trip'));
    assert(rendered.includes('tensorflow.org'));
    assert.deepStrictEqual(read(), tensorflowBeforeGui);
  });
  let tensorflowSearchChoice = false;
  await session([
    { action: 'search' }, { searchTerm: 'Keras' }, { linkNow: true },
    { selectedModules: [tensorflowId] }, { confirm: false }, { action: 'exit' }
  ], questions => {
    const checkbox = questions.find(question => question.name === 'selectedModules');
    if (checkbox) tensorflowSearchChoice = checkbox.choices.some(choice => choice.value === tensorflowId);
  });
  check('installed TensorFlow GUI search offers its canonical choice and cancellation writes nothing', () => {
    assert(tensorflowSearchChoice);
    assert.deepStrictEqual(read(), tensorflowBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: tensorflowId }, { linkNow: true },
    { selectedModules: [tensorflowId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links TensorFlow exactly once while preserving prior links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === tensorflowId).length, 1);
    for (const existing of tensorflowBeforeGui.modules) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: tensorflowId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks TensorFlow without changing prior project configuration', () => {
    assert.deepStrictEqual(read(), tensorflowBeforeGui);
  });
  command(['link', tensorflowId]);
  command(['link', tensorflowId]);
  check('repeated installed TensorFlow CLI linking remains exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === tensorflowId).length, 1);
  });
  command(['unlink', tensorflowId]);
  command(['unlink', tensorflowId]);
  check('repeated installed TensorFlow CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read(), tensorflowBeforeGui);
  });
  const ansibleBeforeGui = read();
  const ansibleGuiLogStart = logs.length;
  await session([
    { action: 'browse-modules' }, { moduleId: ansibleId },
    ...ansibleAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Ansible README, rules, sources, and examples as static text', () => {
    const rendered = logs.slice(ansibleGuiLogStart).join('\n');
    for (const text of ['Manifest name: ansible-standards', '# Ansible Coding Standards',
      'Official Ansible documentation was checked on 2026-12-20', 'ansible.builtin.template', 'vault_api_token']) {
      assert(rendered.includes(text), 'Missing packaged Ansible GUI content: ' + text);
    }
    assert.deepStrictEqual(read(), ansibleBeforeGui);
  });
  let ansibleSearchChoice = false;
  await session([
    { action: 'search' }, { searchTerm: 'Ansible' }, { linkNow: true },
    { selectedModules: [ansibleId] }, { confirm: false }, { action: 'exit' }
  ], questions => {
    const checkbox = questions.find(question => question.name === 'selectedModules');
    if (checkbox) ansibleSearchChoice = checkbox.choices.some(choice => choice.value === ansibleId);
  });
  check('installed Ansible GUI search offers its canonical choice and cancellation writes nothing', () => {
    assert(ansibleSearchChoice);
    assert.deepStrictEqual(read(), ansibleBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: ansibleId }, { linkNow: true },
    { selectedModules: [ansibleId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: ansibleId }, { asset: 'README.md' },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI links Ansible once, refreshes linked state, unlinks it, and preserves prior project data', () => {
    assert(logs.join('\n').includes('Linked version: 1.0.0'));
    assert.deepStrictEqual(read(), ansibleBeforeGui);
  });
  command(['link', ansibleId]);
  command(['link', ansibleId]);
  check('repeated installed Ansible CLI linking remains exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === ansibleId).length, 1);
  });
  command(['unlink', ansibleId]);
  command(['unlink', ansibleId]);
  check('repeated installed Ansible CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read(), ansibleBeforeGui);
  });
  const matlabBeforeGui = read();
  const matlabGuiLogStart = logs.length;
  await session([
    { action: 'browse-coding-standards' }, { moduleId: matlabId },
    ...matlabAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses each declared MATLAB asset as static text', () => {
    const rendered = logs.slice(matlabGuiLogStart).join(String.fromCharCode(10));
    assert(rendered.includes('Manifest name: matlab-standards'));
    assert(rendered.includes('Available version: 1.0.0'));
    assert(rendered.includes('Characters: ' + matlabModule.metadata.augment.characterCount));
    assert(rendered.includes('# MATLAB Coding Standards'));
    assert(rendered.includes('# MATLAB source references'));
    assert(rendered.includes('GNU Octave is a separate implementation'));
    assert(rendered.includes('function result = scale_rows(values, weights)'));
    assert.deepStrictEqual(read(), matlabBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: 'matlab-standards' }, { linkNow: true },
    { selectedModules: [matlabId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links MATLAB once while preserving project settings', () => {
    assert.strictEqual(read().modules.filter(record => record.name === matlabId).length, 1);
    for (const existing of matlabBeforeGui.modules) assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing);
    assert.deepStrictEqual(read().settings, matlabBeforeGui.settings);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: matlabId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks MATLAB without changing project settings', () => {
    assert.deepStrictEqual(read(), matlabBeforeGui);
  });
  command(['link', matlabId]);
  command(['link', matlabId]);
  check('repeated installed MATLAB CLI links remain exact-once', () => {
    assert.strictEqual(read().modules.filter(record => record.name === matlabId).length, 1);
  });
  command(['unlink', matlabId]);
  command(['unlink', matlabId]);
  check('repeated installed MATLAB CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read(), matlabBeforeGui);
  });
  let browsedCodingStandardIds = [];
  await session([
    { action: 'browse-coding-standards' }, { moduleId: 'coding-standards/perl' },
    { asset: 'README.md' }, { asset: 'rules/perl-standards.md' }, { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleList = questions.find(question => question.name === 'moduleId');
    if (moduleList) browsedCodingStandardIds = moduleList.choices.map(choice => choice.value).filter(value => requestedCodingStandards.includes(value));
  });
  check('installed GUI category browsing includes every requested coding standard and reads Perl guidance', () => {
    assert.deepStrictEqual([...browsedCodingStandardIds].sort(), [...requestedCodingStandards].sort());
    assert(logs.join('\n').includes('Manifest name: perl-standards'));
    assert(logs.join('\n').includes('# Perl Coding Standard'));
  });
  const packagedNodejs = discoverModules().find(module => module.fullName === nodejsId);
  assert(packagedNodejs, 'Packaged Node.js module disappeared before GUI browsing');
  const packagedNodejsAssets = getGuiModuleAssets(packagedNodejs);
  const nodejsBeforeGui = read();
  const nodejsGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'Node.js' }, { linkNow: false }, { viewDetails: true },
    { moduleId: nodejsId }, { asset: 'README.md' },
    { asset: 'rules/05-filesystem-streams-and-process-boundaries.md' },
    { asset: 'examples/README.md' }, { asset: 'examples/safe-child-process.cjs' }, { asset: 'back' },
    { action: 'search' }, { searchTerm: 'nodejs-standards' }, { linkNow: true },
    { selectedModules: [nodejsId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'nodejs' }, { linkNow: true },
    { selectedModules: [nodejsId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: nodejsId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI searches, previews static Node.js assets, and cancels, links, and unlinks without changing unrelated project state', () => {
    const nodejsGuiOutput = logs.slice(nodejsGuiLogStart).join('\n');
    assert(packagedNodejsAssets.includes('README.md'));
    assert(packagedNodejsAssets.includes('examples/README.md'));
    assert(packagedNodejsAssets.includes('examples/safe-child-process.cjs'));
    for (const asset of ['README.md', 'rules/05-filesystem-streams-and-process-boundaries.md',
      'examples/README.md', 'examples/safe-child-process.cjs']) {
      const content = fs.readFileSync(path.join(packagedNodejs.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged Node.js GUI asset ${asset}`);
      assert(nodejsGuiOutput.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display Node.js asset ${asset}`);
    }
    for (const text of ['ID: ' + nodejsId, 'Manifest name: nodejs-standards',
      '# Node.js Coding Standards', 'shell: false']) {
      assert(nodejsGuiOutput.includes(text), `Installed GUI did not show ${text}`);
    }
    assert.deepStrictEqual(read(), nodejsBeforeGui, 'Node.js GUI flow did not restore the original project config');
    assert.deepStrictEqual(read().modules, nodejsBeforeGui.modules);
    assert.strictEqual(read().settings.custom, true);
    assertDependenciesUnchanged();
  });
  const packagedVue = discoverModules().find(module => module.fullName === vueId);
  assert(packagedVue, 'Packaged Vue module disappeared before GUI browsing');
  const packagedVueAssets = getGuiModuleAssets(packagedVue);
  const vueBeforeGui = read();
  const vueGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'vue-standards' }, { linkNow: false },
    { viewDetails: true }, { moduleId: vueId },
    { asset: 'README.md' }, { asset: 'rules/06-security-boundaries.md' },
    { asset: 'examples/README.md' }, { asset: 'examples/AccessibleSearchForm.vue' }, { asset: 'back' },
    { action: 'search' }, { searchTerm: 'vue-sfc' }, { linkNow: true },
    { selectedModules: [vueId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'Vue' }, { linkNow: true },
    { selectedModules: [vueId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: vueId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI searches, browses static Vue assets, and cancels, links, and unlinks while preserving project state', () => {
    const vueGuiOutput = logs.slice(vueGuiLogStart).join('\n');
    assert(packagedVueAssets.includes('README.md'));
    assert(packagedVueAssets.includes('examples/README.md'));
    assert(packagedVueAssets.includes('examples/AccessibleSearchForm.vue'));
    for (const asset of ['README.md', 'rules/06-security-boundaries.md', 'examples/README.md', 'examples/AccessibleSearchForm.vue']) {
      const content = fs.readFileSync(path.join(packagedVue.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged Vue GUI asset ${asset}`);
      assert(vueGuiOutput.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display Vue asset ${asset}`);
    }
    for (const text of ['ID: ' + vueId, 'Manifest name: vue-standards', '# Vue Coding Standards', 'role="status"']) {
      assert(vueGuiOutput.includes(text), `Installed GUI did not show ${text}`);
    }
    assert.deepStrictEqual(read(), vueBeforeGui, 'Vue GUI flow did not restore the original project config');
    assert.deepStrictEqual(read().modules, vueBeforeGui.modules);
    assert.strictEqual(read().settings.custom, true);
    assertDependenciesUnchanged();
  });
  const packagedGraphql = discoverModules().find(module => module.fullName === graphqlId);
  assert(packagedGraphql, 'Packaged GraphQL module disappeared before GUI browsing');
  const packagedGraphqlAssets = getGuiModuleAssets(packagedGraphql);
  const graphqlBeforeGui = read();
  const graphqlGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'gql' }, { linkNow: false }, { viewDetails: true }, { moduleId: graphqlId },
    { asset: 'README.md' }, { asset: 'rules/04-resolvers-context-and-data-access.md' },
    { asset: 'examples/README.md' }, { asset: 'examples/schema.graphql' }, { asset: 'back' },
    { action: 'search' }, { searchTerm: 'GraphQL' }, { linkNow: true },
    { selectedModules: [graphqlId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'graphql-standards' }, { linkNow: true },
    { selectedModules: [graphqlId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: graphqlId }, { asset: 'manage' }, { selectedModules: [graphqlId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI searches, browses static GraphQL assets, cancels, links, repeats, and unlinks safely', () => {
    const graphqlGuiOutput = logs.slice(graphqlGuiLogStart).join('\n');
    assert(packagedGraphqlAssets.includes('README.md'));
    assert(packagedGraphqlAssets.includes('examples/README.md'));
    for (const asset of ['README.md', 'rules/04-resolvers-context-and-data-access.md', 'examples/README.md', 'examples/schema.graphql']) {
      const content = fs.readFileSync(path.join(packagedGraphql.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged GraphQL GUI asset ${asset}`);
      assert(compactText(graphqlGuiOutput).includes(compactText(content).slice(0, 100)), `GUI did not display GraphQL asset ${asset}`);
    }
    for (const text of ['ID: ' + graphqlId, 'Manifest name: graphql-standards', '# GraphQL Coding Standards',
      'Linked version: 1.0.0', 'Linked version: (not linked)', 'No changes made.', 'Cancelled.']) {
      assert(graphqlGuiOutput.includes(text), `Installed GUI did not show ${text}`);
    }
    assert.deepStrictEqual(read(), graphqlBeforeGui, 'GraphQL GUI flow did not restore the original project config');
    assert.deepStrictEqual(read().modules, graphqlBeforeGui.modules);
    assert.strictEqual(read().settings.custom, true);
    assertDependenciesUnchanged();
  });
  const packagedNextjs = discoverModules().find(module => module.fullName === nextjsId);
  assert(packagedNextjs, 'Packaged Next.js module disappeared before GUI browsing');
  const packagedNextjsAssets = getGuiModuleAssets(packagedNextjs);
  const nextjsBeforeGui = read();
  const nextjsGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'Next.js' }, { linkNow: false }, { viewDetails: true },
    { moduleId: nextjsId }, { asset: 'README.md' }, { asset: 'rules/05-security-and-trust-boundaries.md' },
    { asset: 'examples/README.md' }, { asset: 'examples/validated-route.ts' }, { asset: 'back' },
    { action: 'search' }, { searchTerm: 'nextjs' }, { linkNow: true },
    { selectedModules: [nextjsId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'Next.js' }, { linkNow: true },
    { selectedModules: [nextjsId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: nextjsId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI searches, browses static Next.js assets, and cancels, links, and unlinks while preserving project state', () => {
    const nextjsGuiOutput = logs.slice(nextjsGuiLogStart).join('\n');
    assert(packagedNextjsAssets.includes('README.md'));
    assert(packagedNextjsAssets.includes('examples/README.md'));
    for (const asset of ['README.md', 'rules/05-security-and-trust-boundaries.md', 'examples/README.md', 'examples/validated-route.ts']) {
      const content = fs.readFileSync(path.join(packagedNextjs.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged Next.js GUI asset ${asset}`);
      assert(nextjsGuiOutput.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display Next.js asset ${asset}`);
    }
    for (const text of ['ID: ' + nextjsId, 'Manifest name: nextjs-standards', '# Next.js Coding Standards', 'export function GET']) {
      assert(nextjsGuiOutput.includes(text), `Installed GUI did not show ${text}`);
    }
    assert.deepStrictEqual(read(), nextjsBeforeGui, 'Next.js GUI flow did not restore the original project config');
    assert.deepStrictEqual(read().modules, nextjsBeforeGui.modules);
    assert.strictEqual(read().settings.custom, true);
    assertDependenciesUnchanged();
  });
  const packagedDocker = discoverModules().find(module => module.fullName === dockerId);
  const dockerBeforeGui = read();
  check('installed Docker module metadata, complete assets, exact count, validation, and CLI discovery survive packaging', () => {
    assert(packagedDocker, 'Packaged Docker module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedDocker.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedDocker.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedDocker.path).sort();
    assert.strictEqual(manifest.name, 'docker');
    assert.strictEqual(manifest.displayName, 'Docker and Compose Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged Docker inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), [...packagedDocker.rules].sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), [...packagedDocker.examples].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedDocker.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'Docker module exceeds the module character limit');
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedDocker.path, file)).isFile(), `Missing packaged Docker file: ${file}`);
    const assets = getGuiModuleAssets(packagedDocker);
    for (const asset of ['README.md', 'rules/01-baselines-and-dockerfiles.md', 'rules/05-compose-configuration-and-state.md',
      'examples/README.md', 'examples/Dockerfile', 'examples/dockerignore.example', 'examples/compose.yaml']) {
      assert(assets.includes(asset), `Packaged Docker GUI does not expose ${asset}`);
    }
    assert(command(['validate', dockerId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', dockerId, 'README.md', '--format', 'text']).stdout.includes('# Docker and Compose Guidance'));
    assert(command(['show', dockerId, 'examples/Dockerfile', '--format', 'text']).stdout.includes('ENTRYPOINT ["node", "dist/server.js"]'));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${dockerId}\``).length - 1, 1);
    assert(!dockerBeforeGui.modules.some(record => record.name === dockerId), 'Docker was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const dockerGuiLogStart = logs.length;
  let dockerChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'Containerfile' }, { linkNow: false }, { viewDetails: true },
    { moduleId: dockerId }, { asset: 'README.md' }, { asset: 'rules/03-image-trust-and-build-security.md' },
    { asset: 'examples/Dockerfile' }, { asset: 'examples/dockerignore.example' }, { asset: 'examples/compose.yaml' },
    { asset: 'manage' }, { selectedModules: [dockerId] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'selectedModules');
    if (selector) dockerChoiceCount = selector.choices.filter(choice => choice.value === dockerId).length;
  });
  check('installed GUI searches, browses, selects, and links Docker while preserving sibling configuration', () => {
    const output = logs.slice(dockerGuiLogStart).join('\n');
    assert.strictEqual(dockerChoiceCount, 1, 'Docker is not a unique installed GUI selection');
    for (const text of ['ID: ' + dockerId, '# Docker and Compose Guidance', '# Image Trust and Build Security',
      'ENTRYPOINT ["node", "dist/server.js"]', '**/node_modules', 'service_healthy']) {
      assert(output.includes(text), `Installed Docker GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === dockerId).length, 1);
    for (const existing of dockerBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `Docker GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, dockerBeforeGui.settings);
    assertDependenciesUnchanged();
  });
  const dockerAfterLink = read();
  await session([
    { action: 'search' }, { searchTerm: 'docker-compose' }, { linkNow: true },
    { selectedModules: [dockerId] }, { action: 'exit' }
  ]);
  check('installed GUI repeated Docker linking remains singular and preserves sibling modules', () => {
    assert.strictEqual(read().modules.filter(record => record.name === dockerId).length, 1);
    for (const existing of dockerBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing);
    }
    assert.strictEqual(read().settings.custom, true);
    assertDependenciesUnchanged();
  });
  await session([
    { action: 'browse-modules' }, { moduleId: dockerId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI cancellation leaves the Docker link and siblings unchanged', () => {
    assert.deepStrictEqual(read(), dockerAfterLink);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: dockerId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  command(['unlink', dockerId]);
  command(['unlink', dockerId]);
  check('installed GUI unlinks Docker and repeated unlink keeps original sibling configuration', () => {
    assert.deepStrictEqual(read(), dockerBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedKubernetes = discoverModules().find(module => module.fullName === kubernetesId);
  const kubernetesBeforeGui = read();
  check('installed Kubernetes module metadata, complete assets, exact count, validation, and CLI discovery survive packaging', () => {
    assert(packagedKubernetes, 'Packaged Kubernetes module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedKubernetes.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedKubernetes.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedKubernetes.path).sort();
    assert.strictEqual(manifest.name, 'kubernetes');
    assert.strictEqual(manifest.displayName, 'Kubernetes Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.type, manifest.type);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged Kubernetes inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), [...packagedKubernetes.rules].sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), [...packagedKubernetes.examples].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedKubernetes.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'Kubernetes module exceeds the module character limit');
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedKubernetes.path, file)).isFile(), `Missing packaged Kubernetes file: ${file}`);
    const assets = getGuiModuleAssets(packagedKubernetes);
    for (const asset of ['README.md', 'rules/01-api-and-manifest-baselines.md',
      'rules/09-validation-observability-and-operations.md', 'examples/README.md',
      'examples/application.yaml', 'examples/network-policy.yaml']) {
      assert(assets.includes(asset), `Packaged Kubernetes GUI does not expose ${asset}`);
    }
    assert(command(['validate', kubernetesId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', kubernetesId, 'README.md', '--format', 'text']).stdout.includes('# Kubernetes Guidance'));
    assert(command(['show', kubernetesId, 'examples/application.yaml', '--format', 'text']).stdout.includes('PodDisruptionBudget'));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${kubernetesId}\``).length - 1, 1);
    assert(!kubernetesBeforeGui.modules.some(record => record.name === kubernetesId), 'Kubernetes was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const kubernetesGuiLogStart = logs.length;
  let kubernetesChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'k8s' }, { linkNow: false }, { viewDetails: true },
    { moduleId: kubernetesId }, { asset: 'README.md' }, { asset: 'rules/02-workload-controllers-and-rollouts.md' },
    { asset: 'rules/09-validation-observability-and-operations.md' }, { asset: 'examples/README.md' },
    { asset: 'examples/application.yaml' }, { asset: 'examples/network-policy.yaml' },
    { asset: 'manage' }, { selectedModules: [kubernetesId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'selectedModules');
    if (selector) kubernetesChoiceCount = selector.choices.filter(choice => choice.value === kubernetesId).length;
  });
  check('installed GUI searches and browses Kubernetes assets, then links without changing sibling configuration', () => {
    const output = logs.slice(kubernetesGuiLogStart).join('\n');
    assert.strictEqual(kubernetesChoiceCount, 1, 'Kubernetes is not a unique installed GUI selection');
    for (const text of ['ID: ' + kubernetesId, '# Kubernetes Guidance', '# Workload Controllers and Rollouts',
      '# Validation, Observability, and Operations', '# Kubernetes guidance examples', 'PodDisruptionBudget', 'NetworkPolicy']) {
      assert(output.includes(text), `Installed Kubernetes GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === kubernetesId).length, 1);
    for (const existing of kubernetesBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `Kubernetes GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, kubernetesBeforeGui.settings);
    assertDependenciesUnchanged();
  });
  const kubernetesAfterLink = read();
  await session([
    { action: 'search' }, { searchTerm: 'Kubernetes' }, { linkNow: true },
    { selectedModules: [kubernetesId] }, { action: 'exit' }
  ]);
  check('installed GUI repeated Kubernetes linking remains singular and preserves siblings', () => {
    assert.strictEqual(read().modules.filter(record => record.name === kubernetesId).length, 1);
    for (const existing of kubernetesBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing);
    }
    assert.deepStrictEqual(read().settings, kubernetesBeforeGui.settings);
    assertDependenciesUnchanged();
  });
  await session([
    { action: 'browse-modules' }, { moduleId: kubernetesId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI cancellation keeps the Kubernetes link and siblings unchanged', () => {
    assert.deepStrictEqual(read(), kubernetesAfterLink);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: kubernetesId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  command(['link', kubernetesId]);
  command(['link', kubernetesId]);
  command(['unlink', kubernetesId]);
  command(['unlink', kubernetesId]);
  check('installed Kubernetes GUI and CLI unlink repeatedly and preserve original sibling configuration', () => {
    assert.deepStrictEqual(read(), kubernetesBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedPostgresql = discoverModules().find(module => module.fullName === postgresqlId);
  const postgresqlBeforeGui = read();
  check('installed PostgreSQL module metadata, complete assets, exact count, validation, and CLI discovery survive packaging', () => {
    assert(packagedPostgresql, 'Packaged PostgreSQL module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedPostgresql.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedPostgresql.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedPostgresql.path).sort();
    assert.strictEqual(manifest.name, 'postgresql');
    assert.strictEqual(manifest.displayName, 'PostgreSQL Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `PostgreSQL metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged PostgreSQL inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), [...packagedPostgresql.rules].sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), [...packagedPostgresql.examples].sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedPostgresql.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'PostgreSQL module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedPostgresql.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert(fs.readFileSync(path.join(packagedPostgresql.path, 'sources.md'), 'utf8').includes('checked on 2026-12-17'));
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedPostgresql.path, file)).isFile(), `Missing packaged PostgreSQL file: ${file}`);
    const assets = getGuiModuleAssets(packagedPostgresql);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', postgresqlId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', postgresqlId, 'README.md', '--format', 'text']).stdout.includes('# PostgreSQL Guidance'));
    assert(command(['show', postgresqlId, 'examples/query-and-planning.sql', '--format', 'text']).stdout.includes('EXPLAIN (COSTS, VERBOSE)'));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${postgresqlId}\``).length - 1, 1);
    assert(!postgresqlBeforeGui.modules.some(record => record.name === postgresqlId), 'PostgreSQL was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const postgresqlGuiLogStart = logs.length;
  let postgresqlChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'pgsql' }, { linkNow: false }, { viewDetails: true },
    { moduleId: postgresqlId },
    ...getGuiModuleAssets(packagedPostgresql).map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [postgresqlId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) postgresqlChoiceCount = selector.choices.filter(choice => choice.value === postgresqlId).length;
  });
  check('installed GUI searches PostgreSQL, reads every static asset, and links while preserving sibling configuration', () => {
    const output = logs.slice(postgresqlGuiLogStart).join('\n');
    assert.strictEqual(postgresqlChoiceCount, 1, 'PostgreSQL is not a unique installed GUI result');
    for (const asset of getGuiModuleAssets(packagedPostgresql)) {
      const content = fs.readFileSync(path.join(packagedPostgresql.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged PostgreSQL GUI asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display PostgreSQL asset ${asset}`);
    }
    for (const text of ['ID: ' + postgresqlId, 'Manifest name: postgresql', '# PostgreSQL Guidance', 'serialization failures']) {
      assert(output.includes(text), `Installed PostgreSQL GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === postgresqlId).length, 1);
    for (const existing of postgresqlBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `PostgreSQL GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, postgresqlBeforeGui.settings);
    assert.deepStrictEqual(read().custom, postgresqlBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const postgresqlAfterLink = read();
  await session([
    { action: 'browse-modules' }, { moduleId: postgresqlId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed PostgreSQL GUI cancellation and unlink preserve original configuration', () => {
    assert.deepStrictEqual(postgresqlAfterLink.modules.filter(record => record.name === postgresqlId).length, 1);
    assert.deepStrictEqual(read(), postgresqlBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedRedis = discoverModules().find(module => module.fullName === redisId);
  const redisBeforeGui = read();
  check('installed Redis module metadata, nested assets, exact count, validation, search aliases, and package inventory survive', () => {
    assert(packagedRedis, 'Packaged Redis module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedRedis.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedRedis.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedRedis.path).sort();
    assert.strictEqual(manifest.name, 'redis');
    assert.strictEqual(manifest.displayName, 'Redis Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `Redis metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged Redis inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), listModuleFiles(path.join(packagedRedis.path, 'rules')).sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), listModuleFiles(path.join(packagedRedis.path, 'examples')).sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedRedis.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'Redis module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedRedis.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert(fs.readFileSync(path.join(packagedRedis.path, 'sources.md'), 'utf8').includes('Checked on 2026-12-17'));
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedRedis.path, file)).isFile(), `Missing packaged Redis file: ${file}`);
    const assets = getGuiModuleAssets(packagedRedis);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', redisId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', redisId, 'README.md', '--format', 'text']).stdout.includes('# Redis Guidance'));
    assert(command(['show', redisId, 'examples/patterns/fixed-window-rate-limit.lua', '--format', 'text']).stdout.includes('redis.call("INCR"'));
    for (const query of ['Redis', 'redis-cache', 'Redis Open Source', 'redis streams', 'redis acl', redisId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${redisId}`), `Packaged CLI search missed Redis for ${query}`);
      assert.strictEqual(result.split(`Module: ${redisId}`).length - 1, 1, `Packaged CLI duplicated Redis for ${query}`);
    }
    assert(!command(['search', 'unlisted-redis-alias']).stdout.includes(`Module: ${redisId}`));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${redisId}\``).length - 1, 1);
    assert(!redisBeforeGui.modules.some(record => record.name === redisId), 'Redis was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const packagedRedisAssets = getGuiModuleAssets(packagedRedis);
  const redisGuiLogStart = logs.length;
  let redisChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'redis-cache' }, { linkNow: false }, { viewDetails: true },
    { moduleId: redisId },
    ...packagedRedisAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [redisId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) redisChoiceCount = selector.choices.filter(choice => choice.value === redisId).length;
  });
  check('installed GUI searches Redis, reads every nested static asset, and links while preserving sibling configuration', () => {
    const output = logs.slice(redisGuiLogStart).join('\n');
    assert.strictEqual(redisChoiceCount, 1, 'Redis is not a unique installed GUI result');
    for (const asset of packagedRedisAssets) {
      const content = fs.readFileSync(path.join(packagedRedis.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged Redis GUI asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display Redis asset ${asset}`);
    }
    for (const text of ['ID: ' + redisId, 'Manifest name: redis', '# Redis Guidance', 'Redis Open Source']) {
      assert(output.includes(text), `Installed Redis GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === redisId).length, 1);
    for (const existing of redisBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `Redis GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, redisBeforeGui.settings);
    assert.deepStrictEqual(read().custom, redisBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const redisAfterLink = read();
  await session([
    { action: 'browse-modules' }, { moduleId: redisId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'manage' },
    { selectedModules: [] }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Redis GUI cancellation, unlink, repeat unlink, and sibling preservation pass', () => {
    assert.strictEqual(redisAfterLink.modules.filter(record => record.name === redisId).length, 1);
    assert.deepStrictEqual(read(), redisBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedMongodb = discoverModules().find(module => module.fullName === mongodbId);
  const mongodbBeforeGui = read();
  check('installed MongoDB metadata, full inventory, static assets, count, validation, and catalog survive packaging', () => {
    assert(packagedMongodb, 'Packaged MongoDB module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedMongodb.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedMongodb.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedMongodb.path).sort();
    assert.strictEqual(manifest.name, 'mongodb');
    assert.strictEqual(manifest.displayName, 'MongoDB Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `MongoDB metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged MongoDB inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), listModuleFiles(path.join(packagedMongodb.path, 'rules')).sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), listModuleFiles(path.join(packagedMongodb.path, 'examples')).sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedMongodb.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'MongoDB module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedMongodb.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert(fs.readFileSync(path.join(packagedMongodb.path, 'sources.md'), 'utf8').includes('Checked on 2026-12-19'));
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedMongodb.path, file)).isFile(), `Missing packaged MongoDB file: ${file}`);
    const assets = getGuiModuleAssets(packagedMongodb);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', mongodbId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', mongodbId, 'README.md', '--format', 'text']).stdout.includes('# MongoDB Guidance'));
    assert(command(['show', mongodbId, 'rules/04-atomicity-transactions-concerns-and-retries.md', '--format', 'text']).stdout.includes('unknown'));
    assert(command(['show', mongodbId, 'examples/query-and-index.js', '--format', 'text']).stdout.includes('executionStats'));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${mongodbId}\``).length - 1, 1);
    assert(!mongodbBeforeGui.modules.some(record => record.name === mongodbId), 'MongoDB was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const packagedMongodbAssets = getGuiModuleAssets(packagedMongodb);
  const mongodbGuiLogStart = logs.length;
  let mongodbChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'mongosh' }, { linkNow: false }, { viewDetails: true },
    { moduleId: mongodbId },
    ...packagedMongodbAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [mongodbId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) mongodbChoiceCount = selector.choices.filter(choice => choice.value === mongodbId).length;
  });
  check('installed GUI searches MongoDB, reads every static asset, and links without changing sibling configuration', () => {
    const output = logs.slice(mongodbGuiLogStart).join('\n');
    assert.strictEqual(mongodbChoiceCount, 1, 'MongoDB is not a unique installed GUI result');
    for (const asset of packagedMongodbAssets) {
      const content = fs.readFileSync(path.join(packagedMongodb.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged MongoDB GUI asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display MongoDB asset ${asset}`);
    }
    for (const text of ['ID: ' + mongodbId, 'Manifest name: mongodb', '# MongoDB Guidance', 'Server 9.0']) {
      assert(output.includes(text), `Installed MongoDB GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === mongodbId).length, 1);
    for (const existing of mongodbBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `MongoDB GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, mongodbBeforeGui.settings);
    assert.deepStrictEqual(read().custom, mongodbBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const mongodbAfterLink = read();
  await session([
    { action: 'browse-modules' }, { moduleId: mongodbId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'manage' },
    { selectedModules: [] }, { asset: 'back' }, { action: 'exit' }
  ]);
  command(['link', mongodbId]);
  command(['link', mongodbId]);
  command(['unlink', mongodbId]);
  command(['unlink', mongodbId]);
  check('installed MongoDB GUI cancellation and confirmed unlink restore the exact prior project state', () => {
    assert.strictEqual(mongodbAfterLink.modules.filter(record => record.name === mongodbId).length, 1);
    assert.deepStrictEqual(read(), mongodbBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedSupabase = discoverModules().find(module => module.fullName === supabaseId);
  const supabaseBeforeGui = read();
  check('installed Supabase metadata, full inventory, static assets, count, validation, and catalog survive packaging', () => {
    assert(packagedSupabase, 'Packaged Supabase module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedSupabase.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedSupabase.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedSupabase.path).sort();
    assert.strictEqual(manifest.name, 'supabase');
    assert.strictEqual(manifest.displayName, 'Supabase Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `Supabase metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged Supabase inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), listModuleFiles(path.join(packagedSupabase.path, 'rules')).sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), listModuleFiles(path.join(packagedSupabase.path, 'examples')).sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedSupabase.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'Supabase module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedSupabase.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert(fs.readFileSync(path.join(packagedSupabase.path, 'sources.md'), 'utf8').includes('sources checked on 2026-12-24'));
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedSupabase.path, file)).isFile(), `Missing packaged Supabase file: ${file}`);
    const assets = getGuiModuleAssets(packagedSupabase);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', supabaseId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', supabaseId, 'README.md', '--format', 'text']).stdout.includes('# Supabase Guidance'));
    assert(command(['show', supabaseId, 'rules/04-data-api-grants-and-row-security.md', '--format', 'text']).stdout.includes('RLS'));
    assert(command(['show', supabaseId, 'examples/migrations/notes-policies.sql', '--format', 'text']).stdout.includes('auth.uid()'));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${supabaseId}\``).length - 1, 1);
    assert(!supabaseBeforeGui.modules.some(record => record.name === supabaseId), 'Supabase was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const packagedSupabaseAssets = getGuiModuleAssets(packagedSupabase);
  const supabaseGuiLogStart = logs.length;
  let supabaseChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'Supabase' }, { linkNow: false }, { viewDetails: true },
    { moduleId: supabaseId },
    ...packagedSupabaseAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [supabaseId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) supabaseChoiceCount = selector.choices.filter(choice => choice.value === supabaseId).length;
  });
  check('installed GUI searches Supabase, reads every static asset, and links without changing sibling configuration', () => {
    const output = logs.slice(supabaseGuiLogStart).join('\n');
    assert.strictEqual(supabaseChoiceCount, 1, 'Supabase is not a unique installed GUI result');
    for (const asset of packagedSupabaseAssets) {
      const content = fs.readFileSync(path.join(packagedSupabase.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged Supabase GUI asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display Supabase asset ${asset}`);
    }
    for (const text of ['ID: ' + supabaseId, 'Manifest name: supabase', '# Supabase Guidance', 'publishable key']) {
      assert(output.includes(text), `Installed Supabase GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === supabaseId).length, 1);
    for (const existing of supabaseBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `Supabase GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, supabaseBeforeGui.settings);
    assert.deepStrictEqual(read().custom, supabaseBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const supabaseAfterLink = read();
  await session([
    { action: 'browse-modules' }, { moduleId: supabaseId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'manage' },
    { selectedModules: [] }, { asset: 'back' }, { action: 'exit' }
  ]);
  command(['link', supabaseId]);
  command(['link', supabaseId]);
  command(['unlink', supabaseId]);
  command(['unlink', supabaseId]);
  check('installed Supabase GUI cancellation and confirmed unlink restore the exact prior project state', () => {
    assert.strictEqual(supabaseAfterLink.modules.filter(record => record.name === supabaseId).length, 1);
    assert.deepStrictEqual(read(), supabaseBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedDomainAccessControl = discoverModules().find(module => module.fullName === domainAccessControlId);
  const domainAccessControlBeforeGui = read();
  check('installed Access Control domain guidance metadata, inventory, assets, count, validation, and searches survive packaging', () => {
    assert(packagedDomainAccessControl, 'Packaged Access Control domain module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedDomainAccessControl.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedDomainAccessControl.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedDomainAccessControl.path).sort();
    assert.strictEqual(manifest.name, 'access-control');
    assert.strictEqual(manifest.displayName, 'Access Control and Authorization Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.installation, { required: false, dependencies: [] });
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies', 'compatibility']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `Access Control domain metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged Access Control domain inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), listModuleFiles(path.join(packagedDomainAccessControl.path, 'rules')).sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), listModuleFiles(path.join(packagedDomainAccessControl.path, 'examples')).sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedDomainAccessControl.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'Access Control domain module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedDomainAccessControl.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert(fs.readFileSync(path.join(packagedDomainAccessControl.path, 'sources.md'), 'utf8').includes('checked on 2026-12-31'));
    for (const file of manifest.files) {
      assert(fs.statSync(path.join(packagedDomainAccessControl.path, file)).isFile(), `Missing Access Control domain file: ${file}`);
      assert(!fs.readFileSync(path.join(packagedDomainAccessControl.path, file), 'utf8').includes(String.fromCharCode(0x2014)),
        `Unexpected em dash in Access Control domain file ${file}`);
    }
    const assets = getGuiModuleAssets(packagedDomainAccessControl);
    assert.deepStrictEqual(assets, [...manifest.guiAssets].sort());
    assert(command(['validate', domainAccessControlId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', domainAccessControlId, 'README.md', '--format', 'text']).stdout.includes('# Access Control and Authorization Guidance'));
    assert(command(['show', domainAccessControlId, 'rules/01-authorization-foundations-and-policy-design.md', '--format', 'text']).stdout.includes('Deny by default'));
    assert(command(['show', domainAccessControlId, 'examples/policy-decision-table.md', '--format', 'text']).stdout.includes('Static example'));
    const exactSearch = command(['search', domainAccessControlId]).stdout;
    assert.strictEqual(exactSearch.split(`Module: ${domainAccessControlId}`).length - 1, 1);
    for (const [query, neighbor] of [
      ['security', 'domain-rules/security'],
      ['API design', 'domain-rules/api-design'],
      ['database', 'domain-rules/database'],
      ['PostgreSQL', 'domain-rules/postgresql'],
      ['Supabase', 'domain-rules/supabase']
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${neighbor}`), `Packaged search missed ${neighbor} for ${query}`);
      assert(!result.includes(`Module: ${domainAccessControlId}`), `Packaged search merged Access Control into ${query}`);
    }
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${domainAccessControlId}\``).length - 1, 1);
    assert(!domainAccessControlBeforeGui.modules.some(record => record.name === domainAccessControlId),
      'Access Control domain guidance was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const packagedDomainAccessControlAssets = getGuiModuleAssets(packagedDomainAccessControl);
  const domainAccessControlGuiLogStart = logs.length;
  let domainAccessControlChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: domainAccessControlId }, { linkNow: false }, { viewDetails: true },
    { moduleId: domainAccessControlId },
    ...packagedDomainAccessControlAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [domainAccessControlId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) domainAccessControlChoiceCount = selector.choices.filter(choice => choice.value === domainAccessControlId).length;
  });
  check('installed Access Control domain GUI searches, browses every static asset, and links without changing sibling settings', () => {
    const output = logs.slice(domainAccessControlGuiLogStart).join('\n');
    assert.strictEqual(domainAccessControlChoiceCount, 1, 'Access Control domain guidance is not a unique installed GUI result');
    for (const asset of packagedDomainAccessControlAssets) {
      const content = fs.readFileSync(path.join(packagedDomainAccessControl.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty Access Control domain asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display Access Control domain asset ${asset}`);
    }
    for (const text of ['ID: ' + domainAccessControlId, 'Manifest name: access-control', '# Access Control and Authorization Guidance']) {
      assert(output.includes(text), `Installed GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === domainAccessControlId).length, 1);
    for (const existing of domainAccessControlBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `Access Control domain GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, domainAccessControlBeforeGui.settings);
    assert.deepStrictEqual(read().custom, domainAccessControlBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const domainAccessControlAfterLink = read();
  await session([
    { action: 'browse-modules' }, { moduleId: domainAccessControlId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Access Control domain GUI cancellation makes no change', () => {
    assert.deepStrictEqual(read(), domainAccessControlAfterLink);
    assertDependenciesUnchanged();
  });
  await session([
    { action: 'browse-modules' }, { moduleId: domainAccessControlId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  command(['link', domainAccessControlId]);
  command(['link', domainAccessControlId]);
  command(['unlink', domainAccessControlId]);
  command(['unlink', domainAccessControlId]);
  check('installed Access Control domain GUI unlink and repeat CLI link operations restore the exact prior consumer state', () => {
    assert.strictEqual(domainAccessControlAfterLink.modules.filter(record => record.name === domainAccessControlId).length, 1);
    assert.deepStrictEqual(read(), domainAccessControlBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedSeo = discoverModules().find(module => module.fullName === seoId);
  const seoBeforeGui = read();
  check('installed SEO module metadata, complete assets, exact count, validation, and CLI discovery survive packaging', () => {
    assert(packagedSeo, 'Packaged SEO module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedSeo.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedSeo.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedSeo.path).sort();
    assert.strictEqual(manifest.name, 'seo');
    assert.strictEqual(manifest.displayName, 'SEO Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `SEO metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged SEO inventory differs from its manifest');
    assert.deepStrictEqual([...metadata.files.rules].sort(), listModuleFiles(path.join(packagedSeo.path, 'rules')).sort());
    assert.deepStrictEqual([...metadata.files.examples].sort(), listModuleFiles(path.join(packagedSeo.path, 'examples')).sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedSeo.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'SEO module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedSeo.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert(fs.readFileSync(path.join(packagedSeo.path, 'sources.md'), 'utf8').includes('2026-12-18'));
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedSeo.path, file)).isFile(), `Missing packaged SEO file: ${file}`);
    const assets = getGuiModuleAssets(packagedSeo);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', seoId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', seoId, 'README.md', '--format', 'text']).stdout.includes('# SEO Guidance'));
    assert(command(['show', seoId, 'examples/structured-data/article.html', '--format', 'text']).stdout.includes('"@type": "Article"'));
    for (const query of ['SEO', 'crawlability', seoId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${seoId}`), `Packaged CLI search missed SEO for ${query}`);
      const seoRows = result.split(/\r?\n/).filter(line => line.trim() === `Module: ${seoId}`);
      assert.strictEqual(seoRows.length, 1, `Packaged CLI duplicated SEO for ${query}`);
    }
    const seoSearch = command(['search', 'SEO']).stdout;
    assert(seoSearch.includes('Module: domain-rules/marketing'), 'SEO search omitted the focused marketing module');
    assert(seoSearch.includes('Module: domain-rules/seo-sales-marketing'), 'SEO search omitted the legacy combined module');
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${seoId}\``).length - 1, 1);
    assert(!seoBeforeGui.modules.some(record => record.name === seoId), 'SEO was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const packagedSeoAssets = getGuiModuleAssets(packagedSeo);
  const seoGuiLogStart = logs.length;
  let seoChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'SEO' }, { linkNow: false }, { viewDetails: true },
    { moduleId: seoId },
    ...packagedSeoAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [seoId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) seoChoiceCount = selector.choices.filter(choice => choice.value === seoId).length;
  });
  check('installed GUI searches SEO, reads every static asset, and links while preserving sibling configuration', () => {
    const output = logs.slice(seoGuiLogStart).join('\n');
    assert.strictEqual(seoChoiceCount, 1, 'SEO is not a unique installed GUI result');
    for (const asset of packagedSeoAssets) {
      const content = fs.readFileSync(path.join(packagedSeo.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged SEO GUI asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display SEO asset ${asset}`);
    }
    for (const text of ['ID: ' + seoId, 'Manifest name: seo', '# SEO Guidance', '# Content and Search Intent']) {
      assert(output.includes(text), `Installed SEO GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === seoId).length, 1);
    for (const existing of seoBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `SEO GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, seoBeforeGui.settings);
    assert.deepStrictEqual(read().custom, seoBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const seoAfterLink = read();
  await session([
    { action: 'browse-modules' }, { moduleId: seoId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed SEO GUI cancellation and unlink preserve original configuration', () => {
    assert.strictEqual(seoAfterLink.modules.filter(record => record.name === seoId).length, 1);
    assert.deepStrictEqual(read(), seoBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedNestjs = discoverModules().find(module => module.fullName === nestjsId);
  const nestjsBeforeGui = read();
  check('installed NestJS metadata, complete assets, exact count, validation, and CLI discovery survive packaging', () => {
    assert(packagedNestjs, 'Packaged NestJS module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedNestjs.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedNestjs.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    const actualFiles = listModuleFiles(packagedNestjs.path).sort();
    assert.strictEqual(manifest.name, 'nestjs-standards');
    assert.strictEqual(manifest.displayName, 'NestJS Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.framework, 'nestjs');
    assert.strictEqual(manifest.augment.category, 'coding-standards');
    assert.strictEqual(manifest.augment.framework, 'nestjs');
    assert.strictEqual(manifest.augment.autoLoad, false);
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.compatibility, metadata.compatibility);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'framework', 'tags', 'dependencies']) {
      assert.deepStrictEqual(metadata[key], manifest[key], `NestJS metadata differs for ${key}`);
    }
    assert.deepStrictEqual([...manifest.files].sort(), actualFiles, 'Packaged NestJS inventory differs from its manifest');
    assert.deepStrictEqual(metadata.files.rules.map(file => `rules/${file}`).sort(),
      manifest.files.filter(file => file.startsWith('rules/')).sort());
    assert.deepStrictEqual(metadata.files.examples.map(file => `examples/${file}`).sort(),
      manifest.files.filter(file => file.startsWith('examples/')).sort());
    assert.deepStrictEqual([...metadata.files.documentation].sort(), ['CHANGELOG.md', 'README.md', 'VERSION', 'sources.md'].sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedNestjs.path), manifest.augment.characterCount);
    assert(manifest.augment.characterCount < 50000, 'NestJS module exceeds the module character limit');
    assert.strictEqual(fs.readFileSync(path.join(packagedNestjs.path, 'VERSION'), 'utf8').trim(), manifest.version);
    assert.match(fs.readFileSync(path.join(packagedNestjs.path, 'sources.md'), 'utf8'), /checked 2026-12-17/i);
    for (const file of manifest.files) assert(fs.statSync(path.join(packagedNestjs.path, file)).isFile(), `Missing packaged NestJS file: ${file}`);
    const assets = getGuiModuleAssets(packagedNestjs);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', nestjsId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', nestjsId, 'README.md', '--format', 'text']).stdout.includes('# NestJS Coding Standards'));
    assert(command(['show', nestjsId, 'examples/orders/orders.service.ts', '--format', 'text']).stdout.includes('class OrdersService'));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split(`- **Module**: \`${nestjsId}\``).length - 1, 1);
    assert(!nestjsBeforeGui.modules.some(record => record.name === nestjsId), 'NestJS was linked before GUI selection');
    assertDependenciesUnchanged();
  });
  const packagedNestjsAssets = getGuiModuleAssets(packagedNestjs);
  const nestjsGuiLogStart = logs.length;
  let nestjsChoiceCount = 0;
  await session([
    { action: 'search' }, { searchTerm: 'Nest.js' }, { linkNow: false }, { viewDetails: true },
    { moduleId: nestjsId },
    ...packagedNestjsAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [nestjsId] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const selector = questions.find(question => question.name === 'moduleId');
    if (selector) nestjsChoiceCount = selector.choices.filter(choice => choice.value === nestjsId).length;
  });
  check('installed GUI searches NestJS, reads every static asset, and links while preserving sibling configuration', () => {
    const output = logs.slice(nestjsGuiLogStart).join('\n');
    assert.strictEqual(nestjsChoiceCount, 1, 'NestJS is not a unique installed GUI result');
    for (const asset of packagedNestjsAssets) {
      const content = fs.readFileSync(path.join(packagedNestjs.path, asset), 'utf8').trim();
      assert(content.length > 0, `Empty packaged NestJS GUI asset ${asset}`);
      assert(output.includes(content.slice(0, Math.min(content.length, 100))), `GUI did not display NestJS asset ${asset}`);
    }
    for (const text of ['ID: ' + nestjsId, 'Manifest name: nestjs-standards', '# NestJS Coding Standards',
      '# Modules, Dependency Injection, and Lifecycle', 'class OrdersService']) {
      assert(output.includes(text), `Installed NestJS GUI did not show ${text}`);
    }
    assert.strictEqual(read().modules.filter(record => record.name === nestjsId).length, 1);
    for (const existing of nestjsBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing,
        `NestJS GUI changed sibling module ${existing.name}`);
    }
    assert.deepStrictEqual(read().settings, nestjsBeforeGui.settings);
    assert.deepStrictEqual(read().custom, nestjsBeforeGui.custom);
    assertDependenciesUnchanged();
  });
  const nestjsAfterLink = read();
  await session([
    { action: 'search' }, { searchTerm: 'nestjs-standards' }, { linkNow: true },
    { selectedModules: [nestjsId] }, { action: 'exit' }
  ]);
  check('installed GUI repeated NestJS linking remains singular and preserves siblings', () => {
    assert.strictEqual(read().modules.filter(record => record.name === nestjsId).length, 1);
    for (const existing of nestjsBeforeGui.modules) {
      assert.deepStrictEqual(read().modules.find(record => record.name === existing.name), existing);
    }
    assert.deepStrictEqual(read().settings, nestjsBeforeGui.settings);
    assertDependenciesUnchanged();
  });
  await session([
    { action: 'browse-modules' }, { moduleId: nestjsId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI cancellation keeps the NestJS link and siblings unchanged', () => {
    assert.deepStrictEqual(read(), nestjsAfterLink);
    assertDependenciesUnchanged();
  });
  await session([
    { action: 'browse-modules' }, { moduleId: nestjsId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  command(['link', nestjsId]);
  command(['link', nestjsId]);
  command(['unlink', nestjsId]);
  command(['unlink', nestjsId]);
  check('installed GUI and repeated CLI link operations restore original NestJS consumer configuration', () => {
    assert.deepStrictEqual(read(), nestjsBeforeGui);
    assertDependenciesUnchanged();
  });
  const packagedKotlin = discoverModules().find(module => module.fullName === kotlinId);
  assert(packagedKotlin, 'Packaged Kotlin module disappeared before GUI browsing');
  const packagedKotlinAssets = getGuiModuleAssets(packagedKotlin);
  await session([
    { action: 'browse-coding-standards' }, { moduleId: kotlinId },
    ...packagedKotlinAssets.map(asset => ({ asset })),
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses all Kotlin README, rules, and examples as static content', () => {
    const guiOutput = logs.join('\n');
    assert(packagedKotlinAssets.includes('README.md'));
    assert(packagedKotlinAssets.some(asset => asset.startsWith('rules/')));
    assert(packagedKotlinAssets.some(asset => asset.startsWith('examples/')));
    for (const asset of packagedKotlinAssets) {
      const content = fs.readFileSync(path.join(packagedKotlin.path, asset), 'utf8').trim();
      assert(content.length > 0, 'Empty packaged Kotlin GUI asset: ' + asset);
      assert(guiOutput.includes(content.slice(0, Math.min(content.length, 100))), 'GUI did not display packaged Kotlin asset: ' + asset);
    }
  });
  const packagedLua = discoverModules().find(module => module.fullName === luaId);
  assert(packagedLua, 'Packaged Lua module disappeared before GUI browsing');
  const packagedLuaAssets = getGuiModuleAssets(packagedLua);
  const luaBeforeGui = read();
  const luaGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'Lua Coding Standards' }, { linkNow: false },
    { viewDetails: true }, { moduleId: luaId }, { asset: 'README.md' },
    { asset: 'rules/01-baselines-and-organization.md' }, { asset: 'examples/README.md' },
    { asset: 'examples/catalog.lua' }, { asset: 'back' },
    { action: 'search' }, { searchTerm: 'lua-standards' }, { linkNow: true },
    { selectedModules: [luaId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: luaId },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Lua GUI inspects static assets and links and unlinks while preserving project state', () => {
    const luaGuiOutput = logs.slice(luaGuiLogStart).join('\n');
    assert(packagedLua, 'Packaged Lua module is unavailable to GUI browsing');
    assert(packagedLuaAssets.includes('README.md'));
    assert(packagedLuaAssets.includes('rules/01-baselines-and-organization.md'));
    assert(packagedLuaAssets.includes('examples/README.md'));
    assert(packagedLuaAssets.includes('examples/catalog.lua'));
    for (const text of ['ID: ' + luaId, 'Manifest name: lua-standards', '# Lua Coding Standards',
      '# Project Baselines and Organization', 'function Catalog.new(records)',
      'Linked version: 1.0.0', 'Cancelled.']) {
      assert(luaGuiOutput.includes(text), 'Missing installed Lua GUI content: ' + text);
    }
    assert.deepStrictEqual(read().modules, luaBeforeGui.modules);
    assert.deepStrictEqual(read().settings, luaBeforeGui.settings);
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assertDependenciesUnchanged();
  });
  const packagedJenkins = discoverModules().find(module => module.fullName === jenkinsId);
  check('installed Jenkins metadata, exact inventory, GUI assets, CLI search, and validation survive packaging', () => {
    assert(packagedJenkins, 'Packaged Jenkins coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedJenkins.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedJenkins.path, 'metadata.json'), 'utf8'));
    const sourceModule = path.join(sourceRoot, 'augment-extensions', jenkinsId);
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'jenkins-standards');
    assert.strictEqual(manifest.displayName, 'Jenkins Pipeline Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.framework, undefined);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.strictEqual(metadata.compatibility.augmentMinVersion, '1.0.0');
    const installedCompatibility = { ...metadata.compatibility };
    delete installedCompatibility.augmentMinVersion;
    assert.deepStrictEqual(installedCompatibility, manifest.compatibility);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedJenkins.path).sort());
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(sourceModule).sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedJenkins.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(packagedJenkins.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) {
      assert(fs.statSync(path.join(packagedJenkins.path, file)).isFile(), `Unshipped Jenkins file: ${file}`);
      assert.deepStrictEqual(fs.readFileSync(path.join(packagedJenkins.path, file)), fs.readFileSync(path.join(sourceModule, file)));
    }
    const assets = getGuiModuleAssets(packagedJenkins);
    const declaredAssets = manifest.files.filter(file => file === 'README.md' || manifest.guiAssets.includes(file) || /^(rules|examples)\//.test(file)).sort();
    assert.deepStrictEqual(assets, declaredAssets);
    assert(command(['validate', jenkinsId]).stdout.includes('Character count matches declaration'));
    for (const query of [jenkinsId, 'Jenkins', 'Jenkins Pipeline', 'Jenkinsfile', 'JENKINSFILE', 'jenkins-file', 'Jenkins-File', 'jenkins-pipeline', 'JENKINS-PIPELINE', 'jenkins-ci-cd', 'ci-cd']) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${jenkinsId}`), `Packaged Jenkins search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${jenkinsId}`).length - 1, 1, `Packaged Jenkins search returned duplicates for ${query}`);
    }
    assert(!command(['search', 'Groovy']).stdout.includes(`Module: ${jenkinsId}`));
    assert.strictEqual(discoverModules().filter(module => module.fullName === jenkinsId).length, 1);
  });
  const jenkinsBeforeGui = read();
  await session([
    { action: 'browse-modules' }, { moduleId: jenkinsId },
    { asset: 'README.md' }, { asset: 'rules/04-credentials-and-trust-boundaries.md' },
    { asset: 'sources.md' }, { asset: 'examples/Jenkinsfile' },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Jenkins README, rule, sources, and example as static text', () => {
    for (const text of ['ID: ' + jenkinsId, 'Manifest name: jenkins-standards',
      '# Jenkins Pipeline Coding Standards', '# Credentials and Trust Boundaries',
      '# Jenkins Documentation Sources', 'pipeline {']) {
      assert(logs.join('\n').includes(text), `Missing installed Jenkins GUI content: ${text}`);
    }
    assert.deepStrictEqual(read(), jenkinsBeforeGui);
  });
  await session([
    { action: 'search' }, { searchTerm: 'Jenkins' }, { linkNow: true },
    { selectedModules: [jenkinsId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI links Jenkins once and preserves the existing Python link', () => {
    assert.strictEqual(read().modules.filter(record => record.name === jenkinsId).length, 1);
    assert.deepStrictEqual(read().modules.find(record => record.name === pythonId), jenkinsBeforeGui.modules.find(record => record.name === pythonId));
    assert.deepStrictEqual(read().settings, jenkinsBeforeGui.settings);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: jenkinsId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks Jenkins without changing the existing consumer state', () => {
    assert.deepStrictEqual(read(), jenkinsBeforeGui);
  });
  for (const id of expected) {
    const module = discoverModules().find(m => m.fullName === id);
    assert(module && getGuiModuleAssets(module).includes('README.md'));
    await session([{ action: 'browse-modules' }, { moduleId: id }, { asset: 'README.md' }, { asset: 'back' }, { action: 'exit' }]);
    assert(logs.join('\n').includes(`Manifest name: ${module.metadata.name}`));
    check(`GUI details/assets ${id}`, () => assert(logs.join('\n').includes(module.metadata.description)));
  }
  await session([
    { action: 'browse-modules' }, { moduleId: pythonMlAiId },
    { asset: 'README.md' },
    { asset: 'rules/03-data-preparation-and-splitting.md' },
    { asset: 'examples/tabular_pipeline.py' },
    { asset: 'examples/llm_boundary.py' },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Python ML/AI documentation, rules, and examples as static content', () => {
    for (const text of ['ID: coding-standards/python-ml-ai', 'Manifest name: python-ml-ai-standards',
      '# Python ML and AI Coding Standards', 'Fit preprocessing inside the training boundary',
      'estimator.fit(x_train, y_train)', 'class FakeCompletionClient']) {
      assert(logs.join('\n').includes(text), `Missing static Python ML/AI content: ${text}`);
    }
  });
  await session([
    { action: 'browse-modules' }, { moduleId: rubyId },
    { asset: 'README.md' },
    { asset: 'rules/08-security-and-process-boundaries.md' },
    { asset: 'examples/catalog.rb' },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Ruby README, security rule, and example as static content', () => {
    for (const text of ['ID: coding-standards/ruby', 'Manifest name: ruby-standards',
      '# Ruby Coding Standards', 'Never pass untrusted or user-controlled input', 'class Catalog']) {
      assert(logs.join('\n').includes(text), 'Missing packaged Ruby GUI content: ' + text);
    }
  });
  await session([
    { action: 'browse-modules' }, { moduleId: dartId },
    { asset: 'README.md' },
    { asset: 'rules/02-types-and-api-contracts.md' },
    { asset: 'rules/04-asynchrony-and-concurrency.md' },
    { asset: 'examples/README.md' },
    { asset: 'examples/catalog.dart' },
    { asset: 'examples/isolated_checksum.dart' },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Dart guidance and examples as static content', () => {
    for (const text of ['ID: ' + dartId, 'Manifest name: dart-standards',
      '# Dart Coding Standards', 'Records are immutable', 'does not have universal built-in cancellation',
      'class Product', 'Isolate.run']) {
      assert(logs.join('\n').includes(text), 'Missing packaged Dart GUI content: ' + text);
    }
  });
  const linksBeforeDartGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'dart-standards' }, { linkNow: true },
    { selectedModules: [dartId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links Dart once while preserving existing links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === dartId).length, 1);
    for (const existing of linksBeforeDartGui) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: dartId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks Dart without changing prior links', () => {
    assert.deepStrictEqual(read().modules, linksBeforeDartGui);
  });
  command(['link', dartId]);
  command(['link', dartId]);
  check('repeated installed Dart CLI linking remains exact-once and preserves prior links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === dartId).length, 1);
    for (const existing of linksBeforeDartGui) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  command(['unlink', dartId]);
  command(['unlink', dartId]);
  check('repeated installed Dart CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read().modules, linksBeforeDartGui);
  });
  const rModuleAssets = getGuiModuleAssets(rModule);
  await session([
    { action: 'browse-modules' }, { moduleId: rId },
    ...rModuleAssets.map(asset => ({ asset })),
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses R guidance and examples as static content', () => {
    for (const text of ['ID: ' + rId, 'Manifest name: r-standards',
      '# R Coding Standards', 'is.na(x)',
      'Treat external input as untrusted', 'read.delim(', 'set.seed(2026)']) {
      assert(logs.join('\n').includes(text), 'Missing packaged R GUI content: ' + text);
    }
    assert(rModuleAssets.includes('examples/validated_transform.R'));
  });
  const linksBeforeRGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'r-standards' }, { linkNow: true },
    { selectedModules: [rId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI searches and links R once while preserving existing links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === rId).length, 1);
    for (const existing of linksBeforeRGui) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: rId }, { asset: 'manage' },
    { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI unlinks R without changing prior links', () => {
    assert.deepStrictEqual(read().modules, linksBeforeRGui);
  });
  command(['link', rId]);
  command(['link', rId]);
  check('repeated installed R CLI linking remains exact-once and preserves prior links', () => {
    assert.strictEqual(read().modules.filter(record => record.name === rId).length, 1);
    for (const existing of linksBeforeRGui) assert(read().modules.some(record => record.name === existing.name), `Existing link was lost: ${existing.name}`);
  });
  command(['unlink', rId]);
  command(['unlink', rId]);
  check('repeated installed R CLI unlink restores prior project state', () => {
    assert.deepStrictEqual(read().modules, linksBeforeRGui);
  });
  const powershellBeforeGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'pEsTeR' }, { linkNow: true },
    { selectedModules: [powershellId] }, { confirm: true },
    { action: 'exit' }
  ]);
  check('installed GUI searches and links PowerShell while preserving existing links', () => {
    const linkedNames = read().modules.map(module => module.name);
    assert(linkedNames.includes(powershellId));
    for (const existing of powershellBeforeGui) assert(linkedNames.includes(existing.name), `Existing link was lost: ${existing.name}`);
  });
  await session([
    { action: 'browse-modules' }, { moduleId: powershellId },
    { asset: 'README.md' },
    { asset: 'rules/testing-guidelines.md' },
    { asset: 'examples/pester/README.md' },
    { asset: 'examples/pester/Get-InventoryRecord.Tests.ps1' },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed GUI browses Pester guidance and examples, then restores the original links', () => {
    const linkedNames = read().modules.map(module => module.name);
    assert.deepStrictEqual(read().modules, powershellBeforeGui, 'GUI fixture must clean up its temporary PowerShell link');
    assert(!linkedNames.includes(powershellId), 'Temporary PowerShell link should be removed after the GUI scenario');
    for (const text of ['Manifest name: powershell-standards', 'Available version: 1.1.0',
      '# PowerShell Coding Standards', '# PowerShell Testing Guidelines', '# Pester example',
      'rejects an invalid identifier without calling the external boundary']) {
      assert(logs.join('\n').includes(text), `Missing installed PowerShell GUI content: ${text}`);
    }
  });
  const rustBeforeGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: ' rUsT-StAnDaRdS ' }, { linkNow: true },
    { selectedModules: [rustId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'Rust' }, { linkNow: true },
    { selectedModules: [rustId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: rustId },
    { asset: 'README.md' }, { asset: 'rules/03-errors-and-safety.md' }, { asset: 'examples/src/lib.rs' },
    { asset: 'manage' }, { selectedModules: [rustId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Rust GUI searches, cancels, links, refreshes, browses static files, and unlinks safely', () => {
    assert.deepStrictEqual(read().modules, rustBeforeGui);
    assert(read().settings.custom);
    for (const text of ['Manifest name: rust-standards', 'Linked version: 1.0.0', 'Linked version: (not linked)',
      '# Rust Coding Standards', '# Minimize unsafe Rust', 'pub fn receive', 'No changes made.']) {
      assert(logs.join('\n').includes(text));
    }
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assertDependenciesUnchanged();
  });
  command(['link', rustId]);
  command(['link', rustId]);
  check('installed Rust CLI repeat link is idempotent and preserves unrelated records', () => {
    assert.strictEqual(read().modules.filter(record => record.name === rustId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(rustId));
  });
  command(['unlink', rustId]);
  check('installed Rust CLI unlink restores unrelated project state', () => {
    assert.deepStrictEqual(read().modules, rustBeforeGui);
    assert(read().settings.custom);
  });
  await session([
    { action: 'search' }, { searchTerm: ' jEsT-StAnDaRdS ' }, { linkNow: true },
    { selectedModules: [jestId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'jest-standards' }, { linkNow: true },
    { selectedModules: [jestId] }, { confirm: true }, { action: 'exit' }
  ]);
  await session([
    { action: 'browse-modules' }, { moduleId: jestId },
    { asset: 'rules/03-mocks-and-time.md' }, { asset: 'examples/javascript/reminder.spec.cjs' },
    { asset: 'examples/typescript/quantity.spec.ts' },
    { asset: 'manage' }, { selectedModules: [jestId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Jest GUI search, cancel, link, reopen, assets, repeat and unlink preserve state', () => {
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
    assert(logs.join('\n').includes('Linked version: 1.0.0'));
    assert(logs.join('\n').includes('# Mocks and time'));
    assert(logs.join('\n').includes('scheduleReminder'));
    assert(logs.join('\n').includes('rejects invalid quantity'));
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assertDependenciesUnchanged();
  });
  command(['link', jestId]);
  command(['link', jestId]);
  check('installed Jest CLI repeated links and linked-state inspection', () => {
    assert.strictEqual(read().modules.filter(record => record.name === jestId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(jestId));
  });
  command(['unlink', jestId]);
  check('installed Jest CLI unlink preserves pinned records and custom settings', () => {
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
  });
  await session([
    { action: 'search' }, { searchTerm: ' sWiFt-StAnDaRdS ' }, { linkNow: true },
    { selectedModules: [expected[7]] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: expected[7] },
    { asset: 'rules/04-concurrency-and-isolation.md' }, { asset: 'examples/Inventory.swift' },
    { asset: 'manage' }, { selectedModules: [expected[7]] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Swift GUI links, refreshes, reads static source and unlinks with cancellation', () => {
    assert(logs.join('\n').includes('Linked version: 1.0.0'));
    assert(logs.join('\n').includes('# Concurrency and Isolation'));
    assert(logs.join('\n').includes('actor Inventory'));
    assert(!read().modules.some(module => module.name === expected[7]));
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assertDependenciesUnchanged();
  });
  const playwrightId = 'coding-standards/playwright';
  for (const query of ['PLAYWRIGHT', 'playwright-standards', 'e2e', 'web-first-assertions']) {
    check(`search ${query}`, () => assert(command(['search', query]).stdout.includes(playwrightId)));
  }
  check('installed Playwright manifest, sidecar, version and complete inventory retain exact counts', () => {
    const module = discoverModules().find(candidate => candidate.fullName === playwrightId);
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'playwright-standards');
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(module.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(module.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const file of manifest.files) assert(fs.statSync(path.join(module.path, file)).isFile(), `Unshipped Playwright asset: ${file}`);
    assert(command(['validate', playwrightId]).stdout.includes('Character count matches declaration'));
    assert(command(['show', 'module', playwrightId, 'examples/tests/catalog.spec.ts', '--format', 'text']).stdout.includes('filters the catalog'));
  });
  await session([
    { action: 'search' }, { searchTerm: ' pLaYwRiGhT-StAnDaRdS ' }, { linkNow: true },
    { selectedModules: [playwrightId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'playwright-standards' }, { linkNow: true },
    { selectedModules: [playwrightId] }, { confirm: true }, { action: 'exit' }
  ]);
  await session([
    { action: 'browse-modules' }, { moduleId: playwrightId },
    { asset: 'README.md' }, { asset: 'rules/02-locators-and-assertions.md' },
    { asset: 'examples/tests/catalog.spec.ts' }, { asset: 'examples/tests/api.spec.cjs' },
    { asset: 'manage' }, { selectedModules: [playwrightId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Playwright GUI search, cancel, link, reopen, static assets and unlink preserve state', () => {
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
    for (const text of ['# Locators and assertions', 'filters the catalog', 'reads the real local catalog API contract']) {
      assert(logs.join('\n').includes(text));
    }
    assertDependenciesUnchanged();
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
  });
  command(['link', playwrightId]);
  command(['link', playwrightId]);
  assert.strictEqual(read().modules.filter(record => record.name === playwrightId).length, 1);
  command(['unlink', playwrightId]);
  check('installed Playwright CLI repeated link and unlink preserve configuration', () => {
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
  });
  const packagedAppium = discoverModules().find(module => module.fullName === appiumId);
  check('installed Appium metadata, complete inventory, character count, CLI validation, and static asset reads survive packaging', () => {
    assert(packagedAppium, 'Packaged Appium coding standards module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAppium.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedAppium.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'appium-standards');
    assert.strictEqual(manifest.displayName, 'Appium Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.strictEqual(metadata.compatibility.documentationChecked, '2026-12-26');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.language, undefined);
    assert.strictEqual(metadata.framework, undefined);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAppium.path).sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedAppium.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(packagedAppium.path, 'VERSION'), 'utf8').trim(), manifest.version);
    const assets = getGuiModuleAssets(packagedAppium);
    assert.deepStrictEqual(assets, manifest.guiAssets.slice().sort());
    for (const asset of assets) {
      const assetPath = path.join(packagedAppium.path, asset);
      assert(fs.statSync(assetPath).isFile(), `Unshipped Appium GUI asset: ${asset}`);
      const content = fs.readFileSync(assetPath, 'utf8').trim();
      assert(command(['show', 'module', appiumId, asset, '--format', 'text']).stdout.includes(content),
        `Installed CLI could not read Appium asset: ${asset}`);
    }
    assert(command(['validate', appiumId]).stdout.includes('Character count matches declaration'));
    const shown = command(['show', appiumId]).stdout;
    assert(shown.includes(appiumId));
    assert(shown.includes(`Version: ${manifest.version}`));
  });
  check('installed Appium search aliases remain separate from Playwright and Selenium', () => {
    for (const query of ['Appium', 'appium-standards', 'appium automation', 'Appium server', 'Appium accessibility id', 'UiAutomator2 Appium', 'XCUITest Appium', appiumId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${appiumId}`), `Packaged Appium search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${appiumId}`).length - 1, 1, `Packaged Appium search duplicated ${query}`);
      assert(!result.includes('Module: coding-standards/playwright'), `Appium search unexpectedly matched Playwright for ${query}`);
      assert(!result.includes('Selenium'), `Appium search unexpectedly advertised Selenium for ${query}`);
    }
    assert(!command(['search', 'Playwright']).stdout.includes(`Module: ${appiumId}`));
    assert(!command(['search', 'Selenium']).stdout.includes(`Module: ${appiumId}`));
  });
  await session([
    { action: 'search' }, { searchTerm: 'Appium', linkNow: true },
    { selectedModules: [appiumId] }, { confirm: false }, { action: 'exit' }
  ]);
  const appiumAssets = getGuiModuleAssets(packagedAppium);
  await session([
    { action: 'browse-modules' }, { moduleId: appiumId },
    ...appiumAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [appiumId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Appium GUI search, browse, link, cancellation, and unlink preserve unrelated project settings', () => {
    assert(logs.join('\n').includes('# Appium Coding Standards'));
    assert(logs.join('\n').includes('appium:automationName'));
    assert(logs.join('\n').includes('Appium-Python-Client==6.7.11'));
    assert(logs.join('\n').includes('Sources were checked on **2026-12-26**'));
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assertDependenciesUnchanged();
  });
  command(['link', appiumId]);
  command(['link', appiumId]);
  assert.strictEqual(read().modules.filter(record => record.name === appiumId).length, 1);
  command(['unlink', appiumId]);
  command(['unlink', appiumId]);
  check('installed Appium CLI repeated link and unlink preserve configuration', () => {
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
  });
  const packagedRntl = discoverModules().find(module => module.fullName === rntlId);
  check('installed RNTL metadata, complete inventory, character count, validation, and declared assets survive packaging', () => {
    assert(packagedRntl, 'Packaged React Native Testing Library module was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedRntl.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedRntl.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'react-native-testing-library-standards');
    assert.strictEqual(manifest.displayName, 'React Native Testing Library Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.compatibility.documentationChecked, '2026-12-26');
    assert.strictEqual(metadata.compatibility.currentRntlSnapshot, '14.1.1');
    assert.strictEqual(manifest.language, undefined);
    assert.strictEqual(manifest.framework, undefined);
    assert.strictEqual(metadata.language, undefined);
    assert.strictEqual(metadata.framework, undefined);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedRntl.path).sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.deepStrictEqual(metadata.files.rules.slice().sort(), manifest.files
      .filter(file => file.startsWith('rules/')).map(file => file.slice('rules/'.length)).sort());
    assert.deepStrictEqual(manifest.guiAssets.slice().sort(), getGuiModuleAssets(packagedRntl));
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedRntl.path), manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(packagedRntl.path, 'VERSION'), 'utf8').trim(), manifest.version);
    for (const asset of manifest.guiAssets) {
      const assetPath = path.join(packagedRntl.path, asset);
      assert(fs.statSync(assetPath).isFile(), `Unshipped RNTL GUI asset: ${asset}`);
      const content = fs.readFileSync(assetPath, 'utf8').trim();
      assert(command(['show', 'module', rntlId, asset, '--format', 'text']).stdout.includes(content),
        `Installed CLI could not read RNTL asset: ${asset}`);
    }
    assert(command(['validate', rntlId]).stdout.includes('Character count matches declaration'));
    const shown = command(['show', rntlId]).stdout;
    assert(shown.includes(rntlId));
    assert(shown.includes(`Version: ${manifest.version}`));
  });
  check('installed RNTL search aliases stay separate from React, Jest, and Appium', () => {
    for (const query of ['React Native Testing Library', 'react-native-testing-library', 'react-native-testing-library-standards', 'RNTL', '@testing-library/react-native', rntlId]) {
      const result = command(['search', query]).stdout;
      assert(result.includes(`Module: ${rntlId}`), `Packaged RNTL search missed ${query}`);
      assert.strictEqual(result.split(`Module: ${rntlId}`).length - 1, 1, `Packaged RNTL search duplicated ${query}`);
      assert(!result.includes('Module: coding-standards/react\n'), `RNTL search unexpectedly matched React for ${query}`);
      assert(!result.includes('Module: coding-standards/jest\n'), `RNTL search unexpectedly matched Jest for ${query}`);
      assert(!result.includes(`Module: ${appiumId}`), `RNTL search unexpectedly matched Appium for ${query}`);
    }
  });
  await session([
    { action: 'search' }, { searchTerm: 'RNTL', linkNow: true },
    { selectedModules: [rntlId] }, { confirm: false }, { action: 'exit' }
  ]);
  const rntlAssets = getGuiModuleAssets(packagedRntl);
  await session([
    { action: 'browse-modules' }, { moduleId: rntlId },
    ...rntlAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [rntlId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed RNTL GUI search, static asset browsing, cancellation, and link lifecycle preserve unrelated settings', () => {
    assert(logs.join('\n').includes('# React Native Testing Library Standards'));
    assert(logs.join('\n').includes('RNTL 14.1.1'));
    assert(logs.join('\n').includes('Sources were checked on **2026-12-26**'));
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assertDependenciesUnchanged();
  });
  command(['link', rntlId]);
  command(['link', rntlId]);
  assert.strictEqual(read().modules.filter(record => record.name === rntlId).length, 1);
  command(['unlink', rntlId]);
  command(['unlink', rntlId]);
  check('installed RNTL CLI repeated link and unlink preserve configuration', () => {
    assert.deepStrictEqual(read().modules, initial);
    assert(read().settings.custom);
  });
  let checkboxVisit = 0;
  await session([{ action: 'search' }, { searchTerm: 'Java Coding Standards' }, { linkNow: true }, { selectedModules: [expected[0]] }, { confirm: true },
    { action: 'link-modules' }, { selectedModules: [initial[0].name, expected[0]] }, { action: 'exit' }], questions => {
    const checkbox = questions.find(q => q.name === 'selectedModules');
    if (checkbox && ++checkboxVisit === 2) assert(checkbox.choices.find(c => c.value === expected[0]).checked);
  });
  check('filtered mutation, refresh and unchanged selection preserve pinned unrelated state', () => {
    assert.deepStrictEqual(read().modules[0], initial[0]); assert.strictEqual(read().modules.length, 2); assert(read().settings.custom);
  });
  check('ordinary GUI browsing/linking has no optional runtime or SDK side effects', () => {
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
    assert(!Object.keys(require.cache).some(file => /typesafe-ai[\\/]sdk|decision-layer[\\/]runtime/.test(file)));
  });
  await session([{ action: 'search' }, { searchTerm: 'C++' }, { linkNow: true }, { selectedModules: [expected[5]] }, { confirm: true }, { action: 'exit' }]);
  check('installed GUI links C++ and preserves unrelated pinned entries', () => {
    assert.deepStrictEqual(read().modules[0], initial[0]);
    assert(read().modules.some(m => m.name === expected[5]));
  });
  let csharpCheckboxes = 0;
  await session([
    { action: 'search' }, { searchTerm: 'C#' }, { linkNow: true }, { selectedModules: [expected[6]] }, { confirm: true },
    { action: 'search' }, { searchTerm: 'c-sharp' }, { linkNow: true }, { selectedModules: [expected[6]] }, { action: 'exit' }
  ], questions => {
    const checkbox = questions.find(q => q.name === 'selectedModules');
    if (checkbox && ++csharpCheckboxes === 2) assert(checkbox.choices.find(c => c.value === expected[6]).checked);
  });
  check('installed C# filtered GUI mutation and refresh retain C++ and pinned Python', () => {
    assert.strictEqual(csharpCheckboxes, 2);
    assert.deepStrictEqual(read().modules[0], initial[0]);
    assert(read().modules.some(m => m.name === expected[5]));
    assert(read().modules.some(m => m.name === expected[6]));
    const csharpLink = read().modules.find(m => m.name === expected[6]);
    assert.strictEqual(csharpLink.version, csharpModule.metadata.version);
    assert(read().settings.custom);
  });
  await session([{ action: 'search' }, { searchTerm: 'C#' }, { linkNow: true }, { selectedModules: [] }, { confirm: true }, { action: 'exit' }]);
  check('installed GUI independently removes C# and retains C++', () => {
    assert(!read().modules.some(m => m.name === expected[6]));
    assert(read().modules.some(m => m.name === expected[5]));
  });
  if (read().modules.some(module => module.name === fsharpId)) command(['unlink', fsharpId]);
  const unrelatedLinksBeforeFsharpGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'F#' }, { linkNow: true }, { selectedModules: [fsharpId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'f-sharp' }, { linkNow: true }, { selectedModules: [fsharpId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: fsharpId },
    { asset: 'README.md' }, { asset: 'rules/05-async-tasks-and-concurrency.md' }, { asset: 'examples/Program.fs' },
    { asset: 'manage' }, { selectedModules: [fsharpId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed F# GUI search, cancellation, static assets, link, refresh, and unlink preserve state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeFsharpGui);
    assert(read().settings.custom);
    for (const text of ['Manifest name: fsharp-standards', 'Linked version: 1.0.0', '# F# Coding Standards',
      '# Async, Tasks, and Concurrency', 'let countWordsAsync']) {
      assert(logs.join('\n').includes(text), `Missing installed F# GUI text: ${text}`);
    }
    assert(!fs.existsSync(path.join(consumer, '.dotnet')));
    assertDependenciesUnchanged();
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
  });
  command(['link', fsharpId]);
  command(['link', fsharpId]);
  check('installed F# CLI linking is idempotent and independently listed', () => {
    assert.strictEqual(read().modules.filter(module => module.name === fsharpId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(fsharpId));
  });
  command(['unlink', fsharpId]);
  command(['unlink', fsharpId]);
  check('installed F# CLI repeated unlink preserves unrelated records', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeFsharpGui);
    assert(read().settings.custom);
  });
  if (read().modules.some(record => record.name === leanId)) command(['unlink', leanId]);
  const unrelatedLinksBeforeLeanGui = read().modules;
  const packagedLean = discoverModules().find(module => module.fullName === leanId);
  const packagedLeanAssets = getGuiModuleAssets(packagedLean);
  const leanGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'Lean 4' }, { linkNow: true },
    { selectedModules: [leanId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'lean-standards' }, { linkNow: true },
    { selectedModules: [leanId] }, { confirm: true },
    { action: 'browse-coding-standards' }, { moduleId: leanId },
    { asset: 'README.md' }, { asset: 'rules/07-trust-soundness-and-placeholders.md' },
    { asset: 'examples/README.md' }, { asset: 'examples/LeanStandards.lean' },
    { asset: 'back' },
    { action: 'browse-modules' }, { moduleId: leanId },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Lean GUI search, cancel, coding-standards browse, static assets, link, and unlink preserve state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeLeanGui);
    assert(packagedLeanAssets.includes('README.md'));
    assert(packagedLeanAssets.includes('rules/07-trust-soundness-and-placeholders.md'));
    assert(packagedLeanAssets.includes('examples/README.md'));
    assert(packagedLeanAssets.includes('examples/LeanStandards.lean'));
    const leanGuiOutput = logs.slice(leanGuiLogStart).join('\n');
    for (const text of ['Manifest name: lean-standards', 'Linked version: 1.0.0', '# Lean Coding Standards',
      '# Trust, soundness, and placeholders', 'leanprover/lean4:v4.37.1', 'def sumTo']) {
      assert(leanGuiOutput.includes(text), `Missing installed Lean GUI text: ${text}`);
    }
    assert(read().settings.custom);
    assertDependenciesUnchanged();
  });
  command(['link', leanId]);
  command(['link', leanId]);
  check('installed Lean CLI linking is idempotent and independently listed', () => {
    assert.strictEqual(read().modules.filter(record => record.name === leanId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(leanId));
  });
  command(['unlink', leanId]);
  command(['unlink', leanId]);
  check('installed Lean CLI repeated unlink preserves unrelated records', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeLeanGui);
    assert(read().settings.custom);
  });
  command(['link', expected[6]]);
  command(['link', 'coding-standards/c']);
  command(['link', expected[5]]);
  check('installed repeated links and C coexistence', () => {
    assert.strictEqual(read().modules.filter(m => m.name === expected[5]).length, 1);
    assert(read().modules.some(m => m.name === 'coding-standards/c'));
  });
  // All fixture assets below belong to this disposable installed package.
  const fixture = path.join(packageRoot, 'augment-extensions/coding-standards/future-fixture');
  fs.mkdirSync(path.join(fixture, 'rules'), { recursive: true });
  fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify({ name: 'future-standards', version: '1.0.0', displayName: 'Java Coding Standards', description: 'Future fixture', type: 'coding-standards', tags: ['future-sentinel'] }));
  fs.writeFileSync(path.join(fixture, 'README.md'), '# Future fixture\n');
  fs.writeFileSync(path.join(fixture, 'rules/fixture.md'), '# Static future rule\n');
  // This verifier intentionally mutates the disposable installed package here.
  // Re-baseline afterward so later GUI checks still detect Augx dependency writes.
  dependenciesBefore = listModuleFiles(dependenciesDirectory).sort();
  check('new valid manifest discovered without registry edits', () => assert(JSON.parse(command(['list', '--json']).stdout).some(m => m.name === 'coding-standards/future-fixture')));
  await session([{ action: 'search' }, { searchTerm: 'future-sentinel' }, { linkNow: true }, { selectedModules: ['coding-standards/future-fixture'] }, { confirm: true }, { action: 'exit' }]);
  check('future module and duplicate display name use canonical identity for selection', () => {
    assert(read().modules.some(m => m.name === 'coding-standards/future-fixture'));
    assertDependenciesUnchanged();
  });
  const originalConfig = fs.readFileSync(config, 'utf8');
  await session([{ action: 'link-modules' }, { selectedModules: [] }, { confirm: false }, { action: 'exit' }]);
  check('cancellation leaves configuration byte-identical', () => assert.strictEqual(fs.readFileSync(config, 'utf8'), originalConfig));
  check('packaged configuration diagnostics omit malformed source contents', () => {
    fs.writeFileSync(config, 'private-config-sentinel');
    try {
      const { loadExtensionsConfig } = require(path.join(packageRoot, 'cli/dist/utils/extensions-config.js'));
      const loaded = loadExtensionsConfig(consumer);
      assert.strictEqual(loaded.valid, false);
      assert.strictEqual(loaded.error, 'invalid JSON in .augment/extensions.json');
      assert.strictEqual(fs.readFileSync(config, 'utf8'), 'private-config-sentinel');
    } finally { fs.writeFileSync(config, originalConfig); }
  });
  check('packaged decision input validation omits malformed source contents', () => {
    const input = path.join(consumer, 'invalid input.json');
    fs.writeFileSync(input, 'private-input-sentinel');
    const { validateGuiDecisionOptions } = require(path.join(packageRoot, 'cli/dist/commands/gui-decision.js'));
    assert.throws(() => validateGuiDecisionOptions('run', { project: consumer, input, offline: true, id: 'invalid' }),
      /^Error: Input file contains invalid JSON\. Fix its syntax before retrying\.$/);
    assert(!fs.existsSync(path.join(consumer, '.augx-decision')));
  });
  for (const id of expected.slice(1)) command(['link', id]);
  fs.mkdirSync(path.join(consumer, '.augment/mcp'), { recursive: true });
  fs.writeFileSync(path.join(consumer, '.augment/mcp/servers.json'), JSON.stringify({ servers: [{ id: 'beads', command: 'fixture-only' }] }));
  const nativePreview = command(['export', '--target', 'agents-md', '--preview-content']);
  assert(nativePreview.stdout.includes('BEGIN AUGX PREVIEW'));
  assert(nativePreview.stdout.includes('Static linked guidance only'));
  assert(!fs.existsSync(path.join(consumer, 'AGENTS.md')));
  command(['export', '--target', 'all']);
  const targets = [
    'CLAUDE.md', '.cursor/rules/augx.mdc', '.windsurfrules', '.github/copilot-instructions.md',
    'AGENTS.md', '.agents/skills/augx-guidance/SKILL.md', '.claude/skills/augx-guidance/SKILL.md'
  ];
  const before = targets.map(file => fs.readFileSync(path.join(consumer, file), 'utf8'));
  command(['export', '--target', 'all']);
  check('all seven exports remain deterministic and static', () => {
    assert.deepStrictEqual(targets.map(file => fs.readFileSync(path.join(consumer, file), 'utf8')), before);
    assert(before.every(body => !body.includes('deterministic-offline-fixture')));
    assert(before.every(body => body.includes('# Ownership and lifetime') && body.includes('# Concurrency and deterministic lifetime') && body.includes('# Nullability and input contracts') && body.includes('# Async, cancellation and concurrency')));
    assert(before.every(body => !/bd-[a-z0-9]+/.test(body)));
    assert(before.every(body => body.includes('# Mocks and time')));
    assert(before.every(body => body.includes('# Data Loading and Chunking') && body.includes('# Security, Privacy, and Reliability')));
    assert(before.every(body => ['tasks/list', 'tasks/get', 'dependencies/list', 'status/get'].every(operation => body.includes(operation))));
  });
  fs.appendFileSync(path.join(consumer, 'CLAUDE.md'), '\nRetained hand edit\n');
  check('export hand-edit protection', () => assert.strictEqual(command(['export', '--target', 'claude-code'], false).status, 3));
  command(['link', jestId, '--mirror', 'all']);
  check('installed Jest mirrors include all five rules for all four tools', () => {
    const module = discoverModules().find(candidate => candidate.fullName === jestId);
    const mirrors = JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors[jestId];
    for (const tool of ['claude-code', 'cursor', 'windsurf', 'copilot']) {
      const body = mirrors.filter(entry => entry.tool === tool).map(entry => fs.readFileSync(path.join(consumer, entry.targetPath), 'utf8')).join('\n');
      for (const rule of module.rules) assert(body.includes(fs.readFileSync(path.join(module.path, 'rules', rule), 'utf8').split('\n')[0]));
    }
  });
  command(['unlink', jestId]);
  check('installed Jest unlink clears its tracked mirrors and retains pinned Python', () => {
    assert(!read().modules.some(record => record.name === jestId));
    assert(!JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors?.[jestId]);
    assert.deepStrictEqual(read().modules[0], initial[0]);
  });
  command(['link', expected[2], '--mirror', 'all']);
  check('mirrors remain rules-only', () => {
    const mirrors = JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors[expected[2]];
    assert.strictEqual(mirrors.length, 6);
    for (const entry of mirrors) {
      const body = fs.readFileSync(path.join(consumer, entry.targetPath), 'utf8');
      assert(!body.includes('deterministic-offline-fixture'));
      assert(body.includes('Decision') || body.includes('decision') || body.includes('TypeSafe'));
    }
  });
  command(['unlink', expected[2]]);
  command(['link', expected[5], '--mirror', 'all']);
  check('installed C++ mirrors contain all seven guidance files for every tool', () => {
    const module = discoverModules().find(m => m.fullName === expected[5]);
    const titles = module.rules.map(file => fs.readFileSync(path.join(module.path, 'rules', file), 'utf8').split('\n')[0]);
    const mirrors = JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors[expected[5]];
    for (const tool of ['claude-code', 'cursor', 'windsurf', 'copilot']) {
      const body = mirrors.filter(entry => entry.tool === tool).map(entry => fs.readFileSync(path.join(consumer, entry.targetPath), 'utf8')).join('\n');
      for (const title of titles) assert(body.includes(title), `Missing ${title} in installed ${tool} mirror`);
    }
  });
  command(['unlink', expected[5]]);
  check('installed C++ unlink preserves C and pinned language state', () => {
    assert(!read().modules.some(m => m.name === expected[5]));
    assert(read().modules.some(m => m.name === 'coding-standards/c'));
    assert.deepStrictEqual(read().modules[0], initial[0]);
    assert(read().modules.some(m => m.name === expected[6]));
  });
  command(['link', expected[6], '--mirror', 'all']);
  check('installed C# mirrors contain all eight guidance files for every tool', () => {
    const module = discoverModules().find(m => m.fullName === expected[6]);
    const titles = module.rules.map(file => fs.readFileSync(path.join(module.path, 'rules', file), 'utf8').split('\n')[0]);
    const mirrors = JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors[expected[6]];
    for (const tool of ['claude-code', 'cursor', 'windsurf', 'copilot']) {
      const body = mirrors.filter(entry => entry.tool === tool).map(entry => fs.readFileSync(path.join(consumer, entry.targetPath), 'utf8')).join('\n');
      for (const title of titles) assert(body.includes(title), `Missing ${title} in installed ${tool} mirror`);
    }
  });
  command(['unlink', expected[6]]);
  check('installed C# unlink preserves C and pinned Python', () => {
    assert(!read().modules.some(m => m.name === expected[6]));
    assert(read().modules.some(m => m.name === 'coding-standards/c'));
    assert.deepStrictEqual(read().modules[0], initial[0]);
  });
  const modulesBeforeAiMirror = read().modules.filter(record => record.name !== aiDevelopmentId);
  command(['unlink', aiDevelopmentId]);
  command(['link', aiDevelopmentId]);
  check('installed AI Development CLI linking and linked listing preserve other records', () => {
    assert.strictEqual(read().modules.filter(record => record.name === aiDevelopmentId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(aiDevelopmentId));
  });
  command(['unlink', aiDevelopmentId]);
  command(['link', aiDevelopmentId, '--mirror', 'all']);
  check('installed AI Development mirrors include all eight rules for all four tools', () => {
    const module = discoverModules().find(candidate => candidate.fullName === aiDevelopmentId);
    const titles = module.rules.map(file => fs.readFileSync(path.join(module.path, 'rules', file), 'utf8').split('\n')[0]);
    const mirrors = JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors[aiDevelopmentId];
    for (const tool of ['claude-code', 'cursor', 'windsurf', 'copilot']) {
      const entries = mirrors.filter(entry => entry.tool === tool);
      const expectedFileCount = tool === 'claude-code' ? module.rules.length : 1;
      assert.strictEqual(entries.length, expectedFileCount, `Unexpected AI Development mirror count for ${tool}`);
      const body = entries.map(entry => fs.readFileSync(path.join(consumer, entry.targetPath), 'utf8')).join('\n');
      for (const title of titles) assert(body.includes(title), `Missing ${title} in installed ${tool} mirror`);
    }
  });
  command(['unlink', aiDevelopmentId]);
  check('installed AI Development unlink clears mirrors and preserves unrelated links', () => {
    assert(!read().modules.some(record => record.name === aiDevelopmentId));
    assert.deepStrictEqual(read().modules, modulesBeforeAiMirror);
    assert(!JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors?.[aiDevelopmentId]);
  });
  check('unlink does not install or remove operational software', () => assert(!fs.existsSync(path.join(consumer, '.augx-decision'))));
  const nonTty = command(['gui']);
  check('CLI version commands and GUI header report the installed package version', () => {
    assert.strictEqual(command(['version']).stdout.trim(), packageMetadata.version);
    assert.strictEqual(command(['--version']).stdout.trim(), packageMetadata.version);
    assert(nonTty.stdout.includes(`Augx CLI version: ${packageMetadata.version}`));
  });
  check('non-interactive diagnostic', () => assert(nonTty.stdout.includes('interactive TTY')));
  if (Number(process.versions.node.split('.')[0]) >= 22) {
    const moduleRoot = path.join(packageRoot, 'augment-extensions/workflows/decision-layer');
    fs.mkdirSync(path.join(consumer, '.augx-decision'), { recursive: true });
    fs.copyFileSync(path.join(moduleRoot, 'examples/config.json'), path.join(consumer, '.augx-decision/config.json'));
    await session([{ action: 'decision' }, { operation: 'examples' }, { mode: 'offline' }, { id: 'package-gui' }, { confirm: true }, { action: 'exit' }]);
    check('packed GUI executes explicit offline examples without SDK installation', () => {
      const probe = JSON.parse(fs.readFileSync(path.join(consumer, '.augx-decision/probes/package-gui.json'), 'utf8'));
      assert.strictEqual(probe.result.provenance, 'offline'); assert.strictEqual(probe.result.results.length, 11);
      assert(!fs.existsSync(path.join(consumer, '.augx-decision/software')));
    });
  }
  const preservedPythonLink = read().modules.filter(record => record.name === pythonId);
  for (const id of requestedCodingStandards) {
    if (id !== pythonId && read().modules.some(record => record.name === id)) command(['unlink', id]);
  }
  const unrelatedLinksBeforeGuiSelection = read().modules;
  let pythonSearchChoices = [];
  await session([
    { action: 'search' }, { searchTerm: 'Python' }, { linkNow: true },
    { selectedModules: [pythonId, pythonMlAiId] }, { confirm: false }, { action: 'exit' }
  ], questions => {
    const checkbox = questions.find(question => question.name === 'selectedModules');
    if (checkbox) pythonSearchChoices = checkbox.choices
      .filter(choice => choice.value === pythonId || choice.value === pythonMlAiId)
      .map(choice => `${choice.name} ${choice.value}`);
  });
  check('installed GUI Python search distinguishes modules and cancellation writes nothing', () => {
    assert(pythonSearchChoices.some(choice => choice.includes(pythonId)));
    assert(pythonSearchChoices.some(choice => choice.includes(pythonMlAiId)));
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeGuiSelection);
  });
  const pythonLinksBeforeMlAi = read().modules.filter(record => record.name === pythonId);
  await session([
    { action: 'search' }, { searchTerm: 'Python' }, { linkNow: true },
    { selectedModules: [pythonId, pythonMlAiId] }, { confirm: true }, { action: 'exit' }
  ]);
  check('installed GUI links the ML/AI Python ID and preserves the general Python link', () => {
    assert.deepStrictEqual(read().modules.filter(record => record.name === pythonId), pythonLinksBeforeMlAi);
    assert.strictEqual(read().modules.filter(record => record.name === pythonMlAiId).length, 1);
  });
  for (const id of requestedCodingStandards) {
    if (id === pythonId || id === pythonMlAiId) continue; // The dedicated two-Python flow above covers prefix search and preserves both links.
    let selectable = false;
    const alreadyLinked = read().modules.some(record => record.name === id);
    await session([
      { action: 'search' }, { searchTerm: id }, { linkNow: true },
      { selectedModules: [id] }, ...(alreadyLinked ? [] : [{ confirm: true }]), { action: 'exit' }
    ], questions => {
      const checkbox = questions.find(question => question.name === 'selectedModules');
      if (checkbox) {
        selectable = checkbox.choices.some(choice => choice.value === id);
        assert(selectable, `GUI search did not offer ${id} as a selectable canonical module`);
      }
    });
    check(`installed GUI searches and links ${id}`, () => {
      assert(selectable, `GUI did not present a selection checkbox for ${id}`);
      assert(read().modules.some(record => record.name === id), `GUI did not link ${id}`);
    });
  }
  check('all requested GUI links preserve unrelated project configuration', () => {
    const finalModules = read().modules;
    const linkedIds = finalModules.map(record => record.name);
    for (const id of requestedCodingStandards) assert.strictEqual(linkedIds.filter(linkedId => linkedId === id).length, 1);
    assert.deepStrictEqual(finalModules.filter(record => !requestedCodingStandards.includes(record.name)), unrelatedLinksBeforeGuiSelection.filter(record => !requestedCodingStandards.includes(record.name)));
    assert.deepStrictEqual(finalModules.filter(record => record.name === pythonId), preservedPythonLink);
    assert.deepStrictEqual(finalModules[0], initial[0]);
    assert(read().settings.custom);
  });
  if (read().modules.some(record => record.name === awsId)) command(['unlink', awsId]);
  const unrelatedLinksBeforeAwsGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'Amazon Web Services' }, { linkNow: true },
    { selectedModules: [awsId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'AWS' }, { linkNow: true },
    { selectedModules: [awsId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: awsId },
    { asset: 'README.md' }, { asset: 'rules/01-account-boundaries-and-identity.md' },
    { asset: 'examples/iam/scoped-s3-read.json' }, { asset: 'examples/cloudformation/s3-ingest-bucket.yaml' },
    { asset: 'manage' }, { selectedModules: [awsId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed AWS GUI search, cancel, metadata, static assets, link, refresh and unlink preserve state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeAwsGui);
    assert(read().settings.custom);
    for (const text of ['Manifest name: aws-standards', 'Linked version: 1.0.0', 'Linked version: (not linked)',
      '# AWS Coding Standards', 'short-lived credentials', 's3:GetObject', 'BlockPublicAcls', 'No changes made.']) {
      assert(logs.join('\n').includes(text), `Missing installed AWS GUI text: ${text}`);
    }
    assert(!fs.existsSync(path.join(consumer, '.aws')));
    assertDependenciesUnchanged();
  });
  if (read().modules.some(record => record.name === azureId)) command(['unlink', azureId]);
  const unrelatedLinksBeforeAzureGui = read().modules;
  await session([
    { action: 'search' }, { searchTerm: 'Azure RBAC' }, { linkNow: true },
    { selectedModules: [azureId] }, { confirm: false },
    { action: 'search' }, { searchTerm: 'Microsoft Azure' }, { linkNow: true },
    { selectedModules: [azureId] }, { confirm: true },
    { action: 'browse-modules' }, { moduleId: azureId },
    { asset: 'README.md' }, { asset: 'rules/01-identity-and-authorization.md' },
    { asset: 'rules/06-observability-cost-and-verification.md' },
    { asset: 'examples/authorization/workload-blob-reader.role.json' },
    { asset: 'examples/arm/secure-storage-account.json' },
    { asset: 'manage' }, { selectedModules: [azureId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Azure GUI search, cancel, metadata, static assets, link and unlink preserve state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeAzureGui);
    assert(read().settings.custom);
    for (const text of ['Manifest name: azure-standards', 'Linked version: 1.0.0', 'Linked version: (not linked)',
      '# Azure Coding Standards', 'Microsoft Entra', 'DataActions', 'allowSharedKeyAccess', 'No changes made.']) {
      assert(logs.join('\n').includes(text), `Missing installed Azure GUI text: ${text}`);
    }
    assert(!fs.existsSync(path.join(consumer, '.azure')));
    assertDependenciesUnchanged();
  });
  command(['link', azureId]);
  check('installed Azure CLI linking is independent and preserves unrelated records', () => {
    assert.strictEqual(read().modules.filter(record => record.name === azureId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(azureId));
  });
  command(['unlink', azureId]);
  check('installed Azure CLI unlink restores unrelated project state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeAzureGui);
    assert(read().settings.custom);
  });
  if (read().modules.some(record => record.name === googleCloudId)) command(['unlink', googleCloudId]);
  const unrelatedLinksBeforeGoogleCloudGui = read().modules;
  const desiredGoogleCloudLinks = [...new Set([...unrelatedLinksBeforeGoogleCloudGui.map(record => record.name), googleCloudId])];
  await session([
    { action: 'search' }, { searchTerm: 'GCS' }, { linkNow: true },
    { selectedModules: [googleCloudId] }, { confirm: false },
    { action: 'link-modules' }, { selectedModules: desiredGoogleCloudLinks }, { confirm: true },
    { action: 'search' }, { searchTerm: 'Google Cloud Services' }, { linkNow: false }, { viewDetails: true }, { moduleId: googleCloudId },
    { asset: 'README.md' }, { asset: 'rules/01-resource-hierarchy-and-iam.md' },
    { asset: 'rules/02-authentication-and-api-reliability.md' }, { asset: 'rules/03-data-protection-and-network-boundaries.md' },
    { asset: 'rules/04-resilience-and-recovery.md' }, { asset: 'rules/05-infrastructure-change-safety.md' },
    { asset: 'rules/06-operations-observability-and-cost.md' }, { asset: 'examples/README.md' },
    { asset: 'examples/iam/project-log-writer.tf' }, { asset: 'examples/storage/private-object-ingest.tf' },
    { asset: 'manage' }, { selectedModules: [googleCloudId] },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Google Cloud GUI search, menu, cancellation, details, static assets and link lifecycle preserve state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeGoogleCloudGui);
    assert(read().settings.custom);
    for (const text of ['Manifest name: google-cloud-standards', 'Linked version: 1.0.0', 'Linked version: (not linked)',
      '# Google Cloud Coding Standards', 'Application Default Credentials', 'roles/logging.logWriter',
      'public_access_prevention', 'No changes made.']) {
      assert(logs.join('\n').includes(text), `Missing installed Google Cloud GUI text: ${text}`);
    }
  });
  const terraformConfigBeforeGui = fs.readFileSync(config, 'utf8');
  const modulesBeforeTerraformGui = read().modules;
  const terraformWasLinked = modulesBeforeTerraformGui.some(record => record.name === terraformId);
  if (terraformWasLinked) command(['unlink', terraformId]);
  const unrelatedLinksBeforeTerraformGui = read().modules;
  const terraformModule = discoverModules().find(module => module.fullName === terraformId);
  assert(terraformModule, 'Packaged Terraform module is unavailable to GUI browsing');
  const terraformAssets = getGuiModuleAssets(terraformModule);
  const terraformGuiLogStart = logs.length;
  await session([
    { action: 'search' }, { searchTerm: 'Terraform' }, { linkNow: false }, { viewDetails: false },
    { action: 'search' }, { searchTerm: 'HashiCorp Terraform' }, { linkNow: false }, { viewDetails: false },
    { action: 'search' }, { searchTerm: 'terraform-standards' }, { linkNow: false }, { viewDetails: false },
    { action: 'search' }, { searchTerm: 'HCL' }, { linkNow: false }, { viewDetails: true }, { moduleId: terraformId },
    ...terraformAssets.map(asset => ({ asset })),
    { asset: 'manage' }, { selectedModules: [terraformId] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [terraformId] }, { confirm: true },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
    { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
    { asset: 'back' }, { action: 'exit' }
  ]);
  check('installed Terraform GUI searches aliases, browses every static asset, and safely preserves project links', () => {
    const output = logs.slice(terraformGuiLogStart).join('\n');
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeTerraformGui);
    assert(read().settings.custom);
    for (const text of ['Manifest name: terraform-standards', 'Linked version: 1.0.0', 'Linked version: (not linked)',
      '# Terraform Coding Standards', 'Assign state ownership', 'required_version', 'service_name = "sample-service"', 'Cancelled.']) {
      assert(output.includes(text), `Missing installed Terraform GUI content: ${text}`);
    }
    assert(!fs.existsSync(path.join(consumer, '.terraform')));
    assertDependenciesUnchanged();
  });
  fs.writeFileSync(config, terraformConfigBeforeGui);
  check('installed Terraform GUI fixture restores its exact starting configuration for following checks', () => {
    assert.strictEqual(fs.readFileSync(config, 'utf8'), terraformConfigBeforeGui);
  });
  command(['link', googleCloudId]);
  check('installed Google Cloud CLI link and linked listing preserve unrelated records', () => {
    assert.strictEqual(read().modules.filter(record => record.name === googleCloudId).length, 1);
    assert(command(['list', '--linked', '--json']).stdout.includes(googleCloudId));
  });
  command(['link', googleCloudId]);
  check('repeated installed Google Cloud CLI link remains idempotent', () => {
    assert.strictEqual(read().modules.filter(record => record.name === googleCloudId).length, 1);
  });
  command(['unlink', googleCloudId]);
  check('installed Google Cloud CLI unlink restores unrelated project state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeGoogleCloudGui);
    assert(read().settings.custom);
  });
  command(['unlink', googleCloudId]);
  check('repeated installed Google Cloud CLI unlink preserves project state', () => {
    assert.deepStrictEqual(read().modules, unrelatedLinksBeforeGoogleCloudGui);
    assert(read().settings.custom);
  });
  command(['link', awsId]);
  command(['link', googleCloudId]);
  command(['link', terraformId]);
  const automaticContextConfigBefore = fs.readFileSync(config, 'utf8');
  const automaticContextBase = JSON.parse(automaticContextConfigBefore);
  const { refreshContextForHost } = require(path.join(packageRoot, 'cli/dist/lib/context-refresh.js'));
  const automaticContextCases = [
    ['coding-standards/cpp', 'Review src/engine.cpp resource ownership.'],
    ['coding-standards/csharp', 'Review src/Worker.cs async cancellation.'],
    ['coding-standards/django', 'Review the Django ORM migration behavior.'],
    ['coding-standards/fortran', 'Review src/kernel.f90 numerical arrays.'],
    [fsharpId, 'Review src/Program.fs functional types and task cancellation.'],
    [fsharpId, 'Review src/Program.fsi public signatures.'],
    [fsharpId, 'Review scripts/maintenance.fsx input handling.'],
    [fsharpId, 'Review src/Application.fsproj compile order.'],
    ['coding-standards/java', 'Review the JVM in src/Client.java.'],
    ['coding-standards/jest', 'Review Jest fake timers and mocks.'],
    [luaId, 'Review scripts/sync.lua input handling and error boundaries.'],
    ['coding-standards/playwright', 'Review Playwright locators and browser assertions.'],
    [rId, 'Review analysis/report.R transformations and missing values.'],
    [sqlId, 'Review src/reports/monthly_query.sql parameter binding and query plan.'],
    [rustId, 'Review src/lib.rs ownership and error handling.'],
    [awsId, 'Review AWS IAM role permissions and SDK retry behavior.'],
    [googleCloudId, 'Review Google Cloud project IAM and workload identity federation.'],
    ['coding-standards/spring', 'Review Spring Boot transaction tests.'],
    ['coding-standards/swift', 'Review src/Actor.swift concurrency isolation.'],
    [terraformId, 'Review infra/main.tf'],
    [terraformId, 'Review infra/staging.tfvars'],
    [terraformId, 'Review infra/main.tf.json'],
    [terraformId, 'Review infra/staging.tfvars.json'],
    [terraformId, 'Review the HCL module interface.']
  ];
  for (const [id, prompt, suffix] of automaticContextCases) {
    const module = discoverModules().find(item => item.fullName === id);
    assert(module, `Packaged automatic-context module is missing: ${id}`);
    const existingRecord = automaticContextBase.modules.find(record => record.name === id);
    fs.writeFileSync(config, JSON.stringify({
      ...automaticContextBase,
      modules: [existingRecord || { name: id, version: module.metadata.version }]
    }, null, 2));
    const sessionId = `installed-${id}-${suffix || prompt.replace(/[^a-z0-9]+/gi, '-')}`;
    const refreshOptions = { stateDirectory: path.join(consumer, '.context-refresh-state'), maxChars: 250000 };
    const selected = refreshContextForHost('codex', {
      session_id: sessionId, cwd: consumer, hook_event_name: 'UserPromptSubmit', prompt
    }, refreshOptions);
    check(`installed automatic prompt selects ${id}`, () => assert(selected.modules.some(module => module.id === id), `Automatic context omitted ${id}`));
    const restored = refreshContextForHost('codex', {
      session_id: sessionId, cwd: consumer, hook_event_name: 'SessionStart', source: 'compact'
    }, refreshOptions);
    check(`installed automatic context restores ${id} after compaction`, () => assert(restored.modules.some(module => module.id === id), `Compaction context omitted ${id}`));
  }
  fs.writeFileSync(config, automaticContextConfigBefore);
  check('installed automatic context fixture restores exact consumer config', () => {
    assert.strictEqual(fs.readFileSync(config, 'utf8'), automaticContextConfigBefore);
  });
  const genericJsonContext = refreshContextForHost('codex', {
    session_id: 'installed-generic-json-without-terraform', cwd: consumer,
    hook_event_name: 'UserPromptSubmit', prompt: 'Review infra/config.json'
  }, { stateDirectory: path.join(consumer, '.context-refresh-state'), maxChars: 250000 });
  check('installed generic JSON paths do not select Terraform automatically', () => {
    assert(!genericJsonContext.modules.some(module => module.id === terraformId));
  });
  const agentHarnessId = 'examples/agent-harness';
  const packagedAgentHarness = discoverModules().find(module => module.fullName === agentHarnessId);
  check('installed agent-harness module inventory, metadata, assets, and deterministic demo survive packaging', () => {
    assert(packagedAgentHarness, 'Packaged agent-harness example was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === agentHarnessId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAgentHarness.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedAgentHarness.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'agent-harness');
    assert.strictEqual(manifest.displayName, 'Agent Harness Example');
    assert.strictEqual(manifest.type, 'examples');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAgentHarness.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAgentHarness), manifest.guiAssets.slice().sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedAgentHarness.path), manifest.augment.characterCount);
    assert(command(['validate', agentHarnessId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === agentHarnessId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAgentHarness.path, asset), 'utf8');
      assert(command(['show', agentHarnessId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged agent-harness asset was not readable: ' + asset);
    }
    for (const query of [agentHarnessId, 'contracts', 'bounded-loops', 'dependency-graphs']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + agentHarnessId), 'Packaged agent-harness search missed ' + query);
      assert.strictEqual(result.split('Module: ' + agentHarnessId).length - 1, 1,
        'Packaged agent-harness search returned a duplicate for ' + query);
    }
    const demo = cp.spawnSync(process.execPath, [
      path.join(packagedAgentHarness.path, 'examples', 'agent-harness.cjs')
    ], { cwd: consumer, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000 });
    assert.strictEqual(demo.status, 0, demo.stderr);
    const result = JSON.parse(demo.stdout);
    assert.strictEqual(result.retry.attempts, 2);
    assert.strictEqual(result.exhausted.attempts, 2);
    assert.deepStrictEqual(result.graph.executionOrder, ['draft', 'review']);
    assert.deepStrictEqual(result.dependencyFailure.results.map(task => task.status), [
      'succeeded', 'failed', 'blocked'
    ]);
  });
  const agentHarnessProject = path.join(consumer, 'agent-harness fixture');
  const agentHarnessConfig = path.join(agentHarnessProject, '.augment', 'extensions.json');
  const agentHarnessHandwritten = path.join(agentHarnessProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(agentHarnessHandwritten), { recursive: true });
  const agentHarnessProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(agentHarnessConfig, JSON.stringify(agentHarnessProjectState));
  fs.writeFileSync(agentHarnessHandwritten, '# Keep this file\n');
  const agentHarnessAssets = getGuiModuleAssets(packagedAgentHarness);
  let agentHarnessSelectionCount = 0;
  const originalDirectory = process.cwd();
  try {
    process.chdir(agentHarnessProject);
    await session([
      { action: 'search' }, { searchTerm: agentHarnessId }, { linkNow: false }, { viewDetails: true },
      { moduleId: agentHarnessId }, ...agentHarnessAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [agentHarnessId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === agentHarnessId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of agentHarnessAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        agentHarnessSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === agentHarnessId));
        const state = JSON.parse(fs.readFileSync(agentHarnessConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === agentHarnessId),
          agentHarnessSelectionCount === 2
        );
      }
    });
  } finally {
    process.chdir(originalDirectory);
  }
  check('installed agent-harness GUI browses every asset, links and unlinks, and preserves user-authored files', () => {
    assert.strictEqual(agentHarnessSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(agentHarnessConfig, 'utf8')), agentHarnessProjectState);
    assert.strictEqual(fs.readFileSync(agentHarnessHandwritten, 'utf8'), '# Keep this file\n');
    const output = logs.join('\n');
    assert(output.includes('ID: ' + agentHarnessId));
    for (const asset of agentHarnessAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedAgentHarness.path, asset), 'utf8')),
        'Installed GUI did not display agent-harness asset ' + asset);
    }
  });
  const agentLoopDemoId = 'examples/agent-loop-demo';
  const packagedAgentLoopDemo = discoverModules().find(module => module.fullName === agentLoopDemoId);
  check('installed agent-loop-demo inventory, contracts, assets, and deterministic execution survive packaging', () => {
    assert(packagedAgentLoopDemo, 'Packaged agent-loop-demo example was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === agentLoopDemoId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAgentLoopDemo.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedAgentLoopDemo.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'agent-loop-demo');
    assert.strictEqual(manifest.displayName, 'Agent Loop Demo');
    assert.strictEqual(manifest.description,
      'Small, deterministic bounded-loop agent that shows harness patterns, contract validation, and graceful failure.');
    assert.strictEqual(manifest.type, 'examples');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAgentLoopDemo.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAgentLoopDemo), manifest.guiAssets.slice().sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedAgentLoopDemo.path), manifest.augment.characterCount);
    assert(command(['validate', agentLoopDemoId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules())
      .filter(module => module.fullName === agentLoopDemoId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAgentLoopDemo.path, asset), 'utf8');
      assert(command(['show', agentLoopDemoId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged agent-loop-demo asset was not readable: ' + asset);
    }
    for (const query of [agentLoopDemoId, 'bounded-loop', 'runtime-contracts', 'graceful-failure']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + agentLoopDemoId), 'Packaged agent-loop-demo search missed ' + query);
      assert.strictEqual(result.split('Module: ' + agentLoopDemoId).length - 1, 1,
        'Packaged agent-loop-demo search returned a duplicate for ' + query);
    }
    const script = path.join(packagedAgentLoopDemo.path, 'examples', 'agent-loop-demo.cjs');
    const demo = cp.spawnSync(process.execPath, [script], {
      cwd: consumer, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    assert.strictEqual(demo.status, 0, demo.stderr);
    const repeat = cp.spawnSync(process.execPath, [script], {
      cwd: consumer, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
    });
    assert.strictEqual(repeat.status, 0, repeat.stderr);
    const result = JSON.parse(demo.stdout);
    assert.deepStrictEqual(JSON.parse(repeat.stdout), result);
    assert.deepStrictEqual(Object.keys(result), [
      'completed', 'exhausted', 'invalidInput', 'invalidResponse', 'agentError'
    ]);
    assert.strictEqual(result.completed.status, 'succeeded');
    assert.strictEqual(result.completed.steps.length, 2);
    assert.strictEqual(result.exhausted.status, 'failed');
    assert.strictEqual(result.exhausted.stopReason, 'max_iterations');
    assert.strictEqual(result.exhausted.answer, null);
    assert.strictEqual(result.exhausted.steps.length, 2);
    assert.strictEqual(result.invalidInput.stopReason, 'invalid_input');
    assert.strictEqual(result.invalidResponse.stopReason, 'invalid_response');
    assert.strictEqual(result.agentError.stopReason, 'agent_error');
  });
  const agentLoopDemoProject = path.join(consumer, 'agent-loop-demo fixture');
  const agentLoopDemoConfig = path.join(agentLoopDemoProject, '.augment', 'extensions.json');
  const agentLoopDemoHandwritten = path.join(agentLoopDemoProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(agentLoopDemoHandwritten), { recursive: true });
  const agentLoopDemoProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(agentLoopDemoConfig, JSON.stringify(agentLoopDemoProjectState));
  fs.writeFileSync(agentLoopDemoHandwritten, '# Keep this file\n');
  const agentLoopDemoAssets = getGuiModuleAssets(packagedAgentLoopDemo);
  let agentLoopDemoSelectionCount = 0;
  const beforeAgentLoopDemoDirectory = process.cwd();
  try {
    process.chdir(agentLoopDemoProject);
    await session([
      { action: 'search' }, { searchTerm: agentLoopDemoId }, { linkNow: false }, { viewDetails: true },
      { moduleId: agentLoopDemoId }, ...agentLoopDemoAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [agentLoopDemoId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === agentLoopDemoId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of agentLoopDemoAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        agentLoopDemoSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === agentLoopDemoId));
        const state = JSON.parse(fs.readFileSync(agentLoopDemoConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === agentLoopDemoId),
          agentLoopDemoSelectionCount === 2
        );
      }
    });
  } finally {
    process.chdir(beforeAgentLoopDemoDirectory);
  }
  check('installed agent-loop-demo GUI browses, links, and unlinks while preserving user-authored files', () => {
    assert.strictEqual(agentLoopDemoSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(agentLoopDemoConfig, 'utf8')), agentLoopDemoProjectState);
    assert.strictEqual(fs.readFileSync(agentLoopDemoHandwritten, 'utf8'), '# Keep this file\n');
    const output = logs.join('\n');
    assert(output.includes('ID: ' + agentLoopDemoId));
    for (const asset of agentLoopDemoAssets) {
      assert(output.includes(fs.readFileSync(path.join(packagedAgentLoopDemo.path, asset), 'utf8')),
        'Installed GUI did not display agent-loop-demo asset ' + asset);
    }
  });
  const packagedSecurityReview = discoverModules().find(module => module.fullName === securityReviewId);
  check('installed security-review workflow inventory, metadata, assets, and CLI use survive packaging', () => {
    assert(packagedSecurityReview, 'Packaged security-review workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === securityReviewId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedSecurityReview.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'security-review');
    assert.strictEqual(manifest.displayName, 'Security Review Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedSecurityReview.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedSecurityReview), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedSecurityReview.path), manifest.augment.characterCount);
    assert(command(['validate', securityReviewId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === securityReviewId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedSecurityReview.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged security-review asset was empty: ' + asset);
      assert(command(['show', securityReviewId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged security-review asset was not readable: ' + asset);
    }
    for (const query of [securityReviewId, 'threat modeling', 'secret scanning', 'dependency review', 'AI-generated code']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + securityReviewId), 'Packaged security-review search missed ' + query);
      assert.strictEqual(result.split('Module: ' + securityReviewId).length - 1, 1,
        'Packaged security-review search returned a duplicate for ' + query);
    }

    const malformed = { ...packagedSecurityReview, metadata: { ...packagedSecurityReview.metadata, guiAssets: 'README.md' } };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0, 'Malformed GUI metadata remained browseable');
    const outsideAssets = {
      ...packagedSecurityReview,
      metadata: {
        ...packagedSecurityReview.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(outsideAssets), manifest.guiAssets.slice().sort());
  });
  const securityReviewProject = path.join(consumer, 'security-review fixture');
  const securityReviewConfig = path.join(securityReviewProject, '.augment', 'extensions.json');
  const securityReviewHandwritten = path.join(securityReviewProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(securityReviewHandwritten), { recursive: true });
  const securityReviewProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(securityReviewConfig, JSON.stringify(securityReviewProjectState));
  fs.writeFileSync(securityReviewHandwritten, '# Keep this file\n');
  const securityReviewAssets = getGuiModuleAssets(packagedSecurityReview);
  const { redactDecisionText: redactSecurityReviewText } = require(path.join(packageRoot, 'cli/dist/utils/decision-runner.js'));
  let securityReviewSelectionCount = 0;
  const securityReviewLogStart = logs.length;
  const securityReviewOriginalDirectory = process.cwd();
  try {
    process.chdir(securityReviewProject);
    await session([
      { action: 'search' }, { searchTerm: 'security review' }, { linkNow: false }, { viewDetails: true },
      { moduleId: securityReviewId }, ...securityReviewAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [securityReviewId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === securityReviewId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of securityReviewAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        securityReviewSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === securityReviewId));
        const state = JSON.parse(fs.readFileSync(securityReviewConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === securityReviewId),
          securityReviewSelectionCount === 2
        );
      }
    });
  } finally {
    process.chdir(securityReviewOriginalDirectory);
  }
  check('installed security-review GUI searches, browses every asset, links, unlinks, and preserves user files', () => {
    const output = logs.slice(securityReviewLogStart).join('\n');
    assert.strictEqual(securityReviewSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(securityReviewConfig, 'utf8')), securityReviewProjectState);
    assert.strictEqual(fs.readFileSync(securityReviewHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + securityReviewId));
    assert(output.includes('Purpose: ' + packagedSecurityReview.metadata.description));
    for (const asset of securityReviewAssets) {
      const content = fs.readFileSync(path.join(packagedSecurityReview.path, asset), 'utf8');
      const snippet = redactSecurityReviewText(content).split(/\r?\n/).find(line => line.trim())?.trim();
      assert(snippet && output.includes(snippet.slice(0, 80)),
        'Installed GUI did not display security-review asset ' + asset);
    }
  });
  const packagedSecurityAwareness = discoverModules().find(module => module.fullName === securityAwarenessId);
  check('installed security-awareness workflow inventory, metadata, assets, and CLI use survive packaging', () => {
    assert(packagedSecurityAwareness, 'Packaged security-awareness workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === securityAwarenessId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedSecurityAwareness.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'security-awareness');
    assert.strictEqual(manifest.displayName, 'Security Awareness Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedSecurityAwareness.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedSecurityAwareness), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedSecurityAwareness.path), manifest.augment.characterCount);
    assert(command(['validate', securityAwarenessId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === securityAwarenessId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedSecurityAwareness.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged security-awareness asset was empty: ' + asset);
      assert(command(['show', securityAwarenessId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged security-awareness asset was not readable: ' + asset);
    }
    for (const query of [securityAwarenessId, 'security awareness', 'phishing simulation', 'developer security learning']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + securityAwarenessId), 'Packaged security-awareness search missed ' + query);
      assert.strictEqual(result.split('Module: ' + securityAwarenessId).length - 1, 1,
        'Packaged security-awareness search returned a duplicate for ' + query);
    }
  });
  const securityAwarenessAssets = getGuiModuleAssets(packagedSecurityAwareness);
  const securityAwarenessLogStart = logs.length;
  const securityAwarenessOriginalDirectory = process.cwd();
  try {
    process.chdir(consumer);
    await session([
      { action: 'search' }, { searchTerm: 'security awareness' }, { linkNow: false }, { viewDetails: true },
      { moduleId: securityAwarenessId }, ...securityAwarenessAssets.map(asset => ({ asset })),
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === securityAwarenessId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of securityAwarenessAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
    });
  } finally {
    process.chdir(securityAwarenessOriginalDirectory);
  }
  check('installed security-awareness GUI searches and browses every declared asset', () => {
    const output = logs.slice(securityAwarenessLogStart).join('\n');
    assert(output.includes('ID: ' + securityAwarenessId));
    assert(output.includes('Purpose: ' + packagedSecurityAwareness.metadata.description));
    for (const asset of securityAwarenessAssets) {
      const content = fs.readFileSync(path.join(packagedSecurityAwareness.path, asset), 'utf8');
      const snippet = content.split(/\r?\n/).find(line => line.trim())?.trim();
      assert(snippet && output.includes(snippet.slice(0, 80)),
        'Installed GUI did not display security-awareness asset ' + asset);
    }
  });
  const packagedMcpServer = discoverModules().find(module => module.fullName === mcpServerId);
  check('installed MCP example manifest, complete inventory, and browsable assets survive packaging', () => {
    assert(packagedMcpServer, 'Packaged MCP server example was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === mcpServerId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedMcpServer.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedMcpServer.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'mcp-server');
    assert.strictEqual(manifest.displayName, 'MCP Server Examples');
    assert.strictEqual(manifest.type, 'examples');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.compatibility, manifest.compatibility);
    assert.deepStrictEqual(metadata.guiAssets, manifest.guiAssets);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedMcpServer.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedMcpServer), manifest.guiAssets.slice().sort());
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert.strictEqual(calculateModuleCharacterCount(packagedMcpServer.path), manifest.augment.characterCount);
    assert(command(['validate', mcpServerId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === mcpServerId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedMcpServer.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged MCP example asset was empty: ' + asset);
      assert(command(['show', mcpServerId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged MCP example asset was not readable: ' + asset);
    }
  });
  const mcpServerProject = path.join(consumer, 'mcp-server fixture');
  const mcpServerConfig = path.join(mcpServerProject, '.augment', 'extensions.json');
  const mcpServerHandwritten = path.join(mcpServerProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(mcpServerHandwritten), { recursive: true });
  const mcpServerProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(mcpServerConfig, JSON.stringify(mcpServerProjectState));
  fs.writeFileSync(mcpServerHandwritten, '# Keep this file\n');
  const mcpServerAssets = getGuiModuleAssets(packagedMcpServer);
  const { redactDecisionText } = require(path.join(packageRoot, 'cli/dist/utils/decision-runner.js'));
  let mcpServerSelectionCount = 0;
  const mcpServerLogStart = logs.length;
  const mcpServerOriginalDirectory = process.cwd();
  try {
    process.chdir(mcpServerProject);
    await session([
      { action: 'search' }, { searchTerm: 'streamable-http' }, { linkNow: false }, { viewDetails: true },
      { moduleId: mcpServerId }, ...mcpServerAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [mcpServerId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [mcpServerId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === mcpServerId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of mcpServerAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        mcpServerSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === mcpServerId));
        const current = JSON.parse(fs.readFileSync(mcpServerConfig, 'utf8'));
        assert.strictEqual(
          current.modules.some(module => module.name === mcpServerId),
          mcpServerSelectionCount >= 3
        );
      }
    });
  } finally {
    process.chdir(mcpServerOriginalDirectory);
  }
  check('installed MCP example GUI searches, browses, links, cancels, and unlinks safely', () => {
    const output = logs.slice(mcpServerLogStart).join('\n');
    assert.strictEqual(mcpServerSelectionCount, 4);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(mcpServerConfig, 'utf8')), mcpServerProjectState);
    assert.strictEqual(fs.readFileSync(mcpServerHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + mcpServerId));
    for (const asset of mcpServerAssets) {
      const content = fs.readFileSync(path.join(packagedMcpServer.path, asset), 'utf8');
      const snippet = redactDecisionText(content).split(/\r?\n/).find(line => line.trim())?.trim();
      assert(snippet && output.includes(snippet.slice(0, 80)),
        'Installed GUI did not display MCP example asset ' + asset);
    }
  });
  const packagedAiContentPipeline = discoverModules().find(module => module.fullName === aiContentPipelineId);
  check('installed AI content pipeline workflow metadata, inventory, assets, searches, and validation survive packaging', () => {
    assert(packagedAiContentPipeline, 'Packaged AI content pipeline workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === aiContentPipelineId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAiContentPipeline.path, 'module.json'), 'utf8'));
    const metadata = packagedAiContentPipeline.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'ai-content-pipeline');
    assert.strictEqual(manifest.displayName, 'AI Content Pipeline Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.dependencies, []);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAiContentPipeline.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAiContentPipeline), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedAiContentPipeline.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', aiContentPipelineId]).stdout.includes('Character count matches declaration'));
    const guiMatches = filterModulesForGui(discoverModules()).filter(module => module.fullName === aiContentPipelineId);
    assert.strictEqual(guiMatches.length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAiContentPipeline.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged AI content pipeline asset was empty: ' + asset);
      assert(command(['show', aiContentPipelineId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged AI content pipeline asset was not readable: ' + asset);
    }
    for (const query of [aiContentPipelineId, manifest.displayName, 'evidence-backed content workflow', 'source-provenance', 'human-approval']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + aiContentPipelineId), 'Packaged AI content pipeline search missed ' + query);
      assert.strictEqual(result.split('Module: ' + aiContentPipelineId).length - 1, 1,
        'Packaged AI content pipeline search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedAiContentPipeline, query), 'Generic module search did not match ' + query);
    }
  });
  const aiContentPipelineProject = path.join(consumer, 'ai-content-pipeline fixture');
  const aiContentPipelineConfig = path.join(aiContentPipelineProject, '.augment', 'extensions.json');
  const aiContentPipelineHandwritten = path.join(aiContentPipelineProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(aiContentPipelineHandwritten), { recursive: true });
  const aiContentPipelineProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(aiContentPipelineConfig, JSON.stringify(aiContentPipelineProjectState));
  fs.writeFileSync(aiContentPipelineHandwritten, '# Keep this file\n');
  const aiContentPipelineLink = cp.spawnSync(process.execPath, [cli, 'link', aiContentPipelineId], {
    cwd: aiContentPipelineProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(aiContentPipelineLink.status, 0,
    'Installed AI content pipeline CLI link failed: ' + aiContentPipelineLink.stderr);
  assert(JSON.parse(fs.readFileSync(aiContentPipelineConfig, 'utf8')).modules.some(module => module.name === aiContentPipelineId),
    'Installed AI content pipeline CLI did not link the workflow');
  const aiContentPipelineUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', aiContentPipelineId], {
    cwd: aiContentPipelineProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(aiContentPipelineUnlink.status, 0,
    'Installed AI content pipeline CLI unlink failed: ' + aiContentPipelineUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(aiContentPipelineConfig, 'utf8')), aiContentPipelineProjectState,
    'Installed AI content pipeline CLI lifecycle did not restore unrelated project configuration');
  assert.strictEqual(fs.readFileSync(aiContentPipelineHandwritten, 'utf8'), '# Keep this file\n');
  const aiContentPipelineAssets = getGuiModuleAssets(packagedAiContentPipeline);
  let aiContentPipelineSelectionCount = 0;
  const aiContentPipelineLogStart = logs.length;
  const aiContentPipelineOriginalDirectory = process.cwd();
  try {
    process.chdir(aiContentPipelineProject);
    await session([
      { action: 'search' }, { searchTerm: aiContentPipelineId }, { linkNow: false }, { viewDetails: true },
      { moduleId: aiContentPipelineId }, ...aiContentPipelineAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [aiContentPipelineId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) assert(actionQuestion.choices.some(choice => choice.value === 'link-workflows'));
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === aiContentPipelineId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of aiContentPipelineAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        aiContentPipelineSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === aiContentPipelineId));
        const state = JSON.parse(fs.readFileSync(aiContentPipelineConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === aiContentPipelineId),
          aiContentPipelineSelectionCount === 2
        );
      }
    });
  } finally {
    process.chdir(aiContentPipelineOriginalDirectory);
  }
  check('installed AI content pipeline GUI searches, browses every asset, links, unlinks, and preserves user files', () => {
    const output = logs.slice(aiContentPipelineLogStart).join('\n');
    assert.strictEqual(aiContentPipelineSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(aiContentPipelineConfig, 'utf8')), aiContentPipelineProjectState);
    assert.strictEqual(fs.readFileSync(aiContentPipelineHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + aiContentPipelineId));
    assert(output.includes('Purpose: ' + packagedAiContentPipeline.metadata.description));
    for (const asset of aiContentPipelineAssets) {
      const content = fs.readFileSync(path.join(packagedAiContentPipeline.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display AI content pipeline asset ' + asset);
    }
  });
  const packagedIncidentResponse = discoverModules().find(module => module.fullName === incidentResponseId);
  check('installed incident-response workflow metadata, inventory, assets, search, and validation survive packaging', () => {
    assert(packagedIncidentResponse, 'Packaged incident-response workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === incidentResponseId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedIncidentResponse.path, 'module.json'), 'utf8'));
    const metadata = packagedIncidentResponse.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'incident-response');
    assert.strictEqual(manifest.version, '1.1.0');
    assert.strictEqual(manifest.displayName, 'Security Incident Response Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(metadata.dependencies, []);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedIncidentResponse.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedIncidentResponse), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'Incident-response GUI assets exposed module metadata');
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')), 'Incident-response GUI assets must be static Markdown');
    assert.strictEqual(calculateModuleCharacterCount(packagedIncidentResponse.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', incidentResponseId]).stdout.includes('Character count matches declaration'));
    const guiMatches = filterModulesForGui(discoverModules()).filter(module => module.fullName === incidentResponseId);
    assert.strictEqual(guiMatches.length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedIncidentResponse.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged incident-response asset was empty: ' + asset);
      assert(command(['show', incidentResponseId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged incident-response asset was not readable: ' + asset);
    }
    for (const query of [
      incidentResponseId, manifest.displayName, 'cybersecurity incident', 'phishing response',
      'AI agent compromise', 'prompt injection incident', 'post-incident learning'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + incidentResponseId), 'Packaged incident-response search missed ' + query);
      assert.strictEqual(result.split('Module: ' + incidentResponseId).length - 1, 1,
        'Packaged incident-response search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedIncidentResponse, query), 'Generic module search did not match ' + query);
    }
    const malformed = { ...packagedIncidentResponse, metadata: { ...metadata, guiAssets: 'README.md' } };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0, 'Malformed incident-response assets remained browseable');
    const outsideAssets = {
      ...packagedIncidentResponse,
      metadata: {
        ...metadata,
        files: [...manifest.files, '../README.md', 'rules/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(outsideAssets), manifest.guiAssets.slice().sort());
  });
  const incidentResponseProject = path.join(consumer, 'incident-response fixture');
  const incidentResponseConfig = path.join(incidentResponseProject, '.augment', 'extensions.json');
  const incidentResponseHandwritten = path.join(incidentResponseProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(incidentResponseHandwritten), { recursive: true });
  const incidentResponseProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(incidentResponseConfig, JSON.stringify(incidentResponseProjectState));
  fs.writeFileSync(incidentResponseHandwritten, '# Keep this file\n');
  const incidentResponseLink = cp.spawnSync(process.execPath, [cli, 'link', incidentResponseId], {
    cwd: incidentResponseProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(incidentResponseLink.status, 0,
    'Installed incident-response CLI link failed: ' + incidentResponseLink.stderr);
  assert(JSON.parse(fs.readFileSync(incidentResponseConfig, 'utf8')).modules.some(module => module.name === incidentResponseId),
    'Installed incident-response CLI did not link the workflow');
  const incidentResponseUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', incidentResponseId], {
    cwd: incidentResponseProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(incidentResponseUnlink.status, 0,
    'Installed incident-response CLI unlink failed: ' + incidentResponseUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(incidentResponseConfig, 'utf8')), incidentResponseProjectState,
    'Installed incident-response CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(incidentResponseHandwritten, 'utf8'), '# Keep this file\n');
  const incidentResponseAssets = getGuiModuleAssets(packagedIncidentResponse);
  let incidentResponseSelectionCount = 0;
  const incidentResponseLogStart = logs.length;
  const incidentResponseOriginalDirectory = process.cwd();
  try {
    process.chdir(incidentResponseProject);
    await session([
      { action: 'search' }, { searchTerm: 'phishing response' }, { linkNow: false }, { viewDetails: true },
      { moduleId: incidentResponseId }, ...incidentResponseAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [incidentResponseId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [incidentResponseId] }, { confirm: true },
      { asset: 'back' }, { action: 'browse-modules' }, { moduleId: incidentResponseId },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === incidentResponseId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of incidentResponseAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        incidentResponseSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === incidentResponseId));
        const state = JSON.parse(fs.readFileSync(incidentResponseConfig, 'utf8'));
        const expectedLinkedState = [false, false, true][incidentResponseSelectionCount - 1];
        assert.strictEqual(
          state.modules.some(module => module.name === incidentResponseId),
          expectedLinkedState
        );
      }
    });
  } finally {
    process.chdir(incidentResponseOriginalDirectory);
  }
  check('installed incident-response GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(incidentResponseLogStart).join('\n');
    assert.strictEqual(incidentResponseSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(incidentResponseConfig, 'utf8')), incidentResponseProjectState);
    assert.strictEqual(fs.readFileSync(incidentResponseHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + incidentResponseId));
    assert(output.includes('Purpose: ' + packagedIncidentResponse.metadata.description));
    assert(output.includes('Linked version: (not linked)'));
    assert(output.includes('Linked version: ' + packagedIncidentResponse.metadata.version));
    for (const asset of incidentResponseAssets) {
      const content = fs.readFileSync(path.join(packagedIncidentResponse.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display incident-response asset ' + asset);
    }
  });
  const packagedCloudSecurityPosture = discoverModules().find(module => module.fullName === cloudSecurityPostureId);
  check('installed cloud security posture metadata, assets, search, show, and validation survive packaging', () => {
    assert(packagedCloudSecurityPosture, 'Packaged cloud security posture workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === cloudSecurityPostureId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedCloudSecurityPosture.path, 'module.json'), 'utf8'));
    const metadata = packagedCloudSecurityPosture.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'cloud-security-posture');
    assert.strictEqual(manifest.version, '1.0.0');
    assert.strictEqual(manifest.displayName, 'Cloud Security Posture Management Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.dependencies, []);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedCloudSecurityPosture.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedCloudSecurityPosture), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert.strictEqual(calculateModuleCharacterCount(packagedCloudSecurityPosture.path), manifest.augment.characterCount);
    assert(command(['validate', cloudSecurityPostureId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === cloudSecurityPostureId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedCloudSecurityPosture.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged cloud security posture asset was empty: ' + asset);
      assert(command(['show', cloudSecurityPostureId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged cloud security posture asset was not readable: ' + asset);
    }
    for (const query of [cloudSecurityPostureId, 'cloud security posture', 'excessive permissions', 'public exposure']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + cloudSecurityPostureId), 'Packaged cloud security posture search missed ' + query);
      assert.strictEqual(result.split('Module: ' + cloudSecurityPostureId).length - 1, 1,
        'Packaged cloud security posture search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedCloudSecurityPosture, query));
    }
  });
  const cloudSecurityPostureAssets = getGuiModuleAssets(packagedCloudSecurityPosture);
  const cloudSecurityPostureLogStart = logs.length;
  await session([
    { action: 'browse-modules' }, { moduleId: cloudSecurityPostureId },
    ...cloudSecurityPostureAssets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' }
  ], questions => {
    const moduleQuestion = questions.find(question => question.name === 'moduleId');
    if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === cloudSecurityPostureId));
    const assetQuestion = questions.find(question => question.name === 'asset');
    if (assetQuestion) for (const asset of cloudSecurityPostureAssets) {
      assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted cloud posture asset ' + asset);
    }
  });
  check('installed cloud security posture GUI displays metadata, README, rules, and examples', () => {
    const output = logs.slice(cloudSecurityPostureLogStart).join('\n');
    assert(output.includes('ID: ' + cloudSecurityPostureId));
    assert(output.includes('Purpose: ' + packagedCloudSecurityPosture.metadata.description));
    for (const asset of cloudSecurityPostureAssets) {
      const content = fs.readFileSync(path.join(packagedCloudSecurityPosture.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display cloud security posture asset ' + asset);
    }
  });
  const packagedDataProtectionWorkflow = discoverModules().find(module => module.fullName === dataProtectionWorkflowId);
  check('installed data-protection workflow metadata, inventory, search, show, and validation survive packaging', () => {
    assert(packagedDataProtectionWorkflow, 'Packaged data-protection workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === dataProtectionWorkflowId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedDataProtectionWorkflow.path, 'module.json'), 'utf8'));
    const metadata = packagedDataProtectionWorkflow.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'data-protection-workflow');
    assert.strictEqual(manifest.displayName, 'Data Protection Lifecycle Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.dependencies, []);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedDataProtectionWorkflow.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedDataProtectionWorkflow), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'));
    assert.strictEqual(calculateModuleCharacterCount(packagedDataProtectionWorkflow.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', dataProtectionWorkflowId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules())
      .filter(module => module.fullName === dataProtectionWorkflowId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedDataProtectionWorkflow.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged data-protection workflow asset was empty: ' + asset);
      assert(command(['show', dataProtectionWorkflowId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged data-protection workflow asset was not readable: ' + asset);
    }
    for (const query of [dataProtectionWorkflowId, manifest.displayName, 'data classification', 'control verification', 'suspected data leak']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + dataProtectionWorkflowId), 'Packaged workflow search missed ' + query);
      assert.strictEqual(result.split('Module: ' + dataProtectionWorkflowId).length - 1, 1,
        'Packaged workflow search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedDataProtectionWorkflow, query), 'Generic workflow search missed ' + query);
    }
    const malformed = {
      ...packagedDataProtectionWorkflow,
      metadata: { ...metadata, guiAssets: 'README.md' }
    };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0, 'Malformed workflow assets remained browseable');
    const unsafeAssets = {
      ...packagedDataProtectionWorkflow,
      metadata: {
        ...metadata,
        files: [...manifest.files, '../README.md', 'examples/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const dataProtectionWorkflowProject = path.join(consumer, 'data-protection workflow fixture');
  const dataProtectionWorkflowConfig = path.join(dataProtectionWorkflowProject, '.augment', 'extensions.json');
  const dataProtectionWorkflowHandwritten = path.join(dataProtectionWorkflowProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(dataProtectionWorkflowHandwritten), { recursive: true });
  const dataProtectionWorkflowState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'data-protection workflow fixture' }
  };
  fs.writeFileSync(dataProtectionWorkflowConfig, JSON.stringify(dataProtectionWorkflowState));
  fs.writeFileSync(dataProtectionWorkflowHandwritten, '# Keep this file\n');
  const workflowLink = cp.spawnSync(process.execPath, [cli, 'link', dataProtectionWorkflowId], {
    cwd: dataProtectionWorkflowProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(workflowLink.status, 0, 'Installed workflow CLI link failed: ' + workflowLink.stderr);
  assert(JSON.parse(fs.readFileSync(dataProtectionWorkflowConfig, 'utf8')).modules
    .some(module => module.name === dataProtectionWorkflowId), 'Installed CLI did not link the workflow');
  const workflowUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', dataProtectionWorkflowId], {
    cwd: dataProtectionWorkflowProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(workflowUnlink.status, 0, 'Installed workflow CLI unlink failed: ' + workflowUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(dataProtectionWorkflowConfig, 'utf8')), dataProtectionWorkflowState,
    'Installed workflow lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(dataProtectionWorkflowHandwritten, 'utf8'), '# Keep this file\n');
  const workflowAssets = getGuiModuleAssets(packagedDataProtectionWorkflow);
  let workflowSelectionCount = 0;
  const workflowLogStart = logs.length;
  const workflowOriginalDirectory = process.cwd();
  try {
    process.chdir(dataProtectionWorkflowProject);
    await session([
      { action: 'search' }, { searchTerm: 'data classification' }, { linkNow: false }, { viewDetails: true },
      { moduleId: dataProtectionWorkflowId }, ...workflowAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [dataProtectionWorkflowId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [dataProtectionWorkflowId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === dataProtectionWorkflowId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of workflowAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        workflowSelectionCount += 1;
        const state = JSON.parse(fs.readFileSync(dataProtectionWorkflowConfig, 'utf8'));
        const expectedLinked = [false, false, true][workflowSelectionCount - 1];
        assert.strictEqual(state.modules.some(module => module.name === dataProtectionWorkflowId), expectedLinked);
      }
    });
  } finally {
    process.chdir(workflowOriginalDirectory);
  }
  check('installed data-protection workflow GUI searches, browses, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(workflowLogStart).join('\n');
    assert.strictEqual(workflowSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(dataProtectionWorkflowConfig, 'utf8')), dataProtectionWorkflowState);
    assert.strictEqual(fs.readFileSync(dataProtectionWorkflowHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + dataProtectionWorkflowId));
    assert(output.includes('Purpose: ' + packagedDataProtectionWorkflow.metadata.description));
    assert(output.includes('Linked version: (not linked)'));
    assert(output.includes('Linked version: 1.0.0'));
    for (const asset of workflowAssets) {
      const content = fs.readFileSync(path.join(packagedDataProtectionWorkflow.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display data-protection workflow asset ' + asset);
    }
  });
  const packagedDataProtection = discoverModules().find(module => module.fullName === dataProtectionId);
  check('installed Data Protection metadata, full inventory, assets, search, show, and validation survive packaging', () => {
    assert(packagedDataProtection, 'Packaged Data Protection module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === dataProtectionId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedDataProtection.path, 'module.json'), 'utf8'));
    const metadata = packagedDataProtection.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'data-protection-standards');
    assert.strictEqual(manifest.displayName, 'Data Protection Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.augment.category, 'coding-standards');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedDataProtection.path).sort());
    assert.deepStrictEqual(manifest.guiAssets, manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(!manifest.guiAssets.includes('module.json'));
    assert.strictEqual(manifest.augment.characterCount, calculateModuleCharacterCount(packagedDataProtection.path));
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', dataProtectionId]).stdout.includes('Character count matches declaration'));
    const guiMatches = filterModulesForGui(discoverModules()).filter(module => module.fullName === dataProtectionId);
    assert.strictEqual(guiMatches.length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedDataProtection.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged Data Protection asset was empty: ' + asset);
      assert(command(['show', dataProtectionId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged Data Protection asset was not readable: ' + asset);
    }
    for (const query of [dataProtectionId, manifest.displayName, 'data-protection-standards', 'secure-deletion', 'logging-hygiene']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + dataProtectionId), 'Packaged Data Protection search missed ' + query);
      assert.strictEqual(result.split('Module: ' + dataProtectionId).length - 1, 1,
        'Packaged Data Protection search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedDataProtection, query), 'Generic module search did not match ' + query);
    }
  });
  const dataProtectionProject = path.join(consumer, 'data-protection fixture');
  const dataProtectionConfig = path.join(dataProtectionProject, '.augment', 'extensions.json');
  const dataProtectionHandwritten = path.join(dataProtectionProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(dataProtectionHandwritten), { recursive: true });
  const dataProtectionProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/java', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(dataProtectionConfig, JSON.stringify(dataProtectionProjectState));
  fs.writeFileSync(dataProtectionHandwritten, '# Keep this file\n');
  const dataProtectionLink = cp.spawnSync(process.execPath, [cli, 'link', dataProtectionId], {
    cwd: dataProtectionProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(dataProtectionLink.status, 0,
    'Installed Data Protection CLI link failed: ' + dataProtectionLink.stderr);
  assert(JSON.parse(fs.readFileSync(dataProtectionConfig, 'utf8')).modules.some(module => module.name === dataProtectionId),
    'Installed Data Protection CLI did not link the module');
  const dataProtectionUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', dataProtectionId], {
    cwd: dataProtectionProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(dataProtectionUnlink.status, 0,
    'Installed Data Protection CLI unlink failed: ' + dataProtectionUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(dataProtectionConfig, 'utf8')), dataProtectionProjectState,
    'Installed Data Protection CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(dataProtectionHandwritten, 'utf8'), '# Keep this file\n');
  const dataProtectionAssets = getGuiModuleAssets(packagedDataProtection);
  let dataProtectionSelectionCount = 0;
  const dataProtectionLogStart = logs.length;
  const dataProtectionOriginalDirectory = process.cwd();
  try {
    process.chdir(dataProtectionProject);
    await session([
      { action: 'search' }, { searchTerm: dataProtectionId }, { linkNow: false }, { viewDetails: true },
      { moduleId: dataProtectionId }, ...dataProtectionAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [dataProtectionId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [dataProtectionId] }, { confirm: true },
      { asset: 'back' }, { action: 'browse-modules' }, { moduleId: dataProtectionId },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === dataProtectionId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of dataProtectionAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        dataProtectionSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === dataProtectionId));
        const state = JSON.parse(fs.readFileSync(dataProtectionConfig, 'utf8'));
        const expectedLinkedState = [false, false, true][dataProtectionSelectionCount - 1];
        assert.strictEqual(state.modules.some(module => module.name === dataProtectionId), expectedLinkedState);
      }
    });
  } finally {
    process.chdir(dataProtectionOriginalDirectory);
  }
  check('installed Data Protection GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(dataProtectionLogStart).join('\n');
    assert.strictEqual(dataProtectionSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(dataProtectionConfig, 'utf8')), dataProtectionProjectState);
    assert.strictEqual(fs.readFileSync(dataProtectionHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + dataProtectionId));
    assert(output.includes('Purpose: ' + packagedDataProtection.metadata.description));
    assert(output.includes('Linked version: (not linked)'));
    assert(output.includes('Linked version: ' + packagedDataProtection.metadata.version));
    for (const asset of dataProtectionAssets) {
      const content = fs.readFileSync(path.join(packagedDataProtection.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display Data Protection asset ' + asset);
    }
  });
  const packagedAccessControl = discoverModules().find(module => module.fullName === accessControlId);
  check('installed Access Control metadata, inventory, assets, searches, and validation survive packaging', () => {
    assert(packagedAccessControl, 'Packaged Access Control module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === accessControlId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAccessControl.path, 'module.json'), 'utf8'));
    const metadata = packagedAccessControl.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'access-control-standards');
    assert.strictEqual(manifest.displayName, 'Access Control Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.augment.category, 'coding-standards');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAccessControl.path).sort());
    assert.deepStrictEqual(manifest.guiAssets, manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'));
    assert(!manifest.guiAssets.includes('metadata.json'));
    assert.strictEqual(manifest.augment.characterCount, calculateModuleCharacterCount(packagedAccessControl.path));
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', accessControlId]).stdout.includes('Character count matches declaration'));
    const guiMatches = filterModulesForGui(discoverModules()).filter(module => module.fullName === accessControlId);
    assert.strictEqual(guiMatches.length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAccessControl.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged Access Control asset was empty: ' + asset);
      assert(command(['show', accessControlId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged Access Control asset was not readable: ' + asset);
    }
    for (const query of [accessControlId, manifest.displayName, 'access-control-standards', 'RBAC', 'object-level-authorization']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + accessControlId), 'Packaged Access Control search missed ' + query);
      assert.strictEqual(result.split('Module: ' + accessControlId).length - 1, 1,
        'Packaged Access Control search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedAccessControl, query), 'Generic module search did not match ' + query);
    }
  });
  const accessControlProject = path.join(consumer, 'access-control fixture');
  const accessControlConfig = path.join(accessControlProject, '.augment', 'extensions.json');
  const accessControlHandwritten = path.join(accessControlProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(accessControlHandwritten), { recursive: true });
  const accessControlProjectState = {
    version: 'fixture',
    modules: [{ name: 'coding-standards/java', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'fixture' }
  };
  fs.writeFileSync(accessControlConfig, JSON.stringify(accessControlProjectState));
  fs.writeFileSync(accessControlHandwritten, '# Keep this file\n');
  const accessControlLink = cp.spawnSync(process.execPath, [cli, 'link', accessControlId], {
    cwd: accessControlProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(accessControlLink.status, 0,
    'Installed Access Control CLI link failed: ' + accessControlLink.stderr);
  assert(JSON.parse(fs.readFileSync(accessControlConfig, 'utf8')).modules.some(module => module.name === accessControlId),
    'Installed Access Control CLI did not link the module');
  const accessControlUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', accessControlId], {
    cwd: accessControlProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(accessControlUnlink.status, 0,
    'Installed Access Control CLI unlink failed: ' + accessControlUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(accessControlConfig, 'utf8')), accessControlProjectState,
    'Installed Access Control CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(accessControlHandwritten, 'utf8'), '# Keep this file\n');
  const accessControlAssets = getGuiModuleAssets(packagedAccessControl);
  let accessControlSelectionCount = 0;
  const accessControlLogStart = logs.length;
  const accessControlOriginalDirectory = process.cwd();
  try {
    process.chdir(accessControlProject);
    await session([
      { action: 'search' }, { searchTerm: accessControlId }, { linkNow: false }, { viewDetails: true },
      { moduleId: accessControlId }, ...accessControlAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [accessControlId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [accessControlId] }, { confirm: true },
      { asset: 'back' }, { action: 'browse-modules' }, { moduleId: accessControlId },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === accessControlId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of accessControlAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        accessControlSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === accessControlId));
        const state = JSON.parse(fs.readFileSync(accessControlConfig, 'utf8'));
        const expectedLinkedState = [false, false, true][accessControlSelectionCount - 1];
        assert.strictEqual(state.modules.some(module => module.name === accessControlId), expectedLinkedState);
      }
    });
  } finally {
    process.chdir(accessControlOriginalDirectory);
  }
  check('installed Access Control GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(accessControlLogStart).join('\n');
    assert.strictEqual(accessControlSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(accessControlConfig, 'utf8')), accessControlProjectState);
    assert.strictEqual(fs.readFileSync(accessControlHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + accessControlId));
    assert(output.includes('Purpose: ' + packagedAccessControl.metadata.description));
    assert(output.includes('Linked version: (not linked)'));
    assert(output.includes('Linked version: ' + packagedAccessControl.metadata.version));
    for (const asset of accessControlAssets) {
      const content = fs.readFileSync(path.join(packagedAccessControl.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display Access Control asset ' + asset);
    }
  });
  const packagedAgentSelfCritique = discoverModules().find(module => module.fullName === agentSelfCritiqueId);
  check('installed agent self-critique manifest, inventory, assets, searches, and validation survive packaging', () => {
    assert(packagedAgentSelfCritique, 'Packaged agent self-critique workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === agentSelfCritiqueId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAgentSelfCritique.path, 'module.json'), 'utf8'));
    const metadata = packagedAgentSelfCritique.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'agent-self-critique');
    assert.strictEqual(manifest.displayName, 'Agent Self-Critique Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAgentSelfCritique.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAgentSelfCritique), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedAgentSelfCritique.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', agentSelfCritiqueId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === agentSelfCritiqueId).length, 1);
    const duplicateDisplayName = {
      ...packagedAgentSelfCritique,
      fullName: 'workflows/synthetic-duplicate-title',
      metadata: { ...metadata, name: 'synthetic-duplicate-title' }
    };
    assert(filterModulesForGui([...discoverModules(), duplicateDisplayName])
      .some(module => module.fullName === agentSelfCritiqueId), 'Duplicate display names hid the canonical workflow');
    const unsafeAssets = {
      ...packagedAgentSelfCritique,
      metadata: { ...metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAgentSelfCritique.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged agent self-critique asset was empty: ' + asset);
      assert(command(['show', agentSelfCritiqueId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged agent self-critique asset was not readable: ' + asset);
    }
    for (const query of [
      agentSelfCritiqueId, manifest.displayName, 'agent self-critique', 'self-review', 'review loop', 'evidence-based review'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + agentSelfCritiqueId), 'Packaged agent self-critique search missed ' + query);
      assert.strictEqual(result.split('Module: ' + agentSelfCritiqueId).length - 1, 1,
        'Packaged agent self-critique search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedAgentSelfCritique, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'volcano taxonomy']).stdout.includes('Module: ' + agentSelfCritiqueId),
      'Unsupported search unexpectedly returned the agent self-critique module');
  });
  const agentSelfCritiqueManifest = JSON.parse(fs.readFileSync(
    path.join(packagedAgentSelfCritique.path, 'module.json'), 'utf8'
  ));
  const agentSelfCritiqueProject = path.join(consumer, 'agent self-critique fixture');
  const agentSelfCritiqueConfig = path.join(agentSelfCritiqueProject, '.augment', 'extensions.json');
  const agentSelfCritiqueHandwritten = path.join(agentSelfCritiqueProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(agentSelfCritiqueHandwritten), { recursive: true });
  const agentSelfCritiqueProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'agent self-critique fixture' }
  };
  fs.writeFileSync(agentSelfCritiqueConfig, JSON.stringify(agentSelfCritiqueProjectState));
  fs.writeFileSync(agentSelfCritiqueHandwritten, '# Keep this file\n');
  let agentSelfCritiqueSelectionCount = 0;
  const agentSelfCritiqueLogStart = logs.length;
  const agentSelfCritiqueOriginalDirectory = process.cwd();
  try {
    process.chdir(agentSelfCritiqueProject);
    await session([
      { action: 'search' }, { searchTerm: 'self-review' }, { linkNow: false }, { viewDetails: true },
      { moduleId: agentSelfCritiqueId },
      ...agentSelfCritiqueManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [agentSelfCritiqueId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [agentSelfCritiqueId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) assert(actionQuestion.choices.some(choice => choice.value === 'link-workflows'));
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === agentSelfCritiqueId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of agentSelfCritiqueManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        agentSelfCritiqueSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === agentSelfCritiqueId));
        const state = JSON.parse(fs.readFileSync(agentSelfCritiqueConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === agentSelfCritiqueId),
          agentSelfCritiqueSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(agentSelfCritiqueOriginalDirectory);
  }
  check('installed agent self-critique GUI searches, browses, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(agentSelfCritiqueLogStart).join('\n');
    assert.strictEqual(agentSelfCritiqueSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(agentSelfCritiqueConfig, 'utf8')), agentSelfCritiqueProjectState);
    assert.strictEqual(fs.readFileSync(agentSelfCritiqueHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + agentSelfCritiqueId));
    assert(output.includes('Purpose: ' + agentSelfCritiqueManifest.description));
    for (const asset of agentSelfCritiqueManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAgentSelfCritique.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display agent self-critique asset ' + asset);
    }
  });
  const packagedQualityGates = discoverModules().find(module => module.fullName === qualityGatesId);
  check('installed quality-gates inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedQualityGates, 'Packaged quality-gates workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedQualityGates.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'quality-gates');
    assert.strictEqual(manifest.displayName, 'Quality Gates Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedQualityGates.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedQualityGates), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedQualityGates.path), manifest.augment.characterCount);
    assert(command(['validate', qualityGatesId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === qualityGatesId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedQualityGates.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged quality-gates asset was empty: ' + asset);
      assert(command(['show', qualityGatesId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged quality-gates asset was not readable: ' + asset);
    }
    for (const query of [qualityGatesId, 'quality gates', 'linting', 'type checking', 'security scanning']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + qualityGatesId), 'Packaged quality-gates search missed ' + query);
      assert.strictEqual(result.split('Module: ' + qualityGatesId).length - 1, 1,
        'Packaged quality-gates search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedQualityGates, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'synthetic-unlisted-quality-alias']).stdout.includes('Module: ' + qualityGatesId),
      'Unsupported search unexpectedly returned the quality-gates module');
    const unsafeAssets = {
      ...packagedQualityGates,
      metadata: { ...packagedQualityGates.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const qualityGatesManifest = JSON.parse(fs.readFileSync(
    path.join(packagedQualityGates.path, 'module.json'), 'utf8'
  ));
  const qualityGatesProject = path.join(consumer, 'quality-gates fixture');
  const qualityGatesConfig = path.join(qualityGatesProject, '.augment', 'extensions.json');
  const qualityGatesHandwritten = path.join(qualityGatesProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(qualityGatesHandwritten), { recursive: true });
  const qualityGatesProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'quality-gates fixture' }
  };
  fs.writeFileSync(qualityGatesConfig, JSON.stringify(qualityGatesProjectState));
  fs.writeFileSync(qualityGatesHandwritten, '# Keep this file\n');
  let qualityGatesSelectionCount = 0;
  const qualityGatesLogStart = logs.length;
  const qualityGatesOriginalDirectory = process.cwd();
  try {
    process.chdir(qualityGatesProject);
    await session([
      { action: 'search' }, { searchTerm: 'quality gates' }, { linkNow: false }, { viewDetails: true },
      { moduleId: qualityGatesId },
      ...qualityGatesManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [qualityGatesId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [qualityGatesId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === qualityGatesId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of qualityGatesManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        qualityGatesSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === qualityGatesId));
        const state = JSON.parse(fs.readFileSync(qualityGatesConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === qualityGatesId),
          qualityGatesSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(qualityGatesOriginalDirectory);
  }
  check('installed quality-gates GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(qualityGatesLogStart).join('\n');
    assert.strictEqual(qualityGatesSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(qualityGatesConfig, 'utf8')), qualityGatesProjectState);
    assert.strictEqual(fs.readFileSync(qualityGatesHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + qualityGatesId));
    assert(output.includes('Purpose: ' + packagedQualityGates.metadata.description));
    for (const asset of qualityGatesManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedQualityGates.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display quality-gates asset ' + asset);
    }
  });
  const packagedTestStrategy = discoverModules().find(module => module.fullName === testStrategyId);
  check('installed test-strategy inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedTestStrategy, 'Packaged test-strategy workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedTestStrategy.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'test-strategy');
    assert.strictEqual(manifest.displayName, 'Test Strategy Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedTestStrategy.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedTestStrategy), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedTestStrategy.path), manifest.augment.characterCount);
    assert(command(['validate', testStrategyId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === testStrategyId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedTestStrategy.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged test-strategy asset was empty: ' + asset);
      assert(command(['show', testStrategyId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged test-strategy asset was not readable: ' + asset);
    }
    for (const query of [testStrategyId, 'Test Strategy Workflow', 'risk-based testing', 'contract testing', 'synthetic test data']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + testStrategyId), 'Packaged test-strategy search missed ' + query);
      assert.strictEqual(result.split('Module: ' + testStrategyId).length - 1, 1,
        'Packaged test-strategy search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedTestStrategy, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unlisted-strategy-alias']).stdout.includes('Module: ' + testStrategyId),
      'Unsupported search unexpectedly returned the test-strategy module');
    const unsafeAssets = {
      ...packagedTestStrategy,
      metadata: { ...packagedTestStrategy.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const testStrategyManifest = JSON.parse(fs.readFileSync(
    path.join(packagedTestStrategy.path, 'module.json'), 'utf8'
  ));
  const testStrategyProject = path.join(consumer, 'test-strategy fixture');
  const testStrategyConfig = path.join(testStrategyProject, '.augment', 'extensions.json');
  const testStrategyHandwritten = path.join(testStrategyProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(testStrategyHandwritten), { recursive: true });
  const testStrategyProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'test-strategy fixture' }
  };
  fs.writeFileSync(testStrategyConfig, JSON.stringify(testStrategyProjectState));
  fs.writeFileSync(testStrategyHandwritten, '# Keep this file\n');
  let testStrategySelectionCount = 0;
  const testStrategyLogStart = logs.length;
  const testStrategyOriginalDirectory = process.cwd();
  try {
    process.chdir(testStrategyProject);
    await session([
      { action: 'search' }, { searchTerm: 'testing strategy' }, { linkNow: false }, { viewDetails: true },
      { moduleId: testStrategyId },
      ...testStrategyManifest.guiAssets.map(asset => ({ asset })), { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [testStrategyId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [testStrategyId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === testStrategyId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of testStrategyManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        testStrategySelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === testStrategyId));
        const state = JSON.parse(fs.readFileSync(testStrategyConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === testStrategyId),
          testStrategySelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(testStrategyOriginalDirectory);
  }
  check('installed test-strategy GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(testStrategyLogStart).join('\n');
    assert.strictEqual(testStrategySelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(testStrategyConfig, 'utf8')), testStrategyProjectState);
    assert.strictEqual(fs.readFileSync(testStrategyHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + testStrategyId));
    assert(output.includes('Purpose: ' + packagedTestStrategy.metadata.description));
    for (const asset of testStrategyManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedTestStrategy.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display test-strategy asset ' + asset);
    }
  });
  const packagedE2eOrchestration = discoverModules().find(module => module.fullName === e2eOrchestrationId);
  check('installed e2e-orchestration inventory, assets, search, show, and validation survive packaging', () => {
    assert(packagedE2eOrchestration, 'Packaged e2e-orchestration workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedE2eOrchestration.path, 'module.json'), 'utf8'));
    const {
      calculateModuleCharacterCount, moduleMatchesSearch, validateModuleMetadata, validateModuleStructure
    } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'e2e-orchestration');
    assert.strictEqual(manifest.displayName, 'End-to-End Test Orchestration Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedE2eOrchestration.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedE2eOrchestration), manifest.guiAssets.slice().sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.strictEqual(new Set(manifest.guiAssets).size, manifest.guiAssets.length);
    assert(!manifest.guiAssets.includes('module.json'));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md') && manifest.files.includes(asset)));
    assert.strictEqual(validateModuleMetadata(manifest).valid, true);
    assert.strictEqual(validateModuleStructure(packagedE2eOrchestration.path).valid, true);
    assert.strictEqual(calculateModuleCharacterCount(packagedE2eOrchestration.path), manifest.augment.characterCount);
    assert(command(['validate', e2eOrchestrationId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === e2eOrchestrationId).length, 1);
    assert(command(['list']).stdout.includes(e2eOrchestrationId), 'Packaged augx list omitted e2e-orchestration');

    for (const asset of manifest.guiAssets) {
      const assetPath = path.resolve(packagedE2eOrchestration.path, asset);
      const relative = path.relative(packagedE2eOrchestration.path, assetPath);
      assert(relative && !relative.startsWith('..') && !path.isAbsolute(relative),
        'Packaged GUI asset escaped the module directory: ' + asset);
      const content = fs.readFileSync(assetPath, 'utf8');
      assert(content.trim().length > 0, 'Packaged e2e-orchestration asset was empty: ' + asset);
      assert(command(['show', e2eOrchestrationId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged e2e-orchestration asset was not readable: ' + asset);
    }
    for (const query of [
      e2eOrchestrationId, 'End-to-End Test Orchestration Workflow', 'end-to-end testing',
      'browser testing', 'API end-to-end testing', 'synthetic test data', 'test reliability'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + e2eOrchestrationId), 'Packaged e2e-orchestration search missed ' + query);
      assert.strictEqual(result.split('Module: ' + e2eOrchestrationId).length - 1, 1,
        'Packaged e2e-orchestration search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedE2eOrchestration, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unlisted-e2e-alias']).stdout.includes('Module: ' + e2eOrchestrationId),
      'Unsupported search unexpectedly returned the e2e-orchestration workflow');
    const unsafeAssets = {
      ...packagedE2eOrchestration,
      metadata: { ...packagedE2eOrchestration.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const e2eOrchestrationManifest = JSON.parse(fs.readFileSync(
    path.join(packagedE2eOrchestration.path, 'module.json'), 'utf8'
  ));
  const e2eOrchestrationProject = path.join(consumer, 'e2e orchestration fixture');
  const e2eOrchestrationConfig = path.join(e2eOrchestrationProject, '.augment', 'extensions.json');
  const e2eOrchestrationHandwritten = path.join(e2eOrchestrationProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(e2eOrchestrationHandwritten), { recursive: true });
  const e2eOrchestrationProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }],
    settings: { custom: true },
    custom: { source: 'e2e orchestration fixture' }
  };
  fs.writeFileSync(e2eOrchestrationConfig, JSON.stringify(e2eOrchestrationProjectState));
  fs.writeFileSync(e2eOrchestrationHandwritten, '# Keep this file\n');
  let e2eOrchestrationSelectionCount = 0;
  const e2eOrchestrationLogStart = logs.length;
  const e2eOrchestrationOriginalDirectory = process.cwd();
  try {
    process.chdir(e2eOrchestrationProject);
    await session([
      { action: 'link-workflows' }, { selectedModules: [e2eOrchestrationId] }, { confirm: false },
      { action: 'search' }, { searchTerm: 'end-to-end testing' }, { linkNow: false }, { viewDetails: true },
      { moduleId: e2eOrchestrationId },
      ...e2eOrchestrationManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [e2eOrchestrationId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === e2eOrchestrationId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of e2eOrchestrationManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        e2eOrchestrationSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === e2eOrchestrationId));
        const state = JSON.parse(fs.readFileSync(e2eOrchestrationConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === e2eOrchestrationId),
          e2eOrchestrationSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(e2eOrchestrationOriginalDirectory);
  }
  check('installed e2e-orchestration GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(e2eOrchestrationLogStart).join('\n');
    assert.strictEqual(e2eOrchestrationSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(e2eOrchestrationConfig, 'utf8')), e2eOrchestrationProjectState);
    assert.strictEqual(fs.readFileSync(e2eOrchestrationHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + e2eOrchestrationId));
    assert(output.includes('Purpose: ' + packagedE2eOrchestration.metadata.description));
    for (const asset of e2eOrchestrationManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedE2eOrchestration.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display e2e-orchestration asset ' + asset);
    }
  });
  const packagedMutationTesting = discoverModules().find(module => module.fullName === mutationTestingId);
  check('installed mutation-testing metadata, catalogs, assets, search, show, and validation survive packaging', () => {
    assert(packagedMutationTesting, 'Packaged mutation-testing workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === mutationTestingId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedMutationTesting.path, 'module.json'), 'utf8'));
    const {
      calculateModuleCharacterCount, moduleMatchesSearch, validateModuleMetadata, validateModuleStructure
    } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'mutation-testing');
    assert.strictEqual(manifest.displayName, 'Mutation Testing Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedMutationTesting.path).sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.deepStrictEqual(getGuiModuleAssets(packagedMutationTesting), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset) && asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'));
    assert.strictEqual(validateModuleMetadata(manifest).valid, true);
    assert.strictEqual(validateModuleStructure(packagedMutationTesting.path).valid, true);
    assert.strictEqual(calculateModuleCharacterCount(packagedMutationTesting.path), manifest.augment.characterCount);
    assert(command(['validate', mutationTestingId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === mutationTestingId).length, 1);
    assert(command(['list']).stdout.includes(mutationTestingId));

    for (const asset of manifest.guiAssets) {
      const assetPath = path.resolve(packagedMutationTesting.path, asset);
      const relative = path.relative(packagedMutationTesting.path, assetPath);
      assert(relative && !relative.startsWith('..') && !path.isAbsolute(relative),
        'Packaged mutation-testing GUI asset escaped its module directory: ' + asset);
      const content = fs.readFileSync(assetPath, 'utf8');
      assert(content.trim().length > 0);
      assert(command(['show', mutationTestingId, asset, '--format', 'text']).stdout.includes(content));
    }
    for (const query of [mutationTestingId, 'Mutation Testing Workflow', 'mutants', 'mutation score', 'test effectiveness']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + mutationTestingId), 'Packaged search missed ' + query);
      assert.strictEqual(result.split('Module: ' + mutationTestingId).length - 1, 1);
      assert(moduleMatchesSearch(packagedMutationTesting, query));
    }
    assert.strictEqual(validateModuleMetadata({
      ...manifest, files: [...manifest.files, manifest.files[0]]
    }).valid, false, 'Duplicate packaged file declarations must fail validation');
    assert.strictEqual(validateModuleMetadata({
      ...manifest, guiAssets: [...manifest.guiAssets, '../README.md']
    }).valid, false, 'Unsafe packaged GUI assets must fail validation');
    assert.strictEqual(validateModuleMetadata({
      ...manifest, guiAssets: [...manifest.guiAssets, 'rules/unlisted.md']
    }).valid, false, 'Undeclared packaged GUI assets must fail validation');
    const unsafeAssets = {
      ...packagedMutationTesting,
      metadata: {
        ...manifest,
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'rules/unlisted.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
    for (const catalog of ['modules.md']) {
      assert(fs.readFileSync(path.join(packageRoot, catalog), 'utf8').includes(mutationTestingId),
        'Packaged catalog omitted ' + mutationTestingId + ': ' + catalog);
    }
  });
  const mutationTestingManifest = JSON.parse(fs.readFileSync(
    path.join(packagedMutationTesting.path, 'module.json'), 'utf8'
  ));
  const mutationTestingProject = path.join(consumer, 'mutation-testing GUI fixture');
  const mutationTestingConfig = path.join(mutationTestingProject, '.augment', 'extensions.json');
  const mutationTestingHandwritten = path.join(mutationTestingProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(mutationTestingHandwritten), { recursive: true });
  const mutationTestingProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'mutation-testing fixture' }
  };
  fs.writeFileSync(mutationTestingConfig, JSON.stringify(mutationTestingProjectState));
  fs.writeFileSync(mutationTestingHandwritten, '# Keep this file\n');
  let mutationTestingSelectionCount = 0;
  const mutationTestingLogStart = logs.length;
  const mutationTestingOriginalDirectory = process.cwd();
  try {
    process.chdir(mutationTestingProject);
    await session([
      { action: 'search' }, { searchTerm: 'mutation score' }, { linkNow: false }, { viewDetails: true },
      { moduleId: mutationTestingId }, ...mutationTestingManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [mutationTestingId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [mutationTestingId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === mutationTestingId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of mutationTestingManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset),
          'Installed GUI omitted mutation-testing asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        mutationTestingSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === mutationTestingId));
        const state = JSON.parse(fs.readFileSync(mutationTestingConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === mutationTestingId),
          mutationTestingSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(mutationTestingOriginalDirectory);
  }
  check('installed mutation-testing GUI searches, browses assets, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(mutationTestingLogStart).join('\n');
    assert.strictEqual(mutationTestingSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(mutationTestingConfig, 'utf8')), mutationTestingProjectState);
    assert.strictEqual(fs.readFileSync(mutationTestingHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + mutationTestingId));
    assert(output.includes('Purpose: ' + packagedMutationTesting.metadata.description));
    for (const asset of mutationTestingManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedMutationTesting.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display mutation-testing asset ' + asset);
    }
  });
  const packagedTestGeneration = discoverModules().find(module => module.fullName === testGenerationId);
  check('installed test-generation inventory, safe assets, search, show, and validation survive packaging', () => {
    assert(packagedTestGeneration, 'Packaged test-generation workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedTestGeneration.path, 'module.json'), 'utf8'));
    const {
      calculateModuleCharacterCount, moduleMatchesSearch, validateModuleMetadata, validateModuleStructure
    } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'test-generation');
    assert.strictEqual(manifest.displayName, 'Test Generation Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedTestGeneration.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedTestGeneration), manifest.guiAssets.slice().sort());
    assert.strictEqual(new Set(manifest.files).size, manifest.files.length);
    assert.strictEqual(new Set(manifest.guiAssets).size, manifest.guiAssets.length);
    assert(!manifest.guiAssets.includes('module.json'));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md') && manifest.files.includes(asset)),
      'Every test-generation GUI asset must be a declared Markdown file');
    assert.deepStrictEqual(
      manifest.files.filter(file => file.endsWith('.md')).sort(),
      manifest.guiAssets.slice().sort(),
      'Packaged Markdown files and browseable assets differ'
    );
    assert.strictEqual(validateModuleMetadata(manifest).valid, true);
    assert.strictEqual(validateModuleStructure(packagedTestGeneration.path).valid, true);
    assert.strictEqual(calculateModuleCharacterCount(packagedTestGeneration.path), manifest.augment.characterCount);
    assert(command(['validate', testGenerationId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === testGenerationId).length, 1);
    assert(command(['list']).stdout.includes(testGenerationId), 'Packaged augx list omitted test-generation');

    for (const asset of manifest.guiAssets) {
      const assetPath = path.resolve(packagedTestGeneration.path, asset);
      const relative = path.relative(packagedTestGeneration.path, assetPath);
      assert(relative && !relative.startsWith('..') && !path.isAbsolute(relative),
        'Packaged GUI asset escaped the module directory: ' + asset);
      const content = fs.readFileSync(assetPath, 'utf8');
      assert(content.trim().length > 0, 'Packaged test-generation asset was empty: ' + asset);
      assert(command(['show', testGenerationId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged test-generation asset was not readable: ' + asset);
    }
    for (const query of [
      testGenerationId, 'Test Generation Workflow', 'coverage matrix', 'acceptance criteria',
      'unit tests', 'integration tests', 'property-based testing', 'deterministic tests'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + testGenerationId), 'Packaged test-generation search missed ' + query);
      assert.strictEqual(result.split('Module: ' + testGenerationId).length - 1, 1,
        'Packaged test-generation search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedTestGeneration, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unlisted-generation-alias']).stdout.includes('Module: ' + testGenerationId),
      'Unsupported search unexpectedly returned the test-generation module');
    assert.strictEqual(validateModuleMetadata({
      ...manifest, guiAssets: [...manifest.guiAssets, '../README.md']
    }).valid, false, 'Unsafe GUI assets must fail packaged manifest validation');
    assert.strictEqual(validateModuleMetadata({
      ...manifest, guiAssets: [...manifest.guiAssets, 'rules/unlisted.md']
    }).valid, false, 'Undeclared GUI assets must fail packaged manifest validation');
    const unsafeAssets = {
      ...packagedTestGeneration,
      metadata: {
        ...manifest,
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'rules/unlisted.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
    const missingAssetRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx packaged test-generation missing asset '));
    try {
      fs.mkdirSync(path.join(missingAssetRoot, 'rules'));
      fs.writeFileSync(path.join(missingAssetRoot, 'README.md'), '# Fixture\n');
      fs.writeFileSync(path.join(missingAssetRoot, 'module.json'), JSON.stringify({
        ...manifest,
        files: ['README.md', 'module.json', 'rules/missing.md'],
        guiAssets: ['README.md', 'rules/missing.md']
      }));
      assert(validateModuleStructure(missingAssetRoot).errors.some(error => error.includes('rules/missing.md')),
        'A missing packaged GUI asset must fail module structure validation');
    } finally {
      fs.rmSync(missingAssetRoot, { recursive: true, force: true });
    }
  });
  const testGenerationManifest = JSON.parse(fs.readFileSync(
    path.join(packagedTestGeneration.path, 'module.json'), 'utf8'
  ));
  const testGenerationProject = path.join(consumer, 'test-generation fixture');
  const testGenerationConfig = path.join(testGenerationProject, '.augment', 'extensions.json');
  const testGenerationHandwritten = path.join(testGenerationProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(testGenerationHandwritten), { recursive: true });
  const testGenerationProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'test-generation fixture' }
  };
  fs.writeFileSync(testGenerationConfig, JSON.stringify(testGenerationProjectState));
  fs.writeFileSync(testGenerationHandwritten, '# Keep this file\n');
  let testGenerationSelectionCount = 0;
  const testGenerationLogStart = logs.length;
  const testGenerationOriginalDirectory = process.cwd();
  try {
    process.chdir(testGenerationProject);
    await session([
      { action: 'search' }, { searchTerm: 'coverage matrix' }, { linkNow: false }, { viewDetails: true },
      { moduleId: testGenerationId },
      ...testGenerationManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [testGenerationId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [testGenerationId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === testGenerationId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of testGenerationManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        testGenerationSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === testGenerationId));
        const state = JSON.parse(fs.readFileSync(testGenerationConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === testGenerationId),
          testGenerationSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(testGenerationOriginalDirectory);
  }
  check('installed test-generation GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(testGenerationLogStart).join('\n');
    assert.strictEqual(testGenerationSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(testGenerationConfig, 'utf8')), testGenerationProjectState);
    assert.strictEqual(fs.readFileSync(testGenerationHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + testGenerationId));
    assert(output.includes('Purpose: ' + packagedTestGeneration.metadata.description));
    for (const asset of testGenerationManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedTestGeneration.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display test-generation asset ' + asset);
    }
  });
  const packagedFlakyTest = discoverModules().find(module => module.fullName === flakyTestId);
  check('installed flaky-test inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedFlakyTest, 'Packaged flaky-test workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedFlakyTest.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'flaky-test');
    assert.strictEqual(manifest.displayName, 'Flaky Test Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedFlakyTest.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedFlakyTest), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedFlakyTest.path), manifest.augment.characterCount);
    assert(command(['validate', flakyTestId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === flakyTestId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedFlakyTest.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged flaky-test asset was empty: ' + asset);
      assert(command(['show', flakyTestId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged flaky-test asset was not readable: ' + asset);
    }
    for (const query of [
      flakyTestId, 'Flaky Test Workflow', 'intermittent test failures', 'test quarantine',
      'root cause analysis', 'test determinism', 'retry analysis'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + flakyTestId), 'Packaged flaky-test search missed ' + query);
      assert.strictEqual(result.split('Module: ' + flakyTestId).length - 1, 1,
        'Packaged flaky-test search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedFlakyTest, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unlisted-flake-alias']).stdout.includes('Module: ' + flakyTestId),
      'Unsupported search unexpectedly returned the flaky-test module');
    assert(!manifest.guiAssets.includes('module.json') && !manifest.guiAssets.includes('metadata.json'),
      'GUI assets must not expose module metadata');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)),
      'Every flaky-test GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedFlakyTest,
      metadata: { ...packagedFlakyTest.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const flakyTestManifest = JSON.parse(fs.readFileSync(
    path.join(packagedFlakyTest.path, 'module.json'), 'utf8'
  ));
  const flakyTestProject = path.join(consumer, 'flaky-test fixture');
  const flakyTestConfig = path.join(flakyTestProject, '.augment', 'extensions.json');
  const flakyTestHandwritten = path.join(flakyTestProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(flakyTestHandwritten), { recursive: true });
  const flakyTestProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'flaky-test fixture' }
  };
  fs.writeFileSync(flakyTestConfig, JSON.stringify(flakyTestProjectState));
  fs.writeFileSync(flakyTestHandwritten, '# Keep this file\n');
  let flakyTestSelectionCount = 0;
  const flakyTestLogStart = logs.length;
  const flakyTestOriginalDirectory = process.cwd();
  try {
    process.chdir(flakyTestProject);
    await session([
      { action: 'search' }, { searchTerm: 'flaky test' }, { linkNow: false }, { viewDetails: true },
      { moduleId: flakyTestId },
      ...flakyTestManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [flakyTestId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [flakyTestId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === flakyTestId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of flakyTestManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        flakyTestSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === flakyTestId));
        const state = JSON.parse(fs.readFileSync(flakyTestConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === flakyTestId),
          flakyTestSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(flakyTestOriginalDirectory);
  }
  check('installed flaky-test GUI searches, browses assets, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(flakyTestLogStart).join('\n');
    assert.strictEqual(flakyTestSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(flakyTestConfig, 'utf8')), flakyTestProjectState);
    assert.strictEqual(fs.readFileSync(flakyTestHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + flakyTestId));
    assert(output.includes('Purpose: ' + packagedFlakyTest.metadata.description));
    for (const asset of flakyTestManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedFlakyTest.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display flaky-test asset ' + asset);
    }
  });
  const packagedTestReview = discoverModules().find(module => module.fullName === testReviewId);
  check('installed test-review inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedTestReview, 'Packaged test-review workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedTestReview.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'test-review');
    assert.strictEqual(manifest.displayName, 'Test Review Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedTestReview.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedTestReview), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedTestReview.path), manifest.augment.characterCount);
    assert(command(['validate', testReviewId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === testReviewId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedTestReview.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged test-review asset was empty: ' + asset);
      assert(command(['show', testReviewId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged test-review asset was not readable: ' + asset);
    }
    for (const query of [
      testReviewId, 'Test Review Workflow', 'assertion quality', 'test flakiness', 'synthetic test data'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + testReviewId), 'Packaged test-review search missed ' + query);
      assert.strictEqual(result.split('Module: ' + testReviewId).length - 1, 1,
        'Packaged test-review search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedTestReview, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unlisted-review-alias']).stdout.includes('Module: ' + testReviewId),
      'Unsupported search unexpectedly returned the test-review module');
    assert(!manifest.guiAssets.includes('module.json'), 'Manifest must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)),
      'Every test-review GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedTestReview,
      metadata: { ...packagedTestReview.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const testReviewManifest = JSON.parse(fs.readFileSync(
    path.join(packagedTestReview.path, 'module.json'), 'utf8'
  ));
  const testReviewProject = path.join(consumer, 'test-review fixture');
  const testReviewConfig = path.join(testReviewProject, '.augment', 'extensions.json');
  const testReviewHandwritten = path.join(testReviewProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(testReviewHandwritten), { recursive: true });
  const testReviewProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'test-review fixture' }
  };
  fs.writeFileSync(testReviewConfig, JSON.stringify(testReviewProjectState));
  fs.writeFileSync(testReviewHandwritten, '# Keep this file\n');
  let testReviewSelectionCount = 0;
  const testReviewLogStart = logs.length;
  const testReviewOriginalDirectory = process.cwd();
  try {
    process.chdir(testReviewProject);
    await session([
      { action: 'search' }, { searchTerm: 'test review' }, { linkNow: false }, { viewDetails: true },
      { moduleId: testReviewId },
      ...testReviewManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [testReviewId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [testReviewId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === testReviewId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of testReviewManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        testReviewSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === testReviewId));
        const state = JSON.parse(fs.readFileSync(testReviewConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === testReviewId),
          testReviewSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(testReviewOriginalDirectory);
  }
  check('installed test-review GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(testReviewLogStart).join('\n');
    assert.strictEqual(testReviewSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(testReviewConfig, 'utf8')), testReviewProjectState);
    assert.strictEqual(fs.readFileSync(testReviewHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + testReviewId));
    assert(output.includes('Purpose: ' + packagedTestReview.metadata.description));
    for (const asset of testReviewManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedTestReview.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display test-review asset ' + asset);
    }
  });
  const packagedCodeReview = discoverModules().find(module => module.fullName === codeReviewId);
  check('installed code-review inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedCodeReview, 'Packaged code-review workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedCodeReview.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'code-review');
    assert.strictEqual(manifest.displayName, 'Code Review Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedCodeReview.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedCodeReview), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedCodeReview.path), manifest.augment.characterCount);
    assert(command(['validate', codeReviewId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === codeReviewId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedCodeReview.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged code-review asset was empty: ' + asset);
      assert(command(['show', codeReviewId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged code-review asset was not readable: ' + asset);
    }
    for (const query of [codeReviewId, 'code review', 'AI code review', 'human code review', 'review findings']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + codeReviewId), 'Packaged code-review search missed ' + query);
      assert.strictEqual(result.split('Module: ' + codeReviewId).length - 1, 1,
        'Packaged code-review search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedCodeReview, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'synthetic-unlisted-owner-filter-example']).stdout.includes('Module: ' + codeReviewId),
      'Unsupported search unexpectedly returned the code-review module');
    assert(!manifest.guiAssets.includes('module.json'), 'Manifest must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedCodeReview,
      metadata: { ...packagedCodeReview.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const codeReviewManifest = JSON.parse(fs.readFileSync(
    path.join(packagedCodeReview.path, 'module.json'), 'utf8'
  ));
  const codeReviewProject = path.join(consumer, 'code-review fixture');
  const codeReviewConfig = path.join(codeReviewProject, '.augment', 'extensions.json');
  const codeReviewHandwritten = path.join(codeReviewProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(codeReviewHandwritten), { recursive: true });
  const codeReviewProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'code-review fixture' }
  };
  fs.writeFileSync(codeReviewConfig, JSON.stringify(codeReviewProjectState));
  fs.writeFileSync(codeReviewHandwritten, '# Keep this file\n');
  let codeReviewSelectionCount = 0;
  const codeReviewLogStart = logs.length;
  const codeReviewOriginalDirectory = process.cwd();
  try {
    process.chdir(codeReviewProject);
    await session([
      { action: 'search' }, { searchTerm: 'code review' }, { linkNow: false }, { viewDetails: true },
      { moduleId: codeReviewId },
      ...codeReviewManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [codeReviewId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [codeReviewId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === codeReviewId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of codeReviewManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        codeReviewSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === codeReviewId));
        const state = JSON.parse(fs.readFileSync(codeReviewConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === codeReviewId),
          codeReviewSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(codeReviewOriginalDirectory);
  }
  check('installed code-review GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(codeReviewLogStart).join('\n');
    assert.strictEqual(codeReviewSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(codeReviewConfig, 'utf8')), codeReviewProjectState);
    assert.strictEqual(fs.readFileSync(codeReviewHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + codeReviewId));
    assert(output.includes('Purpose: ' + packagedCodeReview.metadata.description));
    for (const asset of codeReviewManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedCodeReview.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display code-review asset ' + asset);
    }
  });
  const packagedUiDesignReview = discoverModules().find(module => module.fullName === uiDesignReviewId);
  check('installed UI Design Review manifest, assets, searches, show, validation, and safe paths survive packaging', () => {
    assert(packagedUiDesignReview, 'Packaged UI Design Review workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedUiDesignReview.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === uiDesignReviewId).length, 1);
    assert.strictEqual(manifest.name, 'ui-design-review');
    assert.strictEqual(manifest.displayName, 'UI Design Review Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedUiDesignReview.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedUiDesignReview), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedUiDesignReview.path), manifest.augment.characterCount);
    assert.strictEqual(packagedUiDesignReview.metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', uiDesignReviewId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === uiDesignReviewId).length, 1);
    assert(!manifest.guiAssets.includes('module.json'), 'Manifest must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedUiDesignReview.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged UI Design Review asset was empty: ' + asset);
      assert(command(['show', uiDesignReviewId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged UI Design Review asset was not readable: ' + asset);
    }
    for (const query of [uiDesignReviewId, manifest.displayName, 'ui design review', 'accessibility review', 'design system review']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + uiDesignReviewId), 'Packaged UI Design Review search missed ' + query);
      assert.strictEqual(result.split('Module: ' + uiDesignReviewId).length - 1, 1,
        'Packaged UI Design Review search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedUiDesignReview, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'synthetic-unlisted-astronomy-query']).stdout.includes('Module: ' + uiDesignReviewId),
      'Unsupported search unexpectedly returned the UI Design Review module');
    const unsafeAssets = {
      ...packagedUiDesignReview,
      metadata: { ...packagedUiDesignReview.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const uiDesignReviewManifest = JSON.parse(fs.readFileSync(
    path.join(packagedUiDesignReview.path, 'module.json'), 'utf8'
  ));
  const uiDesignReviewProject = path.join(consumer, 'ui-design-review fixture');
  const uiDesignReviewConfig = path.join(uiDesignReviewProject, '.augment', 'extensions.json');
  const uiDesignReviewHandwritten = path.join(uiDesignReviewProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(uiDesignReviewHandwritten), { recursive: true });
  const uiDesignReviewProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'ui-design-review fixture' }
  };
  fs.writeFileSync(uiDesignReviewConfig, JSON.stringify(uiDesignReviewProjectState));
  fs.writeFileSync(uiDesignReviewHandwritten, '# Keep this file\n');
  let uiDesignReviewSelectionCount = 0;
  const uiDesignReviewLogStart = logs.length;
  const uiDesignReviewOriginalDirectory = process.cwd();
  try {
    process.chdir(uiDesignReviewProject);
    await session([
      { action: 'search' }, { searchTerm: 'accessibility review' }, { linkNow: false }, { viewDetails: true },
      { moduleId: uiDesignReviewId }, ...uiDesignReviewManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [uiDesignReviewId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [uiDesignReviewId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === uiDesignReviewId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of uiDesignReviewManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        uiDesignReviewSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === uiDesignReviewId));
        const state = JSON.parse(fs.readFileSync(uiDesignReviewConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === uiDesignReviewId),
          uiDesignReviewSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(uiDesignReviewOriginalDirectory);
  }
  check('installed UI Design Review GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(uiDesignReviewLogStart).join('\n');
    assert.strictEqual(uiDesignReviewSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(uiDesignReviewConfig, 'utf8')), uiDesignReviewProjectState);
    assert.strictEqual(fs.readFileSync(uiDesignReviewHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + uiDesignReviewId));
    assert(output.includes('Purpose: ' + uiDesignReviewManifest.description));
    for (const asset of uiDesignReviewManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedUiDesignReview.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display UI Design Review asset ' + asset);
    }
  });
  const packagedDesignCritique = discoverModules().find(module => module.fullName === designCritiqueId);
  check('installed design-critique inventory, character count, search, show, validation, and safe assets survive packaging', () => {
    assert(packagedDesignCritique, 'Packaged design-critique workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedDesignCritique.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === designCritiqueId).length, 1);
    assert.strictEqual(manifest.name, 'design-critique');
    assert.strictEqual(manifest.displayName, 'Design Critique Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedDesignCritique.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedDesignCritique), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedDesignCritique.path), manifest.augment.characterCount);
    assert(command(['validate', designCritiqueId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === designCritiqueId).length, 1);
    assert(!manifest.guiAssets.includes('module.json'), 'Manifest must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedDesignCritique.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged design-critique asset was empty: ' + asset);
      assert(command(['show', designCritiqueId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged design-critique asset was not readable: ' + asset);
    }
    for (const query of [designCritiqueId, manifest.displayName, 'facilitated critique', 'actionable feedback', 'feedback synthesis']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + designCritiqueId), 'Packaged design-critique search missed ' + query);
      assert.strictEqual(result.split('Module: ' + designCritiqueId).length - 1, 1,
        'Packaged design-critique search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedDesignCritique, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated strawberry query']).stdout.includes('Module: ' + designCritiqueId),
      'Unrelated search unexpectedly returned the design-critique module');
    const unsafeAssets = {
      ...packagedDesignCritique,
      metadata: { ...packagedDesignCritique.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });

  const designCritiqueManifest = JSON.parse(fs.readFileSync(path.join(packagedDesignCritique.path, 'module.json'), 'utf8'));
  const designCritiqueProject = path.join(consumer, 'design-critique fixture');
  const designCritiqueConfig = path.join(designCritiqueProject, '.augment', 'extensions.json');
  const designCritiqueHandwritten = path.join(designCritiqueProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(designCritiqueHandwritten), { recursive: true });
  const designCritiqueProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'design-critique fixture' }
  };
  fs.writeFileSync(designCritiqueConfig, JSON.stringify(designCritiqueProjectState));
  fs.writeFileSync(designCritiqueHandwritten, '# Keep this file\n');
  const designCritiqueCliLink = cp.spawnSync(process.execPath, [cli, 'link', designCritiqueId], {
    cwd: designCritiqueProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(designCritiqueCliLink.status, 0, 'Installed design-critique CLI link failed: ' + designCritiqueCliLink.stderr);
  assert(JSON.parse(fs.readFileSync(designCritiqueConfig, 'utf8')).modules.some(module => module.name === designCritiqueId),
    'Installed design-critique CLI did not link the module');
  const designCritiqueCliUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', designCritiqueId], {
    cwd: designCritiqueProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(designCritiqueCliUnlink.status, 0, 'Installed design-critique CLI unlink failed: ' + designCritiqueCliUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(designCritiqueConfig, 'utf8')), designCritiqueProjectState,
    'Installed design-critique CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(designCritiqueHandwritten, 'utf8'), '# Keep this file\n');

  let designCritiqueSelectionCount = 0;
  const designCritiqueLogStart = logs.length;
  const designCritiqueOriginalDirectory = process.cwd();
  try {
    process.chdir(designCritiqueProject);
    await session([
      { action: 'search' }, { searchTerm: 'facilitated critique' }, { linkNow: false }, { viewDetails: true },
      { moduleId: designCritiqueId }, ...designCritiqueManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [designCritiqueId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [designCritiqueId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === designCritiqueId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of designCritiqueManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        designCritiqueSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === designCritiqueId));
        const state = JSON.parse(fs.readFileSync(designCritiqueConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === designCritiqueId),
          designCritiqueSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(designCritiqueOriginalDirectory);
  }
  check('installed design-critique GUI browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(designCritiqueLogStart).join('\n');
    assert.strictEqual(designCritiqueSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(designCritiqueConfig, 'utf8')), designCritiqueProjectState);
    assert.strictEqual(fs.readFileSync(designCritiqueHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + designCritiqueId));
    assert(output.includes('Purpose: ' + designCritiqueManifest.description));
    for (const asset of designCritiqueManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedDesignCritique.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display design-critique asset ' + asset);
    }
  });

  const packagedExperimentation = discoverModules().find(module => module.fullName === experimentationId);
  check('installed experimentation inventory, assets, search, show, validation, and safe GUI assets survive packaging', () => {
    assert(packagedExperimentation, 'Packaged experimentation workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedExperimentation.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'experimentation');
    assert.strictEqual(manifest.displayName, 'Experimentation Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedExperimentation.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedExperimentation), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedExperimentation.path), manifest.augment.characterCount);
    assert(command(['validate', experimentationId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === experimentationId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedExperimentation.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged experimentation asset was empty: ' + asset);
      assert(command(['show', experimentationId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged experimentation asset was not readable: ' + asset);
    }
    for (const query of [experimentationId, 'prompt experiment', 'agent strategy', 'rule set comparison', 'safety guardrails']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + experimentationId), 'Packaged experimentation search missed ' + query);
      assert.strictEqual(result.split('Module: ' + experimentationId).length - 1, 1,
        'Packaged experimentation search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedExperimentation, query), 'Generic module search did not match ' + query);
    }
    assert(!manifest.guiAssets.includes('module.json'), 'Manifest must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedExperimentation,
      metadata: { ...packagedExperimentation.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const experimentationManifest = JSON.parse(fs.readFileSync(
    path.join(packagedExperimentation.path, 'module.json'), 'utf8'
  ));
  const experimentationProject = path.join(consumer, 'experimentation fixture');
  const experimentationConfig = path.join(experimentationProject, '.augment', 'extensions.json');
  const experimentationHandwritten = path.join(experimentationProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(experimentationHandwritten), { recursive: true });
  const experimentationProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'experimentation fixture' }
  };
  fs.writeFileSync(experimentationConfig, JSON.stringify(experimentationProjectState));
  fs.writeFileSync(experimentationHandwritten, '# Keep this file\n');
  let experimentationSelectionCount = 0;
  const experimentationLogStart = logs.length;
  const experimentationOriginalDirectory = process.cwd();
  try {
    process.chdir(experimentationProject);
    await session([
      { action: 'search' }, { searchTerm: 'prompt experiment' }, { linkNow: false }, { viewDetails: true },
      { moduleId: experimentationId },
      ...experimentationManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [experimentationId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [experimentationId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === experimentationId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of experimentationManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        experimentationSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === experimentationId));
        const state = JSON.parse(fs.readFileSync(experimentationConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === experimentationId),
          experimentationSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(experimentationOriginalDirectory);
  }
  check('installed experimentation GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(experimentationLogStart).join('\n');
    assert.strictEqual(experimentationSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(experimentationConfig, 'utf8')), experimentationProjectState);
    assert.strictEqual(fs.readFileSync(experimentationHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + experimentationId));
    assert(output.includes('Purpose: ' + packagedExperimentation.metadata.description));
    for (const asset of experimentationManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedExperimentation.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display experimentation asset ' + asset);
    }
  });
  const packagedObservability = discoverModules().find(module => module.fullName === observabilityId);
  check('installed observability inventory, assets, search, show, validation, and safe GUI assets survive packaging', () => {
    assert(packagedObservability, 'Packaged observability workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedObservability.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'observability');
    assert.strictEqual(manifest.displayName, 'Agent Observability Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedObservability.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedObservability), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedObservability.path), manifest.augment.characterCount);
    assert(command(['validate', observabilityId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === observabilityId).length, 1);
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === observabilityId).length, 1);
    assert(command(['list']).stdout.includes(observabilityId));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedObservability.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged observability asset was empty: ' + asset);
      assert(command(['show', observabilityId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged observability asset was not readable: ' + asset);
    }
    for (const query of [observabilityId, 'structured event logging', 'decision trace', 'usage provenance', 'harness telemetry']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + observabilityId), 'Packaged observability search missed ' + query);
      assert.strictEqual(result.split('Module: ' + observabilityId).length - 1, 1,
        'Packaged observability search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedObservability, query), 'Generic module search did not match ' + query);
    }
    assert(!manifest.guiAssets.includes('module.json'), 'Manifest must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedObservability,
      metadata: { ...packagedObservability.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const observabilityManifest = JSON.parse(fs.readFileSync(
    path.join(packagedObservability.path, 'module.json'), 'utf8'
  ));
  const observabilityProject = path.join(consumer, 'observability fixture');
  const observabilityConfig = path.join(observabilityProject, '.augment', 'extensions.json');
  const observabilityHandwritten = path.join(observabilityProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(observabilityHandwritten), { recursive: true });
  const observabilityProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'observability fixture' }
  };
  fs.writeFileSync(observabilityConfig, JSON.stringify(observabilityProjectState));
  fs.writeFileSync(observabilityHandwritten, '# Keep this file\n');
  let observabilitySelectionCount = 0;
  const observabilityLogStart = logs.length;
  const observabilityOriginalDirectory = process.cwd();
  try {
    process.chdir(observabilityProject);
    await session([
      { action: 'search' }, { searchTerm: 'structured event logging' }, { linkNow: false }, { viewDetails: true },
      { moduleId: observabilityId },
      ...observabilityManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [observabilityId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [observabilityId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === observabilityId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of observabilityManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        observabilitySelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === observabilityId));
        const state = JSON.parse(fs.readFileSync(observabilityConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === observabilityId),
          observabilitySelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(observabilityOriginalDirectory);
  }
  check('installed observability GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(observabilityLogStart).join('\n');
    assert.strictEqual(observabilitySelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(observabilityConfig, 'utf8')), observabilityProjectState);
    assert.strictEqual(fs.readFileSync(observabilityHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + observabilityId));
    assert(output.includes('Purpose: ' + packagedObservability.metadata.description));
    for (const asset of observabilityManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedObservability.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display observability asset ' + asset);
    }
  });
  const packagedAccessibilityTesting = discoverModules().find(module => module.fullName === accessibilityTestingId);
  check('installed accessibility-testing inventory, metadata, assets, search, details, and validation survive packaging', () => {
    assert(packagedAccessibilityTesting, 'Packaged accessibility-testing workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAccessibilityTesting.path, 'module.json'), 'utf8'));
    const moduleSystem = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'accessibility-testing');
    assert.strictEqual(manifest.displayName, 'Accessibility Testing Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert(moduleSystem.validateModuleMetadata(manifest).valid, 'Packaged accessibility-testing metadata is invalid');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAccessibilityTesting.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAccessibilityTesting), manifest.guiAssets.slice().sort());
    assert.strictEqual(moduleSystem.calculateModuleCharacterCount(packagedAccessibilityTesting.path), manifest.augment.characterCount);
    assert(command(['validate', accessibilityTestingId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === accessibilityTestingId).length, 1);
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === accessibilityTestingId).length, 1);
    assert(command(['list']).stdout.includes(accessibilityTestingId));
    const details = JSON.parse(command(['show', accessibilityTestingId, '--json']).stdout);
    assert.strictEqual(details.name, accessibilityTestingId);
    assert(details.description.includes('risk-based automated and manual accessibility checks'));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAccessibilityTesting.path, asset), 'utf8');
      assert(content.trim().length > 0, 'Packaged accessibility-testing asset was empty: ' + asset);
      assert(command(['show', accessibilityTestingId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged accessibility-testing asset was not readable: ' + asset);
    }
    for (const query of [
      accessibilityTestingId,
      'accessibility testing',
      'keyboard accessibility',
      'screen reader testing',
      'WCAG 2.2',
      'manual accessibility testing'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + accessibilityTestingId), 'Packaged accessibility-testing search missed ' + query);
      assert.strictEqual(result.split('Module: ' + accessibilityTestingId).length - 1, 1,
        'Packaged accessibility-testing search returned a duplicate for ' + query);
      assert(moduleSystem.moduleMatchesSearch(packagedAccessibilityTesting, query),
        'Generic module search did not match ' + query);
    }
    assert(!manifest.guiAssets.includes('module.json'), 'Module metadata must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const invalidAssets = {
      ...packagedAccessibilityTesting,
      metadata: { ...packagedAccessibilityTesting.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(invalidAssets), manifest.guiAssets.slice().sort());
  });
  const accessibilityTestingManifest = JSON.parse(fs.readFileSync(
    path.join(packagedAccessibilityTesting.path, 'module.json'), 'utf8'
  ));
  const accessibilityTestingProject = path.join(consumer, 'accessibility-testing fixture');
  const accessibilityTestingConfig = path.join(accessibilityTestingProject, '.augment', 'extensions.json');
  const accessibilityTestingHandwritten = path.join(accessibilityTestingProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(accessibilityTestingHandwritten), { recursive: true });
  const accessibilityTestingProjectState = {
    version: 'fixture',
    modules: [
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'accessibility-testing fixture' }
  };
  fs.writeFileSync(accessibilityTestingConfig, JSON.stringify(accessibilityTestingProjectState));
  fs.writeFileSync(accessibilityTestingHandwritten, '# Keep this user file\n');
  let accessibilityTestingSelectionCount = 0;
  const accessibilityTestingLogStart = logs.length;
  const accessibilityTestingOriginalDirectory = process.cwd();
  try {
    process.chdir(accessibilityTestingProject);
    await session([
      { action: 'search' }, { searchTerm: 'accessibility testing' }, { linkNow: false }, { viewDetails: true },
      { moduleId: accessibilityTestingId },
      ...accessibilityTestingManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [accessibilityTestingId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [accessibilityTestingId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === accessibilityTestingId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) {
        assert(!assetQuestion.choices.some(choice => choice.value === 'module.json'));
        for (const asset of accessibilityTestingManifest.guiAssets) {
          assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted asset ' + asset);
        }
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        accessibilityTestingSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === accessibilityTestingId));
        const state = JSON.parse(fs.readFileSync(accessibilityTestingConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === accessibilityTestingId),
          accessibilityTestingSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(accessibilityTestingOriginalDirectory);
  }
  check('installed accessibility-testing GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(accessibilityTestingLogStart).join('\n');
    assert.strictEqual(accessibilityTestingSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(accessibilityTestingConfig, 'utf8')), accessibilityTestingProjectState);
    assert.strictEqual(fs.readFileSync(accessibilityTestingHandwritten, 'utf8'), '# Keep this user file\n');
    assert(output.includes('ID: ' + accessibilityTestingId));
    assert(output.includes('Purpose: ' + packagedAccessibilityTesting.metadata.description));
    const normalizedOutput = output.replace(/\s+/g, ' ');
    for (const asset of accessibilityTestingManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAccessibilityTesting.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display accessibility-testing asset ' + asset);
    }
  });
  const packagedReleaseNotes = discoverModules().find(module => module.fullName === releaseNotesId);
  check('installed release-notes inventory, assets, search, show, validation, and safe GUI assets survive packaging', () => {
    assert(packagedReleaseNotes, 'Packaged release-notes workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedReleaseNotes.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'release-notes');
    assert.strictEqual(manifest.displayName, 'Release Notes Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedReleaseNotes.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedReleaseNotes), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedReleaseNotes.path), manifest.augment.characterCount);
    assert(command(['validate', releaseNotesId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === releaseNotesId).length, 1);
    assert(command(['list']).stdout.includes(releaseNotesId));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedReleaseNotes.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged release-notes asset was empty: ' + asset);
      assert(command(['show', releaseNotesId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged release-notes asset was not readable: ' + asset);
    }
    for (const query of [releaseNotesId, 'release notes', 'changelog', 'version policy', 'release review']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + releaseNotesId), 'Packaged release-notes search missed ' + query);
      assert.strictEqual(result.split('Module: ' + releaseNotesId).length - 1, 1,
        'Packaged release-notes search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedReleaseNotes, query), 'Generic module search did not match ' + query);
    }
    assert(!manifest.guiAssets.includes('module.json'), 'Module metadata must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedReleaseNotes,
      metadata: { ...packagedReleaseNotes.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const releaseNotesManifest = JSON.parse(fs.readFileSync(
    path.join(packagedReleaseNotes.path, 'module.json'), 'utf8'
  ));
  const releaseNotesProject = path.join(consumer, 'release-notes fixture');
  const releaseNotesConfig = path.join(releaseNotesProject, '.augment', 'extensions.json');
  const releaseNotesHandwritten = path.join(releaseNotesProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(releaseNotesHandwritten), { recursive: true });
  const releaseNotesProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'release-notes fixture' }
  };
  fs.writeFileSync(releaseNotesConfig, JSON.stringify(releaseNotesProjectState));
  fs.writeFileSync(releaseNotesHandwritten, '# Keep this file\n');
  let releaseNotesSelectionCount = 0;
  let releaseNotesActionCount = 0;
  const releaseNotesLogStart = logs.length;
  const releaseNotesOriginalDirectory = process.cwd();
  try {
    process.chdir(releaseNotesProject);
    await session([
      { action: 'search' }, { searchTerm: 'release notes' }, { linkNow: false }, { viewDetails: true },
      { moduleId: releaseNotesId },
      ...releaseNotesManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [releaseNotesId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [releaseNotesId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) {
        releaseNotesActionCount += 1;
        const expectedLinkedState = [false, false, false, true, false][releaseNotesActionCount - 1];
        assert.notStrictEqual(expectedLinkedState, undefined, 'Packaged release-notes GUI requested an unexpected extra menu action');
        const state = JSON.parse(fs.readFileSync(releaseNotesConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === releaseNotesId),
          expectedLinkedState,
          'Packaged release-notes GUI did not preserve the expected state after cancel, link, or unlink'
        );
      }
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === releaseNotesId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of releaseNotesManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        releaseNotesSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === releaseNotesId));
      }
    });
  } finally {
    process.chdir(releaseNotesOriginalDirectory);
  }
  check('installed release-notes GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(releaseNotesLogStart).join('\n');
    assert.strictEqual(releaseNotesSelectionCount, 3);
    assert.strictEqual(releaseNotesActionCount, 5);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(releaseNotesConfig, 'utf8')), releaseNotesProjectState);
    assert.strictEqual(fs.readFileSync(releaseNotesHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + releaseNotesId));
    assert(output.includes('Purpose: ' + packagedReleaseNotes.metadata.description));
    for (const asset of releaseNotesManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedReleaseNotes.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display release-notes asset ' + asset);
    }
  });
  const packagedKnowledgeSync = discoverModules().find(module => module.fullName === knowledgeSyncId);
  check('installed knowledge-sync inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedKnowledgeSync, 'Packaged knowledge-sync workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedKnowledgeSync.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'knowledge-sync');
    assert.strictEqual(manifest.displayName, 'Knowledge Sync Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedKnowledgeSync.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedKnowledgeSync), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in the file inventory');
    assert.strictEqual(calculateModuleCharacterCount(packagedKnowledgeSync.path), manifest.augment.characterCount);
    assert(command(['validate', knowledgeSyncId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === knowledgeSyncId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedKnowledgeSync.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged knowledge-sync asset was empty: ' + asset);
      assert(command(['show', knowledgeSyncId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged knowledge-sync asset was not readable: ' + asset);
    }
    for (const query of [knowledgeSyncId, 'knowledge management', 'change impact', 'decision records']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + knowledgeSyncId), 'Packaged knowledge-sync search missed ' + query);
      assert.strictEqual(result.split('Module: ' + knowledgeSyncId).length - 1, 1,
        'Packaged knowledge-sync search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedKnowledgeSync, query), 'Generic module search did not match ' + query);
    }
    const unsafeAssets = {
      ...packagedKnowledgeSync,
      metadata: {
        ...packagedKnowledgeSync.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const knowledgeSyncManifest = JSON.parse(fs.readFileSync(
    path.join(packagedKnowledgeSync.path, 'module.json'), 'utf8'
  ));
  const knowledgeSyncProject = path.join(consumer, 'knowledge-sync fixture');
  const knowledgeSyncConfig = path.join(knowledgeSyncProject, '.augment', 'extensions.json');
  const knowledgeSyncHandwritten = path.join(knowledgeSyncProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(knowledgeSyncHandwritten), { recursive: true });
  const knowledgeSyncProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'knowledge-sync fixture' }
  };
  fs.writeFileSync(knowledgeSyncConfig, JSON.stringify(knowledgeSyncProjectState));
  fs.writeFileSync(knowledgeSyncHandwritten, '# Keep this file\n');
  let knowledgeSyncSelectionCount = 0;
  const knowledgeSyncLogStart = logs.length;
  const knowledgeSyncOriginalDirectory = process.cwd();
  try {
    process.chdir(knowledgeSyncProject);
    await session([
      { action: 'search' }, { searchTerm: 'knowledge management' }, { linkNow: false }, { viewDetails: true },
      { moduleId: knowledgeSyncId },
      ...knowledgeSyncManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [knowledgeSyncId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [knowledgeSyncId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === knowledgeSyncId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of knowledgeSyncManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        knowledgeSyncSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === knowledgeSyncId));
        const state = JSON.parse(fs.readFileSync(knowledgeSyncConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === knowledgeSyncId),
          knowledgeSyncSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(knowledgeSyncOriginalDirectory);
  }
  check('installed knowledge-sync GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(knowledgeSyncLogStart).join('\n');
    assert.strictEqual(knowledgeSyncSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(knowledgeSyncConfig, 'utf8')), knowledgeSyncProjectState);
    assert.strictEqual(fs.readFileSync(knowledgeSyncHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + knowledgeSyncId));
    assert(output.includes('Purpose: ' + packagedKnowledgeSync.metadata.description));
    for (const asset of knowledgeSyncManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedKnowledgeSync.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display knowledge-sync asset ' + asset);
    }
  });
  const packagedDocumentation = discoverModules().find(module => module.fullName === documentationId);
  check('installed documentation inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedDocumentation, 'Packaged documentation workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedDocumentation.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'documentation');
    assert.strictEqual(manifest.displayName, 'Documentation Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedDocumentation.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedDocumentation), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in the file inventory');
    assert.strictEqual(calculateModuleCharacterCount(packagedDocumentation.path), manifest.augment.characterCount);
    assert(command(['validate', documentationId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === documentationId).length, 1);
    const listed = command(['list']).stdout;
    assert(listed.includes(documentationId), 'Packaged augx list omitted the documentation workflow');
    assert.strictEqual(listed.split(documentationId).length - 1, 1, 'Packaged augx list returned a duplicate documentation workflow');
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedDocumentation.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged documentation asset was empty: ' + asset);
      assert(command(['show', documentationId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged documentation asset was not readable: ' + asset);
    }
    for (const query of [documentationId, 'module guides', 'decision records', 'readme']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + documentationId), 'Packaged documentation search missed ' + query);
      assert.strictEqual(result.split('Module: ' + documentationId).length - 1, 1,
        'Packaged documentation search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedDocumentation, query), 'Generic module search did not match ' + query);
    }
    const unsafeAssets = {
      ...packagedDocumentation,
      metadata: {
        ...packagedDocumentation.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const documentationManifest = JSON.parse(fs.readFileSync(
    path.join(packagedDocumentation.path, 'module.json'), 'utf8'
  ));
  const documentationProject = path.join(consumer, 'documentation fixture');
  const documentationConfig = path.join(documentationProject, '.augment', 'extensions.json');
  const documentationHandwritten = path.join(documentationProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(documentationHandwritten), { recursive: true });
  const documentationProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'documentation fixture' }
  };
  fs.writeFileSync(documentationConfig, JSON.stringify(documentationProjectState));
  fs.writeFileSync(documentationHandwritten, '# Keep this file\n');
  let documentationSelectionCount = 0;
  const documentationLogStart = logs.length;
  const documentationOriginalDirectory = process.cwd();
  try {
    process.chdir(documentationProject);
    await session([
      { action: 'search' }, { searchTerm: 'module guides' }, { linkNow: false }, { viewDetails: true },
      { moduleId: documentationId },
      ...documentationManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [documentationId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [documentationId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === documentationId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of documentationManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        documentationSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === documentationId));
        const state = JSON.parse(fs.readFileSync(documentationConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === documentationId),
          documentationSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(documentationOriginalDirectory);
  }
  check('installed documentation GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(documentationLogStart).join('\n');
    assert.strictEqual(documentationSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(documentationConfig, 'utf8')), documentationProjectState);
    assert.strictEqual(fs.readFileSync(documentationHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + documentationId));
    assert(output.includes('Purpose: ' + packagedDocumentation.metadata.description));
    for (const asset of documentationManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedDocumentation.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display documentation asset ' + asset);
    }
  });
  const packagedMigration = discoverModules().find(module => module.fullName === migrationId);
  check('installed migration inventory, assets, searches, show, and validation survive packaging', () => {
    assert(packagedMigration, 'Packaged migration workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedMigration.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'migration');
    assert.strictEqual(manifest.displayName, 'Migration Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedMigration.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedMigration), manifest.guiAssets.slice().sort());
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in the file inventory');
    assert.strictEqual(calculateModuleCharacterCount(packagedMigration.path), manifest.augment.characterCount);
    assert(command(['validate', migrationId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === migrationId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedMigration.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged migration asset was empty: ' + asset);
      assert(command(['show', migrationId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged migration asset was not readable: ' + asset);
    }
    for (const query of [
      migrationId, 'framework migration', 'language migration', 'runtime upgrade',
      'Cursor to Claude Code', 'Next.js App Router'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + migrationId), 'Packaged migration search missed ' + query);
      assert.strictEqual(result.split('Module: ' + migrationId).length - 1, 1,
        'Packaged migration search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedMigration, query), 'Generic module search did not match ' + query);
    }
    const unsafeAssets = {
      ...packagedMigration,
      metadata: {
        ...packagedMigration.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const migrationManifest = JSON.parse(fs.readFileSync(
    path.join(packagedMigration.path, 'module.json'), 'utf8'
  ));
  const migrationProject = path.join(consumer, 'migration fixture');
  const migrationConfig = path.join(migrationProject, '.augment', 'extensions.json');
  const migrationHandwritten = path.join(migrationProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(migrationHandwritten), { recursive: true });
  const migrationProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'migration fixture' }
  };
  fs.writeFileSync(migrationConfig, JSON.stringify(migrationProjectState));
  fs.writeFileSync(migrationHandwritten, '# Keep this file\n');
  let migrationSelectionCount = 0;
  const migrationLogStart = logs.length;
  const migrationOriginalDirectory = process.cwd();
  try {
    process.chdir(migrationProject);
    await session([
      { action: 'search' }, { searchTerm: 'framework migration' }, { linkNow: false }, { viewDetails: true },
      { moduleId: migrationId },
      ...migrationManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [migrationId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [migrationId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === migrationId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of migrationManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        migrationSelectionCount += 1;
        const migrationChoice = selectionQuestion.choices.find(choice => choice.value === migrationId);
        assert(migrationChoice, 'Installed GUI omitted migration from workflow selections');
        assert.strictEqual(migrationChoice.checked, migrationSelectionCount === 3,
          'Installed GUI did not show the prior migration link state');
        const state = JSON.parse(fs.readFileSync(migrationConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === migrationId),
          migrationSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(migrationOriginalDirectory);
  }
  check('installed migration GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(migrationLogStart).join('\n');
    assert.strictEqual(migrationSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(migrationConfig, 'utf8')), migrationProjectState);
    assert.strictEqual(fs.readFileSync(migrationHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + migrationId));
    assert(output.includes('Purpose: ' + packagedMigration.metadata.description));
    for (const asset of migrationManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedMigration.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display migration asset ' + asset);
    }
  });
  const packagedAsvs = discoverModules().find(module => module.fullName === asvsId);
  check('installed ASVS inventory, source pin, static assets, searches, and validation survive packaging', () => {
    assert(packagedAsvs, 'Packaged OWASP ASVS module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === asvsId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedAsvs.path, 'module.json'), 'utf8'));
    const metadata = packagedAsvs.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'owasp-asvs');
    assert.strictEqual(manifest.displayName, 'OWASP ASVS Review Guidance');
    assert.strictEqual(manifest.type, 'domain-rules');
    assert.strictEqual(manifest.augment.category, 'domain-rules');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.version, manifest.version);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedAsvs.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedAsvs), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'));
    assert(!manifest.guiAssets.includes('metadata.json'));
    assert.strictEqual(calculateModuleCharacterCount(packagedAsvs.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert.strictEqual(fs.readFileSync(path.join(packagedAsvs.path, 'VERSION'), 'utf8').trim(), manifest.version);
    const source = fs.readFileSync(path.join(packagedAsvs.path, 'sources.md'), 'utf8');
    assert(source.split(/\r?\n/).includes('Stable release checked: OWASP ASVS v5.0.0'));
    assert(source.includes('Check date: 2026-12-31'));
    assert(command(['validate', asvsId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === asvsId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedAsvs.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged ASVS asset was empty: ' + asset);
      assert(command(['show', asvsId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged ASVS asset was not readable: ' + asset);
    }
    for (const query of [asvsId, manifest.displayName, 'ASVS', 'application security verification', 'security review']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + asvsId), 'Packaged ASVS search missed ' + query);
      assert.strictEqual(result.split('Module: ' + asvsId).length - 1, 1,
        'Packaged ASVS search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedAsvs, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unlisted-asvs-alias']).stdout.includes('Module: ' + asvsId));
    const curatedCatalog = fs.readFileSync(path.join(packageRoot, 'modules.md'), 'utf8');
    assert.strictEqual(curatedCatalog.split('- **Module**: `' + asvsId + '`').length - 1, 1);
    assertDependenciesUnchanged();
  });
  const packagedAsvsAssets = getGuiModuleAssets(packagedAsvs);
  const asvsProject = path.join(consumer, 'owasp-asvs fixture');
  const asvsConfig = path.join(asvsProject, '.augment', 'extensions.json');
  const asvsHandwritten = path.join(asvsProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(asvsHandwritten), { recursive: true });
  const asvsProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'ASVS fixture' }
  };
  fs.writeFileSync(asvsConfig, JSON.stringify(asvsProjectState));
  fs.writeFileSync(asvsHandwritten, '# Keep this file\n');
  const asvsBeforeGui = JSON.parse(JSON.stringify(asvsProjectState));
  const asvsLink = cp.spawnSync(process.execPath, [cli, 'link', asvsId], {
    cwd: asvsProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(asvsLink.status, 0, 'Installed ASVS CLI link failed: ' + asvsLink.stderr);
  const asvsLinkedState = JSON.parse(fs.readFileSync(asvsConfig, 'utf8'));
  assert.strictEqual(asvsLinkedState.modules.filter(module => module.name === asvsId).length, 1);
  const asvsRepeatLink = cp.spawnSync(process.execPath, [cli, 'link', asvsId], {
    cwd: asvsProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(asvsRepeatLink.status, 0, 'Repeated installed ASVS CLI link failed: ' + asvsRepeatLink.stderr);
  const asvsUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', asvsId], {
    cwd: asvsProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(asvsUnlink.status, 0, 'Installed ASVS CLI unlink failed: ' + asvsUnlink.stderr);
  const asvsRepeatUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', asvsId], {
    cwd: asvsProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(asvsRepeatUnlink.status, 0, 'Repeated installed ASVS CLI unlink failed: ' + asvsRepeatUnlink.stderr);
  check('installed ASVS CLI repeat link and unlink preserve the exact consumer state and handwritten files', () => {
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(asvsConfig, 'utf8')), asvsBeforeGui);
    assert.strictEqual(fs.readFileSync(asvsHandwritten, 'utf8'), '# Keep this file\n');
    assertDependenciesUnchanged();
  });
  const asvsGuiLogStart = logs.length;
  let asvsSelectionCount = 0;
  const asvsOriginalDirectory = process.cwd();
  try {
    process.chdir(asvsProject);
    await session([
      { action: 'search' }, { searchTerm: 'ASVS' }, { linkNow: false }, { viewDetails: true },
      { moduleId: asvsId }, ...packagedAsvsAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [asvsId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [asvsId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert.strictEqual(moduleQuestion.choices.filter(choice => choice.value === asvsId).length, 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of packagedAsvsAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        asvsSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === asvsId));
        const state = JSON.parse(fs.readFileSync(asvsConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === asvsId), asvsSelectionCount === 3);
      }
    });
  } finally {
    process.chdir(asvsOriginalDirectory);
  }
  check('installed ASVS GUI searches, browses every static asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(asvsGuiLogStart).join('\n').replace(/\s+/g, ' ');
    assert.strictEqual(asvsSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(asvsConfig, 'utf8')), asvsBeforeGui);
    assert.strictEqual(fs.readFileSync(asvsHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + asvsId));
    assert(output.includes('Purpose: ' + packagedAsvs.metadata.description));
    for (const asset of packagedAsvsAssets) {
      const content = fs.readFileSync(path.join(packagedAsvs.path, asset), 'utf8').trim().replace(/\s+/g, ' ');
      assert(content && output.includes(content.slice(0, 80)), 'Installed GUI did not display ASVS asset ' + asset);
    }
    assertDependenciesUnchanged();
  });
  const packagedPerformanceTesting = discoverModules().find(module => module.fullName === performanceTestingId);
  check('installed performance-testing inventory, assets, search, display, validation, and safe GUI assets survive packaging', () => {
    assert(packagedPerformanceTesting, 'Packaged performance-testing workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedPerformanceTesting.path, 'module.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'performance-testing');
    assert.strictEqual(manifest.displayName, 'Performance Testing Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedPerformanceTesting.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedPerformanceTesting), manifest.guiAssets.slice().sort());
    assert.strictEqual(calculateModuleCharacterCount(packagedPerformanceTesting.path), manifest.augment.characterCount);
    assert(command(['validate', performanceTestingId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === performanceTestingId).length, 1);
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === performanceTestingId).length, 1);
    assert(command(['list']).stdout.includes(performanceTestingId));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedPerformanceTesting.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged performance-testing asset was empty: ' + asset);
      assert(command(['show', performanceTestingId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged performance-testing asset was not readable: ' + asset);
    }
    for (const query of [performanceTestingId, 'performance testing', 'load testing', 'stress testing', 'soak testing', 'capacity testing']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + performanceTestingId), 'Packaged performance-testing search missed ' + query);
      assert.strictEqual(result.split('Module: ' + performanceTestingId).length - 1, 1,
        'Packaged performance-testing search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedPerformanceTesting, query), 'Generic module search did not match ' + query);
    }
    assert(!manifest.guiAssets.includes('module.json'), 'Module metadata must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const unsafeAssets = {
      ...packagedPerformanceTesting,
      metadata: { ...packagedPerformanceTesting.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });
  const performanceTestingManifest = JSON.parse(fs.readFileSync(
    path.join(packagedPerformanceTesting.path, 'module.json'), 'utf8'
  ));
  const performanceTestingProject = path.join(consumer, 'performance-testing fixture');
  const performanceTestingConfig = path.join(performanceTestingProject, '.augment', 'extensions.json');
  const performanceTestingHandwritten = path.join(performanceTestingProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(performanceTestingHandwritten), { recursive: true });
  const performanceTestingProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'performance-testing fixture' }
  };
  fs.writeFileSync(performanceTestingConfig, JSON.stringify(performanceTestingProjectState));
  fs.writeFileSync(performanceTestingHandwritten, '# Keep this file\n');
  let performanceTestingSelectionCount = 0;
  const performanceTestingLogStart = logs.length;
  const performanceTestingOriginalDirectory = process.cwd();
  try {
    process.chdir(performanceTestingProject);
    await session([
      { action: 'search' }, { searchTerm: 'performance testing' }, { linkNow: false }, { viewDetails: true },
      { moduleId: performanceTestingId },
      ...performanceTestingManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [performanceTestingId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [performanceTestingId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === performanceTestingId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of performanceTestingManifest.guiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        performanceTestingSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === performanceTestingId));
        const state = JSON.parse(fs.readFileSync(performanceTestingConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === performanceTestingId),
          performanceTestingSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(performanceTestingOriginalDirectory);
  }
  check('installed performance-testing GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(performanceTestingLogStart).join('\n');
    assert.strictEqual(performanceTestingSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(performanceTestingConfig, 'utf8')), performanceTestingProjectState);
    assert.strictEqual(fs.readFileSync(performanceTestingHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + performanceTestingId));
    assert(output.includes('Purpose: ' + packagedPerformanceTesting.metadata.description));
    for (const asset of performanceTestingManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedPerformanceTesting.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display performance-testing asset ' + asset);
    }
  });
  const packagedCoverageEnforcement = discoverModules().find(module => module.fullName === coverageEnforcementId);
  check('installed coverage-enforcement inventory, metadata, CLI discovery, and declared assets survive packaging', () => {
    assert(packagedCoverageEnforcement, 'Packaged coverage-enforcement workflow was not discovered');
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedCoverageEnforcement.path, 'module.json'), 'utf8'));
    const moduleSystem = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'coverage-enforcement');
    assert.strictEqual(manifest.displayName, 'Coverage Enforcement Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert(moduleSystem.validateModuleMetadata(manifest).valid, 'Packaged coverage-enforcement metadata is invalid');
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedCoverageEnforcement.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedCoverageEnforcement), manifest.guiAssets.slice().sort());
    assert.strictEqual(
      moduleSystem.calculateModuleCharacterCount(packagedCoverageEnforcement.path),
      manifest.augment.characterCount
    );
    assert(command(['validate', coverageEnforcementId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(discoverModules().filter(module => module.fullName === coverageEnforcementId).length, 1);
    assert.strictEqual(
      filterModulesForGui(discoverModules()).filter(module => module.fullName === coverageEnforcementId).length,
      1
    );
    assert(command(['list']).stdout.includes(coverageEnforcementId), 'Packaged augx list omitted coverage-enforcement');
    const details = JSON.parse(command(['show', coverageEnforcementId, '--json']).stdout);
    assert.strictEqual(details.name, coverageEnforcementId);
    assert(details.description.includes('line, branch, and mutation'));
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedCoverageEnforcement.path, asset), 'utf8');
      assert(content.trim(), 'Packaged coverage-enforcement asset was empty: ' + asset);
      assert(command(['show', coverageEnforcementId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged coverage-enforcement asset was not readable: ' + asset);
    }
    for (const query of [coverageEnforcementId, 'line coverage', 'branch coverage', 'mutation coverage', 'coverage thresholds']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + coverageEnforcementId), 'Packaged coverage-enforcement search missed ' + query);
      assert.strictEqual(result.split('Module: ' + coverageEnforcementId).length - 1, 1,
        'Packaged coverage-enforcement search returned a duplicate for ' + query);
      assert(moduleSystem.moduleMatchesSearch(packagedCoverageEnforcement, query),
        'Generic module search did not match ' + query);
    }
    assert(!manifest.guiAssets.includes('module.json'), 'Module metadata must not be exposed as a browsable guide');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every GUI asset must be declared in files');
    const invalidAssets = {
      ...packagedCoverageEnforcement,
      metadata: { ...packagedCoverageEnforcement.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(invalidAssets), manifest.guiAssets.slice().sort());
  });
  const coverageEnforcementManifest = JSON.parse(fs.readFileSync(
    path.join(packagedCoverageEnforcement.path, 'module.json'), 'utf8'
  ));
  const coverageEnforcementProject = path.join(consumer, 'coverage enforcement project unicodé');
  const coverageEnforcementConfig = path.join(coverageEnforcementProject, '.augment', 'extensions.json');
  const coverageEnforcementHandwritten = path.join(coverageEnforcementProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(coverageEnforcementHandwritten), { recursive: true });
  const coverageEnforcementProjectState = {
    version: 'fixture',
    modules: [
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'coverage-enforcement fixture' }
  };
  fs.writeFileSync(coverageEnforcementConfig, JSON.stringify(coverageEnforcementProjectState));
  fs.writeFileSync(coverageEnforcementHandwritten, '# Keep this user file\n');
  let coverageEnforcementSelectionCount = 0;
  const coverageEnforcementLogStart = logs.length;
  const coverageEnforcementOriginalDirectory = process.cwd();
  try {
    process.chdir(coverageEnforcementProject);
    await session([
      { action: 'search' }, { searchTerm: 'coverage enforcement' }, { linkNow: false }, { viewDetails: true },
      { moduleId: coverageEnforcementId },
      ...coverageEnforcementManifest.guiAssets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [coverageEnforcementId, tokenBudgetId] }, { confirm: false },
      { action: 'link-workflows' }, { selectedModules: [coverageEnforcementId, tokenBudgetId] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: [tokenBudgetId] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === coverageEnforcementId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) {
        assert(!assetQuestion.choices.some(choice => choice.value === 'module.json'));
        for (const asset of coverageEnforcementManifest.guiAssets) {
          assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted asset ' + asset);
        }
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        coverageEnforcementSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === coverageEnforcementId));
        const state = JSON.parse(fs.readFileSync(coverageEnforcementConfig, 'utf8'));
        assert.strictEqual(
          state.modules.some(module => module.name === coverageEnforcementId),
          coverageEnforcementSelectionCount === 3
        );
      }
    });
  } finally {
    process.chdir(coverageEnforcementOriginalDirectory);
  }
  check('installed coverage-enforcement GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(coverageEnforcementLogStart).join('\n');
    const normalizedOutput = output.replace(/\s+/g, ' ');
    assert.strictEqual(coverageEnforcementSelectionCount, 3);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(coverageEnforcementConfig, 'utf8')), coverageEnforcementProjectState);
    assert.strictEqual(fs.readFileSync(coverageEnforcementHandwritten, 'utf8'), '# Keep this user file\n');
    assert(output.includes('ID: ' + coverageEnforcementId));
    assert(output.includes('Purpose: ' + packagedCoverageEnforcement.metadata.description));
    for (const asset of coverageEnforcementManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedCoverageEnforcement.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display coverage-enforcement asset ' + asset);
    }
  });
  const packagedSupplyChainSecurity = discoverModules().find(module => module.fullName === supplyChainSecurityId);
  const supplyChainSecurityManifest = packagedSupplyChainSecurity && JSON.parse(fs.readFileSync(
    path.join(packagedSupplyChainSecurity.path, 'module.json'), 'utf8'
  ));
  const { calculateModuleCharacterCount: calculatePackagedModuleCharacterCount,
    moduleMatchesSearch: packagedModuleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
  check('installed supply-chain-security inventory, search, show, validation, and assets survive packaging', () => {
    assert(packagedSupplyChainSecurity, 'Packaged supply-chain-security workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === supplyChainSecurityId).length, 1);
    assert.strictEqual(supplyChainSecurityManifest.name, 'supply-chain-security');
    assert.strictEqual(supplyChainSecurityManifest.displayName, 'Software Supply-Chain Security Workflow');
    assert.strictEqual(supplyChainSecurityManifest.type, 'workflows');
    assert.strictEqual(supplyChainSecurityManifest.version, '1.0.0');
    assert.strictEqual(supplyChainSecurityManifest.augment.category, 'workflows');
    assert.deepStrictEqual(
      supplyChainSecurityManifest.files.slice().sort(),
      listModuleFiles(packagedSupplyChainSecurity.path).sort()
    );
    assert.deepStrictEqual(getGuiModuleAssets(packagedSupplyChainSecurity), supplyChainSecurityManifest.guiAssets.slice().sort());
    assert.strictEqual(
      calculatePackagedModuleCharacterCount(packagedSupplyChainSecurity.path),
      supplyChainSecurityManifest.augment.characterCount
    );
    assert(JSON.parse(command(['list', '--json']).stdout).some(module => module.name === supplyChainSecurityId));
    const search = command(['search', 'software supply chain']).stdout;
    assert(search.includes('Module: ' + supplyChainSecurityId));
    assert.strictEqual(search.split('Module: ' + supplyChainSecurityId).length - 1, 1);
    assert(packagedModuleMatchesSearch(packagedSupplyChainSecurity, 'software supply chain'));
    for (const asset of supplyChainSecurityManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedSupplyChainSecurity.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged supply-chain-security asset was empty: ' + asset);
      assert(command(['show', supplyChainSecurityId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged supply-chain-security asset was not readable: ' + asset);
    }
    const validation = command(['validate', supplyChainSecurityId]).stdout;
    assert(validation.includes('Character count matches declaration'));
    assert(validation.includes('Validation passed'));
    assert(!supplyChainSecurityManifest.guiAssets.includes('module.json'));
    assert(supplyChainSecurityManifest.guiAssets.every(asset => supplyChainSecurityManifest.files.includes(asset)));
  });

  const supplyChainSecurityProject = path.join(consumer, 'supply-chain security GUI fixture');
  const supplyChainSecurityConfig = path.join(supplyChainSecurityProject, '.augment', 'extensions.json');
  const supplyChainSecurityHandwritten = path.join(supplyChainSecurityProject, '.augment', 'rules', 'handwritten.md');
  const supplyChainSecurityProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'supply-chain security GUI fixture' }
  };
  fs.mkdirSync(path.dirname(supplyChainSecurityHandwritten), { recursive: true });
  fs.writeFileSync(supplyChainSecurityConfig, JSON.stringify(supplyChainSecurityProjectState));
  fs.writeFileSync(supplyChainSecurityHandwritten, '# Keep this user file\n');
  const supplyChainSecurityGuiAssets = getGuiModuleAssets(packagedSupplyChainSecurity);
  let supplyChainSecuritySelectionCount = 0;
  const supplyChainSecurityGuiLogStart = logs.length;
  const supplyChainSecurityOriginalDirectory = process.cwd();
  try {
    process.chdir(supplyChainSecurityProject);
    await session([
      { action: 'search' }, { searchTerm: 'software supply chain' }, { linkNow: false }, { viewDetails: true },
      { moduleId: supplyChainSecurityId },
      ...supplyChainSecurityGuiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [supplyChainSecurityId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [supplyChainSecurityId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === supplyChainSecurityId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of supplyChainSecurityGuiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        supplyChainSecuritySelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === supplyChainSecurityId));
        assert.strictEqual(
          JSON.parse(fs.readFileSync(supplyChainSecurityConfig, 'utf8')).modules
            .some(module => module.name === supplyChainSecurityId),
          supplyChainSecuritySelectionCount % 2 === 0
        );
      }
    });
  } finally {
    process.chdir(supplyChainSecurityOriginalDirectory);
  }
  check('installed supply-chain-security GUI browses assets, repeats link and unlink, and preserves consumer files', () => {
    const output = logs.slice(supplyChainSecurityGuiLogStart).join('\n');
    const normalizedOutput = output.replace(/\s+/g, ' ');
    assert.strictEqual(supplyChainSecuritySelectionCount, 4);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 4);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(supplyChainSecurityConfig, 'utf8')), supplyChainSecurityProjectState);
    assert.strictEqual(fs.readFileSync(supplyChainSecurityHandwritten, 'utf8'), '# Keep this user file\n');
    assert(output.includes('ID: ' + supplyChainSecurityId));
    assert(output.includes('Purpose: ' + packagedSupplyChainSecurity.metadata.description));
    for (const asset of supplyChainSecurityManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedSupplyChainSecurity.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display supply-chain-security asset ' + asset);
    }
  });
  const packagedSecretsHygiene = discoverModules().find(module => module.fullName === secretsHygieneId);
  const secretsHygieneManifest = packagedSecretsHygiene && JSON.parse(fs.readFileSync(
    path.join(packagedSecretsHygiene.path, 'module.json'), 'utf8'
  ));
  check('installed secrets-hygiene inventory, search, show, validation, and assets survive packaging', () => {
    assert(packagedSecretsHygiene, 'Packaged secrets-hygiene workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === secretsHygieneId).length, 1);
    assert.strictEqual(secretsHygieneManifest.name, 'secrets-hygiene');
    assert.strictEqual(secretsHygieneManifest.displayName, 'Secrets Hygiene Workflow');
    assert.strictEqual(secretsHygieneManifest.type, 'workflows');
    assert.strictEqual(secretsHygieneManifest.version, '1.0.0');
    assert.strictEqual(secretsHygieneManifest.augment.category, 'workflows');
    assert.deepStrictEqual(
      secretsHygieneManifest.files.slice().sort(),
      listModuleFiles(packagedSecretsHygiene.path).sort()
    );
    assert.deepStrictEqual(getGuiModuleAssets(packagedSecretsHygiene), secretsHygieneManifest.guiAssets.slice().sort());
    const { calculateModuleCharacterCount: calculatePackagedModuleCharacterCount,
      moduleMatchesSearch: packagedModuleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(
      calculatePackagedModuleCharacterCount(packagedSecretsHygiene.path),
      secretsHygieneManifest.augment.characterCount
    );
    assert(JSON.parse(command(['list', '--json']).stdout).some(module => module.name === secretsHygieneId));
    const search = command(['search', 'secret rotation']).stdout;
    assert(search.includes('Module: ' + secretsHygieneId));
    assert.strictEqual(search.split('Module: ' + secretsHygieneId).length - 1, 1);
    assert(packagedModuleMatchesSearch(packagedSecretsHygiene, 'secret rotation'));
    for (const asset of secretsHygieneManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedSecretsHygiene.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged secrets-hygiene asset was empty: ' + asset);
      assert(command(['show', secretsHygieneId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged secrets-hygiene asset was not readable: ' + asset);
    }
    const validation = command(['validate', secretsHygieneId]).stdout;
    assert(validation.includes('Character count matches declaration'));
    assert(validation.includes('Validation passed') || validation.includes('All validations passed'));
    assert(!secretsHygieneManifest.guiAssets.includes('module.json'));
    assert(secretsHygieneManifest.guiAssets.every(asset => secretsHygieneManifest.files.includes(asset)));
  });

  const secretsHygieneProject = path.join(consumer, 'secrets hygiene GUI fixture');
  const secretsHygieneConfig = path.join(secretsHygieneProject, '.augment', 'extensions.json');
  const secretsHygieneHandwritten = path.join(secretsHygieneProject, '.augment', 'rules', 'handwritten.md');
  const secretsHygieneProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'secrets hygiene GUI fixture' }
  };
  fs.mkdirSync(path.dirname(secretsHygieneHandwritten), { recursive: true });
  fs.writeFileSync(secretsHygieneConfig, JSON.stringify(secretsHygieneProjectState));
  fs.writeFileSync(secretsHygieneHandwritten, '# Keep this user file\n');
  const secretsHygieneGuiAssets = getGuiModuleAssets(packagedSecretsHygiene);
  let secretsHygieneSelectionCount = 0;
  const secretsHygieneGuiLogStart = logs.length;
  const secretsHygieneOriginalDirectory = process.cwd();
  try {
    process.chdir(secretsHygieneProject);
    await session([
      { action: 'search' }, { searchTerm: 'secret rotation' }, { linkNow: false }, { viewDetails: true },
      { moduleId: secretsHygieneId },
      ...secretsHygieneGuiAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [secretsHygieneId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [secretsHygieneId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === secretsHygieneId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of secretsHygieneGuiAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        secretsHygieneSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === secretsHygieneId));
        assert.strictEqual(
          JSON.parse(fs.readFileSync(secretsHygieneConfig, 'utf8')).modules
            .some(module => module.name === secretsHygieneId),
          secretsHygieneSelectionCount % 2 === 0
        );
      }
    });
  } finally {
    process.chdir(secretsHygieneOriginalDirectory);
  }
  check('installed secrets-hygiene GUI browses assets, repeats link and unlink, and preserves consumer files', () => {
    const output = logs.slice(secretsHygieneGuiLogStart).join('\n');
    const normalizedOutput = output.replace(/\s+/g, ' ');
    assert.strictEqual(secretsHygieneSelectionCount, 4);
    assert.strictEqual(output.split('Module operations: 1 succeeded, 0 failed.').length - 1, 4);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(secretsHygieneConfig, 'utf8')), secretsHygieneProjectState);
    assert.strictEqual(fs.readFileSync(secretsHygieneHandwritten, 'utf8'), '# Keep this user file\n');
    assert(output.includes('ID: ' + secretsHygieneId));
    assert(output.includes('Purpose: ' + packagedSecretsHygiene.metadata.description));
    for (const asset of secretsHygieneManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedSecretsHygiene.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && normalizedOutput.includes(snippet),
        'Installed GUI did not display secrets-hygiene asset ' + asset);
    }
  });
  const packagedOwasp = discoverModules().find(module => module.fullName === owaspId);
  check('installed OWASP metadata, inventory, source assets, search, show, and validation survive packaging', () => {
    assert(packagedOwasp, 'Packaged OWASP coding standards module was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === owaspId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedOwasp.path, 'module.json'), 'utf8'));
    const metadata = packagedOwasp.metadata;
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'owasp-security-standards');
    assert.strictEqual(manifest.displayName, 'OWASP Secure Coding Standards');
    assert.strictEqual(manifest.type, 'coding-standards');
    assert.strictEqual(manifest.version, '1.0.0');
    assert.strictEqual(manifest.augment.category, 'coding-standards');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedOwasp.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedOwasp), manifest.guiAssets.slice().sort());
    assert.strictEqual(manifest.augment.characterCount, calculateModuleCharacterCount(packagedOwasp.path));
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(!manifest.guiAssets.includes('module.json'), 'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)), 'Every OWASP GUI asset must be declared in files');
    assert(command(['validate', owaspId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === owaspId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedOwasp.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged OWASP asset was empty: ' + asset);
      assert(command(['show', owaspId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged OWASP asset was not readable: ' + asset);
    }
    for (const query of [owaspId, manifest.displayName, 'owasp-top-10-2025', 'asvs-5.0.0', 'supply-chain-security']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + owaspId), 'Packaged OWASP search missed ' + query);
      assert.strictEqual(result.split('Module: ' + owaspId).length - 1, 1,
        'Packaged OWASP search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedOwasp, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'no-such-owasp-module-query']).stdout.includes('Module: ' + owaspId),
      'Unsupported search unexpectedly returned the OWASP module');
    const unsafeAssets = {
      ...packagedOwasp,
      metadata: { ...metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
    for (const neighbor of [accessControlId, dataProtectionId, domainAccessControlId, asvsId]) {
      const matches = discoverModules().filter(module => module.fullName === neighbor);
      assert.strictEqual(matches.length, 1, 'Neighboring module was not discovered exactly once: ' + neighbor);
      assert(getGuiModuleAssets(matches[0]).includes('README.md'), 'Neighboring module README is not browseable: ' + neighbor);
    }
  });

  const owaspProject = path.join(consumer, 'owasp fixture');
  const owaspConfig = path.join(owaspProject, '.augment', 'extensions.json');
  const owaspHandwritten = path.join(owaspProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(owaspHandwritten), { recursive: true });
  const owaspProjectState = {
    version: 'fixture',
    modules: [
      { name: pythonId, version: '1.0.0', pinnedAt: 'preserve' },
      { name: tokenBudgetId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }
    ],
    settings: { custom: true },
    custom: { source: 'OWASP fixture' }
  };
  fs.writeFileSync(owaspConfig, JSON.stringify(owaspProjectState));
  fs.writeFileSync(owaspHandwritten, '# Keep this file\n');
  const owaspCliLink = cp.spawnSync(process.execPath, [cli, 'link', owaspId], {
    cwd: owaspProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(owaspCliLink.status, 0, 'Installed OWASP CLI link failed: ' + owaspCliLink.stderr);
  assert(JSON.parse(fs.readFileSync(owaspConfig, 'utf8')).modules.some(module => module.name === owaspId),
    'Installed OWASP CLI did not link the module');
  const owaspCliUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', owaspId], {
    cwd: owaspProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(owaspCliUnlink.status, 0, 'Installed OWASP CLI unlink failed: ' + owaspCliUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(owaspConfig, 'utf8')), owaspProjectState,
    'Installed OWASP CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(owaspHandwritten, 'utf8'), '# Keep this file\n');

  const owaspManifest = JSON.parse(fs.readFileSync(path.join(packagedOwasp.path, 'module.json'), 'utf8'));
  const owaspAssets = getGuiModuleAssets(packagedOwasp);
  let owaspSelectionCount = 0;
  const owaspLogStart = logs.length;
  const owaspOriginalDirectory = process.cwd();
  try {
    process.chdir(owaspProject);
    await session([
      { action: 'search' }, { searchTerm: 'owasp' }, { linkNow: false }, { viewDetails: true },
      { moduleId: owaspId }, ...owaspAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [owaspId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.some(choice => choice.value === owaspId));
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of owaspAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset));
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        owaspSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === owaspId));
        const state = JSON.parse(fs.readFileSync(owaspConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === owaspId), owaspSelectionCount === 1);
      }
    });
  } finally {
    process.chdir(owaspOriginalDirectory);
  }
  check('installed OWASP GUI searches, browses every asset, links, unlinks, and preserves user files', () => {
    const output = logs.slice(owaspLogStart).join('\n');
    assert.strictEqual(owaspSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(owaspConfig, 'utf8')), owaspProjectState);
    assert.strictEqual(fs.readFileSync(owaspHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + owaspId));
    for (const asset of owaspManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedOwasp.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed OWASP GUI did not display asset ' + asset);
    }
  });

  const packagedOwaspExamples = discoverModules().find(module => module.fullName === owaspExamplesId);
  check('installed OWASP vulnerable-fixed examples metadata, inventory, assets, search, show, and validation survive packaging', () => {
    assert(packagedOwaspExamples, 'Packaged OWASP vulnerable-fixed examples were not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === owaspExamplesId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedOwaspExamples.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(packagedOwaspExamples.path, 'metadata.json'), 'utf8'));
    const { calculateModuleCharacterCount, moduleMatchesSearch } = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'owasp-vulnerable-fixed');
    assert.strictEqual(manifest.displayName, 'OWASP Vulnerable and Fixed Examples');
    assert.strictEqual(manifest.type, 'examples');
    assert.strictEqual(manifest.version, '1.0.0');
    assert.strictEqual(manifest.augment.category, 'examples');
    assert.strictEqual(metadata.name, manifest.name);
    assert.strictEqual(metadata.displayName, manifest.displayName);
    assert.strictEqual(metadata.description, manifest.description);
    assert.strictEqual(metadata.version, manifest.version);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedOwaspExamples.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedOwaspExamples), manifest.guiAssets.slice().sort());
    assert.strictEqual(manifest.augment.characterCount, calculateModuleCharacterCount(packagedOwaspExamples.path));
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert.strictEqual(metadata.characterCount, manifest.augment.characterCount);
    assert(!manifest.guiAssets.includes('module.json') && !manifest.guiAssets.includes('metadata.json'),
      'GUI assets must not expose module metadata as guidance');
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)),
      'Every OWASP examples GUI asset must be declared in files');
    assert(manifest.guiAssets.every(asset => fs.statSync(path.join(packagedOwaspExamples.path, asset)).isFile()),
      'Every OWASP examples GUI asset must exist in the package');
    assert(command(['validate', owaspExamplesId]).stdout.includes('Character count matches declaration'));
    assert.strictEqual(filterModulesForGui(discoverModules()).filter(module => module.fullName === owaspExamplesId).length, 1);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedOwaspExamples.path, asset), 'utf8');
      assert(content.length > 0, 'Packaged OWASP examples asset was empty: ' + asset);
      assert(command(['show', owaspExamplesId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged OWASP examples asset was not readable: ' + asset);
    }
    for (const query of [owaspExamplesId, manifest.displayName, 'sql-injection', 'command-injection', 'idor', 'cross-site-scripting']) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + owaspExamplesId), 'Packaged OWASP examples search missed ' + query);
      assert.strictEqual(result.split('Module: ' + owaspExamplesId).length - 1, 1,
        'Packaged OWASP examples search returned a duplicate for ' + query);
      assert(moduleMatchesSearch(packagedOwaspExamples, query), 'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'no-such-owasp-examples-query']).stdout.includes('Module: ' + owaspExamplesId),
      'Unsupported search unexpectedly returned the OWASP examples module');
  });

  const owaspExamplesProject = path.join(consumer, 'owasp vulnerable fixed examples fixture');
  const owaspExamplesConfig = path.join(owaspExamplesProject, '.augment', 'extensions.json');
  const owaspExamplesHandwritten = path.join(owaspExamplesProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(owaspExamplesHandwritten), { recursive: true });
  const owaspExamplesProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve', custom: 8 }],
    settings: { custom: true },
    custom: { source: 'OWASP examples fixture' }
  };
  fs.writeFileSync(owaspExamplesConfig, JSON.stringify(owaspExamplesProjectState));
  fs.writeFileSync(owaspExamplesHandwritten, '# Keep this file\n');
  const owaspExamplesCliLink = cp.spawnSync(process.execPath, [cli, 'link', owaspExamplesId], {
    cwd: owaspExamplesProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(owaspExamplesCliLink.status, 0, 'Installed OWASP examples CLI link failed: ' + owaspExamplesCliLink.stderr);
  assert(JSON.parse(fs.readFileSync(owaspExamplesConfig, 'utf8')).modules.some(module => module.name === owaspExamplesId),
    'Installed OWASP examples CLI did not link the module');
  const owaspExamplesCliUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', owaspExamplesId], {
    cwd: owaspExamplesProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(owaspExamplesCliUnlink.status, 0, 'Installed OWASP examples CLI unlink failed: ' + owaspExamplesCliUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(owaspExamplesConfig, 'utf8')), owaspExamplesProjectState,
    'Installed OWASP examples CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(owaspExamplesHandwritten, 'utf8'), '# Keep this file\n');

  const owaspExamplesManifest = JSON.parse(fs.readFileSync(path.join(packagedOwaspExamples.path, 'module.json'), 'utf8'));
  const owaspExamplesAssets = getGuiModuleAssets(packagedOwaspExamples);
  let owaspExamplesSelectionCount = 0;
  const owaspExamplesLogStart = logs.length;
  const owaspExamplesOriginalDirectory = process.cwd();
  try {
    process.chdir(owaspExamplesProject);
    await session([
      { action: 'search' }, { searchTerm: owaspExamplesId }, { linkNow: false }, { viewDetails: true },
      { moduleId: owaspExamplesId }, ...owaspExamplesAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [owaspExamplesId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === owaspExamplesId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of owaspExamplesAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset), 'Installed GUI omitted asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        owaspExamplesSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === owaspExamplesId));
        const state = JSON.parse(fs.readFileSync(owaspExamplesConfig, 'utf8'));
        assert.strictEqual(state.modules.some(module => module.name === owaspExamplesId), owaspExamplesSelectionCount === 1);
      }
    });
  } finally {
    process.chdir(owaspExamplesOriginalDirectory);
  }
  check('installed OWASP examples GUI browses every asset, links, unlinks, and preserves user files', () => {
    const output = logs.slice(owaspExamplesLogStart).join('\n');
    assert.strictEqual(owaspExamplesSelectionCount, 2);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(owaspExamplesConfig, 'utf8')), owaspExamplesProjectState);
    assert.strictEqual(fs.readFileSync(owaspExamplesHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + owaspExamplesId));
    for (const asset of owaspExamplesManifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedOwaspExamples.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed OWASP examples GUI did not display asset ' + asset);
    }
  });
  const packagedPenetrationTesting = discoverModules().find(module => module.fullName === penetrationTestingId);
  check('installed penetration-testing workflow metadata, inventory, assets, search, display, and validation survive packaging', () => {
    assert(packagedPenetrationTesting, 'Packaged penetration-testing workflow was not discovered');
    assert.strictEqual(discoverModules().filter(module => module.fullName === penetrationTestingId).length, 1);
    const manifest = JSON.parse(fs.readFileSync(path.join(packagedPenetrationTesting.path, 'module.json'), 'utf8'));
    const metadata = packagedPenetrationTesting.metadata;
    const moduleSystem = require(path.join(packageRoot, 'cli/dist/utils/module-system.js'));
    assert.strictEqual(manifest.name, 'penetration-testing');
    assert.strictEqual(manifest.displayName, 'Penetration Testing Workflow');
    assert.strictEqual(manifest.type, 'workflows');
    assert.strictEqual(manifest.augment.category, 'workflows');
    assert.strictEqual(metadata.description, manifest.description);
    assert.deepStrictEqual(metadata.tags, manifest.tags);
    assert.deepStrictEqual(manifest.files.slice().sort(), listModuleFiles(packagedPenetrationTesting.path).sort());
    assert.deepStrictEqual(getGuiModuleAssets(packagedPenetrationTesting), manifest.guiAssets.slice().sort());
    assert(manifest.guiAssets.every(asset => manifest.files.includes(asset)));
    assert(manifest.guiAssets.every(asset => asset.endsWith('.md')));
    assert(!manifest.guiAssets.includes('module.json'));
    assert(moduleSystem.validateModuleMetadata(manifest).valid, 'Packaged penetration-testing metadata is invalid');
    assert.strictEqual(moduleSystem.calculateModuleCharacterCount(packagedPenetrationTesting.path), manifest.augment.characterCount);
    assert.strictEqual(metadata.augment.characterCount, manifest.augment.characterCount);
    assert(command(['validate', penetrationTestingId]).stdout.includes('Character count matches declaration'));
    assert(command(['list']).stdout.includes(penetrationTestingId));
    const details = JSON.parse(command(['show', penetrationTestingId, '--json']).stdout);
    assert.strictEqual(details.name, penetrationTestingId);
    assert.strictEqual(details.type, 'workflows');
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(packagedPenetrationTesting.path, asset), 'utf8');
      assert(content.trim().length > 0, 'Packaged penetration-testing asset was empty: ' + asset);
      assert(command(['show', penetrationTestingId, asset, '--format', 'text']).stdout.includes(content),
        'Packaged penetration-testing asset was not readable: ' + asset);
    }
    for (const query of [
      penetrationTestingId, 'penetration testing', 'authorized security assessment',
      'rules of engagement', 'assessment retest'
    ]) {
      const result = command(['search', query]).stdout;
      assert(result.includes('Module: ' + penetrationTestingId), 'Packaged penetration-testing search missed ' + query);
      assert.strictEqual(result.split('Module: ' + penetrationTestingId).length - 1, 1,
        'Packaged penetration-testing search returned a duplicate for ' + query);
      assert(moduleSystem.moduleMatchesSearch(packagedPenetrationTesting, query),
        'Generic module search did not match ' + query);
    }
    assert(!command(['search', 'unrelated imaginary module query']).stdout.includes('Module: ' + penetrationTestingId),
      'Unrelated search unexpectedly returned the penetration-testing workflow');
    const malformed = { ...packagedPenetrationTesting, metadata: { ...metadata, guiAssets: 'README.md' } };
    assert.strictEqual(filterModulesForGui([malformed]).length, 0,
      'Malformed penetration-testing GUI metadata remained browseable');
    const unsafeAssets = {
      ...packagedPenetrationTesting,
      metadata: {
        ...metadata,
        files: [...manifest.files, '../README.md', 'rules/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'unlisted.md']
      }
    };
    assert.deepStrictEqual(getGuiModuleAssets(unsafeAssets), manifest.guiAssets.slice().sort());
  });

  const penetrationTestingProject = path.join(consumer, 'penetration-testing fixture');
  const penetrationTestingConfig = path.join(penetrationTestingProject, '.augment', 'extensions.json');
  const penetrationTestingHandwritten = path.join(penetrationTestingProject, '.augment', 'rules', 'handwritten.md');
  fs.mkdirSync(path.dirname(penetrationTestingHandwritten), { recursive: true });
  const penetrationTestingProjectState = {
    version: 'fixture',
    modules: [{ name: pythonId, version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true },
    custom: { source: 'penetration-testing fixture' }
  };
  fs.writeFileSync(penetrationTestingConfig, JSON.stringify(penetrationTestingProjectState));
  fs.writeFileSync(penetrationTestingHandwritten, '# Keep this file\n');
  const penetrationTestingLink = cp.spawnSync(process.execPath, [cli, 'link', penetrationTestingId], {
    cwd: penetrationTestingProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(penetrationTestingLink.status, 0,
    'Installed penetration-testing CLI link failed: ' + penetrationTestingLink.stderr);
  const linkedPenetrationState = JSON.parse(fs.readFileSync(penetrationTestingConfig, 'utf8'));
  assert.strictEqual(linkedPenetrationState.modules.filter(module => module.name === penetrationTestingId).length, 1);
  assert.deepStrictEqual(linkedPenetrationState.modules[0], penetrationTestingProjectState.modules[0]);
  assert.deepStrictEqual(linkedPenetrationState.settings, penetrationTestingProjectState.settings);
  assert.deepStrictEqual(linkedPenetrationState.custom, penetrationTestingProjectState.custom);
  const penetrationTestingUnlink = cp.spawnSync(process.execPath, [cli, 'unlink', penetrationTestingId], {
    cwd: penetrationTestingProject, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000
  });
  assert.strictEqual(penetrationTestingUnlink.status, 0,
    'Installed penetration-testing CLI unlink failed: ' + penetrationTestingUnlink.stderr);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(penetrationTestingConfig, 'utf8')), penetrationTestingProjectState,
    'Installed penetration-testing CLI lifecycle changed unrelated project configuration');
  assert.strictEqual(fs.readFileSync(penetrationTestingHandwritten, 'utf8'), '# Keep this file\n');

  const penetrationTestingAssets = getGuiModuleAssets(packagedPenetrationTesting);
  let penetrationTestingSelectionCount = 0;
  const penetrationTestingLogStart = logs.length;
  const penetrationTestingOriginalDirectory = process.cwd();
  try {
    process.chdir(penetrationTestingProject);
    await session([
      { action: 'search' }, { searchTerm: 'penetration testing' }, { linkNow: false }, { viewDetails: true },
      { moduleId: penetrationTestingId }, ...penetrationTestingAssets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [penetrationTestingId] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [penetrationTestingId] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) assert(moduleQuestion.choices.filter(choice => choice.value === penetrationTestingId).length === 1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of penetrationTestingAssets) {
        assert(assetQuestion.choices.some(choice => choice.value === asset),
          'Installed GUI omitted penetration-testing asset ' + asset);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        penetrationTestingSelectionCount += 1;
        assert(selectionQuestion.choices.some(choice => choice.value === penetrationTestingId));
        const state = JSON.parse(fs.readFileSync(penetrationTestingConfig, 'utf8'));
        const expectedLinkedState = [false, false, true][penetrationTestingSelectionCount - 1];
        assert.strictEqual(state.modules.some(module => module.name === penetrationTestingId), expectedLinkedState);
      }
    });
  } finally {
    process.chdir(penetrationTestingOriginalDirectory);
  }
  check('installed penetration-testing GUI searches, browses every asset, cancels, links, unlinks, and preserves user files', () => {
    const output = logs.slice(penetrationTestingLogStart).join('\n');
    assert.strictEqual(penetrationTestingSelectionCount, 3);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(penetrationTestingConfig, 'utf8')), penetrationTestingProjectState);
    assert.strictEqual(fs.readFileSync(penetrationTestingHandwritten, 'utf8'), '# Keep this file\n');
    assert(output.includes('ID: ' + penetrationTestingId));
    assert(output.includes('Purpose: ' + packagedPenetrationTesting.metadata.description));
    assert(output.includes('Linked version: (not linked)'));
    assert(output.includes('Linked version: 1.0.0'));
    for (const asset of penetrationTestingAssets) {
      const content = fs.readFileSync(path.join(packagedPenetrationTesting.path, asset), 'utf8');
      const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
      assert(snippet && output.replace(/\s+/g, ' ').includes(snippet),
        'Installed GUI did not display penetration-testing asset ' + asset);
    }
  });

  assert.deepStrictEqual(errors, [], 'Installed GUI reported errors');
  await commandWorker.terminate();
  console.log(JSON.stringify({ node: process.version, consumer, checks, commandExecution }));
}

function runMinimumRuntimeCommand(cli, args, cwd, commandEnv = env) {
  const result = cp.spawnSync(process.execPath, [cli, ...args], {
    cwd,
    env: commandEnv,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 30000,
    maxBuffer: 2 * 1024 * 1024
  });
  if (result.error) {
    const operation = args.slice(0, 2).join(' ');
    throw new Error(`Packaged CLI ${operation || 'command'} could not finish (${result.error.code || 'unknown'}).`);
  }
  return result;
}

function requireMinimumRuntimeStatus(result, command, expectedStatus = 0) {
  if (result.status !== expectedStatus) {
    throw new Error(`${command} exited with ${result.status}; expected ${expectedStatus}.`);
  }
}

async function verifyMinimumRuntimeConsumer(consumer, packageRoot) {
  if (process.versions.node.split('.')[0] !== '16') {
    throw new Error('The minimum-runtime smoke must run under Node.js 16.');
  }

  const cli = path.join(packageRoot, 'cli', 'dist', 'cli.js');
  if (!fs.existsSync(cli)) throw new Error('The packed consumer CLI is missing.');
  const checks = [];

  const promptImport = cp.spawnSync(process.execPath, ['-e', [
    'import("inquirer").then(module => {',
    '  if (typeof module.default?.prompt !== "function") process.exitCode = 2;',
    '  else console.log("prompt dependency loaded");',
    '}).catch(() => { console.error("prompt dependency could not be loaded"); process.exitCode = 1; });'
  ].join('\n')], {
    cwd: consumer,
    env,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 30000
  });
  if (promptImport.error) {
    throw new Error(`Could not load the packaged prompt dependency (${promptImport.error.code || 'unknown'}).`);
  }
  requireMinimumRuntimeStatus(promptImport, 'packaged prompt dependency import');
  if (!promptImport.stdout.includes('prompt dependency loaded')) {
    throw new Error('The packaged prompt dependency did not report successful loading.');
  }
  checks.push('prompt dependency import');

  const listed = runMinimumRuntimeCommand(cli, ['list', '--json'], consumer);
  requireMinimumRuntimeStatus(listed, 'augx list --json');
  const modules = JSON.parse(listed.stdout);
  if (!modules.some(module => module.name === nodejsId)) {
    throw new Error('augx list --json did not include the packaged Node.js module.');
  }
  checks.push('list');

  const shown = runMinimumRuntimeCommand(
    cli,
    ['show', nodejsId, 'README.md', '--format', 'text'],
    consumer
  );
  requireMinimumRuntimeStatus(shown, 'augx show coding-standards/nodejs README.md');
  if (!shown.stdout.includes('# Node.js Coding Standards')) {
    throw new Error('augx show did not return the expected packaged module content.');
  }
  checks.push('show');

  const initRoot = path.join(consumer, 'init fixture');
  const initConfig = path.join(initRoot, '.augment', 'extensions.json');
  fs.mkdirSync(path.dirname(initConfig), { recursive: true });
  const initConfigBytes = `${JSON.stringify({
    version: 'fixture',
    modules: [{ name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserve' }],
    settings: { custom: true }
  }, null, 2)}\n`;
  fs.writeFileSync(initConfig, initConfigBytes);
  const initFixtureEnv = { ...env, PATH: path.dirname(process.execPath) };

  const initialized = runMinimumRuntimeCommand(
    cli,
    ['init', '--yes', '--no-optional-rules'],
    initRoot,
    initFixtureEnv
  );
  requireMinimumRuntimeStatus(initialized, 'augx init --yes --no-optional-rules');
  if (!initialized.stdout.includes('Augment Extensions initialized successfully')) {
    throw new Error('augx init did not report successful initialization.');
  }
  if (fs.readFileSync(initConfig, 'utf8') !== initConfigBytes) {
    throw new Error('augx init changed the existing fixture configuration.');
  }
  if (!fs.existsSync(path.join(initRoot, 'AGENTS.md'))) {
    throw new Error('augx init did not create its fixture integration file.');
  }
  checks.push('init fixture');

  const mcpRoot = path.join(consumer, 'mcp fixture');
  const mcpConfig = path.join(mcpRoot, '.augment', 'mcp', 'servers.json');
  fs.mkdirSync(path.dirname(mcpConfig), { recursive: true });
  const mcpConfigBytes = `${JSON.stringify({
    customSettings: { preserve: true },
    servers: [{ name: 'existing-fixture', command: 'node', transport: 'stdio' }]
  }, null, 2)}\n`;
  fs.writeFileSync(mcpConfig, mcpConfigBytes);

  const listedMcp = runMinimumRuntimeCommand(cli, ['mcp', 'list', '--json'], mcpRoot);
  requireMinimumRuntimeStatus(listedMcp, 'augx mcp list --json');
  const mcpServers = JSON.parse(listedMcp.stdout);
  if (!mcpServers.some(server => server.name === 'existing-fixture' && server.transport === 'stdio')) {
    throw new Error('augx mcp list did not return the valid fixture server.');
  }

  const rejectedMcp = runMinimumRuntimeCommand(cli, [
    'mcp', 'add', 'rejected-fixture', '--transport', 'http', '--url', 'http://mcp.example.invalid/mcp'
  ], mcpRoot);
  requireMinimumRuntimeStatus(rejectedMcp, 'invalid MCP endpoint validation', 1);
  const rejectedOutput = `${rejectedMcp.stdout}\n${rejectedMcp.stderr}`;
  if (!rejectedOutput.includes('MCP HTTP endpoint must be an absolute HTTPS URL')) {
    throw new Error('Invalid MCP endpoint validation did not return the expected safe diagnostic.');
  }
  if (/\n\s+at\s/.test(rejectedOutput)) {
    throw new Error('Invalid MCP endpoint validation exposed an exception stack.');
  }
  if (fs.readFileSync(mcpConfig, 'utf8') !== mcpConfigBytes) {
    throw new Error('Invalid MCP endpoint validation changed the existing fixture configuration.');
  }
  checks.push('MCP validation');

  const syncSmoke = cp.spawnSync(process.execPath, [path.join(sourceRoot, 'scripts/test-sync-watch-runtime.cjs')], {
    cwd: sourceRoot,
    env: { ...env, AUGX_CLI_PATH: cli },
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 60000,
    maxBuffer: 2 * 1024 * 1024
  });
  if (syncSmoke.error) {
    throw new Error(`Could not start the packaged sync-watch smoke (${syncSmoke.error.code || 'unknown'}).`);
  }
  requireMinimumRuntimeStatus(syncSmoke, 'packaged sync-watch smoke');
  if (!/sync watch runtime passed on (?:win32|linux) with v16\./.test(syncSmoke.stdout)) {
    throw new Error('The packaged sync-watch smoke did not report its Node.js 16 result.');
  }
  checks.push('packaged sync watch');

  console.log(JSON.stringify({ status: 'passed', node: process.version, checks }));
}

function removeVerifiedTemporaryDirectory(directory) {
  const absolute = path.resolve(directory);
  const temporaryRoot = path.resolve(os.tmpdir());
  const relative = path.relative(temporaryRoot, absolute);
  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error('Refusing to remove a runtime fixture outside the system temporary directory.');
  }
  fs.rmSync(absolute, { recursive: true, force: true });
}

async function verifyMinimumRuntimeTarball() {
  if (process.versions.node.split('.')[0] !== '16') {
    throw new Error('The minimum-runtime package check must run under Node.js 16.');
  }

  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-node16-runtime-'));
  const packWorkspace = path.join(workspace, 'pack');
  const consumer = path.join(workspace, 'consumer');
  fs.mkdirSync(packWorkspace);
  fs.mkdirSync(consumer);

  try {
    const npm = resolveNpmCli();
    const packed = cp.spawnSync(process.execPath, [
      npm, 'pack', '--json', '--ignore-scripts', '--pack-destination', packWorkspace
    ], {
      cwd: sourceRoot,
      env,
      encoding: 'utf8',
      shell: false,
      windowsHide: true,
      timeout: 180000,
      maxBuffer: 2 * 1024 * 1024
    });
    if (packed.error) throw new Error(`Could not start npm pack (${packed.error.code || 'unknown'}).`);
    requireMinimumRuntimeStatus(packed, 'npm pack');

    let packageFile;
    try {
      packageFile = JSON.parse(packed.stdout)[0]?.filename;
    } catch {
      throw new Error('npm pack did not return valid package metadata.');
    }
    if (typeof packageFile !== 'string' || path.isAbsolute(packageFile) || !packageFile.endsWith('.tgz')) {
      throw new Error('npm pack returned an invalid package filename.');
    }
    const tarballs = [];
    const collectTarballs = directory => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) collectTarballs(entryPath);
        else if (entry.isFile() && entry.name.endsWith('.tgz')) tarballs.push(entryPath);
      }
    };
    collectTarballs(packWorkspace);
    if (tarballs.length !== 1) throw new Error(`npm pack created ${tarballs.length} tarballs; expected exactly one.`);
    const tarball = tarballs[0];

    const installed = cp.spawnSync(process.execPath, [
      npm, 'install', '--prefix', consumer, tarball, '--ignore-scripts', '--no-audit', '--no-fund',
      '--offline=false', '--registry=https://registry.npmjs.org'
    ], {
      cwd: consumer,
      env,
      encoding: 'utf8',
      shell: false,
      windowsHide: true,
      timeout: 180000,
      maxBuffer: 2 * 1024 * 1024
    });
    if (installed.error) throw new Error(`Could not start the Node.js 16 consumer install (${installed.error.code || 'unknown'}).`);
    requireMinimumRuntimeStatus(installed, 'Node.js 16 consumer install');

    const packageRoot = path.join(consumer, 'node_modules', '@mytechtoday', 'augment-extensions');
    const result = cp.spawnSync(process.execPath, [
      __filename, '--minimum-runtime-consumer', consumer, packageRoot
    ], {
      cwd: sourceRoot,
      env,
      encoding: 'utf8',
      shell: false,
      windowsHide: true,
      timeout: 180000,
      maxBuffer: 2 * 1024 * 1024
    });
    if (result.error) throw new Error(`Could not start the Node.js 16 consumer smoke (${result.error.code || 'unknown'}).`);
    if (result.status !== 0) {
      const detail = (result.stderr || result.stdout || '').trim();
      throw new Error(`Node.js 16 consumer smoke failed with exit code ${result.status}.${detail ? ` ${detail}` : ''}`);
    }
    const summary = JSON.parse(result.stdout.trim().split(/\r?\n/).pop());
    if (summary.status !== 'passed' || !summary.node.startsWith('v16.')) {
      throw new Error('The Node.js 16 consumer smoke returned an invalid result.');
    }
    console.log(JSON.stringify(summary));
  } finally {
    removeVerifiedTemporaryDirectory(workspace);
  }
}

async function verifyTarball(tarball, additionalNode, offline = false) {
  tarball = path.resolve(tarball);
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'augx GUI package '));
  const npm = resolveNpmCli();
  const results = [];
  for (const executable of [process.execPath, additionalNode && path.resolve(additionalNode)].filter(Boolean)) {
    const consumer = path.join(workspace, `project unicodé ${results.length}`); fs.mkdirSync(consumer);
    const installArgs = ['install', '--prefix', consumer, tarball, '--ignore-scripts', '--no-audit', '--no-fund'];
    if (offline) installArgs.push('--offline');
    else installArgs.push('--offline=false', '--registry=https://registry.npmjs.org');
    const installStarted = process.hrtime.bigint();
    const install = cp.spawnSync(process.execPath, [npm, ...installArgs], {
      env, encoding: 'utf8', shell: false, windowsHide: true, timeout: offline ? 600000 : 180000
    });
    const installMilliseconds = Number(process.hrtime.bigint() - installStarted) / 1e6;
    assert.strictEqual(install.status, 0, install.stderr);
    const packageRoot = path.join(consumer, 'node_modules/@mytechtoday/augment-extensions');
    const consumerStarted = process.hrtime.bigint();
    const result = cp.spawnSync(executable, [__filename, '--consumer', consumer, packageRoot], { env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 2400000, maxBuffer: 10485760 });
    const consumerMilliseconds = Number(process.hrtime.bigint() - consumerStarted) / 1e6;
    if (result.status !== 0) {
      const failure = [
        `status=${result.status}; signal=${result.signal || '(none)'}`,
        result.error ? `spawnError=${result.error.code || '(unknown)'}: ${result.error.message}` : '',
        result.stderr,
        result.stdout
      ].filter(Boolean).join('\n');
      throw new Error(`Packed GUI consumer failed:\n${failure}`);
    }
    const lines = result.stdout.trim().split(/\r?\n/);
    results.push({
      ...JSON.parse(lines[lines.length - 1]),
      installMilliseconds,
      consumerMilliseconds
    });
  }
  const evidence = { tarball, sha256: crypto.createHash('sha256').update(fs.readFileSync(tarball)).digest('hex'), workspace, results };
  fs.writeFileSync(path.join(workspace, 'verification.json'), JSON.stringify(evidence, null, 2));
  console.log(JSON.stringify({
    status: 'passed',
    workspace,
    runtimes: results.map(result => ({
      node: result.node,
      checks: result.checks.length,
      installMilliseconds: Math.round(result.installMilliseconds),
      consumerMilliseconds: Math.round(result.consumerMilliseconds),
      commandExecution: result.commandExecution
    }))
  }));
}

async function main() {
  const offline = process.argv.includes('--offline');
  const args = process.argv.slice(2).filter(argument => argument !== '--offline');
  if (args[0] === '--minimum-runtime') return verifyMinimumRuntimeTarball();
  if (args[0] === '--minimum-runtime-consumer') {
    if (args.length !== 3) throw new Error('Minimum-runtime consumer mode requires a consumer and package path.');
    return verifyMinimumRuntimeConsumer(path.resolve(args[1]), path.resolve(args[2]));
  }
  if (args[0] === '--consumer') return verify(path.resolve(args[1]), path.resolve(args[2]));
  if (args[0]) return verifyTarball(args[0], args[1], offline);

  const packWorkspace = fs.mkdtempSync(path.join(os.tmpdir(), 'augx GUI tarball '));
  try {
    const npm = resolveNpmCli();
    const packed = cp.spawnSync(process.execPath, [npm, 'pack', '--json', '--ignore-scripts', '--pack-destination', packWorkspace], {
      cwd: sourceRoot, env, encoding: 'utf8', shell: false, windowsHide: true, timeout: 180000
    });
    assert.strictEqual(packed.status, 0, `${packed.stdout}\n${packed.stderr}`);
    const metadata = JSON.parse(packed.stdout)[0];
    assert(metadata && typeof metadata.filename === 'string', 'npm pack did not return a tarball filename');
    return await verifyTarball(path.join(packWorkspace, metadata.filename), args[1], offline);
  } finally {
    fs.rmSync(packWorkspace, { recursive: true, force: true });
  }
}
main().catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});

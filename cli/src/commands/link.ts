import chalk from 'chalk';
import semver from 'semver';
import { randomBytes } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import { findModule } from '../utils/module-system';
import {
  resolveExtensionsProjectRoot,
  withExtensionsConfigTransactionAsync,
  type ExtensionsConfigTransaction
} from '../utils/extensions-config';
import { resolveSingleModule } from '../lib/module-resolver';
import {
  mirrorModule,
} from '../lib/mirror-runner';
import {
  persistMirrorEntriesIfCurrent,
  readMirrorManifest,
  recordedEntriesByTarget,
  restoreMirrorEntriesIfCurrent,
} from '../lib/mirror-coordination';
import {
  DEFAULT_EXPORT_IGNORE,
  MIRROR_TOOLS,
  isMirrorTool,
} from '../types/coordination-export';
import type {
  ExportBlock,
  MirrorTool,
} from '../types/coordination-export';

interface LinkOptions {
  version?: string;
  mirror?: string;
  force?: boolean;
  verbose?: boolean;
}

/**
 * Resolve the set of tools to mirror for this `augx link` invocation.
 *
 * Precedence (per openspec/specs/cross-platform/mirror-hook.md):
 *   1. Explicit `--mirror` value (comma-separated, validated against the
 *      closed enum). An invalid token surfaces as a usage error.
 *   2. `.augment/coordination.json.export.mirror === true` plus
 *      `.export.targets[]` for the actual tool list.
 *   3. No mirroring.
 */
function resolveMirrorTools(
  flagValue: string | undefined,
  exportBlock: ExportBlock | undefined
): MirrorTool[] | { error: string } {
  if (flagValue !== undefined) {
    const tokens = flagValue
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);
    if (tokens.length === 0) {
      return { error: 'Empty --mirror value.' };
    }
    if (tokens.length === 1 && tokens[0] === 'all') {
      return [...MIRROR_TOOLS];
    }
    const out: MirrorTool[] = [];
    for (const token of tokens) {
      if (!isMirrorTool(token)) {
        return {
          error: `Unknown --mirror value: ${token}. Valid: ${MIRROR_TOOLS.join(', ')}, all.`,
        };
      }
      if (!out.includes(token)) {
        out.push(token);
      }
    }
    return out;
  }
  if (exportBlock?.mirror === true) {
    const fromTargets = (exportBlock.targets ?? []).filter(isMirrorTool);
    return fromTargets.length > 0 ? [...fromTargets] : [];
  }
  return [];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Validate known coordination-manifest settings before link writes any state. */
function validatedExportBlock(manifest: unknown): ExportBlock | undefined {
  if (!isRecord(manifest)) {
    throw new Error('Invalid coordination manifest: expected an object in .augment/coordination.json');
  }

  const value = manifest.export;
  if (value === undefined) {
    return undefined;
  }
  if (!isRecord(value)) {
    throw new Error('Invalid export settings: export must be an object in .augment/coordination.json');
  }

  if (value.targets !== undefined) {
    if (!Array.isArray(value.targets)) {
      throw new Error('Invalid export settings: export.targets must be an array');
    }
    for (const target of value.targets) {
      if (!isMirrorTool(target)) {
        throw new Error(
          `Invalid export settings: unknown export target: ${String(target)}. Valid: ${MIRROR_TOOLS.join(', ')}`
        );
      }
    }
  }

  if (
    value.ignore !== undefined &&
    (!Array.isArray(value.ignore) || value.ignore.some((pattern) => typeof pattern !== 'string'))
  ) {
    throw new Error('Invalid export settings: export.ignore must be an array of strings');
  }
  if (value.mirror !== undefined && typeof value.mirror !== 'boolean') {
    throw new Error('Invalid export settings: export.mirror must be a boolean');
  }

  return value as ExportBlock;
}

function writeLinkedModulesConfig(
  transaction: ExtensionsConfigTransaction,
  config: any,
  moduleFullName: string,
  action: 'link' | 'update'
): void {
  try {
    transaction.commit(config);
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);
    throw new Error(`Unable to ${action} module ${moduleFullName}: ${details}`);
  }
}

function restoreLinkedModulesConfigIfExpected(
  transaction: ExtensionsConfigTransaction,
  expectedText: string,
  previousText: string
): boolean {
  return transaction.restoreIfCurrent(expectedText, previousText);
}

export async function linkCommand(moduleName: string, options: LinkOptions): Promise<void> {
  try {
    await linkModule(moduleName, options);
  } catch (error) {
    console.error(chalk.red('Error linking module:'), error instanceof Error ? error.message : error);
    process.exit((error as { exitCode?: number }).exitCode || 1);
  }
}

/** Shared lifecycle service. Errors return to interactive callers without exiting them. */
export async function linkModule(
  moduleName: string, options: LinkOptions = {}, projectRoot = resolveExtensionsProjectRoot()
): Promise<void> {
  await withExtensionsConfigTransactionAsync(projectRoot, async (transaction) => {
    await linkModuleInTransaction(moduleName, options, projectRoot, transaction);
  });
}

async function linkModuleInTransaction(
  moduleName: string,
  options: LinkOptions,
  projectRoot: string,
  transaction: ExtensionsConfigTransaction
): Promise<void> {
    console.log(chalk.blue(`Linking module: ${moduleName}`));

    const configPath = transaction.configPath;

    if (!transaction.loaded.exists) {
      throw new Error('Augment Extensions not initialized. Run: augx init');
    }

    const loadedConfig = transaction.loaded;
    if (!loadedConfig.valid) {
      throw new Error(`Invalid extensions config: ${loadedConfig.error || 'unknown error'}`);
    }
    const config = loadedConfig.config;
    const modules = config.modules;
    const previousConfigText = transaction.initialContents;
    if (previousConfigText === undefined) {
      throw new Error(`Unable to safely read ${configPath}. Check the file and retry.`);
    }

    const module = findModule(moduleName);

    if (!module) {
      throw new Error(`Module not found: ${moduleName}`);
    }

    const resolvedSourceVersion = semver.valid(module.metadata.version);
    if (resolvedSourceVersion === null) {
      throw new Error(`Invalid local module version for ${module.fullName}; correct the bundled module metadata before linking.`);
    }

    const requestedVersion = options.version === undefined
      ? resolvedSourceVersion
      : semver.valid(options.version);
    if (requestedVersion === null) {
      throw new Error('Invalid --version value. Use an exact semantic version matching the locally bundled source or omit --version.');
    }
    if (requestedVersion !== resolvedSourceVersion) {
      throw new Error(
        `Requested --version is unavailable for ${module.fullName}; local rules are v${resolvedSourceVersion}. ` +
          `Use that local version or omit --version. No other versions are fetched.`
      );
    }

    const hasVersionOverride = options.version !== undefined;
    const existingIndex = modules.findIndex((m: any) =>
      m.name === module.fullName || m.name === moduleName
    );

    const { manifest } = readMirrorManifest(projectRoot);
    const exportBlock = validatedExportBlock(manifest);
    const mirrorChoice = resolveMirrorTools(options.mirror, exportBlock);
    if (!Array.isArray(mirrorChoice)) {
      throw new Error(`Usage error: ${mirrorChoice.error}`);
    }

    let resolved: NonNullable<ReturnType<typeof resolveSingleModule>> | undefined;
    let materializedVersion = resolvedSourceVersion;
    if (mirrorChoice.length > 0) {
      const localResolvedModule = resolveSingleModule(module.fullName, DEFAULT_EXPORT_IGNORE);
      if (!localResolvedModule) {
        throw Object.assign(
          new Error(`Resolution error: could not load rules for ${module.fullName}`),
          { exitCode: 2 }
        );
      }

      const resolvedRulesVersion = semver.valid(localResolvedModule.version);
      if (resolvedRulesVersion === null || resolvedRulesVersion !== resolvedSourceVersion) {
        throw new Error(
          `Local version metadata is inconsistent for ${module.fullName}. ` +
            `Reconcile the bundled module manifest before linking.`
        );
      }
      resolved = localResolvedModule;
      materializedVersion = resolvedRulesVersion;
    }

    const recordedByTarget = mirrorChoice.length > 0
      ? recordedEntriesByTarget(manifest, module.fullName)
      : new Map();
    const previousMirrorEntries = manifest.mirrors?.[module.fullName] ?? [];
    let configAction: 'link' | 'update' | undefined;
    let configSuccessMessage: string | undefined;

    if (existingIndex < 0) {
      modules.push({
        name: module.fullName,
        version: materializedVersion,
        type: module.metadata.type,
        description: module.metadata.description,
      });
      configAction = 'link';
      configSuccessMessage = `✓ Linked ${module.fullName} (v${materializedVersion})`;
    } else if (hasVersionOverride) {
      const existingModule = modules[existingIndex];
      if (!existingModule || typeof existingModule !== 'object' || Array.isArray(existingModule)) {
        throw new Error(
          `Unable to update module ${module.fullName}: invalid linked module record in extensions.json`
        );
      }

      const currentVersion =
        typeof existingModule.version === 'string' ? existingModule.version : undefined;
      modules[existingIndex] = {
        ...existingModule,
        version: materializedVersion,
      };
      if (currentVersion && currentVersion !== materializedVersion) {
        configSuccessMessage = `✓ Updated ${module.fullName} (v${currentVersion} → v${materializedVersion})`;
      } else {
        configSuccessMessage = `✓ Updated ${module.fullName} (v${materializedVersion})`;
      }
      configAction = 'update';
    } else {
      console.log(chalk.yellow(`Module already linked: ${module.fullName}`));
    }

    if (mirrorChoice.length === 0) {
      if (configAction) {
        writeLinkedModulesConfig(transaction, config, module.fullName, configAction);
        console.log(chalk.green(configSuccessMessage));
      }
      console.log(chalk.gray(`\nUse "augx show ${module.fullName}" to view module details`));
      return;
    }

    if (!resolved) {
      throw Object.assign(new Error(`Resolution error: could not load rules for ${module.fullName}`), { exitCode: 2 });
    }

    const pkgPath = path.join(__dirname, '..', '..', '..', 'package.json');
    const augxVersion = JSON.parse(
      fs.readFileSync(pkgPath, 'utf-8').replace(/^\uFEFF/, '')
    ).version as string;

    const result = mirrorModule(resolved, mirrorChoice, {
      projectRoot,
      augxVersion,
      ignorePatterns: DEFAULT_EXPORT_IGNORE,
      now: () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
      force: options.force,
      verbose: options.verbose,
      recordedByTarget,
      log: (msg) => console.log(chalk.gray(msg)),
      commit: (mirrorResult) => {
        const nextConfigText = JSON.stringify(config, null, 2);
        let configWriteAttempted = false;
        let manifestWriteAttempted = false;
        try {
          if (configAction) {
            configWriteAttempted = true;
            writeLinkedModulesConfig(transaction, config, module.fullName, configAction);
          }
          manifestWriteAttempted = true;
          persistMirrorEntriesIfCurrent(
            projectRoot,
            module.fullName,
            previousMirrorEntries,
            mirrorResult.entries
          );
        } catch (error) {
          const recovery: string[] = [];
          let currentMirrorEntries: unknown;
          if (manifestWriteAttempted) {
            try {
              const status = restoreMirrorEntriesIfCurrent(
                projectRoot,
                module.fullName,
                mirrorResult.entries,
                previousMirrorEntries
              );
              if (status === 'changed') {
                recovery.push(`Concurrent mirror metadata for ${module.fullName} was preserved.`);
              }
            } catch (rollbackError) {
              recovery.push(
                `.augment/coordination.json mirrors[${module.fullName}] could not be restored: ` +
                  (rollbackError instanceof Error ? rollbackError.message : String(rollbackError))
              );
            }
            try {
              currentMirrorEntries = readMirrorManifest(projectRoot).manifest.mirrors?.[module.fullName] ?? [];
            } catch (readError) {
              currentMirrorEntries = {
                unavailable: readError instanceof Error ? readError.message : String(readError),
              };
            }
          }
          if (configWriteAttempted) {
            try {
              if (!restoreLinkedModulesConfigIfExpected(transaction, nextConfigText, previousConfigText)) {
                recovery.push('A changed .augment/extensions.json was preserved.');
              }
            } catch (rollbackError) {
              recovery.push(
                `.augment/extensions.json could not be restored: ` +
                  (rollbackError instanceof Error ? rollbackError.message : String(rollbackError))
              );
            }
          }
          if (recovery.length > 0) {
            const details = error instanceof Error ? error.message : String(error);
            let recoveryPath: string;
            try {
              recoveryPath = persistLinkRecoveryRecord(projectRoot, module.fullName, {
                operationError: details,
                recoveryNotes: recovery,
                previousConfigBase64: Buffer.from(previousConfigText, 'utf-8').toString('base64'),
                attemptedConfigBase64: Buffer.from(nextConfigText, 'utf-8').toString('base64'),
                currentConfigBase64: fs.existsSync(configPath)
                  ? fs.readFileSync(configPath).toString('base64')
                  : undefined,
                previousMirrorEntries,
                attemptedMirrorEntries: mirrorResult.entries,
                currentMirrorEntries,
              });
            } catch (journalError) {
              const journalDetails = journalError instanceof Error ? journalError.message : String(journalError);
              throw new Error(
                `${details}. Metadata rollback needs review: ${recovery.join(' ')} Recovery record could not be saved: ${journalDetails}`
              );
            }
            throw new Error(
              `${details}. Metadata rollback needs review: ${recovery.join(' ')} ` +
                `A recovery record was saved at ${path.relative(projectRoot, recoveryPath).split(path.sep).join('/')}. Follow its recoveryInstructions before retrying.`
            );
          }
          throw error;
        }
      },
    });

    if (configAction) console.log(chalk.green(configSuccessMessage));

    console.log(
      chalk.green(
        `✓ Mirrored ${module.fullName} -> ${mirrorChoice.join(', ')} (${result.entries.length} entries)`
      )
    );
    console.log(chalk.gray(`\nUse "augx show ${module.fullName}" to view module details`));
}

function persistLinkRecoveryRecord(
  projectRoot: string,
  moduleId: string,
  data: Record<string, unknown>
): string {
  const augmentDir = path.join(projectRoot, '.augment');
  const recoveryDir = path.join(augmentDir, 'mirror-recovery');
  const augmentStat = fs.lstatSync(augmentDir);
  if (!augmentStat.isDirectory() || augmentStat.isSymbolicLink()) {
    throw new Error('Refusing to write mirror recovery data through a non-directory .augment path.');
  }
  if (fs.existsSync(recoveryDir)) {
    const recoveryStat = fs.lstatSync(recoveryDir);
    if (!recoveryStat.isDirectory() || recoveryStat.isSymbolicLink()) {
      throw new Error('Refusing to write mirror recovery data through a non-directory recovery path.');
    }
  } else {
    fs.mkdirSync(recoveryDir);
  }

  const safeModuleId = moduleId.replace(/[^a-zA-Z0-9._-]+/g, '-') || 'module';
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const recordPath = path.join(
    recoveryDir,
    `${safeModuleId}-${timestamp}-${randomBytes(5).toString('hex')}.json`
  );
  const stagePath = `${recordPath}.tmp`;
  const record = {
    schemaVersion: 1,
    moduleId,
    createdAt: new Date().toISOString(),
    ...data,
    recoveryInstructions: [
      'Inspect currentConfigBase64 and attemptedConfigBase64 before changing .augment/extensions.json.',
      'Restore previousConfigBase64 to .augment/extensions.json only if its current content is still the attempted content.',
      'Compare currentMirrorEntries with previousMirrorEntries and attemptedMirrorEntries before changing mirrors[<moduleId>].',
      'When restoring mirrors[<moduleId>], preserve all unrelated coordination manifest keys and module entries.',
      'Retry augx link only after the config, mirror targets, and recorded entries agree.',
    ],
  };
  try {
    fs.writeFileSync(stagePath, `${JSON.stringify(record, null, 2)}\n`, { encoding: 'utf-8', flag: 'wx' });
    fs.renameSync(stagePath, recordPath);
  } catch (error) {
    try {
      if (fs.existsSync(stagePath)) fs.unlinkSync(stagePath);
    } catch {
      // Preserve the recovery-write error.
    }
    throw error;
  }
  return recordPath;
}


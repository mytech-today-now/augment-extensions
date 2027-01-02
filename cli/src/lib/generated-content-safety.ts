import * as crypto from 'crypto';

const START_MARKER = '<!-- AUGX MANAGED BLOCK START -->';
const END_MARKER = '<!-- AUGX MANAGED BLOCK END -->';
const DIGEST_PLACEHOLDER = '<!-- augx-integrity-sha256: PENDING -->';

export interface ManagedBlockAssessment {
  status: 'equivalent' | 'regenerate' | 'drift';
  content: string;
  reason?: string;
  unforceable?: boolean;
}

export interface ManagedBlockInspection {
  status: 'absent' | 'valid' | 'drift' | 'malformed';
  start: number;
  end: number;
  body: string;
}

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

export function attachGeneratedContentDigest(content: string): string {
  if (content.split(DIGEST_PLACEHOLDER).length !== 2) {
    throw new Error('Generated export did not contain one integrity placeholder.');
  }
  return content.replace(DIGEST_PLACEHOLDER, `<!-- augx-integrity-sha256: ${sha256(content)} -->`);
}

export function hasValidGeneratedContentDigest(content: string): boolean {
  const matches = content.match(/<!-- augx-integrity-sha256: ([a-f0-9]{64}) -->/g) ?? [];
  if (matches.length !== 1) return false;
  const digest = matches[0].match(/[a-f0-9]{64}/)?.[0];
  if (!digest) return false;
  const canonical = content.replace(matches[0], DIGEST_PLACEHOLDER);
  return sha256(canonical) === digest;
}

function wrapManagedBlock(content: string): string {
  const body = content.endsWith('\n') ? content : `${content}\n`;
  return [
    START_MARKER,
    `<!-- augx-block-sha256: ${sha256(body)} -->`,
    body.replace(/\n$/, ''),
    END_MARKER,
  ].join('\n');
}

function findManagedBlock(existing: string):
  | { start: number; end: number; body: string; digestValid: boolean }
  | { malformed: true } {
  const firstStart = existing.indexOf(START_MARKER);
  const lastStart = existing.lastIndexOf(START_MARKER);
  const firstEnd = existing.indexOf(END_MARKER);
  const lastEnd = existing.lastIndexOf(END_MARKER);
  if (firstStart < 0 && firstEnd < 0) return { start: -1, end: -1, body: '', digestValid: true };
  if (firstStart < 0 || firstStart !== lastStart || firstEnd < 0 || firstEnd !== lastEnd || firstEnd < firstStart) {
    return { malformed: true };
  }

  let bodyStart = firstStart + START_MARKER.length;
  if (existing.slice(bodyStart, bodyStart + 2) === '\r\n') bodyStart += 2;
  else if (existing[bodyStart] === '\n') bodyStart += 1;
  const digestLineEnd = existing.indexOf('\n', bodyStart);
  if (digestLineEnd < 0 || digestLineEnd >= firstEnd) return { malformed: true };
  const digestLine = existing.slice(bodyStart, digestLineEnd).replace(/\r$/, '');
  const digest = digestLine.match(/^<!-- augx-block-sha256: ([a-f0-9]{64}) -->$/)?.[1];
  const bodyStartAfterDigest = digestLineEnd + 1;
  let bodyEnd = firstEnd;
  if (existing.slice(bodyEnd - 2, bodyEnd) === '\r\n') bodyEnd -= 2;
  else if (existing[bodyEnd - 1] === '\n') bodyEnd -= 1;
  const body = existing.slice(bodyStartAfterDigest, bodyEnd);
  return {
    start: firstStart,
    end: firstEnd + END_MARKER.length,
    body,
    digestValid: Boolean(digest && sha256(`${body}\n`) === digest),
  };
}

/** Inspect one managed block without changing it. */
export function inspectManagedBlock(existing: string): ManagedBlockInspection {
  const block = findManagedBlock(existing);
  if ('malformed' in block) {
    return { status: 'malformed', start: -1, end: -1, body: '' };
  }
  if (block.start < 0) {
    return { status: 'absent', start: -1, end: -1, body: '' };
  }
  return {
    status: block.digestValid ? 'valid' : 'drift',
    start: block.start,
    end: block.end,
    body: block.body,
  };
}

export function assessManagedBlock(
  existing: string | null,
  freshContent: string,
  force = false
): ManagedBlockAssessment {
  const freshBlock = wrapManagedBlock(freshContent);
  if (existing === null) {
    return { status: 'regenerate', content: `${freshBlock}\n` };
  }

  const current = findManagedBlock(existing);
  if ('malformed' in current) {
    return {
      status: 'drift',
      content: existing,
      reason: 'existing AGENTS.md has malformed or duplicate Augx ownership markers',
      unforceable: true,
    };
  }
  if (current.start < 0) {
    const separator = existing.length === 0 || /(?:\r\n|\n|\r)$/.test(existing) ? '' : '\n';
    return { status: 'regenerate', content: `${existing}${separator}${freshBlock}\n` };
  }
  if (!current.digestValid && !force) {
    return {
      status: 'drift',
      content: existing,
      reason: 'Augx managed block content was edited after export',
    };
  }

  const prefix = existing.slice(0, current.start);
  const suffix = existing.slice(current.end);
  const freshBody = freshContent.endsWith('\n') ? freshContent.slice(0, -1) : freshContent;
  if (current.digestValid && current.body === freshBody) {
    return { status: 'equivalent', content: existing };
  }
  return {
    status: 'regenerate',
    content: `${prefix}${freshBlock}${suffix}`,
  };
}

import * as fs from 'fs';
import * as path from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  discoverSkills,
  SKILL_CATEGORIES,
  validateSkillMetadata,
} from '../cli/src/utils/skill-system';

describe('repository skill discovery', () => {
  afterEach(() => vi.restoreAllMocks());

  it('lists every Markdown skill without frontmatter warnings', () => {
    const repoRoot = path.resolve(__dirname, '..');
    const expectedFiles = SKILL_CATEGORIES.flatMap((category) => {
      const categoryPath = path.join(repoRoot, 'skills', category);
      if (!fs.existsSync(categoryPath)) return [];
      return fs.readdirSync(categoryPath)
        .filter((file) => file.endsWith('.md') && file !== 'README.md');
    });
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const skills = discoverSkills(repoRoot);

    expect(warning).not.toHaveBeenCalled();
    expect(skills).toHaveLength(expectedFiles.length);
    expect(new Set(skills.map((skill) => skill.metadata.id)).size).toBe(skills.length);
    expect(skills.map((skill) => validateSkillMetadata(skill.metadata).valid)).toEqual(
      skills.map(() => true),
    );
  });
});

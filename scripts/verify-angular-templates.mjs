import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseTemplate } from '@angular/compiler';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examplesRoot = path.join(
  repositoryRoot,
  'augment-extensions',
  'coding-standards',
  'angular',
  'examples'
);

async function findHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return findHtmlFiles(entryPath);
    }

    return entry.isFile() && entry.name.endsWith('.html') ? [entryPath] : [];
  }));

  return paths.flat().sort();
}

const templatePaths = await findHtmlFiles(examplesRoot);
if (templatePaths.length === 0) {
  console.error(`No Angular example templates found under ${examplesRoot}`);
  process.exitCode = 1;
} else {
  const diagnostics = [];

  for (const templatePath of templatePaths) {
    const source = await readFile(templatePath, 'utf8');
    const relativePath = path.relative(repositoryRoot, templatePath).replaceAll(path.sep, '/');
    const parsed = parseTemplate(source, relativePath);

    if (!parsed) {
      diagnostics.push(`${relativePath}: Angular compiler returned no parse result`);
      continue;
    }

    for (const error of parsed.errors ?? []) {
      diagnostics.push(`${relativePath}: ${error.toString()}`);
    }
  }

  if (diagnostics.length > 0) {
    console.error('Angular example template validation failed:');
    for (const diagnostic of diagnostics) {
      console.error(`- ${diagnostic}`);
    }
    process.exitCode = 1;
  } else {
    console.log(`Angular compiler parsed ${templatePaths.length} example template(s).`);
  }
}

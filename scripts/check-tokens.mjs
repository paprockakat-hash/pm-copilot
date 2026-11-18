// Fails if any colour value is hard-coded outside src/styles/tokens.css.
// Colours must come from semantic tokens: var(--color-…), var(--scrim), var(--shadow-…).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../src/', import.meta.url).pathname;
const ALLOWED = new Set(['styles/tokens.css']);
// src/data and tests hold copy, not styles; ticket numbers like "#482" would look like hex colours.
const SKIP_DIRS = ['data/'];
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|lab|lch)\(/g;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const problems = [];
for (const file of walk(ROOT)) {
  const rel = relative(ROOT, file);
  if (ALLOWED.has(rel) || SKIP_DIRS.some((d) => rel.startsWith(d)) || /\.test\.tsx?$/.test(rel) || !/\.(css|tsx?)$/.test(file)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const match of line.matchAll(COLOUR)) {
      problems.push(`src/${rel}:${i + 1}  ${match[0]}  →  use a token from src/styles/tokens.css`);
    }
  });
}

if (problems.length) {
  console.error(`Hard-coded colours found (${problems.length}):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('Token check passed: no hard-coded colours outside tokens.css.');

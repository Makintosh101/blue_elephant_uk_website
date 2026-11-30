#!/usr/bin/env node
/* Brand check. Fails the build when a value or shared phrase is typed into the code instead of coming from the brand files.

   Checks every file under src/ (except generated files):
     1. No colour written by hand (hex, rgb, hsl). Colours come from brand/tokens.json.
     2. No font family written by hand. Fonts come from brand/tokens.json and src/app/fonts.ts.
     3. No shared wording typed into a component. Wording comes from brand/copy.json.

   Run:  npm run check:brand */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const SKIP = [join(SRC, 'styles', 'generated'), join(SRC, 'app', 'fonts.ts')];
const copy = JSON.parse(readFileSync(join(ROOT, 'brand/copy.json'), 'utf8'));

// Shared phrases worth protecting: slogans, button labels, promises and legal lines.
const phrases = [copy.brand.slogan, copy.brand['secondary-slogan'], ...copy.brand['secondary-slogan-parts'], ...copy.promises,
  ...Object.entries(copy.actions).filter(([k]) => !k.startsWith('$')).map(([, v]) => v),
  ...Object.entries(copy.legal).filter(([k]) => !k.startsWith('$')).map(([, v]) => v)]
  .filter((p) => typeof p === 'string' && p.length >= 9);

const rules = [
  { name: 'colour written by hand', test: /#[0-9a-fA-F]{3,8}\b(?![\w-])|\b(?:rgb|rgba|hsl|hsla)\(/, files: /\.(css|tsx?)$/ },
  { name: 'font family written by hand', test: /IBM Plex|Space Grotesk|Arial|Helvetica|Courier/, files: /\.(css|tsx?)$/ },
];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (SKIP.some((s) => full === s || full.startsWith(s + '/'))) continue;
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (/\.(css|ts|tsx)$/.test(name)) yield full;
  }
}

const problems = [];
for (const file of walk(SRC)) {
  const rel = relative(ROOT, file);
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const code = line.replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, ''); // ignore comments
    for (const rule of rules) if (rule.files.test(file) && rule.test.test(code)) problems.push(`${rel}:${i + 1}  ${rule.name}:  ${line.trim().slice(0, 100)}`);
    if (/\.tsx?$/.test(file)) for (const p of phrases) if (code.includes(p)) problems.push(`${rel}:${i + 1}  shared wording typed in code ("${p}"); read it from brand/copy.json`);
  });
}

if (problems.length) {
  console.error(`Brand check failed: ${problems.length} problem${problems.length === 1 ? '' : 's'}\n\n` + problems.join('\n') + '\n\nFix: add or use a value in brand/tokens.json or brand/copy.json, then run npm run tokens.');
  process.exit(1);
}
console.log('Brand check passed: no hand-written colours, fonts or shared wording in src/.');

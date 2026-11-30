#!/usr/bin/env node
/* Blue Elephant token build.

   Reads   brand/tokens.json and brand/copy.json   (the only brand files you edit)
   Writes  src/styles/generated/tokens.css         CSS variables used by every page
           brand/generated/tokens.resolved.json    flat, fully resolved values for slides, documents, email and AI tools

   Run:  npm run tokens   (also runs automatically before `npm run dev` and `npm run build`) */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(ROOT, 'brand/tokens.json'), 'utf8'));
JSON.parse(readFileSync(join(ROOT, 'brand/copy.json'), 'utf8')); // fails loudly if the wording file is not valid JSON
const REF = /^\{([^}]+)\}$/;
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Every token (an object holding $value), with its path. */
function* leaves(node, path = []) {
  for (const [key, val] of Object.entries(node)) {
    if (key.startsWith('$') || !isObject(val)) continue;
    if ('$value' in val) yield [[...path, key], val];
    else yield* leaves(val, [...path, key]);
  }
}
const all = [...leaves(tokens)];
const index = new Map(all.map(([p, t]) => [p.join('.'), t]));

/** Follow {a.b.c} references to a final value. */
function resolve(value, seen = []) {
  if (isObject(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, seen)]));
  const m = typeof value === 'string' ? value.match(REF) : null;
  if (!m) return value;
  if (!index.has(m[1])) throw new Error(`Unknown token reference: ${value}`);
  if (seen.includes(m[1])) throw new Error(`Circular token reference: ${[...seen, m[1]].join(' -> ')}`);
  return resolve(index.get(m[1]).$value, [...seen, m[1]]);
}
const cssName = (path) => '--be-' + path.join('-');
const cssValue = (value) => {
  const m = typeof value === 'string' ? value.match(REF) : null;
  return m ? `var(${cssName(m[1].split('.'))})` : String(value);
};

// ---- tokens.css
const lines = ['/* GENERATED from brand/tokens.json by brand/build.mjs. Do not edit. */', ':root {'];
let group = null;
for (const [path, tok] of all) {
  if (path[0] !== group) { group = path[0]; lines.push(`\n  /* ${group} */`); }
  const val = tok.$value;
  if (isObject(val)) {
    for (const [part, v] of Object.entries(val)) if (part !== 'pt') lines.push(`  ${cssName(path)}-${part}: ${cssValue(v)};`);
  } else lines.push(`  ${cssName(path)}: ${cssValue(val)};`);
}
lines.push('}\n');
mkdirSync(join(ROOT, 'src/styles/generated'), { recursive: true });
writeFileSync(join(ROOT, 'src/styles/generated/tokens.css'), lines.join('\n'));

// ---- tokens.resolved.json
const resolved = { $meta: { ...tokens.$meta, generated: true } };
for (const [path, tok] of all) {
  const entry = { value: resolve(tok.$value) };
  if ('$description' in tok) entry.description = tok.$description;
  resolved[path.join('.')] = entry;
}
mkdirSync(join(ROOT, 'brand/generated'), { recursive: true });
writeFileSync(join(ROOT, 'brand/generated/tokens.resolved.json'), JSON.stringify(resolved, null, 2) + '\n');

console.log(`Built ${index.size} tokens (brand pack v${tokens.$meta.version}) -> src/styles/generated/tokens.css, brand/generated/tokens.resolved.json`);

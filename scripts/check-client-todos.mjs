#!/usr/bin/env node
// Fails the production build if any TODO_CLIENT placeholder remains in shipped source (CLAUDE.md).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const roots = ['src'].map((r) => join(root, r));
const skip = new Set(['node_modules', '.next', 'dist']);
const hits = [];

function walk(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const name of entries) {
    if (skip.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|json|mdx?|css)$/.test(name) && !/\.stories\.tsx$/.test(name)) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (line.includes('TODO_CLIENT')) hits.push(`${p}:${i + 1}: ${line.trim()}`);
      });
    }
  }
}
roots.forEach(walk);
if (hits.length) {
  console.error(`✖ ${hits.length} TODO_CLIENT placeholder(s) must be filled before production:\n` + hits.join('\n'));
  process.exit(1);
}
console.log('✔ No TODO_CLIENT placeholders.');

// Calculator rule sets must be human-verified (lastVerified set) before production.
const rulesDir = join(root, 'src/calc/rules');
const unverified = [];
try {
  for (const f of readdirSync(rulesDir)) {
    if (/lastVerified:\s*null/.test(readFileSync(join(rulesDir, f), 'utf8'))) unverified.push(f);
  }
} catch { /* no rules dir */ }
if (unverified.length) {
  console.error(`✖ Unverified calculator rule sets (set lastVerified after checking the official source):\n  ${unverified.join('\n  ')}`);
  process.exit(1);
}

#!/usr/bin/env node
// Crawls a running site and fails on broken internal links or href="#" (CLAUDE.md rule 6).
// Usage: node scripts/check-links.mjs [baseUrl]
const base = new URL(process.argv[2] ?? 'http://localhost:3000');
const seen = new Set();
const queue = ['/'];
const failures = [];

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(new URL(path, base), { redirect: 'follow' });
  if (!res.ok) { failures.push(`${res.status} ${path}`); continue; }
  if (!res.headers.get('content-type')?.includes('text/html')) continue;
  const html = await res.text();
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    if (href === '#' || href === '') { failures.push(`empty/# href on ${path}`); continue; }
    if (href.startsWith('#') || /^(mailto|tel|https?):/.test(href) && !href.startsWith(base.origin)) continue;
    const url = new URL(href, new URL(path, base));
    if (url.origin === base.origin) queue.push(url.pathname);
  }
}
if (failures.length) { console.error('✖ Link check failed:\n' + failures.join('\n')); process.exit(1); }
console.log(`✔ ${seen.size} page(s) checked, no broken internal links.`);

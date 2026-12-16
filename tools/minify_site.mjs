#!/usr/bin/env node
// Minify the HTML of a BUILT copy of the site, in place, for the .org deploy.
//
//   node tools/minify_site.mjs <built-site-dir>
//
// Never point this at the repository itself. index.html and every section
// page carry their documentation as comments, and the publishing tools edit
// those files by matching exact lines (the Pulse list, the landing lists), so
// the repo keeps the readable source and only the copy GitHub Pages serves is
// minified (.github/workflows/pages.yml). The .ir mirror is NOT minified: the
// minimal-publish path (plus-api/src/services/quick-publish.ts) reads
// index.html and the section lists out of the Arvan bucket, edits them by the
// same line patterns and writes them back, so a minified bucket would break it.
//
// What it does: drops comments, collapses whitespace conservatively (a run of
// whitespace becomes one space, never nothing, so inline spacing renders the
// same), and minifies inline CSS and JS. JSON-LD and other data scripts are
// left as they are. A file whose output fails a structural check (the same
// element tree as the input, parsed the way a browser parses it) is kept unminified and
// reported, so a minifier bug costs bytes, never a broken page.
//
// PageSpeed mobile, 2026-12-16: the homepage was 131 KB gzipped, about half of
// it comments and indentation.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { minify } from 'html-minifier-terser';
import { parse } from 'parse5';

const OPTIONS = {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  minifyCSS: true,
  minifyJS: true,
  caseSensitive: true,
  keepClosingSlash: true,
  decodeEntities: false,
  removeAttributeQuotes: false,
  removeRedundantAttributes: false,
  removeScriptTypeAttributes: false,
  removeStyleLinkTypeAttributes: false,
  sortAttributes: false,
  sortClassName: false,
};

// Not pages a reader opens: the minimal-publish template is read by the API
// from the bucket, and is kept byte-identical everywhere.
const SKIP = new Set(['quick-publish/template.html']);

// The structural check parses input and output with a spec HTML parser and
// compares what a browser would build: every element in order (tag + id), and
// the text of every <script>/<style> is non-empty in both or neither. A
// difference keeps the original file.
function skeleton(html) {
  const out = [];
  const walk = (node) => {
    if (node.tagName) {
      const id = (node.attrs || []).find((a) => a.name === 'id');
      out.push(node.tagName + (id ? '#' + id.value : ''));
      if (node.tagName === 'script' || node.tagName === 'style') {
        // A block holding only a comment (index.html keeps one as a note) comes
        // out empty, which is no change for the browser: compare without them.
        const text = (node.childNodes || []).map((c) => c.value || '').join('')
          .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').trim();
        out.push(text ? '+' : '-');
      }
    }
    const kids = node.tagName === 'template' && node.content ? node.content.childNodes : node.childNodes;
    (kids || []).forEach(walk);
  };
  walk(parse(html));
  return out.join(' ');
}

async function* htmlFiles(dir, root) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue;
      yield* htmlFiles(full, root);
    } else if (entry.name.endsWith('.html')) {
      yield full;
    }
  }
}

async function main() {
  const root = process.argv[2];
  if (!root) {
    console.error('usage: node tools/minify_site.mjs <built-site-dir>');
    process.exit(2);
  }
  const abs = path.resolve(root);
  // Refuse the working tree: the guard is the presence of .git.
  try {
    await readdir(path.join(abs, '.git'));
    console.error(`refusing to minify ${abs}: it is a git checkout, not a built site`);
    process.exit(2);
  } catch { /* no .git: a built copy */ }

  let files = 0, before = 0, after = 0;
  const kept = [];
  for await (const file of htmlFiles(abs, abs)) {
    const rel = path.relative(abs, file).split(path.sep).join('/');
    if (SKIP.has(rel)) continue;
    const src = await readFile(file, 'utf8');
    let out;
    try {
      out = await minify(src, OPTIONS);
    } catch (err) {
      kept.push(`${rel}: ${String(err && err.message || err).split('\n')[0]}`);
      continue;
    }
    if (out.length > src.length || skeleton(out) !== skeleton(src)) {
      kept.push(`${rel}: element tree changed, kept as is`);
      continue;
    }
    await writeFile(file, out);
    files += 1;
    before += Buffer.byteLength(src);
    after += Buffer.byteLength(out);
  }
  console.log(`minified ${files} page(s): ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
  if (kept.length) {
    console.log(`kept unminified (${kept.length}):`);
    kept.forEach((line) => console.log('  ' + line));
  }
}

main().catch((err) => { console.error(err); process.exit(1); });

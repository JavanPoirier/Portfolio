// Renders the app into dist/index.html so the page has its content before any script runs.
import { readFile, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const page = new URL('dist/index.html', root);
const { render } = await import(new URL('build-ssr/entry-server.js', root).href);

const { html, hydration } = render();
let out = await readFile(page, 'utf8');
for (const [slot, value] of [['<!--app-->', html], ['<!--hydration-->', hydration]]) {
  if (!out.includes(slot)) throw new Error(`${slot} is missing from dist/index.html`);
  out = out.replace(slot, () => value);
}
await writeFile(page, out);
await rm(new URL('build-ssr/', root), { recursive: true });
console.log(`prerendered dist/index.html (${(out.length / 1024).toFixed(1)} kB)`);

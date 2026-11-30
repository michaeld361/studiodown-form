import { mkdirSync, copyFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = join(__dirname, '..', 'dist');
const src = join(dist, 'index.html');

// Case-study questionnaires only. Vendored product sites such as yellow-tail
// already have their own index.html and must not be overwritten.
const routes = ['darlings', 'bouteille', 'yellowtail', 'folio'];

for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(src, join(dir, 'index.html'));
  console.log(`  ✓ /${route}/index.html`);
}

// Render skips rewrite rules when a file exists. yellow-tail.html is that
// file for /yellow-tail, so the SPA catch-all does not swallow the no-slash URL.
const filmIndex = join(dist, 'yellow-tail', 'index.html');
if (existsSync(filmIndex)) {
  copyFileSync(filmIndex, join(dist, 'yellow-tail.html'));
  console.log('  ✓ /yellow-tail.html');
}

console.log(`\nCopied index.html to ${routes.length} route directories.\n`);

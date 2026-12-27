// Builds the site, then writes the finished text into the page itself, so that
// search engines and slow phones see everything before any script has run.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { libraries } from '../src/data/content.js';

const single = process.argv.includes('--single'), mode = single ? 'single' : 'production';
const root = fileURLToPath(new URL('..', import.meta.url)), temp = `${root}node_modules/.prerender`;
const pages = single ? { '': 'single/index.html' } : { '': 'dist/index.html', ...Object.fromEntries(Object.keys(libraries).map((name) => [name, `dist/${name}/index.html`])) };

await build({ root, mode });
await build({ root, mode, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: temp, emptyOutDir: true, copyPublicDir: false } });

const { render } = await import(pathToFileURL(`${temp}/entry-server.js`).href);
for (const [name, file] of Object.entries(pages)) {
  const page = await readFile(root + file, 'utf8'), html = render(name);
  if (!page.includes('<!--app-->')) throw new Error(`${file} has lost its <!--app--> marker`);
  await writeFile(root + file, page.replace('<!--app-->', () => html));
  console.log(`Ready: ${file}`);
}
await rm(temp, { recursive: true, force: true });

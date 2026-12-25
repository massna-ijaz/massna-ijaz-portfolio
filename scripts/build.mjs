// Builds the site, then writes the finished text into the page itself, so that
// search engines and slow phones see everything before any script has run.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const single = process.argv.includes('--single'), mode = single ? 'single' : 'production';
const root = fileURLToPath(new URL('..', import.meta.url)), temp = `${root}node_modules/.prerender`, file = `${single ? 'single' : 'dist'}/index.html`;

await build({ root, mode });
await build({ root, mode, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: temp, emptyOutDir: true, copyPublicDir: false } });

const { render } = await import(pathToFileURL(`${temp}/entry-server.js`).href);
const page = await readFile(root + file, 'utf8'), html = render();
if (!page.includes('<!--app-->')) throw new Error('index.html has lost its <!--app--> marker');
await writeFile(root + file, page.replace('<!--app-->', () => html));
await rm(temp, { recursive: true, force: true });
console.log(`Ready: ${file}`);

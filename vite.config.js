import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import seo from './scripts/seo.mjs';
import { libraries } from './src/data/content.js';

// "npm run build" makes the site for a host such as Vercel, in the folder dist.
// "npm run build:single" puts the home page into one HTML file that opens with a double-click.
export default defineConfig(({ mode, isSsrBuild }) => {
  const single = mode === 'single';
  return {
    base: single ? './' : '/',
    publicDir: single ? false : 'public',
    plugins: [react(), !isSsrBuild && seo({ single }), !isSsrBuild && single && viteSingleFile()],
    build: {
      outDir: single ? 'single' : 'dist', assetsInlineLimit: single ? 1e8 : 4096, chunkSizeWarningLimit: 1200,
      ...(!single && !isSsrBuild && { rolldownOptions: { input: ['index.html', ...Object.keys(libraries).map((name) => `${name}/index.html`), 'ferry/extension/index.html', 'ferry/privacy/index.html'] } }),
    },
  };
});

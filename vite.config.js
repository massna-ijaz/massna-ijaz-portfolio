import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seo from './scripts/seo.mjs';

export default defineConfig(({ isSsrBuild }) => ({ plugins: [react(), !isSsrBuild && seo()] }));

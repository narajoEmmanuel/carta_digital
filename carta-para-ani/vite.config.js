import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), {
    name: 'ani-release',
    apply: 'build',
    transformIndexHtml() {
      return [{tag:'meta',attrs:{name:'ani-build',content:process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString(36)},injectTo:'head'}]
    }
  }],
  base: './'
});

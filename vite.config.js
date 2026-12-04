import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Multi-page site: home, project case studies, and the open-source log.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        project: resolve(import.meta.dirname, 'project/index.html'),
        oss: resolve(import.meta.dirname, 'oss/index.html'),
        skills: resolve(import.meta.dirname, 'skills/index.html'),
      },
    },
  },
});

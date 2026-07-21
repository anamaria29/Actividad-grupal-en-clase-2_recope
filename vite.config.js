import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/recope': {
        target: 'https://api.recope.go.cr',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/recope/, ''),
      },
    },
  },
});

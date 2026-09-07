import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      proxy: {
        '/api': 'http://localhost:4000',
      },
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when requested by the environment.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

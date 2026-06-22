import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config: React plugin + a dev proxy so /api calls hit the Express server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});

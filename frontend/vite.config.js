import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite project configuration.
// The React plugin enables the modern JSX transform, Fast Refresh, and React-aware builds.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Lets the browser call /api/v1/... on the Vite origin while Vite forwards to Spring.
      // This avoids CORS issues during local development.
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
});

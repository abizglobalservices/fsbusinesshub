import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => relative asset paths, so dist works under the
// GitHub Pages subpath https://abizglobalservices.github.io/fsbusinesshub/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 2048 },
});

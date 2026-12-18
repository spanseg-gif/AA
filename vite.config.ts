import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages project-site path for https://spanseg-gif.github.io/AA/
  base: '/AA/',
  plugins: [react()],
});

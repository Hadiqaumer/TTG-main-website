import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import prerender from 'vite-plugin-prerender';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    prerender({
      staticDir: path.join(__dirname, 'dist'),
      // Sirf homepage ko prerender karein kyunki yeh SPA hai
      routes: ['/'],
      renderer: new prerender.PuppeteerRenderer({
        headless: true,
        renderAfterTime: 3000,
      }),
    }),
  ],
});
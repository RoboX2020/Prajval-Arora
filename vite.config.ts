import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig(() => {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // PostCSS lives here, not in a postcss.config file, so the separate /playbook build keeps its own Tailwind 4 setup.
      css: {
        postcss: {
          plugins: [
            tailwindcss({
              content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}', './services/**/*.{ts,tsx}', './api/**/*.ts'],
              theme: { extend: {} },
              plugins: [],
            }),
            autoprefixer(),
          ],
        },
      },
      build: {
        rollupOptions: {
          output: {
            manualChunks: {
              react: ['react', 'react-dom', 'react-router-dom'],
            },
          },
        },
      },
      // No API key is ever baked into the browser bundle. The /v1 radio falls back to fixed lines;
      // anything that needs Gemini must call a server route (see api/aurelium.ts).
      define: {
        'process.env.API_KEY': JSON.stringify(''),
        'process.env.GEMINI_API_KEY': JSON.stringify('')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});

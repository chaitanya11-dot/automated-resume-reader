import path from 'path';
<<<<<<< HEAD
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No API keys required. The frontend talks to the local backend
// (see /backend) over /api, which Vite proxies during development.
export default defineConfig(() => {
=======
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
<<<<<<< HEAD
        proxy: {
          '/api': {
            target: 'http://localhost:5000',
            changeOrigin: true,
          },
        },
      },
      plugins: [react()],
=======
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});

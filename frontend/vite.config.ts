import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

const workspaceRoot = fileURLToPath(new URL('../', import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, workspaceRoot, ['FRONTEND_PORT', 'BACKEND_PORT']);

  return {
    plugins: [react()],
    server: {
      host: '127.0.0.1',
      port: Number(env.FRONTEND_PORT ?? 5173),
      strictPort: true,
      proxy: {
        '/api': `http://127.0.0.1:${env.BACKEND_PORT ?? 3000}`,
      },
    },
    test: {
      passWithNoTests: true,
    },
  };
});

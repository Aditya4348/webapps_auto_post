import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import path, { dirname } from 'path'
import { fileURLToPath } from 'url'

// bikin __dirname manual (karena di ESM tidak ada)
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)


export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.tsx',
            refresh: true,
        }),
        react(),
    ],
    resolve: {
    alias: {
      '@': path.resolve(__dirname, 'resources/js'),
    },
  },
});

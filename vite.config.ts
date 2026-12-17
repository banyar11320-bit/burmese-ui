import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      include: ['src'],
      exclude: [
        'src/**/*.test.ts',
        'src/**/*.test.tsx',
        'src/**/*.stories.tsx',
        'src/docs',
        'src/test',
      ],
    }),
  ],
  build: {
    lib: {
      entry: fileURLToPath(new URL('src/index.ts', import.meta.url)),
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
      cssFileName: 'burmese-ui',
    },
    rollupOptions: {
      external: [
        /^react(\/|$)/,
        /^react-dom(\/|$)/,
        /^@radix-ui\//,
        /^react-day-picker(\/|$)/,
      ],
      output: {
        banner: '"use client";\n',
      },
    },
  },
});

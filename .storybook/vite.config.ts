import { defineConfig } from 'vite';

// Storybook loads this file through `framework.options.builder.viteConfigPath`.
// The project's own vite.config.ts is library-mode config (externalized
// dependencies, "use client" banner, vite-plugin-dts). None of that should run
// while building the docs site, so Storybook gets this empty config instead and
// the plugins it needs are added in .storybook/main.ts.
export default defineConfig({});

import tailwindcss from '@tailwindcss/vite';
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/docs/**/*.mdx', '../src/components/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes'],
  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: {
        // Skip the library's vite.config.ts; see .storybook/vite.config.ts.
        viteConfigPath: './.storybook/vite.config.ts',
      },
    },
  },
  core: {
    disableTelemetry: true,
  },
  async viteFinal(viteConfig) {
    // GitHub Pages serves this repository at
    // https://<user>.github.io/burmese-ui/, so every asset URL is based there.
    viteConfig.base = '/burmese-ui/';
    viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()];
    return viteConfig;
  },
};

export default config;

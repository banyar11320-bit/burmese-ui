import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    options: {
      storySort: {
        order: ['Components', ['Button', 'Input', 'Card', 'Modal', 'Select', 'Toast', 'Tabs', 'DatePicker']],
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="min-h-32 bg-slate-50 p-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Story />
      </div>
    ),
    withThemeByClassName({
      themes: { light: '', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
};

export default preview;

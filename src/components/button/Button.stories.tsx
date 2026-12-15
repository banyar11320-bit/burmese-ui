import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'ကျေးဇူးတင်ပါတယ်' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  args: {
    children:
      'မြန်မာစာသည်ကွက်လပ်မပါဘဲရှည်လျားစွာရေးသားနိုင်သောကြောင့်ခလုတ်အတွင်းစာသားသည်လိုင်းခွဲပြီးပြသင့်သည်',
  },
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'အမည်',
    placeholder: 'သင့်အမည်ကို ရေးပါ',
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  args: {
    label:
      'မြန်မာစာသည်ကွက်လပ်မပါဘဲရှည်လျားစွာရေးသားနိုင်သောကြောင့်ဤအညွှန်းစာသားသည်လိုင်းခွဲပြသင့်သည်',
    hint: 'အညွှန်းစာသားသည်လည်းကွန်တိန်နာကိုမကျော်လွန်ဘဲလိုင်းခွဲပြသင့်သည်',
    placeholder: 'ရှည်လျားသောစာသားကိုဤနေရာတွင်ရေးပါ',
  },
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

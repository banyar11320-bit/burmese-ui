import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Select, type SelectProps } from './Select';

const drinks = [
  { value: 'laphet', label: 'လက်ဖက်ရည်' },
  { value: 'coffee', label: 'ကော်ဖီ' },
  { value: 'juice', label: 'သစ်သီးဖျော်ရည်' },
];

function SelectDemo(props: SelectProps) {
  const [value, setValue] = useState<string>();

  return <Select {...props} value={value} onValueChange={setValue} />;
}

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'အချိုရည်',
    options: drinks,
    placeholder: 'အချိုရည် ရွေးပါ',
  },
  render: (args) => <SelectDemo {...args} />,
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  args: {
    label: 'မြန်မာစာသည်ကွက်လပ်မပါဘဲရှည်လျားစွာရေးသားနိုင်သောကြောင့်ဤအညွှန်းသည်လိုင်းခွဲပြသင့်သည်',
    placeholder: 'ရွေးချယ်စရာတစ်ခုကို ဤနေရာတွင် ရွေးပါ',
    options: [
      {
        value: 'long-1',
        label:
          'မြန်မာစာသည်စကားလုံးများအကြားကွက်လပ်မထားဘဲရေးသားသောကြောင့်ဤရွေးချယ်စရာသည်လိုင်းခွဲပြသင့်သည်',
      },
      {
        value: 'long-2',
        label:
          'ရွေးချယ်စရာစာသားသည်လည်းကွန်တိန်နာကိုမကျော်လွန်ဘဲလိုင်းခွဲပြသင့်ပြီးဖတ်ရှုရလွယ်ကူသင့်သည်',
      },
    ],
  },
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

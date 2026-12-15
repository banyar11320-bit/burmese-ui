import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DatePicker, type DatePickerProps } from './DatePicker';

function DatePickerDemo(props: DatePickerProps) {
  const [value, setValue] = useState<Date | undefined>(new Date(2026, 11, 14));

  return <DatePicker {...props} value={value} onChange={setValue} />;
}

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: { label: 'ရက်စွဲ' },
  render: (args) => <DatePickerDemo {...args} />,
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  args: {
    label:
      'မြန်မာစာသည်ကွက်လပ်မပါဘဲရှည်လျားစွာရေးသားနိုင်သောကြောင့်ဤအညွှန်းသည် လိုင်းခွဲပြသင့်သည်',
    minDate: new Date(2026, 11, 10),
  },
};

export const LatinNumerals: Story = {
  args: { label: 'ရက်စွဲ (လက်တင်ဂဏန်း)', numerals: 'latin' },
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

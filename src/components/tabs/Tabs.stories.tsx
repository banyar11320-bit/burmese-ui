import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const tabs = [
  {
    value: 'menu',
    label: 'မီနူး',
    content: <p>လက်ဖက်ရည် နှင့် မုန့်များ</p>,
  },
  {
    value: 'about',
    label: 'ကျွန်ုပ်တို့အကြောင်း',
    content: <p>ကျွန်ုပ်တို့သည် မြန်မာစာကို မှန်ကန်စွာ ပြသနိုင်သော ဝက်ဘ်ဆိုက်များ တည်ဆောက်ပါသည်။</p>,
  },
  {
    value: 'contact',
    label: 'ဆက်သွယ်ရန်',
    content: <p>ဖုန်း − ၀၉ ၁၂၃ ၄၅၆ ၇၈၉</p>,
  },
];

const longTabs = [
  {
    value: 'long-1',
    label: 'ရှည်လျားသော တက်ဘ်',
    content: (
      <p>
        မြန်မာစာသည်စကားလုံးများအကြားကွက်လပ်မထားဘဲရေးသားသောကြောင့်ရှည်လျားသောစာသားများသည်တက်ဘ်အကြောင်းအရာကိုကျော်လွန်၍ထွက်မသွားဘဲလိုင်းခွဲပြသင့်သည်။
      </p>
    ),
  },
  {
    value: 'long-2',
    label: 'အခြားတက်ဘ်',
    content: <p>ဤတက်ဘ်သည်လည်း မြန်မာစာကို လိုင်းခွဲ၍ ပြသသည်။</p>,
  },
];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: { tabs },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  args: { tabs: longTabs },
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

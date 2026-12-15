import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardBody, CardTitle } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="max-w-md">
      <CardTitle>ကျွန်ုပ်တို့အကြောင်း</CardTitle>
      <CardBody>
        ကျွန်ုပ်တို့သည် မြန်မာစာကို မှန်ကန်စွာ ပြသနိုင်သော ဝက်ဘ်ဆိုက်များ တည်ဆောက်ပါသည်။
      </CardBody>
    </Card>
  ),
};

export const LongBurmeseText: Story = {
  render: () => (
    <Card className="max-w-md">
      <CardTitle>
        မြန်မာစာသည်ကွက်လပ်မပါဘဲရှည်လျားစွာရေးသားနိုင်သောကြောင့်ဤခေါင်းစဉ်သည်လိုင်းခွဲပြသင့်သည်
      </CardTitle>
      <CardBody>
        မြန်မာစာသည်စကားလုံးများအကြားကွက်လပ်မထားဘဲရေးသားသောကြောင့်ရှည်လျားသောစာသားများသည်ကတ်ကိုကျော်လွန်၍ထွက်မသွားဘဲလိုင်းခွဲပြသင့်သည်။
        ဤစာပိုဒ်သည်လည်း တစ်လိုင်းတည်းတွင် မကျန်ဘဲ လိုင်းအများအပြား ခွဲပြသင့်သည်။
      </CardBody>
    </Card>
  ),
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
  render: () => (
    <Card className="max-w-md">
      <CardTitle>ကျွန်ုပ်တို့အကြောင်း</CardTitle>
      <CardBody>
        ကျွန်ုပ်တို့သည် မြန်မာစာကို မှန်ကန်စွာ ပြသနိုင်သော ဝက်ဘ်ဆိုက်များ တည်ဆောက်ပါသည်။
      </CardBody>
    </Card>
  ),
};

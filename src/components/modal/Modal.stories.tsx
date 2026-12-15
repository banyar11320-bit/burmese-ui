import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../button/Button';
import { Modal, type ModalProps } from './Modal';

function ModalDemo(props: ModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <Button className="self-start" onClick={() => setOpen(true)}>
        မော်ဒယ်လ် ဖွင့်ရန်
      </Button>
      <Modal {...props} open={open} onOpenChange={setOpen} />
    </div>
  );
}

const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: {
    open: false,
    onOpenChange: () => {},
    title: 'အတည်ပြုရန်',
    description: 'ဤလုပ်ဆောင်ချက်ကို အတည်ပြုလိုပါသလား။',
    children: (
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="ghost">မလုပ်တော့ပါ</Button>
        <Button>အတည်ပြု</Button>
      </div>
    ),
  },
  render: (args) => <ModalDemo {...args} />,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  args: {
    title:
      'မြန်မာစာသည်ကွက်လပ်မပါဘဲရှည်လျားစွာရေးသားနိုင်သောကြောင့်ဤခေါင်းစဉ်သည်လိုင်းခွဲပြသင့်သည်',
    description:
      'ဖော်ပြချက်စာသားသည်လည်းကွန်တိန်နာကိုမကျော်လွန်ဘဲလိုင်းခွဲပြသင့်ပြီးမော်ဒယ်လ်အတွင်းတွင်ရှင်းလင်းစွာဖတ်နိုင်သင့်သည်',
    children: (
      <p>
        မြန်မာစာသည်စကားလုံးများအကြားကွက်လပ်မထားဘဲရေးသားသောကြောင့်ရှည်လျားသောစာသားများသည်မော်ဒယ်လ်ကိုကျော်လွန်၍ထွက်မသွားဘဲလိုင်းခွဲပြသင့်သည်။
      </p>
    ),
  },
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

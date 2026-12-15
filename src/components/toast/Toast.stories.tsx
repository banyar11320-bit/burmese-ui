import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { ToastProvider, useToast } from './Toast';

const LONG_DESCRIPTION =
  'မြန်မာစာသည်စကားလုံးများအကြားကွက်လပ်မထားဘဲရေးသားသောကြောင့်ရှည်လျားသောစာသားများသည်အသိပေးချက်ကိုကျော်လွန်၍ထွက်မသွားဘဲလိုင်းခွဲပြသင့်သည်';

function ToastButtons() {
  const { toast } = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() =>
          toast({
            title: 'အချက်အလက်',
            description: 'ဤသည်မှာ အချက်အလက် အသိပေးချက် ဖြစ်သည်။',
            variant: 'info',
            duration: 6000,
          })
        }
      >
        အချက်အလက်
      </Button>
      <Button
        onClick={() =>
          toast({
            title: 'အောင်မြင်ပါသည်',
            description: 'သင့်ပြောင်းလဲမှုများကို သိမ်းဆည်းပြီးပါပြီ။',
            variant: 'success',
            duration: 6000,
          })
        }
      >
        အောင်မြင်မှု
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            title: 'မအောင်မြင်ပါ',
            description: 'ချိတ်ဆက်မှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။',
            variant: 'error',
            duration: 6000,
          })
        }
      >
        အမှား
      </Button>
    </div>
  );
}

function LongToastButton() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() =>
        toast({
          title: 'ရှည်လျားသော အသိပေးချက်',
          description: LONG_DESCRIPTION,
          duration: 6000,
        })
      }
    >
      ရှည်လျားသော အသိပေးချက် ပြရန်
    </Button>
  );
}

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  args: { children: null },
  render: () => <ToastButtons />,
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongBurmeseText: Story = {
  render: () => <LongToastButton />,
};

export const DarkMode: Story = {
  parameters: { themes: { themeOverride: 'dark' } },
};

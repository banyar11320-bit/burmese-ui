"use client";

import { useSyncExternalStore, useState, type FormEvent } from "react";
import {
  Button,
  DatePicker,
  Input,
  Modal,
  Select,
  formatMyanmarDate,
  useToast,
} from "burmese-ui";

const partyOptions = [
  { value: "1", label: "၁ ဦး" },
  { value: "2", label: "၂ ဦး" },
  { value: "3", label: "၃ ဦး" },
  { value: "4", label: "၄ ဦး" },
  { value: "5", label: "၅ ဦး" },
  { value: "6", label: "၆ ဦး" },
  { value: "7", label: "၇ ဦး" },
  { value: "8", label: "၈ ဦး" },
];

interface FieldErrors {
  name?: string;
  date?: string;
}

const primaryButtonClass =
  "bg-leaf-800 hover:bg-leaf-700 focus-visible:ring-leaf-500 " +
  "dark:bg-milk-400 dark:text-leaf-950 dark:hover:bg-milk-300 dark:focus-visible:ring-milk-300";

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * DatePicker seeds its trigger id with Math.random() during render, so the
 * server and client markup disagree. Render it only after hydration.
 */
function useIsClient() {
  return useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot);
}

export default function BookPage() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [party, setParty] = useState("2");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [open, setOpen] = useState(false);
  const datePickerReady = useIsClient();

  const partyLabel = partyOptions.find((option) => option.value === party)?.label ?? "";
  const dateLabel = date ? formatMyanmarDate(date) : "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (name.trim() === "") nextErrors.name = "အမည် ထည့်သွင်းပါ။";
    if (!date) nextErrors.date = "လာရောက်မည့် ရက်စွဲ ရွေးပါ။";
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.date) return;
    setOpen(true);
  }

  function handleConfirm() {
    if (!date) return;
    setOpen(false);
    toast({
      title: "စားပွဲ ကြိုတင်မှာယူမှု အောင်မြင်ပါသည်",
      description: `${name.trim()} အတွက် ${dateLabel} ရက်နေ့တွင် ${partyLabel} အတွက် စားပွဲကို သီးသန့်ထားရှိပြီးပါပြီ။`,
      variant: "success",
      duration: 6000,
    });
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 md:py-16">
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <aside className="rounded-2xl bg-leaf-900 p-7 text-leaf-50 sm:p-8 dark:bg-leaf-900 dark:ring-1 dark:ring-leaf-800">
          <p className="text-sm font-medium text-milk-300">စားပွဲ ကြိုတင်မှာယူမှု</p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-[1.65] text-milk-50">
            သင့်စားပွဲကို ကြိုတင်စီစဉ်ထားပါ
          </h1>
          <p className="mt-4 text-leaf-100">
            အမည်၊ လူဦးရေနှင့် လာရောက်မည့်ရက်ကို ဖြည့်ပြီး စားပွဲ ကြိုတင်မှာယူနိုင်ပါသည်။
            အတည်ပြုပြီးပါက စားပွဲကို သင့်အတွက် သီးသန့်ထားရှိပေးပါမည်။
          </p>
          <dl className="mt-8 space-y-4 border-t border-leaf-700 pt-6 text-sm">
            <div>
              <dt className="text-milk-300">ဖွင့်ချိန်</dt>
              <dd className="mt-1 text-leaf-50">နေ့စဉ် နံနက် ၆ နာရီမှ ည ၉ နာရီအထိ</dd>
            </div>
            <div>
              <dt className="text-milk-300">လိပ်စာ</dt>
              <dd className="mt-1 text-leaf-50">
                ရန်ကုန်မြို့၊ ပန်းဘဲတန်းမြို့နယ်၊ ဆူးလေဘုရားလမ်း
              </dd>
            </div>
          </dl>
        </aside>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 rounded-2xl border border-leaf-100 bg-paper p-6 shadow-sm dark:border-leaf-800 dark:bg-leaf-900 sm:p-8"
        >
          <Input
            label="အမည်"
            placeholder="သင့်အမည်ကို ရေးပါ"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
            }}
            error={errors.name}
          />

          <Select
            label="လူဦးရေ"
            options={partyOptions}
            value={party}
            onValueChange={setParty}
            placeholder="လူဦးရေ ရွေးပါ"
          />

          <div className="flex flex-col gap-1.5">
            {datePickerReady ? (
              <DatePicker
                label="လာရောက်မည့် ရက်စွဲ"
                value={date}
                onChange={(nextDate) => {
                  setDate(nextDate);
                  if (errors.date) setErrors((previous) => ({ ...previous, date: undefined }));
                }}
              />
            ) : (
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-leaf-950 dark:text-leaf-50">
                  လာရောက်မည့် ရက်စွဲ
                </span>
                <div className="min-h-11 rounded-md border border-leaf-200 bg-paper dark:border-leaf-800 dark:bg-leaf-900" />
              </div>
            )}
            {errors.date ? (
              <p className="text-sm text-alert-600 dark:text-alert-300">{errors.date}</p>
            ) : null}
          </div>

          <Button type="submit" size="lg" className={`mt-1 w-full ${primaryButtonClass}`}>
            စားပွဲ ကြိုတင်မှာယူရန်
          </Button>
          <p className="text-center text-xs text-leaf-600 dark:text-leaf-300">
            ကြိုတင်မှာယူမှုကို အတည်ပြုပြီးမှသာ စားပွဲကို သီးသန့်ထားရှိပါမည်။
          </p>
        </form>
      </div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="ကြိုတင်မှာယူမှု အတည်ပြုပါ"
        description="အောက်ပါအချက်အလက်များဖြင့် စားပွဲ ကြိုတင်မှာယူပါမည်။"
      >
        <dl className="flex flex-col gap-3 rounded-lg border border-leaf-100 bg-leaf-50 p-4 text-sm dark:border-leaf-800 dark:bg-leaf-900">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-leaf-600 dark:text-leaf-300">အမည်</dt>
            <dd className="text-right font-medium text-leaf-950 dark:text-leaf-50">
              {name.trim()}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-leaf-600 dark:text-leaf-300">လူဦးရေ</dt>
            <dd className="text-right font-medium text-leaf-950 dark:text-leaf-50">
              {partyLabel}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-leaf-600 dark:text-leaf-300">ရက်စွဲ</dt>
            <dd className="text-right font-medium text-leaf-950 dark:text-leaf-50">
              {dateLabel}
            </dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            မလုပ်တော့ပါ
          </Button>
          <Button onClick={handleConfirm} className={primaryButtonClass}>
            အတည်ပြုမည်
          </Button>
        </div>
      </Modal>
    </main>
  );
}

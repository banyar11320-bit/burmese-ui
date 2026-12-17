# burmese-ui

React + Tailwind components that render Burmese (Myanmar Unicode) text correctly — room for stacked diacritics, proper line wrapping, Burmese fonts, and Myanmar digits and dates in every component.

![Storybook DatePicker docs with an open Burmese calendar](docs/images/storybook-date-picker.png)
![Demo home page in Burmese](docs/images/demo-home.png)

## Install

```bash
npm install burmese-ui
```

Requires React 18+ (tested with React 19) and React DOM 18+. The package ships compiled CSS at `burmese-ui/styles.css`; no Tailwind config change is needed to use the components.

## Usage

First, import the stylesheet and wrap your app in `ToastProvider`:

```tsx
import { ToastProvider } from "burmese-ui";
import "burmese-ui/styles.css";

export default function App({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}
```

Then use components in a client component:

```tsx
"use client";

import { useState } from "react";
import { Button, DatePicker, Input, Select, useToast } from "burmese-ui";

export function BookingForm() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [partySize, setPartySize] = useState("2");
  const [date, setDate] = useState<Date | undefined>();

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        toast({ title: "စားပွဲ ကြိုတင်မှာယူပြီးပါပြီ", variant: "success" });
      }}
    >
      <Input
        label="အမည်"
        placeholder="သင့်အမည်ကို ရေးပါ"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Select
        label="လူဦးရေ"
        value={partySize}
        onValueChange={setPartySize}
        options={[
          { value: "1", label: "၁ ဦး" },
          { value: "2", label: "၂ ဦး" },
          { value: "3", label: "၃ ဦး" },
        ]}
      />
      <DatePicker label="လာရောက်မည့် ရက်စွဲ" value={date} onChange={setDate} />
      <Button type="submit">စားပွဲ ကြိုတင်မှာယူရန်</Button>
    </form>
  );
}
```

## Components

All 8 components:

- **Button** — `primary`, `secondary`, and `ghost` actions with `sm`/`md`/`lg` sizes and visible focus rings.
- **Input** — labelled text input with optional `hint` and `error` messages wired to the input.
- **Card** — `Card`, `CardTitle`, and `CardBody` containers for grouped content.
- **Modal** — controlled dialog with focus return, Escape and overlay dismissal, and an accessible title.
- **Select** — accessible custom select with a linked label, placeholder, and empty-options state.
- **Toast** — `ToastProvider` and `useToast()` for auto-dismissing `info`, `success`, and `error` notifications.
- **Tabs** — keyboard-accessible tab list and labelled panels driven by a `tabs` array.
- **DatePicker** — Burmese month and weekday calendar with Myanmar digits by default (Latin digits optional via `numerals="latin"`).

Docs and live demo links will be added at launch.

## Why Burmese needs this

Burmese script stacks diacritics above, below, and beside base characters. Generic component libraries are tuned for Latin text: normal line heights and fixed heights can clip or collide stacked marks, and long Burmese runs without spaces can overflow containers. Burmese users also expect Myanmar digits, month names, and weekday names in dates.

`burmese-ui` bakes those needs into every component:

- `myText` applies the Noto Sans Myanmar/Padauk font stack, `line-height: 1.9` for stacked marks, and `overflow-wrap: anywhere` for long runs.
- Interactions, focus management, and ARIA behavior come from Radix UI primitives and `react-day-picker`.
- Every component supports dark mode and keyboard use, and every component's tests include a Burmese-text check and an axe accessibility check.
- `DatePicker` formats its trigger, caption, weekdays, and days in Myanmar by default.
- Burmese Unicode only: Zawgyi-encoded text is not supported.

## Next.js App Router

The published entry points ship with the `"use client"` directive, so you can import components directly from Next.js App Router files. Hooks such as `useToast()` and event handlers such as `onChange`, `onValueChange`, and form `onSubmit` still belong in a Client Component marked with `"use client"`.

## Known limitations

- **Tailwind utility conflicts.** If your app also uses Tailwind, your own utilities (for example `bg-white`) can override the kit's `dark:` styles because both are plain Tailwind utilities at equal specificity. The planned fix is a class prefix in v0.2.
- **Next.js Cache Components.** With Next.js Cache Components enabled, wrap `DatePicker` in `<Suspense>`:

```tsx
import { Suspense } from "react";
import { DatePicker } from "burmese-ui";

<Suspense fallback={<div aria-hidden="true" className="min-h-11" />}>
  <DatePicker label="ရက်စွဲ" />
</Suspense>
```

## More screenshots

| Storybook Button docs | Demo menu (Tabs + Cards) | Demo booking form (dark mode) |
| --- | --- | --- |
| ![Storybook Button docs showing Burmese button examples](docs/images/storybook-button.png) | ![Demo menu with Burmese tea cards](docs/images/demo-menu.png) | ![Demo booking form in dark mode](docs/images/demo-booking.png) |

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, tests, Storybook, and the checklist for adding a component.

## License

[MIT](LICENSE) © 2026 Banyar

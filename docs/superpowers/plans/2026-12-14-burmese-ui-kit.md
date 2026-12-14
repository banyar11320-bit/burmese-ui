# Burmese-friendly React UI Kit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship v0.1 of an open source React + TypeScript + Tailwind component kit (8 components) that renders Burmese text correctly, with a Storybook docs site, an npm package, a demo site and a brag sheet.

**Architecture:** A Vite library-mode package. Accessible behavior comes from Radix UI primitives (Dialog, Select, Tabs, Toast, Popover) and `react-day-picker` v9. Burmese correctness lives in two shared pieces: the `myText` class string (font, line-height, wrapping) and the `myanmar.ts` helpers (digits, month names, date formatting). Every component applies `myText` and is tested for it.

**Tech Stack:** React 18+, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Vite, Vitest + Testing Library + `vitest-axe`, Storybook, Radix UI, react-day-picker v9, `clsx` + `tailwind-merge`, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-14-burmese-ui-kit-design.md`

## Global Constraints

- Components, exactly these 8: Button, Input, Card, Modal, Select, Toast, Tabs, DatePicker.
- Burmese Unicode only; Zawgyi is out of scope.
- Every component has dark mode and keyboard accessibility.
- Font stack starts with Noto Sans Myanmar (a Unicode Burmese font).
- Stack: React, TypeScript, Tailwind, Vite. Storybook for docs, Vitest for tests, GitHub Actions for CI and npm publish.
- License MIT. Repo ships README with screenshots, CONTRIBUTING.md, `good first issue` labels.
- Deliverables beyond the library: Storybook docs site, npm package, one demo site, a brag sheet.
- Target v0.1 in about 2 weeks. Depth over breadth.

## Review Focus

Inputs and conditions the spec implies but the component tests above would not catch, most likely first. Each has its test in the owning task.

1. **Stacked Burmese diacritics clipped by fixed heights** in Button, Input and Select trigger. Expect: no fixed `h-*`; `min-h-*` plus `leading-[1.9]`. (Tasks 3, 4, 7)
2. **Very long Burmese strings with no spaces** (Burmese has no word spacing) overflowing Card or Toast. Expect: they wrap. (Tasks 5, 9)
3. **Odd values in the Myanmar helpers and DatePicker**: invalid `Date`, empty string, negatives and decimals, text mixed with digits. Expect: `''` or unchanged text, never `NaN`. (Tasks 2, 10)
4. **Importing the package in Next.js App Router** (his own stack). Expect: built files begin with `"use client";` and the demo builds under Next.js. (Tasks 1, 13)
5. **Modal focus handling, Select with no options, five toasts at once.** Expect: Escape closes and focus returns to the trigger; empty Select shows a disabled trigger with a message; all toasts render. (Tasks 6, 7, 9)

---

## File Structure

```
burmese-ui-kit/
  package.json, vite.config.ts, vitest.config.ts, tsconfig.json
  src/index.ts                      barrel export
  src/styles/index.css              Tailwind import, theme tokens, dark variant
  src/test/setup.ts                 jest-dom, vitest-axe, jsdom polyfills
  src/lib/cn.ts                     class merge helper
  src/lib/text.ts                   myText class string
  src/lib/myanmar.ts                digits, months, weekdays, date formatting
  src/components/<name>/<Name>.tsx, <Name>.test.tsx, <Name>.stories.tsx
  scripts/check-use-client.mjs      dist sanity check
  .github/workflows/ci.yml, release.yml, docs.yml
  demo/                             Next.js demo site
  README.md, CONTRIBUTING.md, LICENSE, BRAG_SHEET.md
```

### Task 1: Scaffold, theme and build

**Files:**
- Create: `package.json`, `vite.config.ts`, `vitest.config.ts`, `tsconfig.json`, `src/index.ts`, `src/styles/index.css`, `src/test/setup.ts`, `src/lib/cn.ts`, `src/lib/text.ts`, `scripts/check-use-client.mjs`
- Test: `src/lib/cn.test.ts`, `src/lib/text.test.ts`

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string`; `myText: string` (class string every component applies); CSS file `dist/burmese-ui.css`; npm script `check:dist`.

- [ ] **Step 1: Init repo and tooling.** `git init`; `npm init`; install react, react-dom, typescript, vite, `@vitejs/plugin-react`, tailwindcss, `@tailwindcss/vite`, clsx, tailwind-merge, vitest, jsdom, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, vitest-axe, vite-plugin-dts. Check the name with `npm view burmese-ui name`: if it 404s use `burmese-ui`, otherwise `@<output of npm whoami>/burmese-ui`. Commit the spec and this plan first.
- [ ] **Step 2: Write failing tests.**
  - `cn.test.ts`: `cn('px-2','px-4') === 'px-4'`; `cn('a', false && 'b', 'c') === 'a c'`.
  - `text.test.ts`: `myText` contains `font-myanmar`, `leading-[1.9]` and `[overflow-wrap:anywhere]`.
- [ ] **Step 3: Run `npx vitest run`.** Expected: FAIL (modules missing).
- [ ] **Step 4: Implement.** `cn` = `twMerge(clsx(inputs))`. `myText` per the test. `index.css`: `@import "tailwindcss"`; `@custom-variant dark (&:where(.dark, .dark *))`; `@theme { --font-myanmar: "Noto Sans Myanmar", "Padauk", system-ui, sans-serif; }`. `vite.config.ts`: library mode, entry `src/index.ts`, formats `es` and `cjs`, externals `react`, `react-dom`, `react/jsx-runtime`, `output.banner: '"use client";'`, CSS emitted as `dist/burmese-ui.css`, `vite-plugin-dts` for types. `setup.ts`: import jest-dom matchers and `vitest-axe/extend-expect`.
- [ ] **Step 5: Write `scripts/check-use-client.mjs`.** Exits 1 unless every `dist/*.js` and `dist/*.cjs` file starts with `"use client";`. Add scripts `build`, `test`, `check:dist`.
- [ ] **Step 6: Verify.** `npm test` passes. `npm run build && npm run check:dist` exits 0 and `dist/burmese-ui.css` exists.
- [ ] **Step 7: Commit** `scaffold library, theme, build`.

### Task 2: Myanmar helpers

**Files:**
- Create: `src/lib/myanmar.ts`
- Test: `src/lib/myanmar.test.ts`

**Interfaces:**
- Produces: `toMyanmarDigits(input: string | number): string`; `formatMyanmarDate(date: Date, format?: 'long' | 'short'): string`; `MYANMAR_MONTHS: readonly string[]` (12, January first: ဇန်နဝါရီ ဖေဖော်ဝါရီ မတ် ဧပြီ မေ ဇွန် ဇူလိုင် ဩဂုတ် စက်တင်ဘာ အောက်တိုဘာ နိုဝင်ဘာ ဒီဇင်ဘာ); `MYANMAR_WEEKDAYS_SHORT: readonly string[]` (7, Sunday first: နွေ လာ ဂါ ဟူး ကြာ သော နေ).

- [ ] **Step 1: Write failing tests.**
  - `toMyanmarDigits(2026) === '၂၀၂၆'`; `toMyanmarDigits('-3.5') === '-၃.၅'`; `toMyanmarDigits('၁၂ abc 3') === '၁၂ abc ၃'`; `toMyanmarDigits('') === ''`.
  - `formatMyanmarDate(new Date(2026, 11, 14)) === '၁၄ ဒီဇင်ဘာ ၂၀၂၆'`; `formatMyanmarDate(new Date(2026, 11, 14), 'short') === '၁၄/၁၂/၂၀၂၆'`; `formatMyanmarDate(new Date(NaN)) === ''`.
  - `MYANMAR_MONTHS` has length 12 and `MYANMAR_WEEKDAYS_SHORT` has length 7.
- [ ] **Step 2: Run** `npx vitest run src/lib/myanmar.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** with a digit lookup table (`0-9` to `၀-၉`) via `String.replace(/[0-9]/g, ...)`. Date parts come from local-time getters. Banyar should read the month and weekday strings once, as native-speaker review.
- [ ] **Step 4: Run again.** Expected: PASS.
- [ ] **Step 5: Export from `src/index.ts`; commit** `add Myanmar digit and date helpers`.

### Task 3: Button

**Files:**
- Create: `src/components/button/Button.tsx`
- Test: `src/components/button/Button.test.tsx`

**Interfaces:**
- Consumes: `cn`, `myText`.
- Produces: `Button` (`React.forwardRef<HTMLButtonElement, ButtonProps>`); `ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost'; size?: 'sm' | 'md' | 'lg' }`. Defaults `variant='primary'`, `size='md'`.

- [ ] **Step 1: Write failing tests** (label `ကျေးဇူးတင်ပါတယ်`):
  - `getByRole('button', { name: 'ကျေးဇူးတင်ပါတယ်' })` exists.
  - className contains `min-h-` and does not match `/(^|\s)h-\d/`; contains `leading-[1.9]`.
  - `disabled` blocks `onClick` (user-event click).
  - Enter and Space each trigger `onClick` once.
  - className contains `focus-visible:ring-2`.
  - `axe(container)` has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** with a `variants` map per variant and size, merged through `cn`, including `dark:` classes. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export from barrel; commit** `add Button`.

### Task 4: Input

**Files:**
- Create: `src/components/input/Input.tsx`
- Test: `src/components/input/Input.test.tsx`

**Interfaces:**
- Produces: `Input` (forwardRef to `HTMLInputElement`); `InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & { label: string; hint?: string; error?: string }`.

- [ ] **Step 1: Write failing tests:**
  - `getByLabelText('အမည်')` returns the input.
  - Typing `မင်္ဂလာပါ` with user-event leaves `value === 'မင်္ဂလာပါ'`.
  - With `error='လိုအပ်ပါသည်'`: input has `aria-invalid="true"` and `aria-describedby` pointing at an element whose text is the error.
  - Input className has `min-h-` and no fixed `h-N`; has `leading-[1.9]`.
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** with `useId()` to link label, hint and error. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add Input`.

### Task 5: Card

**Files:**
- Create: `src/components/card/Card.tsx`
- Test: `src/components/card/Card.test.tsx`

**Interfaces:**
- Produces: `Card`, `CardTitle`, `CardBody`. `CardTitle` props: `{ as?: 'h2' | 'h3' | 'h4'; children: ReactNode; className?: string }` (default `h3`). `Card` and `CardBody` accept `React.HTMLAttributes<HTMLDivElement>`.

- [ ] **Step 1: Write failing tests:**
  - `<CardTitle as="h3">ကျွန်ုပ်တို့အကြောင်း</CardTitle>` is found by `getByRole('heading', { level: 3 })`.
  - A `CardBody` holding `'မြန်မာ'.repeat(200)` has class `[overflow-wrap:anywhere]`.
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** (`myText` on the body and title, `dark:` surface colors). **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add Card`.

### Task 6: Modal

**Files:**
- Create: `src/components/modal/Modal.tsx`
- Test: `src/components/modal/Modal.test.tsx`
- Modify: `package.json` (add `@radix-ui/react-dialog`)

**Interfaces:**
- Produces: `Modal` with props `{ open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; children: ReactNode }`. Built on Radix Dialog.

- [ ] **Step 1: Write failing tests.** Use a test harness with a trigger button that sets `open`:
  - When open, `getByRole('dialog', { name: 'အတည်ပြုရန်' })` exists.
  - Escape calls `onOpenChange(false)`.
  - After closing, focus is back on the trigger button.
  - Tab three times stays inside the dialog (`dialog.contains(document.activeElement)`).
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** with Radix `Dialog.Root/Portal/Overlay/Content/Title/Description`, Burmese `myText` on title and description. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add Modal`.

### Task 7: Select

**Files:**
- Create: `src/components/select/Select.tsx`
- Test: `src/components/select/Select.test.tsx`
- Modify: `src/test/setup.ts` (jsdom polyfills Radix Select needs: `Element.prototype.hasPointerCapture`, `releasePointerCapture`, `scrollIntoView` as no-ops), `package.json` (add `@radix-ui/react-select`)

**Interfaces:**
- Produces: `Select` with props `{ label: string; options: { value: string; label: string }[]; value?: string; onValueChange?: (value: string) => void; placeholder?: string }`.

- [ ] **Step 1: Write failing tests:**
  - Keyboard: focus trigger, Enter, ArrowDown, Enter calls `onValueChange` with the second option's value.
  - Burmese option labels are visible after opening.
  - With `options={[]}`: renders without throwing; trigger is `disabled`; text `ရွေးချယ်စရာမရှိပါ` is shown.
  - Trigger className has `min-h-` and no fixed `h-N`.
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** the Radix Select wrapper with `myText` on trigger and items. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add Select`.

### Task 8: Tabs

**Files:**
- Create: `src/components/tabs/Tabs.tsx`
- Test: `src/components/tabs/Tabs.test.tsx`
- Modify: `package.json` (add `@radix-ui/react-tabs`)

**Interfaces:**
- Produces: `Tabs` with props `{ tabs: { value: string; label: string; content: ReactNode }[]; defaultValue?: string }` (defaults to the first tab).

- [ ] **Step 1: Write failing tests:**
  - Roles `tablist`, `tab` (×N) and `tabpanel` exist.
  - Focus the first tab, ArrowRight: second tab has focus and `aria-selected="true"` and its panel shows.
  - Burmese labels appear as tab names.
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** the Radix Tabs wrapper. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add Tabs`.

### Task 9: Toast

**Files:**
- Create: `src/components/toast/Toast.tsx`
- Test: `src/components/toast/Toast.test.tsx`
- Modify: `package.json` (add `@radix-ui/react-toast`)

**Interfaces:**
- Produces: `ToastProvider({ children }: { children: ReactNode })`; `useToast(): { toast: (t: { title: string; description?: string; variant?: 'info' | 'success' | 'error'; duration?: number }) => string; dismiss: (id: string) => void }`. `toast` returns the toast id. Default `variant='info'`, `duration=5000`.

- [ ] **Step 1: Write failing tests** (harness button calls `toast`):
  - Calling `toast({ title: 'သိမ်းဆည်းပြီးပါပြီ' })` shows that text.
  - `dismiss(id)` removes it.
  - Five toasts called in a row: all five titles are in the document.
  - A description of `'မြန်မာ'.repeat(200)` has class `[overflow-wrap:anywhere]`.
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** with Radix Toast, an id counter held in the provider's state array, viewport fixed bottom-right. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add Toast`.

### Task 10: DatePicker

**Files:**
- Create: `src/components/date-picker/DatePicker.tsx`
- Test: `src/components/date-picker/DatePicker.test.tsx`
- Modify: `package.json` (add `react-day-picker@9`, `@radix-ui/react-popover`)

**Interfaces:**
- Consumes: `formatMyanmarDate`, `toMyanmarDigits`, `MYANMAR_MONTHS`, `MYANMAR_WEEKDAYS_SHORT`.
- Produces: `DatePicker` with props `{ label: string; value?: Date; onChange?: (date: Date | undefined) => void; minDate?: Date; maxDate?: Date; numerals?: 'myanmar' | 'latin' }`. Default `numerals='myanmar'`.

- [ ] **Step 1: Write failing tests** (`value = new Date(2026, 11, 14)`):
  - The trigger shows `၁၄ ဒီဇင်ဘာ ၂၀၂၆`; after opening, the month caption is `ဒီဇင်ဘာ ၂၀၂၆`.
  - Day cells use Myanmar digits (`'၁၅'` button exists); weekday headers come from `MYANMAR_WEEKDAYS_SHORT`.
  - Clicking `၁၅` calls `onChange` with `new Date(2026, 11, 15)`.
  - Focus a day, ArrowRight moves focus to the next day.
  - `minDate = new Date(2026, 11, 10)`: day `၉` is disabled.
  - `numerals='latin'` shows `14`.
  - `value={new Date(NaN)}`: trigger shows the placeholder and its text does not include `NaN`.
  - axe has no violations.
- [ ] **Step 2: Run, expect FAIL. Step 3: Implement** with `react-day-picker` `DayPicker` inside a Radix Popover. Pass its `formatters` prop (`formatCaption`, `formatDay`, `formatWeekdayName`) built from the Myanmar helpers; treat an invalid `value` as `undefined`. Check the formatter names against the installed v9 types. **Step 4: Run, expect PASS.**
- [ ] **Step 5: Export; commit** `add DatePicker`.

### Task 11: Storybook docs site

**Files:**
- Create: `.storybook/main.ts`, `.storybook/preview.ts`, `src/components/*/*.stories.tsx` (one per component), `src/docs/Burmese.mdx`, `.github/workflows/docs.yml`

**Interfaces:**
- Consumes: all 8 components.

- [ ] **Step 1:** Install Storybook with `@storybook/addon-a11y` and `@storybook/addon-themes` (class-based dark toggle matching `.dark`). Load `burmese-ui.css` and Noto Sans Myanmar in `preview.ts`.
- [ ] **Step 2:** Write one story file per component: a default story, a story with a long Burmese string, and a dark-mode-ready story.
- [ ] **Step 3:** Write `Burmese.mdx`: why Burmese needs `leading-[1.9]` and `overflow-wrap`, with side-by-side clipped and correct examples.
- [ ] **Step 4:** `docs.yml` builds Storybook on push to `main` and deploys to GitHub Pages.
- [ ] **Step 5: Verify.** `npm run build-storybook` exits 0 and `storybook-static/index.html` exists. Open one story in a browser and check Burmese text is not clipped.
- [ ] **Step 6: Commit** `add Storybook docs site`.

### Task 12: CI and npm publishing

**Files:**
- Create: `.github/workflows/ci.yml`, `.github/workflows/release.yml`
- Modify: `package.json` (`exports`, `files`, `types`, `peerDependencies`, `version: 0.1.0`)

- [ ] **Step 1:** `package.json`: `exports` maps `.` to `./dist/index.js` (import) and `./dist/index.cjs` (require) with types, plus `./styles.css` to `./dist/burmese-ui.css`; `files: ["dist"]`; `peerDependencies: react >=18, react-dom >=18`.
- [ ] **Step 2:** `ci.yml` on push and PR: `npm ci`, `npm test`, `npm run build`, `npm run check:dist`.
- [ ] **Step 3:** `release.yml` on tag `v*`: build, `npm publish --provenance --access public` using the `NPM_TOKEN` secret.
- [ ] **Step 4: Verify.** `npm pack --dry-run` lists `dist/index.js`, `dist/index.cjs`, `dist/index.d.ts` and `dist/burmese-ui.css`. Run `node --input-type=module -e "import('./dist/index.js').then(m => console.log(Object.keys(m).sort().join(',')))"`; output includes `Button,Card,DatePicker,Input,Modal,Select,Tabs,ToastProvider`.
- [ ] **Step 5: Commit** `package exports and CI`.

### Task 13: Demo site (Next.js)

**Files:**
- Create: `demo/` (Next.js App Router app: `app/layout.tsx`, `app/page.tsx`, `app/book/page.tsx`)

**Interfaces:**
- Consumes: the package via `"burmese-ui": "file:.."` (the name chosen in Task 1).

- [ ] **Step 1:** Scaffold with `npx create-next-app@latest demo --ts --app --tailwind`. Import `burmese-ui/styles.css` in the layout.
- [ ] **Step 2:** Build a small Burmese tea-shop site. Home page: `Card` menu items and `Tabs` for categories. Booking page: `Input` (name), `Select` (party size), `DatePicker`, submit `Button` opening a `Modal` that confirms, then a `Toast`.
- [ ] **Step 3: Verify.** From `demo/`, `npm run build` exits 0. This proves the package imports under Next.js App Router with no "use client" errors. Run `npm run dev` and check the home and booking pages in a browser, in light and dark mode.
- [ ] **Step 4:** Deploy the demo (Vercel suggested; Banyar's call) and note the URL for the README.
- [ ] **Step 5: Commit** `add demo site`.

### Task 14: Repo docs and brag sheet

**Files:**
- Create: `README.md`, `CONTRIBUTING.md`, `LICENSE`, `BRAG_SHEET.md`, `.github/ISSUE_TEMPLATE/bug_report.md`

- [ ] **Step 1:** `LICENSE` (MIT, Banyar, 2026).
- [ ] **Step 2:** `README.md`: one-line pitch, a screenshot from Storybook, install (`npm i burmese-ui`), usage snippet with the CSS import, a component list with a link to the docs site, a "Why Burmese needs this" section, and the demo link.
- [ ] **Step 3:** `CONTRIBUTING.md`: setup, `npm test`, `npm run storybook`, how to add a component, and the rule that every component needs a Burmese-text test and an axe test.
- [ ] **Step 4:** Open 5 GitHub issues labeled `good first issue` (for example: add `Checkbox`, add `Switch`, Zawgyi detection warning, Myanmar numerals in `Input type=number`, Burmese-language docs page).
- [ ] **Step 5:** `BRAG_SHEET.md` with three sections: **Achievements** (what shipped), **Tech** (stack and skills shown), **Results** (test count, bundle size from `npm run build`, axe pass count, demo URL, and after launch, stars and npm downloads). Fill every number from real output.
- [ ] **Step 6: Verify.** `grep -c` on README finds all 8 component names; every `README.md` link resolves; `BRAG_SHEET.md` has no placeholder left except post-launch stats.
- [ ] **Step 7: Commit** `docs, license and brag sheet`; tag `v0.1.0`.

---

## Self-review

- **Spec coverage:** 8 components (Tasks 3–10); Burmese rendering, DatePicker Myanmar formats (Tasks 1, 2, 10); dark mode and keyboard accessibility (each component task, via `dark:` classes and keyboard/axe tests); repo files, labels, license (Task 14); Storybook docs (Task 11); npm and auto-publish (Task 12); demo site (Task 13); brag sheet (Task 14).
- **Type consistency:** `cn`, `myText`, `toMyanmarDigits`, `formatMyanmarDate`, `MYANMAR_MONTHS` and `MYANMAR_WEEKDAYS_SHORT` use the same names everywhere they appear.
- **Review Focus:** items 1–5 each have a named test in the owning task.

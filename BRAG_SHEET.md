# burmese-ui — Brag Sheet

## Achievements

- Built **burmese-ui v0.1.0**, a Burmese-first React component library with **8 components**: Button, Input, Card, Modal, Select, Toast, Tabs, and DatePicker.
- Made Burmese typography a core behavior: every component applies `myText` (Noto Sans Myanmar/Padauk stack, `leading-[1.9]`, `overflow-wrap:anywhere`) so stacked diacritics are not clipped and long Burmese runs wrap.
- Shipped Myanmar locale behavior in the DatePicker: Burmese month names, weekday names, and Myanmar digits by default, with Latin digits available through `numerals="latin"`.
- Delivered dark mode, keyboard interaction, focus handling, and ARIA behavior across the component set using Radix UI primitives and `react-day-picker` v9.
- Wrote **11 test files** with **58 passing tests**, including an axe accessibility test for each of the **8 components**.
- Built Storybook docs for every component, including a "Why Burmese needs this" guide page, plus **5 screenshots** captured from Storybook and the demo in `docs/images/`.
- Built a Next.js App Router tea-shop demo that consumes the packed tarball and exercises all 8 components, including a booking flow with Input, Select, DatePicker, Modal, and Toast.
- Prepared the open-source repository with an MIT license (Banyar, 2026), README, CONTRIBUTING guide, bug report issue template, and **6** proposed good-first issues.

## Tech

- **React 19** (peer dependency React 18+ (tested with React 19)) and **TypeScript**
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Vite** library mode with `vite-plugin-dts` for ESM, CJS, CSS, and type declarations
- **Radix UI** primitives: Dialog, Select, Tabs, Toast, Popover
- **react-day-picker v9** for the DatePicker calendar
- `clsx` + `tailwind-merge` for class name composition
- **Vitest**, Testing Library, `user-event`, and `vitest-axe` for behavior and accessibility tests
- **Storybook 10** with Docs, a11y, and Themes addons
- **Next.js 16 App Router** demo with Cache Components and dark mode
- GitHub Actions workflows configured for CI, Storybook Pages, and tag-triggered npm release
- Published bundles include the `"use client"` directive, checked by `npm run check:dist`

## Results

### Tests

- `npm test`: **11 test files passed**, **58 tests passed**
- Accessibility: **8 axe tests** (one per component), all passing
- Every component includes a Burmese-text test and an axe test

### Continuous integration

- The GitHub Actions CI workflow (install, test, build, check:dist) passed on GitHub Actions.
- The Storybook build step also succeeded in CI.

### Build sizes

From `npm run build`:

| Output | Raw size | Gzip size |
| --- | ---: | ---: |
| `dist/burmese-ui.css` | 28.98 kB | 6.07 kB |
| `dist/index.js` (ESM) | 57.99 kB | 15.15 kB |
| `dist/index.cjs` (CJS) | 44.36 kB | 13.67 kB |

### Package

From `npm pack --dry-run`:

- **16 files** in the package
- Package size: **37.5 kB**
- Unpacked size: **140.2 kB**
- Tarball: `burmese-ui-0.1.0.tgz`

### Demo

- Next.js production build passes for `/`, `/book`, and `/_not-found`.
- The booking flow renders Input, Select, DatePicker, Modal, Button, and Toast.
- Dark mode was checked visually in the browser.
- No hydration warnings appeared in the browser console.

### After launch

- GitHub stars: to fill after launch
- npm downloads: to fill after launch

## Launch checklist

- [ ] Deploy the demo site and add the live demo link to the README.
- [ ] Publish the Storybook docs to GitHub Pages and add the docs link to the README.
- [ ] Create the 6 good-first issues from `docs/good-first-issues.md` with the suggested labels.
- [ ] Create the `v0.1.0` release tag and publish `burmese-ui` to npm.
- [ ] Confirm the CI, Storybook Pages, and npm release workflows pass on GitHub.
- [ ] Fill GitHub stars and npm downloads here after launch.

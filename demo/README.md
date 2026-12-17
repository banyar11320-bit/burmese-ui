# ရွှေလက်ဖက်ရည် — Burmese UI Kit demo

A small Next.js App Router tea-shop site that consumes the packaged `burmese-ui`
tarball, not a source symlink. Installing from the tarball keeps a single copy of
React in the app, which avoids the duplicate-React "Invalid hook call" failure.

## Run locally

From the repository root, build the package and create the tarball:

```bash
npm run build
npm pack
```

Then install it in the demo and start Next.js:

```bash
cd demo
npm install ../burmese-ui-0.1.0.tgz
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the menu and
[http://localhost:3000/book](http://localhost:3000/book) for table booking.

## Production build

```bash
cd demo
npm run build
npm start
```

## What it exercises

- `burmese-ui/styles.css` imported in `app/layout.tsx` next to Tailwind CSS v4,
  with Noto Sans Myanmar and Noto Serif Myanmar loaded from Google Fonts.
- `ToastProvider` in the root layout.
- Home page: `Card` menu items inside `Tabs` categories.
- Booking page: `Input` (name), `Select` (party size), `DatePicker`, a `Button`
  that opens a `Modal` confirmation, then a success `Toast`.
- Class-based dark mode via the `.dark` class, toggled from the header.

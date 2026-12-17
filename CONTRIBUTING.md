# Contributing to burmese-ui

Thanks for helping make Burmese UI work better on the web. This project supports Burmese Unicode only; Zawgyi text is out of scope.

## Setup

Prerequisites: Node.js 20+ and npm.

Clone the repository, then install dependencies from the repository root:

```bash
npm install
```

## Common commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs the full Vitest suite, including component behavior, Burmese-text, and axe accessibility tests. |
| `npm run build` | Builds `dist/` (ESM, CJS, CSS, and TypeScript declarations). |
| `npm run check:dist` | Verifies that built JS files start with the `"use client"` banner. |
| `npm run storybook` | Starts Storybook locally at http://localhost:6006. |
| `npm run build-storybook` | Builds the static Storybook site. |
| `npx tsc --noEmit` | Type-checks the project. |

### Run the demo against the package

The Next.js demo consumes the packed tarball instead of a source symlink:

```bash
npm run build
npm pack
cd demo
npm install ../burmese-ui-0.1.0.tgz
npm run dev
```

## How to add a component

1. Create `src/components/<name>/<Name>.tsx`, `<Name>.test.tsx`, and `<Name>.stories.tsx`.
2. In the component:
   - Use `cn` from `src/lib/cn.ts` for class merging.
   - Apply `myText` from `src/lib/text.ts` to every text-bearing element.
   - Support dark mode with `dark:` utilities and visible keyboard focus states.
   - Prefer Radix UI primitives for interactive behavior, and use `min-h-*` rather than fixed heights where stacked Burmese marks need room.
   - Export the component and its public prop types from `src/index.ts`.
3. In the story file, use `title: 'Components/<Name>'` and `tags: ['autodocs']`, with at least a Default story. Add a Long Burmese Text story and a Dark Mode story where they make sense.
4. Add tests covering behavior, keyboard interaction, and props, plus the two required component tests below.
5. Run `npm test`, `npx tsc --noEmit`, `npm run build`, and `npm run check:dist`, and check the component in Storybook.

## Required tests for every component

Every component must include both of these tests:

- **A Burmese-text test.** Render real Myanmar Unicode copy and assert that it is rendered and exposed to users (for example, as visible text or an accessible name). Include checks for `myText` or Burmese layout constraints where relevant.
- **An axe test.** Render the component and run `axe(container)`:

  ```tsx
  import { axe } from 'vitest-axe';

  it('has no accessibility violations', async () => {
    const { container } = render(<MyComponent />);
    expect(await axe(container)).toHaveNoViolations();
  });
  ```

## Shared helpers

- `src/lib/text.ts` — `myText`, the shared Burmese typography class string.
- `src/lib/myanmar.ts` — Myanmar digits, month names, weekday names, and date formatting.
- `src/lib/cn.ts` — `clsx` + `tailwind-merge` class helper.

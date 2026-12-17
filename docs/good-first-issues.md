# Good first issues

Six candidate issues for contributors. Create them on GitHub manually (labels suggested below).

## 1. Add a Checkbox component

Add a Burmese-friendly `Checkbox` that supports accessible labels, checked/unchecked/indeterminate states, keyboard toggling, dark mode, and a visible focus ring. Apply `myText` like the other components and export it from `src/index.ts`. Add Storybook stories plus the required Burmese-text and axe tests.

Suggested labels: `good first issue`, `enhancement`

## 2. Add a Switch component

Add an accessible on/off `Switch`, preferably backed by a Radix UI primitive, with a linked label, disabled state, dark mode, and keyboard support. It should apply `myText` and follow the same API and export conventions as the existing components. Include Storybook stories and both the Burmese-text and axe tests.

Suggested labels: `good first issue`, `enhancement`

## 3. Add a Zawgyi-detection warning

`burmese-ui` is Unicode-only, but it is easy to paste Zawgyi text by mistake and see broken rendering without knowing why. Add a small, dev-friendly helper that detects likely Zawgyi-encoded Burmese text and logs a clear warning without automatically converting the text. Cover common Zawgyi patterns and valid Unicode strings in tests, and document how to use it.

Suggested labels: `good first issue`, `enhancement`

## 4. Add a Myanmar numerals option for `Input type="number"`

Support entering and displaying Myanmar digits in the `Input` component when `type="number"` is used. Add a numerals option (for example `numerals?: 'myanmar' | 'latin'`) that renders Myanmar digits, maps input back to Latin digits for the numeric value, and preserves validation, accessibility, and controlled behavior. Update the prop docs, Storybook examples, and tests.

Suggested labels: `good first issue`, `enhancement`

## 5. Add a Burmese-language docs page

The Storybook docs are currently written in English. Add a Burmese-language introduction and usage page under `src/docs/` covering installation, `burmese-ui/styles.css`, `ToastProvider`, the component list, and the Unicode-only scope. Make sure it renders cleanly in Storybook and is easy to find in the docs navigation, and have a Burmese speaker review the wording.

Suggested labels: `good first issue`, `documentation`

## 6. Add a class prefix to avoid Tailwind conflicts (v0.2)

Apps that use Tailwind can override the kit's `dark:` styles with their own utilities such as `bg-white` because both are plain utilities at equal specificity. Add a configurable class prefix for the kit's Tailwind utilities, update the Vite/Tailwind setup and all component class names, and document the migration for consumers. This is a breaking change planned for v0.2, so include before/after examples and tests that confirm prefixed classes are emitted.

Suggested labels: `good first issue`, `enhancement`, `v0.2`

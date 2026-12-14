# Burmese-friendly React UI Kit — Design

Date: 2026-12-14
Status: approach and design approved by Banyar in conversation; written up here.

## Intent and why
Banyar (junior web developer) wants to try an open source project. Working
assumption (his call to correct): the main payoffs are portfolio proof of
code quality, hands-on open source experience, and credibility with
future clients as he builds an independent software business.

The kit is a small React + TypeScript + Tailwind component library made
for Burmese text. Generic Tailwind kits already exist (shadcn/ui, DaisyUI,
MUI), so the niche is the point: Myanmar Unicode text rendering and
Myanmar locale formats done properly in every component.

## Goals
- 8 components, each done fully: Button, Input, Card, Modal, Select, Toast, Tabs, DatePicker.
- Correct Burmese Unicode rendering in every component (line-height, clipping, font stack).
- DatePicker with Myanmar date and numeral formatting.
- Dark mode and keyboard accessibility on every component.
- Public GitHub repo (MIT, README with screenshots, CONTRIBUTING.md, `good first issue` labels).
- Live docs site built with Storybook.
- Published to npm; auto-publish via GitHub Actions.
- One demo website built with the kit, used as a case study.
- A brag sheet for the project (achievements, tech, results), per Banyar's standing preference.

## Non-goals
- Not a 50-component library. Depth over breadth.
- Not a Zawgyi-encoding solution; Unicode only.
- Not a general design system or Figma kit.

## Anti-goals (failure even if it technically works)
- An abandoned repo with a thin README and no demo.
- Components that look fine in English but clip or misalign Burmese text.
- Shipping many half-finished components instead of a few solid ones.

## Constraints
- Solo developer, AI-assisted ("vibe coding") workflow; target v0.1 in about 2 weeks.
- Must fit his existing stack (React, TypeScript, Vite).

## Approaches considered
1. **Tailwind component kit with Burmese-specific handling (chosen).** Fits his stack, small scope, and has a real niche.
2. **Generic Tailwind UI kit.** Crowded space, nothing to set it apart; rejected.
3. **Contribute to an existing open source project.** Lower risk but less portfolio ownership; kept as a possible later step.

Banyar picked approach 1.

## Decisions made by Claude (his to override)
- Tooling: Vite, Storybook, Vitest, GitHub Actions for CI and npm publish.
- Package name, font choice (a Unicode Burmese font such as Noto Sans Myanmar) and component styling approach (Tailwind classes plus CSS variables for theming) are left to the plan.

## Left to the builder
- Component APIs and file layout.
- Exact accessibility patterns per component (follow WAI-ARIA authoring practices).
- Demo site subject (a small business site is the suggested default).

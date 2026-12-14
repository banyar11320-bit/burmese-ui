# Burmese UI Kit: instructions for coding agents

Read these two files before doing anything:
- `docs/superpowers/specs/2026-12-14-burmese-ui-kit-design.md` (what and why)
- `docs/superpowers/plans/2026-12-14-burmese-ui-kit.md` (14 tasks, in order)

## Rules
- Work one task at a time, in plan order. Stop after each task and report what changed and the test output.
- Follow the steps in each task: failing test first, run it and see it fail, implement, run it and see it pass, then commit.
- Never claim a task is done without running its verification command and showing the output.
- Do not add components or features beyond the 8 in the spec.
- Burmese Unicode only. Every component must apply `myText` and have a Burmese-text test and an axe test.
- Commit after each task with the message given in the plan.
- When the last task is done, `BRAG_SHEET.md` must exist (achievements, tech, results), filled from real output only.
- If a library API differs from the plan (for example react-day-picker v9 formatter names), check the installed types, adapt, and say what you changed.

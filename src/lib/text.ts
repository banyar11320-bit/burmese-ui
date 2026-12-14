/**
 * Baseline classes every component applies to its text.
 *
 * - `font-myanmar`          Unicode Myanmar font stack (Noto Sans Myanmar, Padauk).
 * - `leading-[1.9]`         Room for stacked diacritics, which clip at normal line heights.
 * - `[overflow-wrap:anywhere]` Burmese has no word spacing, so long runs must be breakable.
 */
export const myText = 'font-myanmar leading-[1.9] [overflow-wrap:anywhere]';

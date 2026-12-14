const MYANMAR_DIGITS = '၀၁၂၃၄၅၆၇၈၉';

/** Burmese month names, January first (12 entries). */
export const MYANMAR_MONTHS: readonly string[] = [
  'ဇန်နဝါရီ',
  'ဖေဖော်ဝါရီ',
  'မတ်',
  'ဧပြီ',
  'မေ',
  'ဇွန်',
  'ဇူလိုင်',
  'ဩဂုတ်',
  'စက်တင်ဘာ',
  'အောက်တိုဘာ',
  'နိုဝင်ဘာ',
  'ဒီဇင်ဘာ',
];

/** Short Burmese weekday names, Sunday first (7 entries). */
export const MYANMAR_WEEKDAYS_SHORT: readonly string[] = [
  'နွေ',
  'လာ',
  'ဂါ',
  'ဟူး',
  'ကြာ',
  'သော',
  'နေ',
];

/**
 * Replace Latin digits with Myanmar digits and leave everything else
 * (signs, decimal points, letters, existing Myanmar digits) untouched.
 */
export function toMyanmarDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (digit) => MYANMAR_DIGITS[Number(digit)]);
}

/**
 * Format a local date with Myanmar digits and, by default, the Burmese
 * month name: `၁၄ ဒီဇင်ဘာ ၂၀၂၆`. The `short` format is `၁၄/၁၂/၂၀၂၆`.
 * An invalid `Date` returns `''`.
 */
export function formatMyanmarDate(date: Date, format: 'long' | 'short' = 'long'): string {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';

  const day = toMyanmarDigits(date.getDate());
  const monthIndex = date.getMonth();
  const year = toMyanmarDigits(date.getFullYear());

  if (format === 'short') {
    return `${day}/${toMyanmarDigits(monthIndex + 1)}/${year}`;
  }

  return `${day} ${MYANMAR_MONTHS[monthIndex]} ${year}`;
}

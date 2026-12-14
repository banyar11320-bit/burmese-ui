import { describe, expect, it } from 'vitest';
import {
  MYANMAR_MONTHS,
  MYANMAR_WEEKDAYS_SHORT,
  formatMyanmarDate,
  toMyanmarDigits,
} from './myanmar';

describe('toMyanmarDigits', () => {
  it('converts a whole number', () => {
    expect(toMyanmarDigits(2026)).toBe('၂၀၂၆');
  });

  it('keeps signs and decimal points, converting only digits', () => {
    expect(toMyanmarDigits('-3.5')).toBe('-၃.၅');
  });

  it('converts digits inside mixed text', () => {
    expect(toMyanmarDigits('၁၂ abc 3')).toBe('၁၂ abc ၃');
  });

  it('returns an empty string unchanged', () => {
    expect(toMyanmarDigits('')).toBe('');
  });
});

describe('formatMyanmarDate', () => {
  it('formats a long Burmese date', () => {
    expect(formatMyanmarDate(new Date(2026, 11, 14))).toBe('၁၄ ဒီဇင်ဘာ ၂၀၂၆');
  });

  it('formats a short numeric date', () => {
    expect(formatMyanmarDate(new Date(2026, 11, 14), 'short')).toBe('၁၄/၁၂/၂၀၂၆');
  });

  it('returns an empty string for an invalid date', () => {
    expect(formatMyanmarDate(new Date(NaN))).toBe('');
  });
});

describe('Myanmar calendar name tables', () => {
  it('has 12 months', () => {
    expect(MYANMAR_MONTHS).toHaveLength(12);
  });

  it('has 7 short weekdays', () => {
    expect(MYANMAR_WEEKDAYS_SHORT).toHaveLength(7);
  });
});

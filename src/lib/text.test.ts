import { describe, expect, it } from 'vitest';
import { myText } from './text';

describe('myText', () => {
  it('sets the Burmese font family', () => {
    expect(myText).toContain('font-myanmar');
  });

  it('gives stacked diacritics room with a 1.9 line height', () => {
    expect(myText).toContain('leading-[1.9]');
  });

  it('wraps long unspaced Burmese strings', () => {
    expect(myText).toContain('[overflow-wrap:anywhere]');
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Card, CardBody, CardTitle } from './Card';

describe('Card', () => {
  it('renders its title as a heading at the requested level', () => {
    render(
      <Card>
        <CardTitle as="h3">ကျွန်ုပ်တို့အကြောင်း</CardTitle>
      </Card>,
    );

    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('ကျွန်ုပ်တို့အကြောင်း');
  });

  it('keeps long unspaced Burmese text breakable', () => {
    const longText = 'မြန်မာ'.repeat(200);
    render(
      <Card>
        <CardBody>{longText}</CardBody>
      </Card>,
    );

    expect(screen.getByText(longText).className).toContain('[overflow-wrap:anywhere]');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Card>
        <CardTitle>ကျွန်ုပ်တို့အကြောင်း</CardTitle>
        <CardBody>မြန်မာစာ ဝက်ဘ်ဆိုက်များအတွက် အစိတ်အပိုင်းများ။</CardBody>
      </Card>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});

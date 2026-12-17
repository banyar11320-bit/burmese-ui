import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { MYANMAR_WEEKDAYS_SHORT } from '../../lib/myanmar';
import { DatePicker } from './DatePicker';

const value = new Date(2026, 11, 14);
const label = 'ရက်စွဲ';

function trigger() {
  return screen.getByRole('button', { name: label });
}

describe('DatePicker', () => {
  it('shows the selected date in Myanmar format on the trigger', () => {
    render(<DatePicker label={label} value={value} />);

    expect(screen.getByText('၁၄ ဒီဇင်ဘာ ၂၀၂၆')).toBeInTheDocument();
  });

  it('shows a Burmese month caption and Myanmar day digits', async () => {
    const user = userEvent.setup();
    render(<DatePicker label={label} value={value} />);

    await user.click(trigger());

    expect(await screen.findByText('ဒီဇင်ဘာ ၂၀၂၆')).toBeInTheDocument();
    expect(screen.getByText('၁၅')).toBeInTheDocument();
  });

  it('renders weekday headers from MYANMAR_WEEKDAYS_SHORT', async () => {
    const user = userEvent.setup();
    render(<DatePicker label={label} value={value} />);

    await user.click(trigger());

    for (const weekday of MYANMAR_WEEKDAYS_SHORT) {
      expect(screen.getAllByText(weekday).length).toBeGreaterThan(0);
    }
  });

  it('calls onChange with the clicked day', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker label={label} value={value} onChange={onChange} />);

    await user.click(trigger());
    await user.click(screen.getByText('၁၅'));

    expect(onChange).toHaveBeenCalledWith(new Date(2026, 11, 15));
  });

  it('moves focus to the next day with ArrowRight', async () => {
    const user = userEvent.setup();
    render(<DatePicker label={label} value={value} />);

    await user.click(trigger());
    screen.getByText('၁၄').focus();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByText('၁၅')).toHaveFocus();
  });

  it('disables days before minDate', async () => {
    const user = userEvent.setup();
    render(<DatePicker label={label} value={value} minDate={new Date(2026, 11, 10)} />);

    await user.click(trigger());

    expect(screen.getByText('၉')).toBeDisabled();
  });

  it('shows Latin numerals when numerals="latin"', () => {
    render(<DatePicker label={label} value={value} numerals="latin" />);

    expect(trigger()).toHaveTextContent('14');
    expect(trigger()).not.toHaveTextContent('၁၄');
  });

  it('treats an invalid date as unset and never renders NaN', () => {
    render(<DatePicker label={label} value={new Date(NaN)} />);

    expect(trigger()).toHaveTextContent('ရက်စွဲ ရွေးပါ');
    expect(trigger().textContent).not.toContain('NaN');
  });

  it('renders identical server HTML across renders and links the label to the trigger', () => {
    const first = renderToString(<DatePicker label={label} value={value} />);
    const second = renderToString(<DatePicker label={label} value={value} />);

    expect(first).toBe(second);

    const container = document.createElement('div');
    container.innerHTML = first;
    const labelElement = container.querySelector('label');
    const triggerElement = container.querySelector('button');
    expect(labelElement?.getAttribute('for')).toBeTruthy();
    expect(labelElement?.getAttribute('for')).toBe(triggerElement?.id);
  });

  it('has no accessibility violations', async () => {
    const user = userEvent.setup();
    // The trigger and its label live in page content, so mount inside a landmark.
    const { baseElement } = render(
      <main>
        <DatePicker label={label} value={value} />
      </main>,
    );

    await user.click(trigger());
    await screen.findByText('ဒီဇင်ဘာ ၂၀၂၆');

    expect(await axe(baseElement)).toHaveNoViolations();
  });
});

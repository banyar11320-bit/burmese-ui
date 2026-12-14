import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Input } from './Input';

describe('Input', () => {
  it('links its label to the input', () => {
    render(<Input label="အမည်" />);

    expect(screen.getByLabelText('အမည်')).toBeInstanceOf(HTMLInputElement);
  });

  it('keeps typed Burmese text', async () => {
    const user = userEvent.setup();
    render(<Input label="အမည်" />);

    const input = screen.getByLabelText('အမည်');
    await user.type(input, 'မင်္ဂလာပါ');

    expect(input).toHaveValue('မင်္ဂလာပါ');
  });

  it('wires an error message to the input', () => {
    render(<Input label="အမည်" error="လိုအပ်ပါသည်" />);

    const input = screen.getByLabelText('အမည်');
    expect(input).toHaveAttribute('aria-invalid', 'true');

    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy as string)).toHaveTextContent('လိုအပ်ပါသည်');
  });

  it('sizes by minimum height and leaves room for stacked diacritics', () => {
    render(<Input label="အမည်" />);

    const input = screen.getByLabelText('အမည်');
    expect(input.className).toContain('min-h-');
    expect(input.className).not.toMatch(/(^|\s)h-\d/);
    expect(input.className).toContain('leading-[1.9]');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Input label="အမည်" hint="အမည်အပြည့်အစုံကို ရေးပါ" />);

    expect(await axe(container)).toHaveNoViolations();
  });
});

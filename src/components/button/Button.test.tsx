import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Button } from './Button';

const label = 'ကျေးဇူးတင်ပါတယ်';

describe('Button', () => {
  it('renders a button with Burmese text as its accessible name', () => {
    render(<Button>{label}</Button>);

    expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
  });

  it('sizes by minimum height and leaves room for stacked diacritics', () => {
    render(<Button>{label}</Button>);

    const button = screen.getByRole('button', { name: label });
    expect(button.className).toContain('min-h-');
    expect(button.className).not.toMatch(/(^|\s)h-\d/);
    expect(button.className).toContain('leading-[1.9]');
  });

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button disabled onClick={onClick}>
        {label}
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: label }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('calls onClick once when Enter is pressed', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={onClick}>{label}</Button>);

    screen.getByRole('button', { name: label }).focus();
    await user.keyboard('{Enter}');

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick once when Space is pressed', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={onClick}>{label}</Button>);

    screen.getByRole('button', { name: label }).focus();
    await user.keyboard(' ');

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('shows a visible focus ring', () => {
    render(<Button>{label}</Button>);

    expect(screen.getByRole('button', { name: label }).className).toContain(
      'focus-visible:ring-2',
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Button>{label}</Button>);

    expect(await axe(container)).toHaveNoViolations();
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Select } from './Select';

const options = [
  { value: 'tea', label: 'လက်ဖက်ရည်' },
  { value: 'coffee', label: 'ကော်ဖီ' },
  { value: 'juice', label: 'သစ်သီးဖျော်ရည်' },
];

const label = 'အချိုရည်';

function renderSelect(props: Partial<React.ComponentProps<typeof Select>> = {}) {
  return render(<Select label={label} options={options} {...props} />);
}

describe('Select', () => {
  it('selects the next option with the keyboard', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ onValueChange });

    const trigger = screen.getByRole('combobox', { name: label });
    trigger.focus();
    expect(trigger).toHaveFocus();

    await user.keyboard('{Enter}');
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');

    expect(onValueChange).toHaveBeenCalledWith('coffee');
  });

  it('shows Burmese option labels when opened', async () => {
    const user = userEvent.setup();
    renderSelect();

    await user.click(screen.getByRole('combobox', { name: label }));

    expect(await screen.findByRole('option', { name: 'လက်ဖက်ရည်' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'ကော်ဖီ' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'သစ်သီးဖျော်ရည်' })).toBeInTheDocument();
  });

  it('disables the trigger and explains when there are no options', () => {
    expect(() => renderSelect({ options: [] })).not.toThrow();

    expect(screen.getByRole('combobox', { name: label })).toBeDisabled();
    expect(screen.getByText('ရွေးချယ်စရာမရှိပါ')).toBeInTheDocument();
  });

  it('sizes the trigger by minimum height, not a fixed height', () => {
    renderSelect();

    const trigger = screen.getByRole('combobox', { name: label });
    expect(trigger.className).toContain('min-h-');
    expect(trigger.className).not.toMatch(/(^|\s)h-\d/);
  });

  it('has no accessibility violations', async () => {
    const { container } = renderSelect();

    expect(await axe(container)).toHaveNoViolations();
  });
});

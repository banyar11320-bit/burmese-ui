import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Modal } from './Modal';

const title = 'အတည်ပြုရန်';

function Harness({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        ဖွင့်ရန်
      </button>
      <Modal
        open={open}
        onOpenChange={(next) => {
          onOpenChange?.(next);
          setOpen(next);
        }}
        title={title}
        description="ဤလုပ်ဆောင်ချက်ကို အတည်ပြုလိုပါသလား။"
      >
        <button type="button">အတည်ပြု</button>
      </Modal>
    </div>
  );
}

describe('Modal', () => {
  it('opens a dialog named by its Burmese title', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole('button', { name: 'ဖွင့်ရန်' }));

    expect(screen.getByRole('dialog', { name: title })).toBeInTheDocument();
  });

  it('asks to close when Escape is pressed', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Harness onOpenChange={onOpenChange} />);

    await user.click(screen.getByRole('button', { name: 'ဖွင့်ရန်' }));
    await screen.findByRole('dialog', { name: title });
    await user.keyboard('{Escape}');

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('returns focus to the trigger after closing', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const trigger = screen.getByRole('button', { name: 'ဖွင့်ရန်' });
    await user.click(trigger);
    await screen.findByRole('dialog', { name: title });
    await user.keyboard('{Escape}');

    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it('keeps Tab focus inside the dialog', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole('button', { name: 'ဖွင့်ရန်' }));
    const dialog = await screen.findByRole('dialog', { name: title });

    await user.tab();
    await user.tab();
    await user.tab();

    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('has no accessibility violations', async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<Harness />);

    await user.click(screen.getByRole('button', { name: 'ဖွင့်ရန်' }));
    await screen.findByRole('dialog', { name: title });

    expect(await axe(baseElement)).toHaveNoViolations();
  });
});

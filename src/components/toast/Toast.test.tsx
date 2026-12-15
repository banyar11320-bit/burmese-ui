import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { ToastProvider, useToast } from './Toast';

// Long enough that Radix never auto-dismisses a toast mid-test.
const LONG = 600_000;

let api: ReturnType<typeof useToast> | undefined;

function Capture() {
  api = useToast();
  return null;
}

const title = 'သိမ်းဆည်းပြီးပါပြီ';

describe('Toast', () => {
  it('shows a toast title and returns its id', async () => {
    const user = userEvent.setup();
    let id = '';

    render(
      <ToastProvider>
        <Capture />
        <button
          type="button"
          onClick={() => {
            id = api!.toast({ title, duration: LONG });
          }}
        >
          သိမ်းရန်
        </button>
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'သိမ်းရန်' }));

    expect(await screen.findByText(title)).toBeInTheDocument();
    expect(typeof id).toBe('string');
    expect(id).not.toBe('');
  });

  it('removes a toast when dismissed by id', async () => {
    const user = userEvent.setup();
    let id = '';

    render(
      <ToastProvider>
        <Capture />
        <button
          type="button"
          onClick={() => {
            id = api!.toast({ title, duration: LONG });
          }}
        >
          သိမ်းရန်
        </button>
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'သိမ်းရန်' }));
    expect(await screen.findByText(title)).toBeInTheDocument();

    act(() => api!.dismiss(id));

    await waitFor(() => expect(screen.queryByText(title)).not.toBeInTheDocument());
  });

  it('renders five toasts called in a row', async () => {
    const user = userEvent.setup();
    const titles = ['ပထမ', 'ဒုတိယ', 'တတိယ', 'စတုတ္ထ', 'ပဉ္စမ'];

    render(
      <ToastProvider>
        <Capture />
        <button
          type="button"
          onClick={() => {
            titles.forEach((item) => api!.toast({ title: item, duration: LONG }));
          }}
        >
          ငါးခု ဖွင့်ရန်
        </button>
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'ငါးခု ဖွင့်ရန်' }));

    for (const item of titles) {
      expect(await screen.findByText(item)).toBeInTheDocument();
    }
  });

  it('wraps a very long Burmese description', async () => {
    const user = userEvent.setup();
    const description = 'မြန်မာ'.repeat(200);

    render(
      <ToastProvider>
        <Capture />
        <button
          type="button"
          onClick={() => {
            api!.toast({ title: 'သတိပေးချက်', description, duration: LONG });
          }}
        >
          သတိပေးချက် ဖွင့်ရန်
        </button>
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'သတိပေးချက် ဖွင့်ရန်' }));

    const descriptionNode = await screen.findByText(description);
    expect(descriptionNode.className).toContain('[overflow-wrap:anywhere]');
  });

  it('has no accessibility violations', async () => {
    const user = userEvent.setup();
    const { baseElement } = render(
      <ToastProvider>
        <Capture />
        <button
          type="button"
          onClick={() => {
            api!.toast({ title, description: 'ပြောင်းလဲမှုများ သိမ်းဆည်းပြီးပါပြီ', duration: LONG });
          }}
        >
          သိမ်းရန်
        </button>
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'သိမ်းရန်' }));
    await screen.findByText(title);

    expect(await axe(baseElement)).toHaveNoViolations();
  });
});

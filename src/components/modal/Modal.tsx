import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export interface ModalProps {
  /** Controlled open state. */
  open: boolean;
  /** Called when Radix asks to open or close (Escape, overlay click, close button). */
  onOpenChange: (open: boolean) => void;
  /** Dialog title, used as the accessible name. */
  title: string;
  /** Optional description, linked with `aria-describedby`. */
  description?: string;
  children: ReactNode;
}

export function Modal({ open, onOpenChange, title, description, children }: ModalProps) {
  // `Modal` is fully controlled and has no `Dialog.Trigger` slot, so Radix
  // cannot know what opened it. Remember the focused element ourselves and
  // hand focus back to it when the dialog closes.
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocusRef.current?.focus();
          }}
          // Radix warns when a dialog has no description; an explicit
          // undefined `aria-describedby` silences it while leaving the
          // description link (set from context) intact when one exists.
          {...(description ? {} : { 'aria-describedby': undefined })}
          className={cn(
            'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 ' +
              'rounded-xl border border-slate-200 bg-white p-6 shadow-xl focus:outline-none ' +
              'dark:border-slate-800 dark:bg-slate-900',
          )}
        >
          <Dialog.Title
            className={cn('text-lg font-semibold text-slate-900 dark:text-slate-100', myText)}
          >
            {title}
          </Dialog.Title>
          {description && (
            <Dialog.Description
              className={cn('mt-1 text-sm text-slate-600 dark:text-slate-400', myText)}
            >
              {description}
            </Dialog.Description>
          )}
          <div className="mt-4">{children}</div>
          <Dialog.Close
            aria-label="ပိတ်ရန်"
            className={cn(
              'absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md ' +
                'text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 ' +
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
                'dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100',
              myText,
            )}
          >
            ×
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

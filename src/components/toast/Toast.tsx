import * as ToastPrimitive from '@radix-ui/react-toast';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export type ToastVariant = 'info' | 'success' | 'error';

export interface ToastOptions {
  title: string;
  description?: string;
  /** Defaults to `info`. */
  variant?: ToastVariant;
  /** Auto-dismiss delay in milliseconds. Defaults to 5000. */
  duration?: number;
}

export interface ToastApi {
  /** Show a toast and return its id. */
  toast: (options: ToastOptions) => string;
  /** Remove a toast by id. */
  dismiss: (id: string) => void;
}

interface ToastRecord extends ToastOptions {
  id: string;
}

const DEFAULT_DURATION = 5000;
const DEFAULT_VARIANT: ToastVariant = 'info';

const ToastContext = createContext<ToastApi | null>(null);

const variantClasses: Record<ToastVariant, string> = {
  info: 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900',
  success: 'border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-950',
  error: 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950',
};

const accentClasses: Record<ToastVariant, string> = {
  info: 'bg-blue-500',
  success: 'bg-green-500',
  error: 'bg-red-500',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const nextId = useRef(0);

  const toast = useCallback((options: ToastOptions): string => {
    nextId.current += 1;
    const id = `toast-${nextId.current}`;
    setToasts((prev) => [...prev, { variant: DEFAULT_VARIANT, ...options, id }]);
    return id;
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const api = useMemo<ToastApi>(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        {toasts.map((item) => {
          const variant = item.variant ?? DEFAULT_VARIANT;

          return (
            <ToastPrimitive.Root
              key={item.id}
              duration={item.duration ?? DEFAULT_DURATION}
              onOpenChange={(open) => {
                if (!open) dismiss(item.id);
              }}
              className={cn(
                'pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden ' +
                  'rounded-lg border p-4 pl-5 shadow-lg',
                variantClasses[variant],
              )}
            >
              <span
                aria-hidden="true"
                className={cn('absolute inset-y-0 left-0 w-1', accentClasses[variant])}
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <ToastPrimitive.Title
                  className={cn('text-sm font-semibold text-slate-900 dark:text-slate-100', myText)}
                >
                  {item.title}
                </ToastPrimitive.Title>
                {item.description && (
                  <ToastPrimitive.Description
                    className={cn('text-sm text-slate-600 dark:text-slate-300', myText)}
                  >
                    {item.description}
                  </ToastPrimitive.Description>
                )}
              </div>
              <ToastPrimitive.Close
                aria-label="ပိတ်ရန်"
                className={cn(
                  'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md ' +
                    'text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 ' +
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
                    'dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100',
                )}
              >
                ×
              </ToastPrimitive.Close>
            </ToastPrimitive.Root>
          );
        })}
        <ToastPrimitive.Viewport
          label="အသိပေးချက်များ"
          className="fixed bottom-0 right-0 z-50 flex w-full max-w-sm flex-col gap-2 p-4 outline-none"
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }

  return context;
}

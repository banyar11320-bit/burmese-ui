import * as React from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label, linked to the input with `htmlFor`. */
  label: string;
  /** Optional helper text, linked with `aria-describedby`. */
  hint?: string;
  /** Error message. When set, the input is marked `aria-invalid` and described by it. */
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, className, id, ...props },
  ref,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className={cn('text-sm font-medium text-slate-900 dark:text-slate-100', myText)}
      >
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'min-h-11 w-full rounded-md border bg-white px-3 py-2 text-base text-slate-900 shadow-sm ' +
            'placeholder:text-slate-400 ' +
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
            'disabled:cursor-not-allowed disabled:opacity-50 ' +
            'dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus-visible:ring-blue-400',
          error
            ? 'border-red-500 focus-visible:ring-red-500 dark:border-red-400'
            : 'border-slate-300 dark:border-slate-700',
          myText,
          className,
        )}
        {...props}
      />
      {hint && (
        <p id={hintId} className={cn('text-sm text-slate-600 dark:text-slate-400', myText)}>
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className={cn('text-sm text-red-600 dark:text-red-400', myText)}
        >
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

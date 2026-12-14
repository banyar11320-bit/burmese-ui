import * as React from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. Defaults to `primary`. */
  variant?: ButtonVariant;
  /** Control height. Defaults to `md`. */
  size?: ButtonSize;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium ' +
  'transition-colors cursor-pointer ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
  'disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-blue-600 text-white hover:bg-blue-700 ' +
    'focus-visible:ring-blue-500 focus-visible:ring-offset-white ' +
    'dark:bg-blue-500 dark:hover:bg-blue-400 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-slate-950',
  secondary:
    'bg-slate-100 text-slate-900 hover:bg-slate-200 ' +
    'focus-visible:ring-slate-400 focus-visible:ring-offset-white ' +
    'dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus-visible:ring-slate-500 dark:focus-visible:ring-offset-slate-950',
  ghost:
    'bg-transparent text-slate-900 hover:bg-slate-100 ' +
    'focus-visible:ring-slate-400 focus-visible:ring-offset-white ' +
    'dark:text-slate-100 dark:hover:bg-slate-800 dark:focus-visible:ring-slate-500 dark:focus-visible:ring-offset-slate-950',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-11 px-4 text-base',
  lg: 'min-h-12 px-6 text-lg',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(base, variants[variant], sizes[size], myText, className)}
      {...props}
    />
  );
});

Button.displayName = 'Button';

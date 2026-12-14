import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white shadow-sm ' +
          'dark:border-slate-800 dark:bg-slate-900',
        className,
      )}
      {...props}
    />
  );
}

export interface CardTitleProps {
  /** Heading level to render. Defaults to `h3`. */
  as?: 'h2' | 'h3' | 'h4';
  children: ReactNode;
  className?: string;
}

export function CardTitle({ as: Heading = 'h3', children, className }: CardTitleProps) {
  return (
    <Heading
      className={cn(
        'px-4 pt-4 text-lg font-semibold text-slate-900 dark:text-slate-100',
        myText,
        className,
      )}
    >
      {children}
    </Heading>
  );
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('p-4 text-base text-slate-700 dark:text-slate-300', myText, className)}
      {...props}
    />
  );
}

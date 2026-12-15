import * as Popover from '@radix-ui/react-popover';
import { useState } from 'react';
import { DayPicker, getDefaultClassNames, type Matcher } from 'react-day-picker';
import { cn } from '../../lib/cn';
import {
  MYANMAR_MONTHS,
  MYANMAR_WEEKDAYS_SHORT,
  formatMyanmarDate,
  toMyanmarDigits,
} from '../../lib/myanmar';
import { myText } from '../../lib/text';
import { Button } from '../button/Button';

export interface DatePickerProps {
  /** Visible label, linked to the trigger. */
  label: string;
  /** Selected date. An invalid `Date` is treated as unset. */
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  /** Days before this date are disabled. */
  minDate?: Date;
  /** Days after this date are disabled. */
  maxDate?: Date;
  /** Digit style for the trigger and calendar. Defaults to `myanmar`. */
  numerals?: 'myanmar' | 'latin';
}

const PLACEHOLDER = 'ရက်စွဲ ရွေးပါ';

function isValidDate(date: Date | undefined): date is Date {
  return date instanceof Date && !Number.isNaN(date.getTime());
}

function formatTriggerDate(date: Date, numerals: NonNullable<DatePickerProps['numerals']>): string {
  if (numerals === 'latin') {
    return `${date.getDate()} ${MYANMAR_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }

  return formatMyanmarDate(date);
}

const defaultClassNames = getDefaultClassNames();

const navButtonClasses =
  'inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 ' +
  'text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
  'disabled:opacity-40 ' +
  'dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100';

const calendarClassNames = {
  ...defaultClassNames,
  root: cn(defaultClassNames.root, 'p-3'),
  months: cn(defaultClassNames.months, 'relative flex gap-4'),
  month: cn(defaultClassNames.month, 'flex flex-col gap-2'),
  month_caption: cn(
    defaultClassNames.month_caption,
    'flex h-9 items-center justify-center',
  ),
  caption_label: cn(
    defaultClassNames.caption_label,
    'text-sm font-semibold text-slate-900 dark:text-slate-100',
    myText,
  ),
  nav: cn(
    defaultClassNames.nav,
    'absolute inset-x-0 top-0 z-10 flex items-center justify-between',
  ),
  button_previous: cn(defaultClassNames.button_previous, navButtonClasses),
  button_next: cn(defaultClassNames.button_next, navButtonClasses),
  chevron: cn(defaultClassNames.chevron, 'h-4 w-4'),
  month_grid: cn(defaultClassNames.month_grid, 'w-full border-collapse'),
  weekday: cn(
    defaultClassNames.weekday,
    'w-9 pb-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400',
    myText,
  ),
  day: cn(defaultClassNames.day, 'p-0 text-center align-middle'),
  day_button: cn(
    defaultClassNames.day_button,
    'inline-flex h-9 w-9 items-center justify-center rounded-md text-sm text-slate-900 ' +
      'transition-colors hover:bg-slate-100 ' +
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
      'dark:text-slate-100 dark:hover:bg-slate-800',
    myText,
  ),
  selected: cn(
    defaultClassNames.selected,
    '[&>button]:bg-blue-600 [&>button]:text-white [&>button]:hover:bg-blue-700 ' +
      'dark:[&>button]:bg-blue-500 dark:[&>button]:text-white dark:[&>button]:hover:bg-blue-400',
  ),
  today: cn(
    defaultClassNames.today,
    '[&>button]:font-semibold [&>button]:text-blue-600 dark:[&>button]:text-blue-400',
  ),
  outside: cn(
    defaultClassNames.outside,
    '[&>button]:text-slate-300 dark:[&>button]:text-slate-600',
  ),
  disabled: cn(
    defaultClassNames.disabled,
    '[&>button]:cursor-not-allowed [&>button]:opacity-40',
  ),
};

export function DatePicker({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  numerals = 'myanmar',
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [triggerId] = useState(() => `date-picker-${Math.random().toString(36).slice(2, 9)}`);

  const selected = isValidDate(value) ? value : undefined;
  const latin = numerals === 'latin';
  const digits = latin ? (input: string | number) => String(input) : toMyanmarDigits;

  const disabledMatchers: Matcher[] = [];
  if (isValidDate(minDate)) disabledMatchers.push({ before: minDate });
  if (isValidDate(maxDate)) disabledMatchers.push({ after: maxDate });

  const triggerLabel = selected ? formatTriggerDate(selected, numerals) : PLACEHOLDER;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={triggerId}
        className={cn('text-sm font-medium text-slate-900 dark:text-slate-100', myText)}
      >
        {label}
      </label>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <Button
            id={triggerId}
            variant="secondary"
            aria-haspopup="dialog"
            className={cn(
              'w-full justify-between border border-slate-300 bg-white px-3 font-normal shadow-sm ' +
                'dark:border-slate-700 dark:bg-slate-900',
            )}
          >
            <span
              className={cn(
                'truncate',
                selected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500',
                myText,
              )}
            >
              {triggerLabel}
            </span>
            <span aria-hidden="true" className="text-slate-500 dark:text-slate-400">
              ▾
            </span>
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            aria-label={`${label} ပြက္ခဒိန်`}
            className={cn(
              'z-50 rounded-lg border border-slate-200 bg-white shadow-lg ' +
                'dark:border-slate-800 dark:bg-slate-900',
            )}
          >
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={(date) => {
                onChange?.(date);
                setOpen(false);
              }}
              defaultMonth={selected ?? new Date()}
              disabled={disabledMatchers.length > 0 ? disabledMatchers : undefined}
              formatters={{
                formatCaption: (month) =>
                  `${MYANMAR_MONTHS[month.getMonth()]} ${digits(month.getFullYear())}`,
                formatDay: (date) => digits(date.getDate()),
                formatWeekdayName: (weekday) => MYANMAR_WEEKDAYS_SHORT[weekday.getDay()],
              }}
              autoFocus
              classNames={calendarClassNames}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

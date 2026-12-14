import * as SelectPrimitive from '@radix-ui/react-select';
import { useId } from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  /** Visible label, used as the trigger's accessible name. */
  label: string;
  /** Choices to show. An empty array disables the trigger. */
  options: SelectOption[];
  /** Controlled selected value. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Text shown before a value is chosen. */
  placeholder?: string;
}

export function Select({
  label,
  options,
  value,
  onValueChange,
  placeholder = 'ရွေးပါ',
}: SelectProps) {
  const triggerId = useId();
  const isEmpty = options.length === 0;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={triggerId}
        className={cn('text-sm font-medium text-slate-900 dark:text-slate-100', myText)}
      >
        {label}
      </label>
      <SelectPrimitive.Root
        value={value}
        onValueChange={onValueChange}
        disabled={isEmpty}
      >
        <SelectPrimitive.Trigger
          id={triggerId}
          className={cn(
            'inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-md border ' +
              'border-slate-300 bg-white px-3 py-2 text-base text-slate-900 shadow-sm ' +
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
              'disabled:cursor-not-allowed disabled:opacity-50 ' +
              'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus-visible:ring-blue-400',
            myText,
          )}
        >
          <SelectPrimitive.Value placeholder={isEmpty ? 'ရွေးချယ်စရာမရှိပါ' : placeholder} />
          <SelectPrimitive.Icon className="text-slate-500 dark:text-slate-400">
            ▾
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        {!isEmpty && (
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              position="popper"
              sideOffset={4}
              className={cn(
                'z-50 max-h-64 min-w-[var(--radix-select-trigger-width)] overflow-auto ' +
                  'rounded-md border border-slate-200 bg-white p-1 shadow-lg ' +
                  'dark:border-slate-800 dark:bg-slate-900',
              )}
            >
              <SelectPrimitive.Viewport>
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    className={cn(
                      'relative flex cursor-pointer select-none items-center rounded px-3 py-2 text-sm ' +
                        'text-slate-900 outline-none ' +
                        'data-[highlighted]:bg-slate-100 data-[highlighted]:text-slate-900 ' +
                        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ' +
                        'dark:text-slate-100 dark:data-[highlighted]:bg-slate-800',
                      myText,
                    )}
                  >
                    <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        )}
      </SelectPrimitive.Root>
    </div>
  );
}

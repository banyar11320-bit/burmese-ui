import * as TabsPrimitive from '@radix-ui/react-tabs';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { myText } from '../../lib/text';

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  /** Tabs in display order. */
  tabs: TabItem[];
  /** Value of the initially selected tab. Defaults to the first tab. */
  defaultValue?: string;
}

export function Tabs({ tabs, defaultValue }: TabsProps) {
  return (
    <TabsPrimitive.Root
      defaultValue={defaultValue ?? tabs[0]?.value}
      className="flex flex-col gap-3"
    >
      <TabsPrimitive.List
        className={cn(
          'inline-flex w-fit flex-wrap gap-1 rounded-lg bg-slate-100 p-1 ' +
            'dark:bg-slate-800',
        )}
      >
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger
            key={tab.value}
            value={tab.value}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors ' +
                'hover:text-slate-900 ' +
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
                'data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm ' +
                'dark:text-slate-400 dark:hover:text-slate-100 ' +
                'dark:data-[state=active]:bg-slate-950 dark:data-[state=active]:text-slate-100',
              myText,
            )}
          >
            {tab.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {tabs.map((tab) => (
        <TabsPrimitive.Content
          key={tab.value}
          value={tab.value}
          className={cn(
            'rounded-lg border border-slate-200 bg-white p-4 text-base text-slate-700 ' +
              'dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
            myText,
          )}
        >
          {tab.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}

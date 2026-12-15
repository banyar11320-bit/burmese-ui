import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { myText } from '../lib/text';

const WRAPPING_SAMPLE =
  'မြန်မာစာသည်စကားလုံးများအကြားကွက်လပ်မထားဘဲရေးသားသောကြောင့်ရှည်လျားသောစာသားများသည်ကွန်တိန်နာကိုကျော်လွန်၍ထွက်သွားနိုင်ပါသည်';

const LINE_HEIGHT_SAMPLE =
  'မြန်မာစာတွင် ဗျည်း၊ သရနှင့် အသံအမှတ်အသားများသည် အပေါ်နှင့် အောက် နှစ်ဖက်စလုံးတွင် ထပ်ဆင့်နေသည်။';

function Panel({
  label,
  tone,
  children,
}: {
  label: string;
  tone: 'wrong' | 'right';
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2 rounded-lg border p-4',
        tone === 'wrong'
          ? 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950/40'
          : 'border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-950/40',
      )}
    >
      <p
        className={cn(
          'text-xs font-semibold uppercase tracking-wide',
          tone === 'wrong'
            ? 'text-red-700 dark:text-red-300'
            : 'text-green-700 dark:text-green-300',
        )}
      >
        {tone === 'wrong' ? '✗ ' : '✓ '}
        {label}
      </p>
      <div className="h-24 overflow-hidden rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        {children}
      </div>
    </div>
  );
}

/**
 * Side-by-side examples used by the `Burmese.mdx` docs page. Keeping this in a
 * `.tsx` file (rather than inline in MDX) lets Tailwind see the class names.
 */
export function BurmeseTextComparison({ variant }: { variant: 'line-height' | 'wrapping' }) {
  if (variant === 'line-height') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <Panel label="leading-none — marks collide and clip" tone="wrong">
          <p className="text-lg leading-none">{LINE_HEIGHT_SAMPLE}</p>
        </Panel>
        <Panel label="myText — leading-[1.9] gives marks room" tone="right">
          <p className={cn('text-lg', myText)}>{LINE_HEIGHT_SAMPLE}</p>
        </Panel>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Panel label="No overflow-wrap — one long word overflows" tone="wrong">
        <p className="text-sm leading-[1.9]">{WRAPPING_SAMPLE}</p>
      </Panel>
      <Panel label="myText — [overflow-wrap:anywhere] wraps" tone="right">
        <p className={cn('text-sm', myText)}>{WRAPPING_SAMPLE}</p>
      </Panel>
    </div>
  );
}

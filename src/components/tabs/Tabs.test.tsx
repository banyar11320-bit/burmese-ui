import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Tabs } from './Tabs';

const tabs = [
  { value: 'menu', label: 'မီနူး', content: <p>လက်ဖက်ရည် နှင့် မုန့်များ</p> },
  { value: 'about', label: 'ကျွန်ုပ်တို့အကြောင်း', content: <p>ဆိုင်အကြောင်း အချက်အလက်</p> },
  { value: 'contact', label: 'ဆက်သွယ်ရန်', content: <p>ဖုန်းနံပါတ်</p> },
];

describe('Tabs', () => {
  it('renders a tablist, one tab per item and a tab panel', () => {
    render(<Tabs tabs={tabs} />);

    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(tabs.length);
    expect(screen.getByRole('tabpanel')).toBeInTheDocument();
  });

  it('moves focus and selection to the next tab with ArrowRight', async () => {
    const user = userEvent.setup();
    render(<Tabs tabs={tabs} />);

    const [first, second] = screen.getAllByRole('tab');
    first.focus();
    expect(first).toHaveFocus();

    await user.keyboard('{ArrowRight}');

    expect(second).toHaveFocus();
    expect(second).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('ဆိုင်အကြောင်း အချက်အလက်');
  });

  it('uses the Burmese labels as tab names', () => {
    render(<Tabs tabs={tabs} />);

    expect(screen.getByRole('tab', { name: 'မီနူး' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'ကျွန်ုပ်တို့အကြောင်း' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'ဆက်သွယ်ရန်' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Tabs tabs={tabs} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});

import Link from "next/link";
import { Card, CardBody, CardTitle, Tabs, type TabItem } from "burmese-ui";

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

const hotTeas: MenuItem[] = [
  {
    name: "ရွှေလက်ဖက်ရည်",
    price: "၁,၂၀၀ ကျပ်",
    description: "နို့ဆီအနှစ်နှင့် လက်ဖက်ရည်ချိုချို ရောစပ်ထားသော ဆိုင်ရဲ့ အထူးဖျော်စပ်။",
  },
  {
    name: "လက်ဖက်ရည်အချို",
    price: "၁,၀၀၀ ကျပ်",
    description: "ချိုနှစ်သက်သူများအတွက် နို့ဆီပိုထည့်ထားသော ပူပူနွေးနွေး လက်ဖက်ရည်။",
  },
  {
    name: "လက်ဖက်ရည်ခါး",
    price: "၈၀၀ ကျပ်",
    description: "နို့ဆီမပါဘဲ လက်ဖက်ရည်ရွက်ကို ပြင်းပြင်းဖျော်ထားသော ခါးသက်သက် အရသာ။",
  },
  {
    name: "လက်ဖက်ရည်အစိမ်း",
    price: "၇၀၀ ကျပ်",
    description: "လက်ဖက်ရွက်စိမ်းကို နွေးနွေးဖျော်ထားပြီး ပျားရည်အနည်းငယ်ထည့်ထားသည်။",
  },
];

const coldDrinks: MenuItem[] = [
  {
    name: "ရေခဲနို့လက်ဖက်ရည်",
    price: "၁,၅၀၀ ကျပ်",
    description: "ရေခဲတုံးများနှင့် နို့ဆီအနှစ်ထပ်ထားသော အေးမြသော လက်ဖက်ရည်။",
  },
  {
    name: "သံပုရာရည်",
    price: "၁,၀၀၀ ကျပ်",
    description: "လတ်ဆတ်သော သံပုရာသီးနှင့် ပျားရည်ကို ရေခဲရောထားသော အအေးဓာတ်စာ။",
  },
  {
    name: "သောက်ရည်",
    price: "၁,၂၀၀ ကျပ်",
    description: "ကြံရည်ကို သံပုရာရွက်နှင့် အနည်းငယ်ရောပြီး ရေခဲနှင့်တိုက်ထားသည်။",
  },
];

const snacks: MenuItem[] = [
  {
    name: "ဆီကြော်မုန့်",
    price: "၅၀၀ ကျပ်",
    description: "လက်ဖက်ရည်နှင့် တွဲဖက်ရန် ကြွပ်ရွရွ ဆီကြော်မုန့်လေး။",
  },
  {
    name: "ပဲကြော်",
    price: "၆၀၀ ကျပ်",
    description: "ကုလားပဲနှင့် ကြက်သွန်နီ ရောကြော်ထားသော ပူပူလောင်းလောင်း ပဲကြော်။",
  },
  {
    name: "ကောက်ညှင်းပေါင်း",
    price: "၁,၀၀၀ ကျပ်",
    description: "အုန်းသီးနှင့် ပဲပြုတ်ထည့်ထားသော နူးညံ့ချိုမြိန်သည့် ကောက်ညှင်းပေါင်း။",
  },
  {
    name: "အာလူးကြော်",
    price: "၈၀၀ ကျပ်",
    description: "အချိုအငန်နှင့် ငရုတ်သီးမှုန့်ဖြူးထားသော အာလူးကြော်။",
  },
];

function MenuGrid({ items }: { items: MenuItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.name}>
          <Card className="h-full border-leaf-100 bg-leaf-50/70 shadow-none dark:border-leaf-800 dark:bg-leaf-900/60">
            <CardTitle className="flex items-baseline justify-between gap-3 text-leaf-950 dark:text-leaf-50">
              <span>{item.name}</span>
              <span className="shrink-0 text-sm font-semibold text-milk-700 dark:text-milk-300">
                {item.price}
              </span>
            </CardTitle>
            <CardBody className="px-4 pb-4 pt-1 text-sm text-leaf-700 dark:text-leaf-200">
              {item.description}
            </CardBody>
          </Card>
        </li>
      ))}
    </ul>
  );
}

const menuTabs: TabItem[] = [
  { value: "tea", label: "လက်ဖက်ရည်", content: <MenuGrid items={hotTeas} /> },
  { value: "cold", label: "အအေးများ", content: <MenuGrid items={coldDrinks} /> },
  { value: "snacks", label: "မုန့်များ", content: <MenuGrid items={snacks} /> },
];

function TeaGlass() {
  return (
    <svg
      viewBox="0 0 300 340"
      role="presentation"
      aria-hidden="true"
      className="mx-auto h-auto w-52 max-w-full sm:w-60 md:w-full md:max-w-[19rem]"
    >
      <defs>
        <linearGradient id="tea-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0c485" />
          <stop offset="45%" stopColor="#cf7e32" />
          <stop offset="100%" stopColor="#8c421a" />
        </linearGradient>
        <linearGradient id="glass-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="tea-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e3a044" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#e3a044" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="170" r="140" fill="url(#tea-glow)" />
      <g
        className="steam"
        fill="none"
        stroke="#f9ebcd"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path d="M122 96c-10-16 8-24-2-42" opacity="0.7" />
        <path d="M150 88c-10-18 10-28-2-48" opacity="0.55" />
        <path d="M178 96c-10-16 8-24-2-42" opacity="0.7" />
      </g>
      <path
        d="M70 58h160l-14 232c-1 14-13 24-27 24h-78c-14 0-26-10-27-24z"
        fill="url(#glass-shine)"
        stroke="#dcefe1"
        strokeOpacity="0.7"
        strokeWidth="2.5"
      />
      <path
        d="M80 118h140l-11 170c-1 11-10 18-21 18h-76c-11 0-20-7-21-18z"
        fill="url(#tea-fill)"
      />
      <ellipse cx="150" cy="118" rx="70" ry="13" fill="#f9ebcd" />
      <ellipse cx="150" cy="121" rx="55" ry="8" fill="#f2d59b" opacity="0.8" />
      <circle cx="112" cy="140" r="4" fill="#fdf8ee" opacity="0.7" />
      <circle cx="184" cy="152" r="3" fill="#fdf8ee" opacity="0.55" />
      <circle cx="128" cy="164" r="2.5" fill="#fdf8ee" opacity="0.5" />
      <path
        d="M88 76l10 206"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse cx="150" cy="322" rx="92" ry="10" fill="#081f15" opacity="0.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="border-b border-leaf-800/60 bg-leaf-900 text-leaf-50 dark:bg-leaf-950">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-10 px-6 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="text-sm font-medium text-milk-300">
              ရန်ကုန်မြို့၊ ပန်းဘဲတန်းမြို့နယ် — နံနက် ၆ နာရီမှ ည ၉ နာရီအထိ
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.65] text-milk-50 sm:text-5xl md:text-[3.25rem]">
              လက်ဖက်ရည်တစ်ခွက်နှင့် နေ့တစ်နေ့ကို စတင်ပါ
            </h1>
            <p className="mt-5 max-w-xl text-leaf-100">
              ပူပူနွေးနွေး လက်ဖက်ရည်၊ ဆီကြော်မုန့်နှင့် ရင်းနှီးသော စကားသံများဖြင့်
              သင့်နံနက်ခင်းကို ကြိုဆိုပါသည်။ စားပွဲကို ကြိုတင်မှာယူပြီး လာရောက်လည်ပတ်နိုင်ပါသည်။
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-12 items-center rounded-md bg-milk-400 px-6 text-base font-medium text-leaf-950 transition-colors hover:bg-milk-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-milk-200 focus-visible:ring-offset-2 focus-visible:ring-offset-leaf-900"
              >
                စားပွဲ ကြိုတင်မှာယူရန်
              </Link>
              <Link
                href="/#menu"
                className="inline-flex min-h-12 items-center rounded-md border border-leaf-100/40 px-6 text-base font-medium text-leaf-50 transition-colors hover:bg-leaf-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-milk-300 focus-visible:ring-offset-2 focus-visible:ring-offset-leaf-900"
              >
                မီနူးကြည့်ရန်
              </Link>
            </div>
          </div>
          <TeaGlass />
        </div>
      </section>

      <section id="menu" className="mx-auto w-full max-w-5xl scroll-mt-16 px-6 py-14 md:py-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-[1.6] text-leaf-950 dark:text-leaf-50 md:text-4xl">
            မီနူး
          </h2>
          <p className="mt-2 text-leaf-700 dark:text-leaf-200">
            နံနက်စောစောမှ ညနေစောင်းအထိ လတ်ဆတ်စွာ ဖျော်ပေးပါသည်။ ကြိုက်နှစ်သက်ရာ ရွေးချယ်ပါ။
          </p>
        </div>
        <Tabs tabs={menuTabs} />
      </section>

      <section className="border-t border-leaf-100 bg-paper/60 dark:border-leaf-800 dark:bg-leaf-900/40">
        <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-12 md:grid-cols-3">
          <div>
            <h2 className="font-display text-lg font-bold text-leaf-950 dark:text-leaf-50">လိပ်စာ</h2>
            <p className="mt-1 text-leaf-700 dark:text-leaf-200">
              ရန်ကုန်မြို့၊ ပန်းဘဲတန်းမြို့နယ်၊ ဆူးလေဘုရားလမ်း
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-leaf-950 dark:text-leaf-50">ဖွင့်ချိန်</h2>
            <p className="mt-1 text-leaf-700 dark:text-leaf-200">
              နေ့စဉ် နံနက် ၆ နာရီမှ ည ၉ နာရီအထိ၊ ရုံးပိတ်ရက်များတွင်လည်း ဖွင့်ပါသည်။
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-leaf-950 dark:text-leaf-50">ကြိုတင်မှာယူမှု</h2>
            <p className="mt-1 text-leaf-700 dark:text-leaf-200">
              စားပွဲ ကြိုတင်မှာယူရန် အွန်လိုင်းမှတစ်ဆင့် မိနစ်ပိုင်းအတွင်း အတည်ပြုနိုင်ပါသည်။
            </p>
            <Link
              href="/book"
              className="mt-2 inline-flex rounded-md text-sm font-semibold text-leaf-800 underline decoration-milk-400 decoration-2 underline-offset-4 hover:text-leaf-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-500 dark:text-milk-300 dark:hover:text-milk-200"
            >
              စားပွဲ ကြိုတင်မှာယူရန်
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

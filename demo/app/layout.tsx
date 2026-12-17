import type { Metadata } from "next";
import { Noto_Sans_Myanmar, Noto_Serif_Myanmar } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { ToastProvider } from "burmese-ui";
import "burmese-ui/styles.css";
import "./globals.css";
import { ThemeToggle } from "./theme-toggle";

const notoSansMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-myanmar",
  display: "swap",
});

const notoSerifMyanmar = Noto_Serif_Myanmar({
  subsets: ["myanmar"],
  weight: ["600", "700"],
  variable: "--font-noto-serif-myanmar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ရွှေလက်ဖက်ရည် — မီနူးနှင့် စားပွဲကြိုတင်မှာယူရန်",
  description:
    "ရန်ကုန်မြို့က လက်ဖက်ရည်ဆိုင်လေး။ မီနူးကြည့်ပြီး စားပွဲ ကြိုတင်မှာယူနိုင်ပါသည်။",
};

const themeScript = `try { if (localStorage.getItem("shwe-theme") === "dark") document.documentElement.classList.add("dark"); } catch (e) {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="my"
      suppressHydrationWarning
      className={`${notoSansMyanmar.variable} ${notoSerifMyanmar.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-steam text-ink dark:bg-leaf-950 dark:text-leaf-50">
        <ToastProvider>
          <header className="sticky top-0 z-40 border-b border-leaf-100 bg-steam/90 backdrop-blur dark:border-leaf-800 dark:bg-leaf-950/90">
            <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
              <Link
                href="/"
                className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-500 dark:focus-visible:ring-milk-300"
              >
                <span
                  aria-hidden="true"
                  className="flex size-8 items-center justify-center rounded-full bg-milk-400 text-leaf-950"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                    <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
                    <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" />
                    <path d="M8 3c-.5 1 .5 1.5 0 2.5M12 3c-.5 1 .5 1.5 0 2.5" />
                  </svg>
                </span>
                <span className="font-display text-base font-bold text-leaf-950 dark:text-leaf-50 sm:text-lg">
                  ရွှေလက်ဖက်ရည်
                </span>
              </Link>
              <nav aria-label="ပင်မလမ်းညွှန်" className="flex items-center gap-1 sm:gap-2">
                <Link
                  href="/#menu"
                  className="hidden rounded-md px-3 py-2 text-sm font-medium text-leaf-800 transition-colors hover:bg-leaf-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-500 dark:text-leaf-100 dark:hover:bg-leaf-900 dark:focus-visible:ring-milk-300 sm:inline-flex"
                >
                  မီနူး
                </Link>
                <Link
                  href="/book"
                  className="inline-flex min-h-9 items-center rounded-md bg-leaf-800 px-3 text-xs font-medium text-leaf-50 transition-colors hover:bg-leaf-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2 focus-visible:ring-offset-steam dark:bg-milk-400 dark:text-leaf-950 dark:hover:bg-milk-300 dark:focus-visible:ring-milk-300 dark:focus-visible:ring-offset-leaf-950 sm:min-h-10 sm:px-4 sm:text-sm"
                >
                  စားပွဲကြိုမှာရန်
                </Link>
                <ThemeToggle />
              </nav>
            </div>
          </header>
          <div className="flex flex-1 flex-col">{children}</div>
          <footer className="border-t border-leaf-100 py-8 dark:border-leaf-800">
            <div className="mx-auto flex max-w-5xl flex-col gap-1 px-6 text-sm text-leaf-700 dark:text-leaf-300 sm:flex-row sm:items-center sm:justify-between">
              <p>ရွှေလက်ဖက်ရည် — ရန်ကုန်မြို့၊ ပန်းဘဲတန်းမြို့နယ်</p>
              <p>နေ့စဉ် နံနက် ၆ နာရီမှ ည ၉ နာရီအထိ ဖွင့်ပါသည်။</p>
            </div>
          </footer>
        </ToastProvider>
      </body>
    </html>
  );
}

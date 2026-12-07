import type { Metadata } from "next";
import Link from "next/link";
import { literata } from "@/components/site/literata";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** Any URL no route matches: a real 404 in the public site's style, with a way back. */
export default function NotFound() {
  return (
    <div className={`${literata.className} flex min-h-svh flex-col`}>
      <SiteHeader />
      <main className="flex-1 px-4 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-xl">
          <p className="text-sm text-zinc-600 tabular-nums dark:text-zinc-400">404</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-4 text-base leading-7 text-pretty text-zinc-700 dark:text-zinc-300">
            There is no page at this address. The link may be mistyped, or the page may have moved.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center whitespace-nowrap bg-black px-5 text-base font-medium text-white transition-colors duration-150 hover:bg-zinc-800 active:translate-y-px dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Go to the home page
            </Link>
            <a
              href="mailto:support@dotdasher.com"
              className="inline-flex min-h-11 items-center whitespace-nowrap text-base underline underline-offset-4"
            >
              Email support
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { signIn } from "@/server/auth";
import { sanitizeLocalRedirectPath } from "@/lib/security";
import { literata } from "@/components/site/literata";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Sign in - DotDasher",
  robots: { index: false },
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string | string[];
    auth_error?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const callbackUrl = Array.isArray(params.callbackUrl)
    ? params.callbackUrl[0]
    : params.callbackUrl;
  const authError = Array.isArray(params.auth_error)
    ? params.auth_error[0]
    : params.auth_error;
  const redirectTo = sanitizeLocalRedirectPath(callbackUrl, "/app");

  return (
    <div className={`${literata.className} flex min-h-svh flex-col`}>
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 pt-16 sm:px-8">
        <div className="w-full max-w-sm space-y-8 text-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Sign in to DotDasher
            </h1>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Sign in with Google to get started. You can connect your
              YouTube channel later in Settings.
            </p>
          </div>
          {authError === "access_denied" && (
            <div
              role="status"
              className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200"
            >
              Google sign-in was canceled. You can try again whenever you&apos;re ready.
            </div>
          )}
          <div className="space-y-3">
            <form
              action={async () => {
                "use server";
                await signIn("google", { redirectTo });
              }}
            >
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-base font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                <GoogleMark />
                Continue with Google
              </button>
            </form>
            <p className="flex items-center justify-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
              <Link
                href="/terms"
                className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Terms of service
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link
                href="/privacy"
                className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Privacy policy
              </Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

/** Google's four-colour "G", which its brand rules ask sign-in buttons to show. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-5 shrink-0">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

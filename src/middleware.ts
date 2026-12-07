import type { NextAuthRequest } from "next-auth";
import { auth } from "@/server/auth";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { isProtectedPath } from "@/lib/protected-paths";

// Public marketing and legal pages. Middleware does not call auth() for these,
// because auth() sets Auth.js cookies (csrf token, callback url) on the
// response, and cached public HTML must not carry a Set-Cookie.
const COOKIELESS_PUBLIC_PATHS = new Set(["/", "/privacy", "/terms"]);

// The Auth.js session cookie: "__Secure-" prefixed over HTTPS, and split into
// ".0", ".1"... chunks when the token is large.
const SESSION_COOKIE = /^(__Secure-)?authjs\.session-token(\.\d+)?$/;

// The event parameter is typed so TypeScript picks auth()'s middleware overload,
// which returns a function Next.js can call with (request, event).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const authMiddleware = auth((req: NextAuthRequest, _event: NextFetchEvent) => {
  const { pathname } = req.nextUrl;
  const isSignedIn = !!req.auth;

  // Redirect signed-in users away from sign-in
  if (isSignedIn && pathname === "/signin") {
    return NextResponse.redirect(new URL("/app", req.url));
  }

  if (!isSignedIn && isProtectedPath(pathname)) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  return NextResponse.next();
});

export default function middleware(req: NextRequest, event: NextFetchEvent) {
  const { pathname } = req.nextUrl;

  if (COOKIELESS_PUBLIC_PATHS.has(pathname)) {
    // Send visitors who hold a session cookie from the landing page to the app.
    // This reads the cookie without verifying it; an expired or invalid one is
    // caught by auth() on /app, which clears it and sends the visitor to /signin.
    if (
      pathname === "/" &&
      req.cookies.getAll().some((cookie) => SESSION_COOKIE.test(cookie.name))
    ) {
      return NextResponse.redirect(new URL("/app", req.url));
    }
    return NextResponse.next();
  }

  return authMiddleware(req, event);
}

export const config = {
  // Files served from /public (icons, manifest, robots.txt, images) and the
  // sitemap skip the middleware, so signed-out visitors and crawlers get them
  // instead of a redirect to /signin. So do the generated share images
  // (opengraph-image), which link previews fetch signed out. The documents API
  // skips it too, because middleware buffers request bodies and cuts uploads
  // off at 10 MB; those routes check workspace membership themselves.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/auth|api/workspaces/[^/]+/videos/[^/]+/documents|opengraph-image|icons/|manifest\\.json|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};

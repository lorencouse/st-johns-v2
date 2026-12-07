import { auth } from "@/server/auth";
import { NextResponse } from "next/server";
import { isProtectedPath } from "@/lib/protected-paths";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isSignedIn = !!req.auth;

  // Redirect signed-in users away from landing/signin
  if (isSignedIn && (pathname === "/" || pathname === "/signin")) {
    return NextResponse.redirect(new URL("/app", req.url));
  }

  if (!isSignedIn && isProtectedPath(pathname)) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  return NextResponse.next();
});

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

/**
 * The signed-in app: /app, the workspaces under /w/ and the API (auth.js's own
 * /api/auth routes aside). Every other path is public, so an unknown URL reaches
 * Next's not-found page and returns a real 404 instead of a redirect to /signin.
 */
export function isProtectedPath(pathname: string): boolean {
  if (pathname === "/app" || pathname.startsWith("/app/")) return true;
  if (pathname.startsWith("/w/")) return true;
  if (pathname === "/api/auth" || pathname.startsWith("/api/auth/")) return false;
  return pathname === "/api" || pathname.startsWith("/api/");
}

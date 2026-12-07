import { describe, expect, test } from "bun:test";
import { isProtectedPath } from "@/lib/protected-paths";

describe("isProtectedPath", () => {
  test("the app, workspaces and non-auth API need a session", () => {
    for (const path of ["/app", "/app/new-workspace", "/w/st-johns/library", "/api/runs/1", "/api"]) {
      expect(isProtectedPath(path)).toBe(true);
    }
  });

  test("public pages, auth routes and unknown URLs do not", () => {
    for (const path of [
      "/",
      "/signin",
      "/privacy",
      "/terms",
      "/invite/abc",
      "/api/auth/session",
      "/sitemap.xml",
      "/nonexistent-page",
      "/blog",
      "/apply",
      "/w",
      "/.well-known/security.txt",
    ]) {
      expect(isProtectedPath(path)).toBe(false);
    }
  });
});

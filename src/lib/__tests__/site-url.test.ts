import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Regression: on a Vercel Preview, signup confirmation and password-reset
// emails linked to the production domain (VERCEL_PROJECT_PRODUCTION_URL), so a
// tester who signed up on the preview's test database landed on production.
let requestHeaders = new Map<string, string>();

vi.mock("next/headers", () => ({
  headers: async () => ({ get: (name: string) => requestHeaders.get(name) ?? null }),
}));

import { getSiteUrl } from "@/lib/env";

describe("getSiteUrl", () => {
  beforeEach(() => {
    requestHeaders = new Map([
      ["x-forwarded-host", "winback-abc123-fragra-mood.vercel.app"],
      ["x-forwarded-proto", "https"],
    ]);
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "winback-eight.vercel.app");
    vi.stubEnv("VERCEL_URL", "winback-abc123-fragra-mood.vercel.app");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("keeps a Preview's email links on the preview", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(await getSiteUrl()).toBe("https://winback-abc123-fragra-mood.vercel.app");
  });

  it("uses the production domain in Production", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    requestHeaders.set("x-forwarded-host", "winback-eight.vercel.app");
    expect(await getSiteUrl()).toBe("https://winback-eight.vercel.app");
  });

  it("ignores a browser origin that does not match the request host", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    requestHeaders.set("x-forwarded-host", "winback-eight.vercel.app");
    expect(await getSiteUrl("https://evil.example")).toBe("https://winback-eight.vercel.app");
  });
});

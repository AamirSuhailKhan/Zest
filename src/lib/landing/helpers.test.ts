import { describe, expect, it } from "vitest";
import {
  getNextPreviewTab,
  LANDING_FAQ_KEYS,
  LANDING_STAT_KEYS,
  LANDING_WORKFLOW_STEPS,
  PREVIEW_TABS,
  resolveLandingAuthCta,
} from "./helpers";
import { resolveMetadataBase, resolveSiteUrl } from "../site-url";

describe("landing helpers", () => {
  it("routes signed-out visitors to signup and login", () => {
    expect(resolveLandingAuthCta(false)).toEqual({
      mode: "signedOut",
      primaryHref: "/signup",
      secondaryHref: "/login",
    });
  });

  it("routes signed-in visitors directly to dashboard and inbox", () => {
    expect(resolveLandingAuthCta(true)).toEqual({
      mode: "signedIn",
      primaryHref: "/dashboard",
      secondaryHref: "/inbox",
    });
  });

  it("cycles preview tabs cleanly on Left/Right arrow navigation", () => {
    expect(getNextPreviewTab("inbox", "next")).toBe("pipeline");
    expect(getNextPreviewTab("ai", "next")).toBe("inbox");
    expect(getNextPreviewTab("inbox", "prev")).toBe("ai");
    expect(getNextPreviewTab("automation", "prev")).toBe("pipeline");
    expect(PREVIEW_TABS).toHaveLength(4);
  });

  it("exposes stable stat, workflow, and FAQ definitions", () => {
    expect(LANDING_STAT_KEYS).toHaveLength(4);
    expect(LANDING_WORKFLOW_STEPS.map((s) => s.number)).toEqual(["01", "02", "03"]);
    expect(LANDING_FAQ_KEYS).toHaveLength(4);
  });
});

describe("resolveSiteUrl", () => {
  it("normalizes valid HTTP/HTTPS URLs to their origin", () => {
    expect(resolveSiteUrl("https://crm.example.com/subpath/")).toBe("https://crm.example.com");
    expect(resolveMetadataBase("https://crm.example.com").origin).toBe("https://crm.example.com");
  });

  it("falls back safely when unset, blank, non-HTTP, or invalid", () => {
    expect(resolveSiteUrl(undefined)).toBe("http://localhost:3000");
    expect(resolveSiteUrl("   ")).toBe("http://localhost:3000");
    expect(resolveSiteUrl("javascript:alert(1)")).toBe("http://localhost:3000");
    expect(resolveSiteUrl("not a url")).toBe("http://localhost:3000");
  });
});

import { describe, expect, it } from "vitest";
import { formatInr, getPlanPriceInr, PRICING_PLANS, recommendPlan } from "./plans";
import { getSolutionBySlug, INTEGRATIONS_CATALOG, SOLUTIONS_CATALOG } from "./catalogs";

describe("commercial pricing & entitlements", () => {
  it("defines all four expected provisional INR tiers cleanly", () => {
    expect(PRICING_PLANS.map((p) => [p.id, p.monthlyPriceInr])).toEqual([
      ["starter", 299],
      ["growth", 699],
      ["business", 1299],
      ["agency", 2499],
    ]);
  });

  it("recommends the smallest tier satisfying both seats and contacts", () => {
    expect(recommendPlan({ seats: 1, contacts: 400 }).id).toBe("starter");
    expect(recommendPlan({ seats: 3, contacts: 400 }).id).toBe("growth");
    expect(recommendPlan({ seats: 2, contacts: 3000 }).id).toBe("growth");
    expect(recommendPlan({ seats: 8, contacts: 10000 }).id).toBe("business");
    expect(recommendPlan({ seats: 20, contacts: 40000 }).id).toBe("agency");
    expect(recommendPlan({ seats: 99, contacts: 200000 }).id).toBe("agency");
  });

  it("formats INR values and annual discounts cleanly", () => {
    const starter = PRICING_PLANS[0];
    expect(getPlanPriceInr(starter, "monthly")).toBe(299);
    expect(getPlanPriceInr(starter, "annual")).toBe(249);
    expect(formatInr(2499)).toBe("₹2,499");
  });
});

describe("solutions and integrations catalogs", () => {
  it("provides five unique vertical solution pages and valid lookup", () => {
    expect(SOLUTIONS_CATALOG).toHaveLength(5);
    expect(getSolutionBySlug("real-estate")?.shortLabel).toBe("Real Estate");
    expect(getSolutionBySlug("nonexistent")).toBeUndefined();
  });

  it("labels integrations with truthful availability statuses", () => {
    const statuses = new Set(INTEGRATIONS_CATALOG.map((i) => i.status));
    expect(statuses.has("available")).toBe(true);
    expect(statuses.has("planned")).toBe(true);
  });
});

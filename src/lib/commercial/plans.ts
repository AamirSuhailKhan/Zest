export type PlanId = "starter" | "growth" | "business" | "agency";

export interface PlanEntitlements {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPriceInr: number;
  annualMonthlyInr: number;
  highlighted?: boolean;
  whatsappNumbers: number;
  seats: number;
  maxContacts: number;
  activeAutomations: number;
  storageGb: number;
  features: readonly string[];
  caveats?: readonly string[];
}

/**
 * Single centralized entitlement and provisional INR pricing schedule for Zest.
 * Payments remain in sandbox/validation mode until commercial authorization
 * and merchant gateway onboarding are finalized.
 */
export const PRICING_PLANS: readonly PlanEntitlements[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For founders and small two-person sales desks starting on Cloud API.",
    monthlyPriceInr: 299,
    annualMonthlyInr: 249,
    whatsappNumbers: 1,
    seats: 2,
    maxContacts: 1_000,
    activeAutomations: 3,
    storageGb: 2,
    features: [
      "1 connected WhatsApp Cloud API number",
      "Up to 2 team members in shared inbox",
      "Up to 1,000 contacts with tags & custom fields",
      "Up to 3 active rule-based automations",
      "24-hour customer service window countdown",
      "2 GB private media storage",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For growing sales & counselling teams closing leads inside Zest.",
    monthlyPriceInr: 699,
    annualMonthlyInr: 579,
    highlighted: true,
    whatsappNumbers: 1,
    seats: 5,
    maxContacts: 5_000,
    activeAutomations: 15,
    storageGb: 5,
    features: [
      "Up to 5 team members with role permissions",
      "Up to 5,000 contacts with bulk CSV import",
      "Visual Kanban sales pipelines & deal tracking",
      "Approved Meta template campaign manager",
      "Visual conversation Flow builder (Beta) & 15 automations",
      "5 GB private media storage",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For high-volume retail, real estate & support operations.",
    monthlyPriceInr: 1_299,
    annualMonthlyInr: 1_079,
    whatsappNumbers: 1,
    seats: 12,
    maxContacts: 20_000,
    activeAutomations: 40,
    storageGb: 10,
    features: [
      "Up to 12 team members (Owner, Admin, Agent, Viewer)",
      "Up to 20,000 contacts & unlimited custom fields",
      "Pipeline analytics, team response metrics & exports",
      "Optional AI draft replies with your own API key",
      "REST API v1 keys & signed outgoing webhooks",
      "10 GB private media storage",
    ],
    caveats: [
      "Additional WhatsApp numbers require a separate workspace until multi-number routing ships.",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    tagline: "For digital agencies managing high-scale client delivery.",
    monthlyPriceInr: 2_499,
    annualMonthlyInr: 2_079,
    whatsappNumbers: 1,
    seats: 25,
    maxContacts: 50_000,
    activeAutomations: 100,
    storageGb: 25,
    features: [
      "Up to 25 team seats with scoped invitation links",
      "Up to 50,000 contacts & high-throughput API keys",
      "Custom webhook automation + knowledge base AI support",
      "Dedicated onboarding & setup checklist guidance",
      "25 GB private media storage",
    ],
    caveats: [
      "Multi-client isolated workspace switching is currently planned (single-organization per login today).",
    ],
  },
] as const;

export const BILLING_TRANSPARENCY = {
  summary:
    "Pay one transparent workspace fee for your team software—with zero markups on WhatsApp messages.",
  billingStatus:
    "Early-access validation mode — live card and UPI payments are turned off while onboarding early teams.",
  metaCharges:
    "Effective July 1, 2025, Meta bills WhatsApp Business messages per delivered template (Marketing, Utility, or Authentication) based on your customer's country. Zest adds zero markup — you pay Meta directly.",
  aiCharges:
    "AI reply suggestions and testing are completely optional. If you connect an AI account like OpenAI or Anthropic, usage bills directly to your provider account.",
  taxesAndCancellation:
    "Listed prices exclude applicable GST/taxes. When paid plans launch, you can cancel anytime before your next renewal date and export all contacts as CSV.",
} as const;

export function getPlanPriceInr(
  plan: PlanEntitlements,
  interval: "monthly" | "annual",
): number {
  return interval === "annual" ? plan.annualMonthlyInr : plan.monthlyPriceInr;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function recommendPlan(input: {
  seats: number;
  contacts: number;
}): PlanEntitlements {
  const safeSeats = Math.max(1, input.seats);
  const safeContacts = Math.max(1, input.contacts);

  for (const plan of PRICING_PLANS) {
    if (safeSeats <= plan.seats && safeContacts <= plan.maxContacts) {
      return plan;
    }
  }

  return PRICING_PLANS[PRICING_PLANS.length - 1];
}

# Commercial Readiness & Unit Economics — Zest

## 1. Provisional Plan Structure & Revenue Separation

Centralized in `src/lib/commercial/plans.ts` (`PRICING_PLANS`, `BILLING_TRANSPARENCY`) and surfaced on `/pricing` and `Settings → Plan & billing`:

| Plan | Monthly (Provisional) | Annual Equiv. | Seats | Contacts | Automations | Key Limits / Caveats |
|---|---:|---:|---:|---:|---:|---|
| **Starter** | ₹299 | ₹249/mo | 2 | 1,000 | 3 | 1 WhatsApp number, 2 GB media |
| **Growth** | ₹699 | ₹579/mo | 5 | 5,000 | 15 | Pipelines, broadcasts, Flow builder (Beta), 5 GB media |
| **Business** | ₹1,299 | ₹1,079/mo | 12 | 20,000 | 40 | Analytics, optional BYO AI key, REST API/webhooks, 10 GB media *(multi-number planned)* |
| **Agency** | ₹2,499 | ₹2,079/mo | 25 | 50,000 | 100 | Expanded seats & webhooks, 25 GB media *(multi-client isolated switcher planned)* |

### Cost Separation Model
- **Software Subscription:** Covers Zest CRM workspace hosting, realtime sync, storage quota, and support.
- **Meta WhatsApp API Fees:** Customer connects their own WABA credentials and pays Meta directly at official July 1, 2025+ per-delivered-template rates (`0%` Zest markup).
- **AI Provider Usage:** Completely optional; customer brings own OpenAI/Anthropic/compatible API key (`₹0` Zest fee).
- **Sandbox Mode Notice:** No payment processor (Razorpay/Stripe/Cashfree) is activated or collecting real money yet.

## 2. What Must Happen Before Accepting Paying Customers

1. **Enforce server-side entitlements & quota checks:** Currently `PRICING_PLANS` enforces UI presentation only — Postgres/API insert handlers for contacts, members, automations, and storage uploads must enforce account plan limits before paid signups open.
2. **Integrate sandbox payment gateway & idempotent webhooks:** Wire Razorpay/Cashfree/Stripe subscriptions in test mode with signed webhook verification, invoice records, GST calculation, and cancellation handlers only after business entity & merchant KYC approval.
3. **Multi-number & multi-workspace tenancy (Business/Agency plans):** Relax single-account-per-user (`profiles.account_id`) to many-to-many organization memberships and relax `whatsapp_config` `UNIQUE(account_id)` before advertising multi-client agency workspace switching as live.
4. **Business & Legal Setup:** Provisional "Zest" name trademark/domain clearance, GST invoicing setup, finalized Terms/Privacy review by counsel, and Meta Tech Provider / Embedded Signup review if centralized onboarding is desired later.

## 3. Future Operating Cost Factors (For Owner Planning)

- **Hosting (Next.js SSR/Edge):** Free tiers work for initial prototyping; commercial traffic requires paid Vercel/Hostinger/VPS compute with predictable latency to Singapore Supabase.
- **Database & Storage (Supabase):** Supabase Free caps at 500 MB database, 1 GB file storage, and pauses/throttles under commercial concurrency; Pro tier + scheduled backups are required before live customer onboarding.
- **Monitoring & Error Tracking:** Add Sentry / uptime checks targeting `/api/health` (`503` vs `200`) and webhook delivery failures before onboarding paid SMBs.

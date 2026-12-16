# Remaining Work & Known Blockers — Zest

## 1. Immediate Environment Blockers (Owner Action Required)

1. **Apply Database Migrations on Supabase (`mqesptvpthqmhrrpnjfi`)**
   - **Blocker:** `0/21` tables exist remotely (`PGRST205`); `supabase login` requires interactive browser authorization.
   - **Fix:** Follow `docs/database-repair.md` (`npx supabase login` → `link` → `db push` → `npm run db:check`).
2. **Run Chrome Visual, Screenshot & Lighthouse Audit**
   - **Blocker:** Chrome DevTools MCP returned `ENOENT` on `DevToolsActivePort` (remote debugging disabled on host browser).
   - **Fix:** Enable `chrome://inspect/#remote-debugging`, click Allow, inspect `https://www.cyera.com/` plus Zest routes (`/`, `/pricing`, `/demo`, `/solutions/*`, `/help`, `/compare`, `/about`, `/login`, `/signup`, `/onboarding`, `/dashboard`, `/inbox`, `/contacts`, `/pipelines`, `/flows`, `/settings`) across `320px–1920px`, and capture live before/after screenshots.
3. **Configure Live WhatsApp Credentials**
   - Populate `META_APP_SECRET` in `.env.local` and configure Meta Test Number or WABA inside **Settings → WhatsApp** after DB migrations apply.

## 2. Roadmap Items Explicitly Deferred Before Public Commercial Launch

1. **Server-Side Quota & Entitlement Enforcement** on contact creation, team invites, automations, and storage consumption per `PRICING_PLANS`.
2. **Sandbox Payment Gateway Integration** (Razorpay / Stripe test mode) after merchant onboarding and GST setup.
3. **Multi-Workspace Agency Switching & Multi-Number Routing** (`account_memberships` join table + multiple WABA numbers per account).
4. **Native Ecommerce Integrations** (Shopify / WooCommerce connectors listed honestly as `Planned` today).
5. **Pre-existing Lint Warnings Cleanup:** Clean the 21 inherited `react-hooks/exhaustive-deps` and `@next/next/no-location-assign-relative-destination` warnings across untouched backend/hook files when convenient.

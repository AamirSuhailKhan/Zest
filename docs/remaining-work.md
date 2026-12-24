# Remaining Work & Known Blockers — Zest

## 1. Immediate Environment Blockers (Owner Action Required)

1. **Database Migrations Status (`mqesptvpthqmhrrpnjfi`)**
   - **Verified Live:** All `37/37` repository migration tables (`001`–`070`), late-migration columns (`wa_user_id`, `error_code`, `first_inbound_at`, `referral_source`, `app_secret_binding`), and all 3 private storage buckets (`avatars`, `flow-media`, `chat-media`) are present. Keep running `npm run db:check` after applying future migrations.
2. **Run Chrome Visual, Screenshot & Lighthouse Audit**
   - **Blocker:** Chrome DevTools MCP returned `ENOENT` on `DevToolsActivePort` (remote debugging disabled on host browser).
   - **Fix:** Enable `chrome://inspect/#remote-debugging`, click Allow, inspect `https://www.cyera.com/` plus Zest routes (`/`, `/pricing`, `/demo`, `/solutions/*`, `/help`, `/compare`, `/about`, `/login`, `/signup`, `/onboarding`, `/dashboard`, `/inbox`, `/contacts`, `/pipelines`, `/flows`, `/settings`) across `320px–1920px`, and capture live before/after screenshots.
3. **Configure Live WhatsApp & Commercial Credentials**
   - `META_APP_SECRET` is currently unset/empty in local `.env.local` (inbound webhooks fail closed until populated).
   - Standalone `mcp-server/` intentionally retains `WACRM_*` env vars (`WACRM_BASE_URL`, `WACRM_API_KEY`, `WACRM_ENABLE_WRITES`, `WACRM_ENABLE_BROADCASTS`) for backward compatibility, and `supabase/config.toml` keeps `project_id = "wacrm"` for CLI link continuity.

## 2. Roadmap Items Explicitly Deferred Before Public Commercial Launch

1. **Server-Side Quota & Entitlement Enforcement** on contact creation, team invites, automations, and storage consumption per `PRICING_PLANS`.
2. **Sandbox Payment Gateway Integration** (Razorpay / Stripe test mode) after merchant onboarding and GST setup.
3. **Multi-Workspace Agency Switching & Multi-Number Routing** (`account_memberships` join table + multiple WABA numbers per account).
4. **Native Ecommerce Integrations** (Shopify / WooCommerce connectors listed honestly as `Planned` today).
5. **Pre-existing Lint Warnings Cleanup:** Clean the 21 inherited `react-hooks/exhaustive-deps` and `@next/next/no-location-assign-relative-destination` warnings across untouched backend/hook files when convenient.

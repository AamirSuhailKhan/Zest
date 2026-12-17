#!/usr/bin/env node
/**
 * Non-destructive database schema & migration health check.
 * Never logs secret keys or user PII.
 * Run via: npm run db:check
 */
import { createClient } from "@supabase/supabase-js";

const REQUIRED_TABLES = [
  "accounts",
  "profiles",
  "account_invitations",
  "contacts",
  "tags",
  "custom_fields",
  "pipelines",
  "pipeline_stages",
  "deals",
  "conversations",
  "messages",
  "message_templates",
  "broadcasts",
  "automations",
  "flows",
  "ai_configs",
  "ai_knowledge_documents",
  "ai_knowledge_chunks",
  "notifications",
  "api_keys",
  "webhook_endpoints",
  "whatsapp_config",
];

const REQUIRED_BUCKETS = ["chat-media", "flow-media", "avatars"];

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
    process.exit(1);
  }

  let parsedOrigin = "(invalid URL)";
  try {
    parsedOrigin = new URL(url).origin;
  } catch {
    console.error("NEXT_PUBLIC_SUPABASE_URL is not a valid URL.");
    process.exit(1);
  }

  const admin = createClient(url, serviceKey);
  console.log(`Checking Supabase project at ${parsedOrigin}...`);

  const missingTables = [];
  const otherErrors = [];

  for (const table of REQUIRED_TABLES) {
    const res = await admin.from(table).select("id").limit(1);
    if (res.error) {
      if (res.error.code === "PGRST205" || res.error.code === "42P01") {
        missingTables.push(table);
      } else {
        otherErrors.push(`${table}: ${res.error.code ?? "ERR"} ${res.error.message}`);
      }
    }
  }

  const { data: buckets, error: bucketsError } = await admin.storage.listBuckets();
  const bucketIds = new Set((buckets ?? []).map((b) => b.id));
  const missingBuckets = bucketsError
    ? REQUIRED_BUCKETS
    : REQUIRED_BUCKETS.filter((b) => !bucketIds.has(b));

  const usersRes = await admin.auth.admin.listUsers({ page: 1, perPage: 100 });
  let orphanCount = 0;
  if (!usersRes.error && !missingTables.includes("profiles")) {
    for (const u of usersRes.data.users) {
      const { data: prof } = await admin
        .from("profiles")
        .select("id, account_id, account_role")
        .eq("user_id", u.id)
        .maybeSingle();
      if (!prof || !prof.account_id || !prof.account_role) {
        orphanCount++;
      }
    }
  }

  console.log(
    `Tables checked: ${REQUIRED_TABLES.length - missingTables.length}/${REQUIRED_TABLES.length} present.`,
  );
  if (missingTables.length > 0) {
    console.error(`Missing tables (${missingTables.length}): ${missingTables.join(", ")}`);
  }
  if (otherErrors.length > 0) {
    console.error(`Table errors:\n- ${otherErrors.join("\n- ")}`);
  }
  if (bucketsError) {
    console.error(`Storage bucket check failed: ${bucketsError.message}`);
  } else if (missingBuckets.length > 0) {
    console.error(`Missing storage buckets: ${missingBuckets.join(", ")}`);
  } else {
    console.log(`Storage buckets present: ${REQUIRED_BUCKETS.join(", ")}`);
  }

  if (usersRes.error) {
    console.error(`Auth user check failed: ${usersRes.error.message}`);
  } else if (missingTables.includes("profiles")) {
    console.log(
      `Auth users checked (first page): ${usersRes.data.users.length} (profile link check skipped — public.profiles missing)`,
    );
  } else {
    console.log(
      `Auth users checked (first page): ${usersRes.data.users.length}, unlinked/missing profile: ${orphanCount}`,
    );
  }

  if (missingTables.length > 0 || missingBuckets.length > 0 || otherErrors.length > 0) {
    console.error(
      "\nSchema check FAILED. Link and push repository migrations:\n  npx.cmd supabase login\n  npx.cmd supabase link --project-ref <your-project-ref>\n  npx.cmd supabase db push --remote\nSee docs/database-repair.md for full steps.",
    );
    process.exit(1);
  }

  console.log("\nDatabase schema check PASSED.");
}

main().catch((err) => {
  console.error("Schema check aborted:", err instanceof Error ? err.message : String(err));
  process.exit(1);
});

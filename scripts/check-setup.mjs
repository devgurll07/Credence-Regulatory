// Checks login, database and Bitrix from your computer. It only reads. It adds and changes nothing.
// Run in the project folder:  node scripts/check-setup.mjs
// The output never shows a key, a password or client details, so a screenshot of it is safe to share.
import { lookup, Resolver } from "node:dns/promises";

try {
  process.loadEnvFile(".env.local");
} catch {
  console.log("\n[X] .env.local was not found. Run this in the project folder.\n");
  process.exit(1);
}

const env = process.env;
const ok = (t) => console.log(`  [OK] ${t}`);
const bad = (t) => console.log(`  [X]  ${t}`);
const info = (t) => console.log(`       ${t}`);
const why = (e) => (e.name === "TimeoutError" ? "no answer in 10 seconds" : e.cause?.code || e.name);
const get = (url, headers = {}) => fetch(url, { headers, signal: AbortSignal.timeout(10000) });

console.log("\n1. Settings in .env.local");
for (const k of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "SUPABASE_URL", "SUPABASE_SECRET_KEY", "ADMIN_EMAILS", "BITRIX_WEBHOOK_URL"]) {
  env[k] ? ok(k) : bad(`${k} is missing`);
}
const base = (env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const server = (env.SUPABASE_URL || "").replace(/\/+$/, "");
if (base && server && base !== server) bad("The two Supabase addresses are different. Both must be the same project.");

console.log("\n2. Login (Supabase) from this internet connection");
if (base) {
  try {
    const host = new URL(base).hostname;
    const here = await lookup(host, { family: 4 }).then((r) => r.address, (e) => e.code);
    const open = new Resolver({ timeout: 4000, tries: 1 });
    open.setServers(["1.1.1.1", "8.8.8.8"]);
    const there = await open.resolve4(host).catch((e) => [e.code]);
    info(`Address from your internet provider: ${here}`);
    info(`Address from a public service:       ${there.join(", ")}`);
  } catch {
    bad("NEXT_PUBLIC_SUPABASE_URL is not a valid address");
  }
  try {
    const r = await get(`${base}/auth/v1/settings`, { apikey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "" });
    if (r.ok) {
      const s = await r.json();
      ok("The login server answers and the key is accepted");
      s.disable_signup ? bad("New sign-ups are switched off in Supabase") : ok("New sign-ups are allowed");
      info(s.mailer_autoconfirm ? "New users can log in at once" : "New users must confirm their email first");
    } else if (r.status === 401 || r.status === 403) bad(`The server answers, but the publishable key is wrong (${r.status})`);
    else bad(`The server answers with error ${r.status}. The project may be paused. Look at the Supabase dashboard.`);
  } catch (e) {
    bad(`The login server cannot be reached: ${why(e)}`);
    info("Run this again on another network, for example a mobile hotspot, and compare.");
  }
}

console.log("\n3. Database and leads");
if (server && env.SUPABASE_SECRET_KEY) {
  const key = env.SUPABASE_SECRET_KEY;
  const headers = { apikey: key, ...(key.startsWith("sb_") ? {} : { Authorization: `Bearer ${key}` }) };
  try {
    const r = await get(`${server}/rest/v1/enquiries?select=created_at,source_page,bitrix_lead_id&order=created_at.desc&limit=10`, headers);
    const rows = await r.json();
    if (!r.ok) bad(`The enquiries table gives error ${r.status}: ${rows.message || rows.code || ""}`);
    else if (!rows.length) info("The table works, but it has no enquiries yet.");
    else {
      ok(`The last ${rows.length} enquiries, newest first:`);
      for (const x of rows) {
        const t = new Date(x.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
        info(`${t}  ${x.bitrix_lead_id ? `Bitrix lead ${x.bitrix_lead_id}` : "NOT in Bitrix"}  ${x.source_page || ""}`);
      }
    }
  } catch (e) {
    bad(`The database cannot be reached: ${why(e)}`);
  }
}

console.log("\n4. Bitrix");
if (env.BITRIX_WEBHOOK_URL) {
  try {
    const hook = env.BITRIX_WEBHOOK_URL.replace(/\/*$/, "/");
    const r = await get(`${hook}scope.json`);
    const j = await r.json();
    if (!Array.isArray(j.result)) bad(`Bitrix refuses the webhook: ${j.error || r.status}`);
    else if (!j.result.includes("crm")) bad("The webhook works, but it has no CRM permission. Add CRM (crm) in Bitrix.");
    else ok("The webhook works and has CRM permission");
  } catch (e) {
    bad(e instanceof SyntaxError ? "The Bitrix address is not a webhook address" : `Bitrix cannot be reached: ${why(e)}`);
  }
} else bad("BITRIX_WEBHOOK_URL is missing, so no lead goes to Bitrix from this computer");

console.log("\nVercel has its own copy of these settings: Project > Settings > Environment Variables.\n");

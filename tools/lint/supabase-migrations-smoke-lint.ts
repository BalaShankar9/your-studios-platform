// BC23 — supabase-migrations-smoke-lint
// Asserts that every file in supabase/migrations/ is:
//   - named with the timestamp_<snake>.sql convention
//   - non-empty
//   - contains a header comment referencing either an SS## or KS## or WK## anchor
//
// We do NOT do real SQL parsing (would pull in pg-parser); the migration is
// only fully validated by `supabase db push` against a local stack. This lint
// catches the cheap mistakes (empty files, typos in filenames, missing audit anchor).

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const repoRoot = resolve(dirname(__filename), "..", "..");

const MIGRATIONS_DIR = resolve(repoRoot, "supabase/migrations");
const FILENAME_RE = /^\d{14}_[a-z0-9_]+\.sql$/;
const ANCHOR_RE = /\b(SS\d{2}|KS\d{2}|WK\d{2}(?:\.\d)?|ADR-\d{4})\b/;

if (!existsSync(MIGRATIONS_DIR) || !statSync(MIGRATIONS_DIR).isDirectory()) {
  console.log("[supabase-migrations-smoke-lint] OK — no supabase/migrations/ yet (acceptable pre-WK01)");
  process.exit(0);
}

const files = readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith(".sql"));
let failures = 0;

for (const f of files) {
  if (!FILENAME_RE.test(f)) {
    console.error(`[supabase-migrations-smoke-lint] FAIL: ${f} -> filename must match \\d{14}_<snake>.sql`);
    failures++;
    continue;
  }
  const body = readFileSync(resolve(MIGRATIONS_DIR, f), "utf8");
  if (body.trim().length === 0) {
    console.error(`[supabase-migrations-smoke-lint] FAIL: ${f} -> file is empty`);
    failures++;
    continue;
  }
  if (!ANCHOR_RE.test(body)) {
    console.error(
      `[supabase-migrations-smoke-lint] FAIL: ${f} -> header must reference SS##/KS##/WK##/ADR-#### anchor`,
    );
    failures++;
  }
}

if (failures > 0) {
  console.error(`[supabase-migrations-smoke-lint] ${failures} violation(s) in ${files.length} file(s)`);
  process.exit(1);
}

console.log(`[supabase-migrations-smoke-lint] OK — ${files.length} migration(s) well-formed`);

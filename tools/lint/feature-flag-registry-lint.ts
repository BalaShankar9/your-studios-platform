// BC22 — feature-flag-registry-lint
// Asserts that every feature flag string referenced in code resolves to an
// entry in apps/workers/flags.yaml. Per ADR-0001 / 08-DELIVERY: feature flags
// are first-class registry entries; no orphan flags allowed.
//
// Detected reference patterns (heuristic v1):
//   flags.is_enabled("studio.cost_meter.prod", ...)
//   flag("studio.cost_meter.prod")
//   FLAG_<UPPER>  // declared via FLAG_<UPPER> = "studio.cost_meter.prod"
// Detection: any string literal of shape `[a-z][a-z_]*\.[a-z_]+\.(dev|staging|prod)`
//
// Naming convention enforced: {feature}.{sub_feature}.{env}.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const __filename = fileURLToPath(import.meta.url);
const repoRoot = resolve(dirname(__filename), "..", "..");

const FLAGS_FILE = resolve(repoRoot, "apps/workers/flags.yaml");
const SCAN_DIRS = ["apps", "packages"];
const SCAN_EXTS = new Set([".ts", ".tsx", ".js", ".jsx"]);
const SKIP_DIRS = new Set(["node_modules", "dist", ".next", "coverage", ".turbo"]);
const FLAG_LITERAL = /["']([a-z][a-z_]*\.[a-z_]+\.(?:dev|staging|prod))["']/g;

interface FlagsManifest {
  flags?: Array<{ name: string }>;
}

let registered = new Set<string>();
try {
  const m = parse(readFileSync(FLAGS_FILE, "utf8")) as FlagsManifest;
  for (const f of m.flags ?? []) registered.add(f.name);
} catch (err) {
  console.error(`[feature-flag-registry-lint] FAIL: cannot read ${FLAGS_FILE}: ${String(err)}`);
  process.exit(1);
}

function* walk(dir: string): Generator<string> {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const e of entries) {
    if (SKIP_DIRS.has(e)) continue;
    const full = resolve(dir, e);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) yield* walk(full);
    else if (SCAN_EXTS.has(extname(full))) yield full;
  }
}

let failures = 0;
let scanned = 0;
const seen = new Set<string>();

for (const dir of SCAN_DIRS) {
  for (const file of walk(resolve(repoRoot, dir))) {
    scanned++;
    const text = readFileSync(file, "utf8");
    let m: RegExpExecArray | null;
    while ((m = FLAG_LITERAL.exec(text)) !== null) {
      const name = m[1];
      seen.add(name);
      if (!registered.has(name)) {
        console.error(`[feature-flag-registry-lint] FAIL: ${file} references unregistered flag "${name}"`);
        failures++;
      }
    }
  }
}

if (failures > 0) {
  console.error(`[feature-flag-registry-lint] ${failures} unregistered reference(s)`);
  process.exit(1);
}

console.log(
  `[feature-flag-registry-lint] OK — ${scanned} file(s) scanned, ${seen.size} flag reference(s), all registered`,
);

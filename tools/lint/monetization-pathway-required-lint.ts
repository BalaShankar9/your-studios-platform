// BC21 — monetization-pathway-required-lint
// Asserts that no Asset insert / update statement in the codebase passes a
// null pathway_id. Per ADR-0003: every Asset MUST be tagged with a registered
// MN## pathway at creation time (the spine binds revenue to provenance).
//
// Heuristic v1 (string scan): flags the patterns
//   pathway_id: null                    // lint-allow:monetization-pathway
//   pathway_id: undefined               // lint-allow:monetization-pathway
//   "pathway_id":null                   // lint-allow:monetization-pathway
//   pathway_id?: null                   // lint-allow:monetization-pathway
// inside any .ts/.tsx/.sql file under apps/, packages/, or tools/.
//
// False-positive escape hatch: prefix with `// lint-allow:monetization-pathway`
// (allowed only in test fixtures).

import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const repoRoot = resolve(dirname(__filename), "..", "..");

const SCAN_DIRS = ["apps", "packages", "tools"];
const SCAN_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".sql"]);
const SKIP_DIRS = new Set(["node_modules", "dist", ".next", "coverage", ".turbo"]);

const PATTERNS: RegExp[] = [
  /pathway_id\s*\??\s*:\s*null/i,
  /pathway_id\s*\??\s*:\s*undefined/i,
  /["']pathway_id["']\s*:\s*null/i,
];

const ALLOW_MARKER = "lint-allow:monetization-pathway";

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

for (const dir of SCAN_DIRS) {
  for (const file of walk(resolve(repoRoot, dir))) {
    scanned++;
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, idx) => {
      if (line.includes(ALLOW_MARKER)) return;
      for (const re of PATTERNS) {
        if (re.test(line)) {
          console.error(
            `[monetization-pathway-required-lint] FAIL: ${file}:${idx + 1} -> ${line.trim()}`,
          );
          failures++;
          return;
        }
      }
    });
  }
}

if (failures > 0) {
  console.error(
    `[monetization-pathway-required-lint] ${failures} violation(s) across ${scanned} file(s)`,
  );
  process.exit(1);
}

console.log(
  `[monetization-pathway-required-lint] OK — ${scanned} file(s) scanned, 0 violations`,
);

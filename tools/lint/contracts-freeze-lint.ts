// BC14 — contracts-freeze-lint
// Asserts that every schema_path declared in delivery/contracts/freeze.yaml
// resolves to an existing file. Fails CI on missing references.
//
// Per ADR-0000 §3: any change to a frozen schema requires an ADR.
// This lint is the mechanical enforcer for that doctrine.

import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, "..", "..");

interface FreezeRef {
  id: string;
  schema_path: string;
}
interface FreezeManifest {
  freeze?: { frozen_at?: string; rule?: string };
  contracts_package?: string;
  // Accept both legacy (`schemas`) and current (`subsystem_skills`) key names.
  schemas?: FreezeRef[];
  subsystem_skills?: FreezeRef[];
  events?: FreezeRef[];
}

const freezePath = resolve(repoRoot, "delivery/contracts/freeze.yaml");
if (!existsSync(freezePath)) {
  console.error(`[contracts-freeze-lint] FAIL: ${freezePath} missing`);
  process.exit(1);
}

const manifest = parse(readFileSync(freezePath, "utf8")) as FreezeManifest;

const refs: Array<{ id: string; path: string }> = [
  ...(manifest.schemas ?? []).map((s) => ({ id: s.id, path: s.schema_path })),
  ...(manifest.subsystem_skills ?? []).map((s) => ({ id: s.id, path: s.schema_path })),
  ...(manifest.events ?? []).map((e) => ({ id: e.id, path: e.schema_path })),
];

let failures = 0;
for (const r of refs) {
  // schema_path format: "<file>#<exportedSymbol>"
  const [filePart, symbol] = r.path.split("#");
  if (!filePart || !symbol) {
    console.error(`[contracts-freeze-lint] FAIL: ${r.id} -> "${r.path}" must be "<file>#<symbol>"`);
    failures++;
    continue;
  }
  const abs = resolve(repoRoot, filePart);
  if (!existsSync(abs)) {
    console.error(`[contracts-freeze-lint] FAIL: ${r.id} -> ${filePart} not found`);
    failures++;
    continue;
  }
  const src = readFileSync(abs, "utf8");
  // Match `export const <symbol>`, `export function <symbol>`, `export class <symbol>`.
  const exportRe = new RegExp(`export\\s+(?:const|function|class|let|var)\\s+${symbol}\\b`);
  if (!exportRe.test(src)) {
    console.error(
      `[contracts-freeze-lint] FAIL: ${r.id} -> symbol "${symbol}" not exported from ${filePart}`,
    );
    failures++;
  }
}

if (failures > 0) {
  console.error(`[contracts-freeze-lint] ${failures} broken schema reference(s)`);
  process.exit(1);
}

console.log(`[contracts-freeze-lint] OK — ${refs.length} schema reference(s) resolved`);

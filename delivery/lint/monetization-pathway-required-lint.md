# `monetization-pathway-required-lint` (BC21)

**Owner:** POD07 · **Doc:** [ADR-0003](../../docs/adrs/ADR-0003-monetization-spine-timing.md), [10-BUILD_PLAN BC21](../../docs/10-BUILD_PLAN.md)

## Intent
Every `Asset` row created via the spine MUST carry a non-null
`pathway_id` resolving to an entry in the monetization-pathway registry
(`MN00`..`MN25`). `MN00 = none` is allowed; `null` is not.

## Checks
1. The `Asset` Zod schema in `packages/contracts/ss00/index.ts` declares
   `pathway_id` as required (no `.optional()` / no `.nullable()`).
2. Every code path that constructs an `Asset` literal supplies
   `pathway_id`. (AST grep on `apps/`, `packages/`, `services/`.)
3. Every database migration that adds an Asset-like table includes
   `pathway_id NOT NULL` and a CHECK against the registry list.
4. The monetization-pathway registry file
   `packages/monetization-pathway-registry/index.ts` exports a string
   union type covering every `MN##` referenced in
   [05-MONETIZATION](../../docs/05-MONETIZATION.md).

## Failure mode
Non-zero exit; PR cannot merge.

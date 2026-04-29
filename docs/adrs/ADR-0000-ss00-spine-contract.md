# ADR-0000 — SS00 Spine Contract Freeze (Schema-Before-Code)

> **Status:** accepted
> **Date:** 2026-01-08
> **Deciders:** POD01 lead, CTO, schema steward
> **Affects:** SS00, all SS01–SS25 consumers, EV01–EV32, BC10, BC14, WK00.5, C4 (audit contradiction)
> **Related:** [10-BUILD_PLAN §4.1](../10-BUILD_PLAN.md), [04-SUBSYSTEMS §SS00](../04-SUBSYSTEMS.md), [02-ARCHITECTURE §7](../02-ARCHITECTURE.md)

---

## 1. Context

Audit finding **G1** (Tier-1 blocker): SS00 (Platform Foundation / Spine) is named in 04-SUBSYSTEMS and assigned to POD01 in 08-DELIVERY, but the *actual contract surface* the spine exposes — `SS00.SK01` (TaskEnvelope), `SK02` (RouteDecision), `SK03` (CostMeter), `SK04` (EvidencePack), `SK05` (KillSwitchSignal) — is mentioned only by name. No Zod schema exists. WK01 begins by bootstrapping accounts/repo/CI before any contract has been frozen, which directly contradicts MT08 ("Schema before code, swap-tight by design").

Audit finding **G2**: EV01–EV32 backbone events are referenced everywhere (`EV01` user_signed_up, `EV02` job_started, … `EV32`) but no canonical payload contract exists. `BC14` (event-contract-test-lint) is therefore unenforceable.

Audit finding **C4** (design contradiction): MT08 demands schema-first, yet WK01 starts with bootstrap. Resolution requires a new pre-WK01 phase.

## 2. Decision

We introduce **WK00.5 — Schema Freeze** as a one-week phase that *precedes* WK01 and produces:

1. `packages/contracts/ss00/` — frozen Zod schemas for `SK01..SK05` (the SS00 spine contracts).
2. `packages/contracts/events/` — frozen Zod schemas for `EV01..EV32`, all extending a `BackboneEventBase` with the required-fields contract below.
3. `packages/contracts/index.ts` — a single export surface; every other package imports types only from here.
4. `delivery/contracts/freeze.yaml` — the manifest pinning each contract to a semver and an owning pod.

**Required base fields for every `EV##`** (non-negotiable, enforced by `BC14` after this ADR):

| Field | Type | Purpose |
|---|---|---|
| `event_id` | `uuid v7` | monotonically sortable, globally unique |
| `event_type` | `EV01` ‥ `EV32` literal union | discriminator |
| `tenant_id` | `uuid` | every event is tenant-scoped (RLS join) |
| `actor` | `{ kind: 'user' \| 'agent' \| 'system', id: string }` | who caused it |
| `trace_id` | `string` | OTel trace correlation |
| `parent_span_id` | `string \| null` | OTel span hierarchy |
| `timestamp` | `ISO-8601 with TZ` | event time, not ingestion time |
| `schema_version` | `semver string` | additive-only evolution |
| `payload` | `T extends EventPayload<event_type>` | strongly-typed per event_type |

**Evolution rule.** Any change to a frozen contract is **additive only** (new optional field, new optional union variant). Breaking changes require a *new* event ID (`EV33+`) and an ADR. Renames are forbidden.

## 3. Consequences

**Positive**
- BC14 becomes enforceable from WK01 day 1.
- Every later WK## can rely on the schema being stable; no week ever ships an event whose downstream consumer cannot deserialize it.
- Vendor-swap drills (06-RX## monthly) become safe — the swap is behind a frozen interface.
- Audit finding C4 (schema-before-code vs WK01-bootstrap) is dissolved.

**Negative / cost**
- Adds 5 calendar days before WK01 starts. PH00 becomes 13 weeks (WK00.5 + WK01–WK12).
- Forces an early commitment on a few schema shapes; some refinement may need to land additively in WK04–WK06.

**Mitigations**
- WK00.5 ships *only* the 5 SK contracts and 32 EV envelopes — no business logic, no feature shape. The risk of premature commitment is bounded to the envelope, not the contents.
- The `payload: T` slot is intentionally generic; per-event payload schemas may evolve weekly until WK06 (PH00 spine slice complete), at which point they freeze for PH01.

## 4. Alternatives Considered

| Alt | Why rejected |
|---|---|
| Freeze schemas opportunistically per WK## | This is what WK01–WK22 currently say. It produces drift the moment two WK##s cite the same EV## with different fields. Audit G1/G2 are exactly this failure mode. |
| Freeze only `SK01..SK05` and let EV## evolve freely | EV## is the backbone — every subsystem reads/writes them. Letting them evolve freely is exactly the dilution mode MT08 was written to prevent. |
| Add the schemas inline in 04-SUBSYSTEMS without code | Docs without code = no CI enforcement = drift. The schemas must live in `packages/contracts/` so `BC14` can run. |

## 5. Validation

- WK00.5 DoD includes: `pnpm test --filter contracts` green, every EV01–EV32 has a Vitest payload-shape test + a Promptfoo "round-trip" test (emit → deserialize → consumer-receipt within 1s).
- `BC14` lint job promoted from "planned" to "enforced" on WK00.5 PR.
- `delivery/contracts/freeze.yaml` reviewed by all 9 pod leads before WK01 starts.

## 6. Cross-References

- [10-BUILD_PLAN.md §4.1](../10-BUILD_PLAN.md#41-ph00--spine-wk01wk12-lead-pod01) — WK00.5 row added at top of PH00 table.
- [04-SUBSYSTEMS.md §SS00](../04-SUBSYSTEMS.md) — SK01..SK05 names listed; this ADR makes them executable.
- [02-ARCHITECTURE.md §7.2](../02-ARCHITECTURE.md) — EV01..EV32 listed; this ADR formalizes the envelope.
- ADR-0001 (Quiet vs Provenance), ADR-0002 (Evidence Pack split), ADR-0003 (Monetization-Spine timing) — all assume this ADR has landed.

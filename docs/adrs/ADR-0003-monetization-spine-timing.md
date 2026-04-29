# ADR-0003 — Monetization Belongs on the Spine, Activated at PH04

> **Status:** accepted
> **Date:** 2026-01-08
> **Deciders:** CRO, POD01 (Platform-Spine), POD07 (Marketplace-Distribution), CTO
> **Affects:** MT04, MN01–MN25, SS17, WK05, WK17, PH04 entry, C2 (audit contradiction)
> **Related:** [05-MONETIZATION.md](../05-MONETIZATION.md), [10-BUILD_PLAN §4](../10-BUILD_PLAN.md), [06-ROADMAP MS12](../06-ROADMAP.md)

---

## 1. Context

Audit finding **C2** (design contradiction). MT04 says *"Monetization is a first-class output, designed alongside the asset"* — i.e. monetization is part of the spine. But:

- 10-BUILD_PLAN places the first Stripe wire-up at PH04 entry (~M11).
- WK05 (Storage + provenance) does not include any monetization-pathway hook.
- WK17 (SS05 Audio) does not include the monetization sidecar.
- The Blueprint contract in 05-MONETIZATION §3 includes a `monetization:` block, but no week before PH04 actually emits it.

The result: monetization becomes a "bolt-on" exactly the way MT04 forbids.

## 2. Decision

We separate **designed-in** from **activated**:

- **Monetization is designed into the spine from WK05.** Every asset record carries an immutable `monetization_pathway_intent: MN##` field from creation, even when no money flows. The Blueprint contract emits the `monetization:` block from WK13 (SS01 Intent & Blueprint) onward, populated initially with `MN01` (default ad-revenue) or `MN00 = none`.
- **Monetary execution activates at PH04** — Stripe Connect, payouts, marketplace ledger, tax handling.
- **WK05 gains a stub:** `monetization-pathway-registry` package is created with the 25 `MN##` entries as TypeScript literals; the asset table gets a `pathway_id` column; the registry is read-only until PH04. This is enforced by the new lint `monetization-pathway-required-lint` (BC21, see 10-BUILD_PLAN §5.3).
- **WK17 gains a hook:** when audio is rendered, the Blueprint's `monetization:` block determines whether Suno (VND12) is allowed (PRO-licensed paths only for `MN10` music sync) or forced to royalty-free fallback. This rule is enforceable from WK17 even though no money flows yet.
- **PH04 entry condition** is unchanged but gains: "all assets in the database have a non-null `pathway_id` *and* the path from `pathway_id` → Stripe Connect product → payout has been dry-run on 100 historical assets without errors."

## 3. Consequences

**Positive**
- MT04 is genuinely honored — monetization is in the schema from day one.
- C2 dissolves: the spine carries monetization signal; *only* the financial settlement layer waits for PH04.
- Eliminates the PH04 "big bang" risk where Stripe is wired up but historical assets have no pathway data.

**Negative**
- Adds a small obligation to every WK## that touches assets (must populate `pathway_id`). Mitigated by `MN00 = none` default and the registry being read-only until PH04.
- Forces a decision on the 25 MN## list earlier than it would otherwise need to happen. Mitigated by the list being append-only — new MN## additions in PH04+ don't break PH00–PH03 data.

## 4. Reword Required

The phrasing in 05-MONETIZATION (and indirect references in 01-VISION MT04 commentary) that suggests monetization is "designed alongside the asset" is reworded to *"designed into the asset record from creation, executed at PH04 once Stripe Connect, tax, and payouts are live."*

## 5. Cross-References

- [10-BUILD_PLAN.md §4](../10-BUILD_PLAN.md) — WK05 + WK17 patches; new BC21.
- [05-MONETIZATION.md §3](../05-MONETIZATION.md) — Blueprint contract clarification; `MN00` added.
- [06-ROADMAP MS12](../06-ROADMAP.md) — PH04 entry gains the historical-dry-run criterion.
- ADR-0000 (SS00 contract) — `SK01 (TaskEnvelope)` payload includes `pathway_id` field from freeze.

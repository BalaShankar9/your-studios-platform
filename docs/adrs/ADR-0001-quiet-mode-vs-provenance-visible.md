# ADR-0001 — Quiet Mode vs Provenance Visible (Reconciliation)

> **Status:** accepted
> **Date:** 2026-01-08
> **Deciders:** POD09 (Design-System), POD04 (Quality-Trust), CPO, Chief Trust Officer
> **Affects:** AB22 (Autonomy Slider, Quiet mode), N15, VL05, SU05, WF07, AP01–AP99, IX07, MO09, QC07, SS14, SS21
> **Related:** [09-FRONTEND_DESIGN.md §1, §17, §4](../09-FRONTEND_DESIGN.md), [01-VISION §11](../01-VISION.md), [04-SUBSYSTEMS SS14/SS21](../04-SUBSYSTEMS.md)

---

## 1. Context

Audit finding **G3 / C1** (design contradiction). Two of our top-level commitments collide:

- **VL05 — Provenance Visible** (09-FRONTEND_DESIGN §1): *"Every flourish is interrogable — hover/long-press reveals why this is here."* Bound to `SU05` (Provenance Annotator) and surfaced as ambient pills + hover tags on every agent-touched element.
- **AB22 — Autonomy Slider — Quiet mode** + **N15 — Autonomy-Mode Honored** (01-VISION §11): in Quiet mode, *"the agent acts only when explicitly asked"* — no suggestions, no narration, no presence affordances.

The contradiction: provenance pills are an agent-presence affordance. If Quiet mode hides them, we lose auditability (MT07). If Quiet mode keeps them visible, N15 is violated.

## 2. Decision

We split provenance into two distinct surfaces, governed by two distinct user gestures:

1. **Ambient Provenance (default, on)** — small dot indicator (≤ 6×6px, `DT-glow-provenance-ambient`) appears in the corner of every agent-generated artifact. **Not interactive on hover. Not narrative.** Visible in all autonomy modes including Quiet. Reads as a *static badge*, not as agent presence.

2. **Audit Inspector (on demand, manual)** — opening the Inspector is an explicit user action (long-press 600ms on an artifact, or `Cmd+I`, or the persistent "Inspect" affordance in the toolbar). The Inspector reveals the full provenance chain: prompt, model, vendor, cost, agent decisions, C2PA manifest, signature, audit trail. The Inspector is **not an agent-initiated surface** — it is a tool the user reaches for, equivalent to "View Source" in a browser.

In Quiet mode (AB22 = Quiet):
- ✅ Ambient Provenance dot stays visible.
- ✅ Audit Inspector remains accessible via the explicit gestures above.
- ❌ Hover-to-reveal provenance tags are suppressed.
- ❌ Narrative agent-presence affordances (`AP01`–`AP99` per 09 §17) are suppressed.
- ❌ Suggestion overlays, course-correction nudges, next-best-action chips are suppressed.

In Director / Operator modes:
- ✅ Hover-to-reveal provenance tags are active (the original VL05 behavior).
- ✅ Agent-presence affordances `AP##` render per 09 §17.

## 3. Consequences

**Positive**
- N15 is honored: Quiet mode genuinely silences agent presence.
- MT07 (provenance by default) is honored: every artifact carries a visible badge in every mode, and the audit chain is always *one explicit gesture* away.
- Design intent of VL05 (interrogability) is preserved as a *user-initiated* affordance instead of an agent-pushed one.

**Negative**
- Ambient dot is easy to miss. We mitigate via `IM07` (first-publish identity moment) which animates the dot the first time a user produces an asset, with onboarding callout: "Tap any artifact to inspect its provenance."
- The Inspector becomes a critical path; its discoverability is a gate on QC08 a11y review.

## 4. Wireframe Binding

This ADR creates the obligation for **WF07 — RightsWalkthrough** (consent UX, audit finding G9) to share the Inspector pattern: rights & consent disclosure is a user-initiated panel, not an interruption.

The Inspector is registered as `UC0xx — AuditInspector` (POD09 owns) in 09 §8 catalog (additive entry).

## 5. Cross-References

- [09-FRONTEND_DESIGN §1](../09-FRONTEND_DESIGN.md) — VL05 retains its tenet text; the *implementation* changes per this ADR.
- [09-FRONTEND_DESIGN §17 AP##](../09-FRONTEND_DESIGN.md) — explicit list of which `AP##` are suppressed in Quiet mode.
- [01-VISION §11 AB22](../01-VISION.md) — Quiet-mode definition cites this ADR for the carve-out list.
- [04-SUBSYSTEMS SS14](../04-SUBSYSTEMS.md) — RightsWalkthrough adopts the Inspector interaction grammar.

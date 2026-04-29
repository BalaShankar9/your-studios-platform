# Q2 — PH01 First Vertical

> **Killshot:** **DK002 — One persona, full Director loop, one surface.**  
> Persona P01 (creator) experiences the complete Director-mode loop on surface S05, hitting N12 (text-to-first-output ≤ 30 s p95) for use case U01, with full evidence pack and quality gate verdicts visible in Trust Center.

> **Phase:** PH01 (per [06-ROADMAP](../06-ROADMAP.md))  
> **Mission tenets advanced:** MT01, MT02, MT03, MT09  
> **Milestones:** MS02, MS03, MS04  
> **Lead pod:** POD03 (Generation-Fabric)  
> **Co-pods:** POD02 (Intent-Showrunner), POD04 (Quality-Trust), POD06 (Surface-Apps), POD01 (Platform-Spine)  
> **North-stars moved:** N12 (primary), N04, N15  
> **Duration:** 10 weeks (W13–W22)

> **Pre-condition (hard).** PH00 exit gate signed. If PH00 is red at W12, Q2 does not start; Q2 is reduced to PH00 fix-only work and re-scoped at the W13 re-plan. Per [docs/08-DELIVERY.md §12](../08-DELIVERY.md).

---

## 1. Why this killshot, why now

PH00 proved the spine carries one artifact end-to-end. PH01 proves the spine carries **the full Director loop** — strawman → reshape → regenerate → critique → accept → publish — for one persona on one surface, with quality gates that actually gate, and a suggestion engine that actually suggests with provenance. This is the slice that turns "the platform works" into "a creator chooses us." Without this, PH00 is a demo, not a product.

---

## 2. Epics

10 Epics. Owners assigned. Gate weeks declared.

### E009 — SS03 generation fabric v0 (single modality: text → image)

> **Owning pod:** POD03 · **SS touched:** SS03 · **EV touched:** EV11, EV12 · **Quality anchors:** Q01, Q07, Q44 · **Gate week:** W15

Pluggable generation provider with one real provider + one fallback, evidence-pack-clean, cost-metered.

**Stories:**

- **S009-001** — Generation provider adapter interface (per `SC##` swap criteria). _4d, POD03._
- **S009-002** — Primary text-to-image provider integration. _4d, POD03._
- **S009-003** — Fallback provider integration. _3d, POD03._
- **S009-004** — Provider verdict → evidence pack (model hash, seed, prompt, params). _3d, POD03._

### E010 — SS04 asset pipeline (store, version, license check)

> **Owning pod:** POD03 · **SS touched:** SS04 · **EV touched:** EV13 · **Quality anchors:** Q31, Q44 · **Gate week:** W16

Generated artifacts get stored, versioned, license-checked. The pipeline that makes the artifact addressable.

**Stories:**

- **S010-001** — Asset store + content-addressable IDs. _4d, POD03._
- **S010-002** — Version graph (parent → child generations). _4d, POD03._
- **S010-003** — License check on inbound references (Q31). _4d, POD03._
- **S010-004** — Asset → evidence pack linker. _2d, POD03._

### E011 — AB02 Reshape, AB05 Critique-on-demand

> **Owning pod:** POD02 · **SS touched:** SS01, SS02 · **AB touched:** AB02, AB05 · **EV touched:** EV14, EV15 · **Quality anchors:** Q11, Q19 · **Gate week:** W17

Two more agent behaviors that close the Director loop. Reshape lets the user redirect mid-flight; critique-on-demand lets them ask "what's wrong with this?" before publish.

**Stories:**

- **S011-001** — AB02 Reshape API + transcripts. _4d, POD02._
- **S011-002** — AB02 reshape preserves evidence chain. _3d, POD02._
- **S011-003** — AB05 Critique-on-demand binding to SS05 quality engine. _4d, POD02 + POD04._
- **S011-004** — AB05 verdicts surfaced with provenance (per Q19). _3d, POD02._

### E012 — AB09 Regenerate-with-context, AB13 Publish-prep

> **Owning pod:** POD02 · **SS touched:** SS01, SS02 · **AB touched:** AB09, AB13 · **EV touched:** EV16, EV17 · **Quality anchors:** Q01, Q11 · **Gate week:** W18

Regenerate carries the prior context (not a fresh prompt). Publish-prep packages the artifact for one chosen surface with all rights/provenance attached.

**Stories:**

- **S012-001** — AB09 Regenerate-with-context API. _4d, POD02._
- **S012-002** — Context window includes prior critiques. _3d, POD02._
- **S012-003** — AB13 Publish-prep checklist (rights, provenance, format spec). _4d, POD02._
- **S012-004** — Publish-prep → SS21 Trust Center entry. _2d, POD02 + POD04._

### E013 — AB16 Rights & provenance assistant

> **Owning pod:** POD04 · **SS touched:** SS06, SS21 · **AB touched:** AB16 · **EV touched:** EV18 · **Quality anchors:** Q31, Q33, Q44 · **Gate week:** W18

The rights/provenance check is not a button; it is an agent. AB16 walks the user through every rights question, attaches every C2PA assertion, and refuses to publish without resolution.

**Stories:**

- **S013-001** — AB16 rights walk-through (license check, model card, training corpus disclosures). _5d, POD04._
- **S013-002** — C2PA signing on publish. _4d, POD04._
- **S013-003** — `provenance-lint` CI extension. _2d, POD04._

### E014 — Suggestion engine: SU03 ranking + SU06 calibration v0

> **Owning pod:** POD02 · **SS touched:** SS01, SS02, SS20 · **SU touched:** SU03, SU06 · **EV touched:** EV19 · **Quality anchors:** Q11, Q19 · **Gate week:** W19

PH00 shipped SU01/05/07 (intent extract, provenance tag, render). Q2 ships ranking + calibration so suggestions improve from data instead of from heuristics.

**Stories:**

- **S014-001** — SU03 ranking model v0 (logistic on user-action features). _5d, POD02._
- **S014-002** — SU06 confidence calibration (Platt scaling on held-out). _4d, POD02._
- **S014-003** — Calibration curves published to Trust Center quarterly. _3d, POD02 + POD04._
- **S014-004** — `suggestion-calibration-lint` enforces ≤ 100-day staleness. _2d, POD04._

### E015 — Suggestion engine: SU02 / SU04 / SU10

> **Owning pod:** POD02 · **SS touched:** SS01, SS02 · **SU touched:** SU02 (option-set generator), SU04 (diversifier), SU10 (cost-aware filter) · **Quality anchors:** Q11, CT01 · **Gate week:** W20

Three more components needed for AB01/02/05/09 to ship multi-option strawmans with real diversity and cost awareness.

**Stories:**

- **S015-001** — SU02 option-set generator (k options per request). _4d, POD02._
- **S015-002** — SU04 diversifier (avoid near-duplicates). _4d, POD02._
- **S015-003** — SU10 cost-aware filter (drop options blowing CT01). _3d, POD02._
- **S015-004** — End-to-end: AB01 ships 3 diverse, calibrated, cost-clean strawmans. _2d, POD02._

### E016 — SS05 quality gate critics for U01

> **Owning pod:** POD04 · **SS touched:** SS05 · **EV touched:** EV20 · **Quality anchors:** Q01, Q07, Q11, Q44 · **Gate week:** W20

The quality engine got built in PH00. Now PH01 ships the actual critics for use case U01: format compliance, accessibility, brand-fit, safety, rights.

**Stories:**

- **S016-001** — Format-compliance critic for U01 outputs. _4d, POD04._
- **S016-002** — Accessibility critic (WCAG 2.2 AA). _4d, POD04._
- **S016-003** — Brand-fit critic (uses SU05 brand provenance). _3d, POD04._
- **S016-004** — Safety critic (binds to SF##). _4d, POD04._
- **S016-005** — Rights critic (binds to E013 / AB16). _3d, POD04._

### E019 — Design System v0 (POD09 cold-start, gates E017)

> **Owning pod:** POD09 · **SS touched:** SS18 (co), SS19 (co) · **VL/DT/MO/IX/UC/WF touched:** VL01–VL10 (full set), DT### v0 stubs, MO01–MO04 + MO07 + MO09, IX01–IX07, UC101/102/103/104/110/401, WF01/02/04/05 · **Quality anchors:** Q23, QC08 · **Gate week:** W20

The minimum design system v0 that lets E017 ship the Director loop on a real, branded, accessible, performant surface — instead of a placeholder. Gates E017 (S05 cannot ship without UC101/102/104/401 and the v0 design tokens). See [09-FRONTEND_DESIGN](../09-FRONTEND_DESIGN.md).

**Stories:**

- **S019-001** — Design tokens v0 published in `design/tokens/` (~80 color, ~40 type, base space/radius/elevation/motion-duration ramps; light + dark + 2 high-contrast themes). Schema registered, `design-token-only-lint` job wired. _W17, 5d, POD09._
- **S019-002** — MO01 strawman.materialize, MO02 critique.unfurl, MO03 variant.shuffle, MO04 accept.commit shipped with reduced-motion calm_variant per `motion-has-reduced-motion-twin-lint`. _W18, 5d, POD09._
- **S019-003** — UC101 StrawmanCard, UC102 CritiqueSheet, UC104 ReshapeHandle implemented in component library with full theme + a11y test coverage. _W19, 5d, POD09._
- **S019-004** — UC401 AutonomySlider implemented (binds AB30, honors N15 in all 4 modes incl. Quiet FB10 contract). _W19, 4d, POD09._
- **S019-005** — UC110 ProgressStream (MO07 flowing-light) for long-running generation feedback. _W20, 4d, POD09._
- **S019-006** — WF01/WF02/WF04/WF05 wireframes drafted and locked with `binds.ab` + `binds.su` + `binds.s` per `wireframe-binds-to-ab-su-lint`. _W18, 3d, POD09._
- **S019-007** — `design-token-only-lint`, `motion-has-reduced-motion-twin-lint`, `wireframe-binds-to-ab-su-lint` CI jobs live and gating PRs. _W20, 3d, POD09 + POD01._

### E017 — Surface S05 full Director loop

> **Owning pod:** POD06 · **SS touched:** SS07 (mobile surface) · **AB touched:** AB01, AB02, AB05, AB09, AB13, AB16 · **SU touched:** SU01–SU07, SU10 · **UC consumed:** UC101, UC102, UC104, UC110, UC401 (from E019) · **Quality anchors:** Q01, Q23 · **Gate week:** W21

The mobile surface that ships the entire Director loop end-to-end, with persona-default mode = Director (per `ab-to-persona-default-mode-lint`). **Hard dependency on E019** — POD06 implements with components from POD09's UC### registry, never one-offs.

**Stories:**

- **S017-001** — Strawman card UI + accept/reshape/regenerate gestures. _5d, POD06._
- **S017-002** — Critique-on-demand sheet + verdict rendering. _4d, POD06._
- **S017-003** — Publish flow with AB16 walkthrough. _5d, POD06._
- **S017-004** — Director-mode autonomy honoring on-surface (N15). _3d, POD06._
- **S017-005** — N12 latency instrumentation in client. _2d, POD06._

### E018 — PH01 exit slice (real creator, real artifact, N12 hit)

> **Owning pod:** POD06 + POD01 · **SS touched:** all PH00 + PH01 · **Quality anchors:** Q01, Q07, Q11, Q23, Q44 · **Gate week:** W22 — **PHASE EXIT**

The slice that closes PH01: a real external creator (P01) goes through the full Director loop on S05 for use case U01, hits N12 ≤ 30 s p95 across a 50-creator beta, and the Trust Center publishes a verifiable evidence pack for every artifact produced.

**Stories:**

- **S018-001** — Beta enrollment + onboarding flow. _4d, POD06._
- **S018-002** — N12 dashboard + alerting. _3d, POD01._
- **S018-003** — 50-creator beta running for ≥7 days. _ongoing, POD06._
- **S018-004** — PH01 exit dry-run + sign-off. _2d, all pods._

---

## 3. Weekly Gates

| Week | Gate | Owner | Criteria |
|---|---|---|---|
| W13 | PH00 confirmed green; PH01 kickoff | All | DK001 exit accepted at W12; pods recommit |
| W15 | E009 done | POD03 | Generation fabric live with primary + fallback provider |
| W16 | E010 done | POD03 | Asset pipeline + license check live |
| W17 | E011 done | POD02 + POD04 | AB02 + AB05 in staging |
| W18 | E012 + E013 done | POD02 + POD04 | AB09 + AB13 + AB16 in staging |
| W19 | E014 done | POD02 | SU03 + SU06 producing calibrated rankings |
| W20 | E015 + E016 + **E019** done | POD02 + POD04 + **POD09** | Multi-option strawmans + critics + design-system v0 (UC101/102/104/110/401, 3 lint jobs live) |
| W21 | E017 done | POD06 | S05 ships full Director loop in staging — using POD09 UC### components |
| W22 | **PH01 EXIT REVIEW** | CTO + CPO + CTrO + CEO | DK002 exit criteria all met; N12 holding p95 ≤ 30 s in beta |

---

## 4. Risks (carried + new)

- **R001** _(carried)_ — Foundation model latency for SS03. _Owner: POD08. Decision date: W18._
- **R002** _(carried)_ — SU03 cold-start. _Owner: POD05. Decision date: W19._  
  PH01 mitigation: SU03 ships heuristic-then-learned with explicit `propose_strawman` fallback.
- **R004** _(new)_ — Beta creator recruitment may slip W22 exit. _Owner: POD06 + Marketing. Decision date: W18._  
  Mitigation: 2-week internal alpha (W19–W20) with employee creators if external recruit < 50 by W18.
- **R005** _(new)_ — N12 ≤ 30 s p95 may require pre-warming SU03 candidate set. _Owner: POD05. Decision date: W17._
- **R006** _(new)_ — POD09 Design-System cold-start: pod is hiring through Q2 (3 → eventual 8); E019 v0 scope is intentionally lean (10 VL + ~15 DT category stubs + ~5 MO + 5 UC + 4 WF) to fit. If POD09 hire #2 (motion specialist) slips past W15, MO03/MO07 can defer to Q3 with E017 still shipping using MO01/02/04 only. _Owner: POD09 + Talent. Decision date: W15._

---

## 5. Out of scope this quarter

- Second persona (P02) — PH02
- Second surface — PH05
- Second modality (video, audio) — PH02+
- Marketplace, payouts — PH04
- Quiet / Operator / Autopilot autonomy modes — PH02 (PH01 ships Director only per N15 staging)
- Cross-surface continuity — PH05
- Localization beyond English — PH06

> The temptation to "do P02 in parallel because it's only 20% more work" is the dilution that kills enterprise software companies. Q3 plans P02 *after* W22 exit, not before.

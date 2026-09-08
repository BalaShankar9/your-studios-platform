![Your Studios — A foundation for repeatable media workflows.](.github/showcase/banner.svg)

**[Project guide](docs/SHOWCASE.md)** · [Source](https://github.com/BalaShankar9/your-studios-platform) · [Issues](https://github.com/BalaShankar9/your-studios-platform/issues) · [Bala's work](https://github.com/BalaShankar9)

> **Current stage:** Early foundation · web and edge apps are stubs. [See the evidence and next release checklist](docs/SHOWCASE.md).

# Your Studios

> A no-compromise, full-spectrum AI media platform — a fully autonomous content production and monetization engine capable of generating any monetizable digital content at studio-grade quality.

## Status

**Phase 0 — Early foundation.** This repository contains the master plan, shared contracts, initial tenant/identity/audit migrations, worker handlers and CI checks. The web and edge applications remain stubs; a complete media-production product is not yet implemented.

## Documents

> 🟢 **New here? Start with [docs/00 — Read Me First (Plain English Tour)](docs/00-READ_ME_FIRST.md).** It explains the whole system in everyday words and includes a glossary of every ID namespace used across docs 01–09.

| # | Document | Stable Catalogs |
|---|---|---|
| 0 | [Read Me First — Plain English Tour](docs/00-READ_ME_FIRST.md) | Plain-English overview of the system, doc map, namespace glossary, mental models — read this first |
| 1 | [Vision & Product Plan](docs/01-VISION.md) | MT01–MT10 (mission tenets), PL-V01–PL-V10 (product pillars), P01–P35 (personas), S01–S30 (strategy), U01–U60 (user value), Q01–Q75 (quality), D01–D48 (diff vs incumbents) + T01–T12 (talent), M01–M104 (moats) + PR01–PR12 (people roles), X01–X71 (forward bets), NG01–NG10 (strategic non-goals), N01–N20 (north-star metrics), AB01–AB30 (agent interaction doctrine), SU01–SU20 (suggestion engine components) |
| 2 | [System Architecture](docs/02-ARCHITECTURE.md) | PL01–PL09 (planes), CMP01–CMP80 (components), C00–C117 (contracts/capabilities), B01–B12 (boundaries), RP01–RP20 (request paths), DS01–DS10 (data stores), EV01–EV32 (backbone events incl. forward EV31–EV32), XC01–XC20 (cross-cutting), DT01–DT10 (data classes), AI01–AI20 (architecture invariants) |
| 3 | [Technology Stack](docs/03-TECH_STACK.md) | TS01–TSF8 (tech selections incl. forward), VP01–VP10 (vendor principles), SC01–SC15 (swap criteria), LT01–LT07 (language tiers), RT01–RT05 (runtimes), SB-T1–SB-T4 (sunset tiers), WN01–WN16 (won't-do list), SI01–SI20 (stack invariants) |
| 4 | [Subsystems Specification](docs/04-SUBSYSTEMS.md) | SS00 (Platform Foundation / spine), SS01–SS22 (active subsystems), SS23–SS25 (forward), SUB-SC## (per-sub capabilities), `SS##.SK##` (subsystem-internal contracts; namespaced, never collide with global C##), ST01–ST05 (maturity tiers), SX01–SX20 (subsystem invariants) |
| 5 | [Monetization Engine](docs/05-MONETIZATION.md) | MN01–MN25 (monetization mechanisms incl. forward MN23–25), PLN01–PLN10 (plans/SKUs), SM01–SM10 (segments), AF01–AF10 (affiliate/partner), SUBM01–SUBM10 (sub-mechanisms), LIC01–LIC10 (licensing), MTR01–MTR20 (telemetry), CG01–CG15 (commercial governance), MF01–MF12 (margin/fin ops), MX01–MX20 (monetization invariants) |
| 6 | [Phased Roadmap](docs/06-ROADMAP.md) | PH00–PH10 (phases incl. forward PH07–10), MS00–MS23 (milestones), BET01–BET12 (forward bets w/ entry+kill), R01–R20 (risks), KS01–KS14 (kill switches), WS01–WS12 (workstreams), RX01–RX16 (roadmap invariants) |
| 7 | [Quality, Security & Operations](docs/07-QUALITY_SECURITY_OPS.md) | QC01–QC15 (quality critics), QM01–QM10 (format quality metrics), SE01–SE26 (security incl. OWASP LLM Top-10 SE12–21), SF01–SF15 (safety/policy), SLO01–SLO14 (reliability), CT01–CT14 (cost), OB01–OB15 (observability), EP01–EP12 (eng practices), CG-S1–CG-S12 (compliance regimes), INC-SEV1–4 (incidents), OF01–OF08 (forward ops), OX01–OX20 (ops invariants) |
| 8 | [Delivery Operating Model](docs/08-DELIVERY.md) | POD01–POD09 (long-lived pods), DK### (delivery killshots, quarter-shaped commitments), E### (epics), S###-### (stories), R### (live risks), RFC-#### (proposals), ADR-#### (decisions), DoR/DoD checklists, phase exit gate criteria, sprint cadence, three-layer quality gates, anti-pattern detection (10), CEO weekly numbers (3) |
| 9 | [Front-End Design Vision](docs/09-FRONTEND_DESIGN.md) | VL01–VL10 (visual language tenets), DT### (design tokens: color/type/space/radius/elevation/motion/blur/glow/sound/haptic), MO## (motion patterns w/ mandatory reduced-motion twin), IX## (interaction patterns binding AB##), LZ01–LZ08 (depth/layer zones), FB## (feedback patterns), PB## (perf budgets binding SLO##), UC### (component registry), WF## (wireframe stubs binding AB##/SU##/S##), POD09 Design-System pod, surface-tier posture (Tier-1/2/3/4), accessibility twin mandate, **SD## (sound design patterns), HC## (haptic choreography), AP## (agent presence per autonomy mode), CN## (cinematic transitions), IM## (identity moments), GA## (generative aesthetics — per-user seeded workspace), SP01–SP08 (spatial/XR posture), XD## (cross-device continuity), LX01–LX10 (light & optics rules)** |
| 10 | [Build Plan — Concrete Stack & Micro-Phases](docs/10-BUILD_PLAN.md) | VND01–VND23 (vendor lock w/ adapter contract: Supabase, Vercel, Railway, OpenRouter, Veo 3, ElevenLabs, etc.), WK01–WK22 (week-by-week binary-DoD micro-phases for PH00 spine + PH01 first vertical), BC01–BC20 (Builder Contract — AI-builder anti-dilution rules incl. scope-file glob, stop conditions, vendor adapter mandate, no-direct-SDK-import, AI-attribution ledger), repo layout, Day-1→Day-5 commands, free-tier-first cost ceilings |

## North Star

> _One prompt → a finished, publishable, monetizable, performance-engineered media asset — at or above professional studio quality, in any format, on any platform._

## Operating Principles

1. **Zero-compromise quality.** Every output is a final commercial asset, never a draft.
2. **Multi-agent virtual studio.** Specialized AI agents act as writer, director, DP, editor, sound engineer, marketer, analyst.
3. **Intent-first orchestration.** Creative, commercial, and emotional intent are modeled before generation begins.
4. **Monetization is a first-class output.** Revenue pathway is designed alongside the asset, not after.
5. **Closed feedback loop.** Every published asset feeds performance data back into the orchestration brain.
6. **Provider-agnostic.** Generative model providers are pluggable; the moat is the orchestration layer, the data, and the taste.
7. **Safety, rights, and provenance by default.** C2PA-signed outputs, content licensing checks, and policy enforcement at every boundary.
8. **Schema before code.** Every concept (principle, component, subsystem, mechanism, milestone, control) lives as a versioned YAML record with a stable ID before it lives as code.
9. **Swap-tight by design.** Every external dependency has explicit swap criteria (SC##), an adapter boundary, and an ADR trail.
10. **Forward-flagged, not speculative.** Years-ahead bets (X##/BET##/OF##) ship behind feature flags, with entry triggers, kill switches, and reversal rules.

## Schema-First Operating Model

Every doc follows the same shape:

1. **Schema (YAML, normative)** — the canonical record format.
2. **Active catalog** — current entries with stable IDs that never rename.
3. **Forward catalog** — years-ahead entries gated by F-flags + KS.
4. **Coverage matrix** — every ID maps across docs (vision ↔ arch ↔ stack ↔ sub ↔ mon ↔ roadmap ↔ ops).
5. **Anti-list / won't-do** — explicit exclusions, banned by CI.
6. **Invariants** — CI-enforced rules (AI##/SI##/SX##/MX##/RX##/OX##).
7. **Lifecycle** — propose → ADR → register → deploy → measure → swap/sunset.
8. **Governance** — source-of-truth path, ADR triggers, CI lint jobs, review cadence.

Source-of-truth paths (skeletons to be seeded under each):

- `vision/*.yaml` — P/S/U/Q/D/M/X/N records
- `architecture/*.yaml` — PL/CMP/C/B/RP/DS/EV/XC/DT records
- `stack/*.yaml` — TS/VP/SC/LT/RT/WN records + `stack/sunset.yaml`
- `subsystems/*.yaml` — SS records (one per subsystem) + capability cards
- `monetization/*.yaml` — MN/PLN/SM/AF/SUBM/LIC/MTR/CG/MF records
- `roadmap/*.yaml` — PH/MS/BET/R/KS/WS records + `roadmap/sunset.yaml`
- `ops/{quality,security,safety,slo,runbooks,cost,observability,compliance,incidents,forward}/*.yaml`
- `decisions/ADR-*.md` — every swap/threshold/forward-activation decision

## CI Enforcement (Cross-Doc Invariants)

CI lint jobs that gate every PR:

- `cross-ref-lint` — every Q##/SE##/SF##/SLO##/CT##/MN##/PH## resolves to ≥1 SS##/CMP##.
- `coverage-matrix` — every entry maps across all 7 docs per its row in the matrix.
- `id-stability-lint` — IDs are append-only; renames blocked; deprecations require ADR + sunset entry.
- `adr-required-lint` — swaps, threshold changes, forward-flag activations, vendor concentration overrides, kill-switch changes require ADR.
- `swap-criteria-lint` — every TS## has SC##; every adapter has fallback path.
- `evidence-lint` — every published-asset path emits a complete evidence pack (blueprint, transcripts, model hashes, seeds, critiques, licenses, C2PA, cost ledger, safety verdicts).
- `killswitch-lint` — every risky control + forward bet has a KS## reference.
- `slo-lint` — every SLO## has burn-rate alerts (fast + slow) + rollback link.
- `cost-lint` — every CT## ties to ≥1 MN## margin target with breach action.
- `accessibility-lint` — user-facing GA gated on QC08 + WCAG 2.2 AA + EN 301 549.
- `provenance-lint` — C2PA + watermark coverage = 100% on published assets.
- `policy-lint` — every SF## has jurisdiction map + escalation SLA.
- `forward-flag-lint` — every X##/BET##/OF## is off-by-default with F-flag + entry + reversal.
- `pqc-readiness-lint` (forward) — tracks PQC migration readiness (SE26).
- `ev-namespace-lint` — every `EV##` reference resolves to 02-ARCH §7.2 (EV01–EV32); subsystem events use only this namespace.
- `sk-namespace-lint` — every subsystem-internal contract uses `SS##.SK##` form and never collides with global `C##` from 02-ARCH.
- `c-namespace-lint` — every `C##` reference resolves to 02-ARCH §6 (C00–C117); no doc may invent local C## meanings.
- `north-star-registry` — every `N##` in 01-VISION §10 has a YAML schema entry (owner, target, guardrail, primitives, cadence).
- `mt-to-n-coverage-lint` — every `MT##` row's `Measures` column resolves to ≥1 `N##`; every `N##` proves ≥1 `MT##`.
- `n-to-m-decomposition-lint` — every `N##` decomposes into ≥3 `M##` primitives from 01-VISION §8.
- `agent-behavior-registry` — every `AB##` in 01-VISION §11 has a YAML schema entry (trigger, output_shape, autonomy_modes, surfaces, personas, metrics, policy, modality, latency, failure_mode).
- `ab-to-surface-coverage-lint` — every `AB##` resolves to ≥1 surface `S##`; every first-party creator surface implements the mandated AB## set.
- `ab-to-persona-default-mode-lint` — every persona `P##` has a declared default autonomy mode (Director / Operator / Autopilot / Quiet); breaches block GA.
- `ab-to-north-star-lint` — every `AB##` references ≥1 of N11–N15; aggregate composes MT10.
- `autonomy-mode-honor-lint` — N15 invariant: telemetry detects unsolicited proactivity in Quiet mode and silence in Director mode; breaches auto-page subsystem owner.
- `suggestion-engine-registry` — every `SU##` in 01-VISION §12 has a YAML schema entry (one_liner, family, inputs, outputs, consumed_by, owner_subsystem, latency_budget_ms, quality, metrics, failure_mode, status, version).
- `ab-to-su-coverage-lint` — every `AB##` that ships ≥1 option (AB01, AB02, AB05, AB06, AB08, AB09, AB10, AB11, AB12, AB18, AB24) binds to ≥1 `SU##` producer; CI fails if a behavior ships options without a registered engine component.
- `suggestion-provenance-lint` — every rendered suggestion in transcripts (SS00 evidence pack) carries SU05 provenance tags (taste / brand / reference / performance / peer / policy / cost); missing provenance auto-pages SS00.
- `suggestion-calibration-lint` — SU03 ranking model + SU06 confidence calibrator publish quarterly calibration curves to Trust Center (SS21); stale calibration (> 100 days) blocks GA promotions.
- `epic-traceability-lint` — every `E###` in `docs/backlog/` references ≥1 `DK###` and ≥1 `MT##`; every `S###-###` references exactly one `E###`; every `DK###` references ≥1 `MS##` from 06-ROADMAP; orphaned work blocks merge.
- `id-introduction-requires-spec` — any PR adding a new `SS##/AB##/SU##/EV##` must link an `RFC-####` (from `docs/rfcs/`) or `ADR-####` (from `docs/adrs/`); IDs may not appear in code or docs without a corresponding accepted spec.
- `design-token-only-lint` — no raw color (`#xxxxxx`, `rgb(`, `hsl(`), no raw `px`/`rem`/`em` for spacing or radius, no raw `ms`/`s` for duration, no raw `cubic-bezier(...)` outside `design/tokens/` and `design/motion/` schema files. Every value resolves to a `DT###` per [09-FRONTEND_DESIGN §2](docs/09-FRONTEND_DESIGN.md#2-design-token-registry-dt).
- `motion-has-reduced-motion-twin-lint` — every `design/motion/MO##.yaml` declares `calm_variant.reduced_motion`; every `UC###` referencing an `MO##` supports the reduced-motion path. Per [09-FRONTEND_DESIGN §3 + §11](docs/09-FRONTEND_DESIGN.md#3-motion-patterns-mo01mo99).
- `wireframe-binds-to-ab-su-lint` — every `design/wireframes/WF##-*.md` declares `binds.ab` (≥1), `binds.s` (≥1), and `binds.su` (≥1 where the bound `AB##` ships options). Per [09-FRONTEND_DESIGN §9 + §14.3](docs/09-FRONTEND_DESIGN.md#9-wireframe-stubs-wf01wf99).
- `agent-presence-honors-autonomy-lint` — every `design/agent-presence/AP##.yaml` declares variants for all four autonomy modes (`director`, `operator`, `autopilot`, `quiet`); the `quiet` variant MUST have `visible: false` (no exceptions). Per [09-FRONTEND_DESIGN §17 + §14.3](docs/09-FRONTEND_DESIGN.md#17-agent-presence-system-ap).
- `cinematic-bound-to-state-change-lint` — every `design/cinematics/CN##.yaml` and every `design/identity-moments/IM##.yaml` declares non-empty `triggered_by` AND fits the relevant performance budget (`PB12` for `IM##`; `PB04` per beat for `CN##`). No floating brand cinematic. Per [09-FRONTEND_DESIGN §18 + §19 + §14.3](docs/09-FRONTEND_DESIGN.md#18-cinematic-transitions-cn).
- `generative-seed-a11y-lint` — every `design/generative/GA##.yaml` ships a deterministic test enumerating the seed space and asserting all derived color/glow combinations pass WCAG 2.2 AA contrast for every theme (light/dark/HC-light/HC-dark). Per [09-FRONTEND_DESIGN §20 + §14.3](docs/09-FRONTEND_DESIGN.md#20-generative-aesthetics-ga).

## Definition of "Production-Grade"

A piece of content is production-grade when **all** of the following hold (full criteria in [docs/07](docs/07-QUALITY_SECURITY_OPS.md#14-definition-of-production-grade)):

1. Blind department-head reviewer accepts vs top-tier human reference.
2. Every applicable QC## blocking critic passes.
3. Format-specific QM## thresholds met.
4. Provenance + rights clean.
5. Policy clean across all targeted surfaces.
6. Accessibility + localization gates met.
7. Monetization disclosures present where required.
8. Cost-per-finished-unit ≤ target.
9. Evidence pack complete and verifiable.
10. Post-publish telemetry hooks active.

A platform is production-grade when, additionally, all SLO##/SE##/SF##/CT##/CG-S## are green within their windows, KS drills pass quarterly, and transparency + sustainability + audit reports are published on cadence.

## Kill Switches (KS01–KS14)

Every irreversible-feeling action is reversible. The kill-switch registry ([docs/06](docs/06-ROADMAP.md)) covers: model promotion (KS01), render fabric (KS02), publisher integration (KS03), SLO breach auto-rollback (KS04), safety classifier (KS05), pricing/plan (KS06), data ingestion (KS07), agent autonomy step-budget (KS08), forward bet activation (KS09), vendor concentration (KS10), region/data residency (KS11), margin breach (KS12), provenance/C2PA (KS13), and accessibility/localization regressions (KS14). Quarterly KS drills are mandatory (OX08).

## Forward Catalog (Years-Ahead Bets)

All speculative work is registered, flagged, and reversible:

- **Vision X01–X71** — directional north stars (e.g., on-device foundation models, federated fine-tunes, sovereign deployments, sub-second live generation, post-quantum signed assets).
- **Subsystems SS23–SS25** — adjacent surfaces (e.g., on-device runtime, federated tenant pool).
- **Monetization MN23–MN25** — tenant-economics innovations (e.g., federated cost-share, confidential-compute SKUs).
- **Roadmap PH07–PH10 + BET01–BET12** — phases and bets with explicit entry triggers and kill switches.
- **Ops OF01–OF08** — operational forward directions (TEEs, PQC, real-time live SLOs, on-device parity, federated drift dashboards, regulator-direct evidence APIs).

Nothing in the forward catalog ships default-on. Every entry has an F-flag, an entry trigger, an ADR, and a reversal rule.

## Reading Order

- **First time?** Read [01-VISION](docs/01-VISION.md) → [04-SUBSYSTEMS](docs/04-SUBSYSTEMS.md) → [06-ROADMAP](docs/06-ROADMAP.md) → [08-DELIVERY](docs/08-DELIVERY.md) → [09-FRONTEND_DESIGN](docs/09-FRONTEND_DESIGN.md).
- **Engineering leadership / delivery:** [08-DELIVERY](docs/08-DELIVERY.md) → [docs/backlog/](docs/backlog/) → [06-ROADMAP](docs/06-ROADMAP.md) → [04-SUBSYSTEMS](docs/04-SUBSYSTEMS.md).
- **Architects:** [02-ARCHITECTURE](docs/02-ARCHITECTURE.md) → [03-TECH_STACK](docs/03-TECH_STACK.md) → [07-QUALITY_SECURITY_OPS](docs/07-QUALITY_SECURITY_OPS.md).
- **Product / Commercial:** [01-VISION](docs/01-VISION.md) → [05-MONETIZATION](docs/05-MONETIZATION.md) → [06-ROADMAP](docs/06-ROADMAP.md).
- **Design / Front-end engineering:** [09-FRONTEND_DESIGN](docs/09-FRONTEND_DESIGN.md) → [01-VISION §11 (AB##) + §12 (SU##)](docs/01-VISION.md) → [04-SUBSYSTEMS](docs/04-SUBSYSTEMS.md) (SS18/SS19) → [07-QUALITY_SECURITY_OPS](docs/07-QUALITY_SECURITY_OPS.md) (QC08, SLO03).
- **Trust / Safety / Compliance:** [07-QUALITY_SECURITY_OPS](docs/07-QUALITY_SECURITY_OPS.md) → [04-SUBSYSTEMS](docs/04-SUBSYSTEMS.md) (SS14/SS15/SS21) → [05-MONETIZATION](docs/05-MONETIZATION.md) (CG##/MX##).

## Conventions

- IDs are stable and append-only. Deprecations move entries to `*sunset.yaml` with an ADR; IDs are never reused.
- Every cross-reference is explicit and machine-checkable.
- Every "we will…" claim is paired with an ID, an owner, evidence, and a kill switch.
- "Forward" ≠ "vague." Forward entries carry the same schema rigor as active entries, plus an F-flag and reversal rule.
- **Single source of truth per namespace.** Global integration contracts `C00–C117` and backbone events `EV01–EV32` are owned exclusively by 02-ARCH. Subsystem-internal contracts use the `SS##.SK##` form (owned by 04-SUB). No doc may redefine an ID owned by another doc.

## ADR catalog

- [ADR-0000 SS00 Spine Contract & Schema Freeze](docs/adrs/ADR-0000-ss00-spine-contract.md)
- [ADR-0001 Quiet Mode vs Provenance Visible](docs/adrs/ADR-0001-quiet-mode-vs-provenance-visible.md)
- [ADR-0002 Evidence Pack Split (Public + Private)](docs/adrs/ADR-0002-evidence-pack-split.md)
- [ADR-0003 Monetization Spine Timing](docs/adrs/ADR-0003-monetization-spine-timing.md)

Audit-closure cross-reference: [docs/10-BUILD_PLAN.md §9](docs/10-BUILD_PLAN.md).

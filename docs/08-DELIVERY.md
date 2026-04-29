# 08 — Delivery Operating Model

> 🟢 **In plain English.** This doc is **how the team actually ships**. Pods (`POD##`) are long-lived teams. Work is decomposed Mission → Killshot → Epic → Story. Every Epic must trace back to a mission tenet. RFCs are how we propose things; ADRs are how we record decisions. There's a sprint cadence, a risk register, and the three numbers leadership tracks every week. The mantra: **spine before limbs, vertical slices not horizontal layers, one owner per ID**. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

> **Purpose.** This document is the **single source of truth for how Your Studios *executes*** what 01-VISION through 07-OPS *specifies*. It defines pods, the work-decomposition hierarchy, phase-gate criteria, definition of ready / done, the spec cadence (RFC / ADR / SDR), the sprint cadence, the three-layer quality gate system, the risk register, the first two quarters of fully-decomposed backlog, the anti-pattern detection mechanisms, and the three numbers the CEO tracks weekly.

> **Operating principle.** *Spine before limbs. Vertical slices, not horizontal layers. One owner per ID.* Every dilution incident in software history traces back to violating one of those three.

> **Append-only.** Like every other namespace in this repo, the IDs introduced here (`E###`, `S###-###`, `R###`, `RFC-####`, `ADR-####`, `DK###`, `POD##`) are append-only, gap-allowed, never renamed.

---

## 0. Namespaces Introduced by This Document

| Namespace | Meaning | Form | Lives in |
|---|---|---|---|
| `POD##` | Long-lived pod (org unit owning ≥1 SS##) | `POD01`–`POD09` (9 pods at GA) | §2 |
| `DK###` | Delivery Killshot (a quarter-shaped commitment that proves a `MT##` via ≥1 `MS##`) | `DK001`–`DK999` | §3 + `delivery/killshots/*.yaml` |
| `E###` | Epic (6–12 weeks, single pod, single phase) | `E001`–`E999` | §3 + `docs/backlog/*.md` |
| `S###-###` | Story (1–2 weeks, single PR train, demoable) | `Sxxx-yyy` where `xxx` = Epic, `yyy` = story counter | §3 + `docs/backlog/*.md` |
| `R###` | Risk (live entry in Risk Register) | `R001`–`R999` | §9 + `delivery/risks/*.yaml` |
| `RFC-####` | Request For Comments (proposal before any Epic) | `RFC-0001`–`RFC-9999` | `docs/rfcs/RFC-####-slug.md` |
| `ADR-####` | Architecture Decision Record (decision that crosses ≥2 pods, breaks a contract, or moves a `Q##` threshold) | `ADR-0001`–`ADR-9999` | `docs/adrs/ADR-####-slug.md` |

> CI lint jobs `epic-traceability-lint` and `id-introduction-requires-spec` (see [README CI section](../README.md)) enforce that every Epic resolves to a `DK###` + `MT##` and every new `SS##/AB##/SU##/EV##` introduction links an RFC or ADR.

---

## 1. Operating Principle

Three rules. Every line of every later section serves these three.

1. **Spine before limbs.** Build SS00 (orchestration, identity, evidence pack, transcripts, cost meter, anti-pattern detector) end-to-end before *any* vertical feature is built on top of it. One thin slice that proves the spine is worth more than ten parallel features that all silently assume it.
2. **Vertical slices, not horizontal layers.** Never ship "the database in Q1, the API in Q2, the UI in Q3." Ship **one user-visible journey** end-to-end through every layer, then the next.
3. **One owner per ID.** Every `SS##`, `AB##`, `SU##`, `EV##`, `KS##`, `E###`, `S###-###`, `R###` has exactly one accountable pod. No shared ownership. CI enforces.

If you violate any of the three, the plan dilutes. There is no fourth.

---

## 2. Pod Registry (`POD##`)

Pods are **long-lived org units** mapped to subsystem ownership. Pods own their `SS##` forever. Project teams come and go; pods do not.

| `POD##` | Pod Name | Owns (`SS##`) | Headcount (start → year-end) | Reports to |
|---|---|---|---|---|
| **POD01** | Platform-Spine | SS00 | 4 → 8 | CTO |
| **POD02** | Intent-Showrunner | SS01, SS02 | 4 → 9 | CTO |
| **POD03** | Generation-Fabric | SS03, SS04 | 5 → 12 | CTO |
| **POD04** | Quality-Trust | SS05, SS06, SS21 | 3 → 7 | Chief Trust Officer |
| **POD05** | Performance-Memory | SS20 | 3 → 6 | CTO |
| **POD06** | Surface-Apps | SS07, SS08, SS09, SS10, SS11, SS12 | 5 → 14 | CPO |
| **POD07** | Marketplace-Distribution | SS13, SS14, SS15, SS16, SS17 | 3 → 8 | CRO |
| **POD08** | Foundation-Research | SS18, SS19, SS22, SS23, SS24, SS25 | 4 → 10 | Chief Scientist |
| **POD09** | Design-System | SS18 (co), SS19 (co); owns `VL##` `DT###` `MO##` `IX##` `LZ##` `FB##` `PB##` `UC###` `WF##` (see [09-FRONTEND_DESIGN](../docs/09-FRONTEND_DESIGN.md)) | 3 → 8 | CPO |

> **Co-ownership rule.** SS18 (Brand Steward) and SS19 (Localization & Cultural QA) are jointly owned by POD08 (research, locale matrix, cultural QA panels) and POD09 (motion language, palette, type, design tokens, RTL/twin variants). Primary owner per artifact declared in `delivery/pods/POD08.yaml` and `delivery/pods/POD09.yaml`; a `SS##.SK##` contract may have only one accountable pod.

**RACI rule.** Every PR touches code owned by exactly one pod. Cross-pod work is mediated only through:
- contracts: `SS##.SK##` (subsystem-internal) or `C##` (global, 02-ARCH)
- events: `EV##` (02-ARCH §7.2 backbone)

Never via shared mutable state. CI lint `cross-pod-shared-state-lint` (planned) blocks.

**Bus-factor invariant.** Every `SS##` has ≥2 named owners within its pod (primary + backup). Tracked in `delivery/pods/POD##.yaml`.

---

## 3. Work Decomposition Hierarchy

Five levels, no deeper. Anything deeper hides in a doc, not in the tracker.

```
Mission Tenet (MT01–MT10)            ← 01-VISION §1, never changes
  └── Delivery Killshot (DK001+)      ← §3.1 below, 1–3 active per quarter
        └── Epic (E001+)              ← 1 per killshot phase, 6–12 weeks, single pod
              └── Story (S###-###)    ← 1–2 weeks, demoable, single PR train
                    └── Task          ← ≤ 2 days, single PR, one engineer
```

### 3.1 Delivery Killshot (`DK###`)

A `DK###` is a **quarter-shaped commitment**: one sentence the executive team can hold the org to, decomposable into ≤8 Epics, owned by 1 lead pod (with co-pods declared), proving ≥1 `MT##` via ≥1 `MS##` from 06-ROADMAP.

> **Distinct from `KS##` (Kill Switches in 06-ROADMAP).** Kill Switches are *reversal mechanisms*; Delivery Killshots are *quarterly commitments*. Different namespaces, different governance.

Schema (`delivery/killshots/DK###.yaml`):

```yaml
id: DK001
name: "PH00 Spine — first end-to-end production-grade artifact via the backbone"
quarter: 2026-Q1
phase: PH00
mission_tenets: [MT01, MT09, MT10]
milestones: [MS00, MS01]
lead_pod: POD01
co_pods: [POD02, POD04, POD06]
epics: [E001, E002, E003, E004, E005, E006, E007, E008]
exit_criteria:
  - "One external user produces one production-grade artifact via full EV01–EV10 backbone"
  - "Evidence pack visible in Trust Center (SS21)"
  - "p95 latency within Q01"
  - "Zero P0/P1 outstanding"
status: in-flight | done | aborted
```

**Hard cap.** ≤3 active killshots per quarter. Adding a 4th requires aborting one. Enforced in `delivery/killshots/active.yaml`.

### 3.2 Epic (`E###`)

An Epic is **6–12 weeks of work owned by exactly one pod** that produces a demoable cross-section of the system. Schema:

```yaml
id: E001
name: "Identity, tenancy, auth, RBAC"
killshot: DK001
phase: PH00
owning_pod: POD01
co_pods: []                       # consulted only
ss_touched: [SS00]
ab_touched: []
su_touched: []
ev_touched: [EV01, EV02]
quality_anchors: [Q11, Q23, Q44]
north_stars_moved: [N04]
stories: [S001-001, S001-002, S001-003, S001-004]
exit_criteria:
  - "Tenant create/list/delete via API + UI"
  - "RBAC role matrix matches Q23 default-deny"
  - "Audit log entries flow into EV01 evidence pack"
gate_week: 3
status: ready | in-flight | blocked | done
related_specs: [RFC-0001, ADR-0001]
```

**Sizing rule.** > 12 weeks = split. < 6 weeks = roll up.

### 3.3 Story (`S###-###`)

A Story is **1–2 weeks of work that produces a demoable user-visible (or operator-visible) outcome**. Schema:

```yaml
id: S001-001
name: "Tenant create + delete API"
epic: E001
owning_pod: POD01
acceptance_scenarios:
  - given: "An authenticated org-admin"
    when:  "POST /v1/tenants with valid payload"
    then:  "201 + tenant_id; EV01 emitted; visible in tenant list within 1s"
  - given: "An authenticated org-admin"
    when:  "DELETE /v1/tenants/{id} with confirmation token"
    then:  "204; tenant marked deleted; 30-day undelete window opens; EV02 emitted"
quality_thresholds: { Q01_latency_p95_ms: 200, Q23_authz: "default-deny" }
telemetry:
  metrics_emitted: [M01, M44]
  north_stars_moved: [N04]
  dashboard: "spine/tenancy"
failure_modes: [propose_strawman]
reversibility:
  feature_flag: "tenancy.create.v1"
  rollback_steps: ["disable flag", "revert migration 0001 → 0000"]
estimate_days: 5
status: proposed | ready | in-flight | review | done | accepted
```

> **Definition of Ready / Done** for Stories — see §5.

### 3.4 Task

A Task is **≤2 days, one engineer, one PR**. Tasks live in the engineering tracker, not in this doc. They do not get a stable namespace. Tasks roll up to one Story.

---

## 4. Phase Sequencing (`PH##` — 06-ROADMAP)

Phases are **gated**. The next phase does not begin until the current phase's exit gate is signed off.

| Phase | What ships (high-level) | Phase exit criteria | Approx duration | Lead `DK###` |
|---|---|---|---|---|
| **PH00 Spine** | SS00 + minimal SS01 + SS02 stub + SS05 quality gates + SS21 evidence pack v0 + EV01–EV10 + 1 surface (S05 mobile) doing 1 use case (U01) end-to-end | One real external user produces one production-grade artifact via the full backbone with evidence pack and Trust Center entry. **No vertical slice begins until this is green.** | 8–12 weeks | DK001 |
| **PH01 First Vertical** | SS03 generation + SS04 assets + AB01/02/05/09/13/16 + SU01–SU07 wired through PH00 spine | One complete creator persona (P01) has the full Director-mode loop on one surface, hitting N12 (≤30 s text-to-first-output). | 10 weeks | DK002 |
| **PH02 Second Vertical + Memory** | SS20 perf memory + AB20 + SU03/06/10 + second persona (P02) | Suggestion Engine learns; N09 (perf-memory lift) measurable; second persona at parity. | 10 weeks | DK003 |
| **PH03 Trust + Rights** | SS06 + SS14 + SS15 + AB14/16 fully wired + Trust Center quarterly publish | First externally auditable trust report; rights coverage 100% on Tier-1 surfaces. | 8 weeks | DK004 |
| **PH04 Marketplace + Payouts** | SS13 + SS16 | First external transaction with full provenance + payout. | 10 weeks | DK005 |
| **PH05 Multi-Surface + Continuity** | SS07–SS12 + AB18/19/22/23 + SU09/12 | Cross-surface continuity ≥ 99% (N14); autonomy modes honored 100% (N15). | 12 weeks | DK006 |
| **PH06 Scale + Localize** | SS17 + SS19 + SS22–SS25 hardening | Two new locales GA; cost per artifact below target. | ongoing | DK007+ |

**Phase Exit Review** (mandatory; blocks next phase):

- [ ] All `DK###` exit criteria for the phase met
- [ ] All cited CI lint jobs green for ≥14 consecutive days
- [ ] On-call burn rate < SLO (07-OPS)
- [ ] Trust Center entry for the phase published (SS21)
- [ ] Zero P0, ≤ N P1 (where N is fixed per phase in `delivery/phase-budget.yaml`)
- [ ] Risk register: zero `R###` past decision date without disposition
- [ ] Phase post-mortem written, ≤3 actionable lessons captured

---

## 5. Definition of Ready / Done (Stories)

### 5.1 Definition of Ready (DoR) — Story enters a sprint **only if** all true

- [ ] References parent Epic, ≥1 `DK###`, ≥1 `MT##`, exactly one owning pod
- [ ] Lists every `SS##`, `AB##`, `SU##`, `EV##` touched
- [ ] Acceptance scenarios written as executable Given / When / Then
- [ ] Quality thresholds cited from `Q##` (latency p95, error budget, accessibility)
- [ ] Telemetry plan: which `M##` / `N##` move; dashboard exists or will exist in this story
- [ ] Failure modes enumerated (≥1) and tied to `propose_strawman` / `offer_two_paths` / `hand_back_wheel` / `open_incident` (see 01-VISION §11)
- [ ] Reversibility: feature flag name + rollback steps + data migration reversal documented
- [ ] Estimate ≤ 10 person-days; if larger, split

### 5.2 Definition of Done (DoD) — Story is **Done** only if all true

- [ ] All acceptance scenarios automated and green
- [ ] All cited `Q##` thresholds met in load test
- [ ] Telemetry firing in staging; dashboard updated
- [ ] All cited CI lint jobs green
- [ ] Evidence pack (SS00) populated for the new path
- [ ] On-call runbook updated; PagerDuty routing updated
- [ ] Documentation in the relevant `docs/##-*.md` updated **in the same PR**
- [ ] Demoed in pod review; pod lead signs off

> **Non-negotiable.** A Story marked Done that fails any DoD checkbox is reopened, not patched in a follow-up. CI fail = revert. The single biggest dilution-prevention mechanism in this entire doc is *never lowering DoD for the calendar*.

---

## 6. Specification Cadence (RFC / ADR / SDR)

Three lightweight document types, fixed shape, fixed lifecycle, fixed SLA.

| Doc | When required | Author | Reviewers | SLA | Stored |
|---|---|---|---|---|---|
| **RFC** | Before any Epic | Pod lead | All pod leads + Chief Architect | 5 business days | `docs/rfcs/RFC-####-slug.md` |
| **ADR** | When a decision affects ≥2 pods, or breaks a contract, or moves a `Q##` threshold, or activates a forward `X##/BET##/OF##` | Chief Architect (delegable) | Affected pods + Chief Trust Officer | 3 business days | `docs/adrs/ADR-####-slug.md` |
| **SDR** | Before any Story that introduces a new `SS##.SK##` contract or new `EV##` event | Story owner | Owning pod + downstream consumers | 2 business days | inline in PR description |

**Lifecycle for RFC and ADR**: `draft → in-review → accepted | rejected | superseded | withdrawn`. Templates live in `docs/rfcs/RFC-TEMPLATE.md` and `docs/adrs/ADR-TEMPLATE.md`.

> **Hard rule.** No code merges that adds a new `SS##/AB##/SU##/EV##` without a corresponding RFC or ADR linked. CI lint `id-introduction-requires-spec` blocks.

---

## 7. Sprint Cadence + Ceremonies

Two-week sprints. Every pod runs the same calendar so cross-pod sync is automatic.

| Day | Ceremony | Duration | Output |
|---|---|---|---|
| Sprint Mon W1 | **Sprint Planning** | 90 min | Committed stories (all DoR-passing) |
| Daily | **Standup** | 10 min | Blockers only; status in tracker |
| Sprint Wed W1 | **Backlog Refinement** | 60 min | Next-sprint candidates pass DoR |
| Sprint Thu W2 | **Demo + Pod Review** | 60 min | Demoable stories accepted/rejected |
| Sprint Fri W2 | **Retro** | 45 min | ≤3 actions, owner + due date |
| Monthly | **Architecture Council** | 90 min | ADRs reviewed, contracts signed |
| Monthly | **Trust Council** | 60 min | SS21 publication + N04 review |
| Quarterly | **Phase Exit Review** | 4 hours | Phase gate decision (go / hold / rollback) |
| Quarterly | **Killshot Planning** | 1 day | `DK###` prioritized for next quarter |

**WIP limit.** Each pod ≤ N+1 in-flight stories where N = pod size. Enforced in tracker config.

---

## 8. Quality Gates — Three Layers

None of these are skippable. None.

### 8.1 Per merge (every PR)

- All CI lint jobs green (currently 31; see [README](../README.md))
- Unit tests ≥ existing coverage threshold; no decrease without ADR
- Integration tests green for affected `SS##`
- Security scan clean (no new high/critical CVEs)
- Bundle/binary size delta within budget (see `delivery/budgets.yaml`)
- Telemetry probe present if behavior change (DoR §5.1)
- Two reviewers from owning pod, **plus** one from each contract consumer if `SS##.SK##` changed

### 8.2 Per release (weekly to staging, biweekly to prod)

- Full E2E suite green on staging for ≥48 h
- Synthetic monitors meeting `Q01` latency SLO p95
- Error budget burn < weekly allotment (07-OPS SLO##)
- Trust Center diff reviewed (SS21)
- Rollback dry-run executed within last 30 days
- On-call sign-off (named SRE)

### 8.3 Per phase (quarterly — see §4 Phase Exit Review)

- All `DK###` acceptance criteria met
- All `N##` north-stars trending in the right direction
- All `Q##` thresholds held under production load for ≥30 days
- Zero P0; ≤ N P1
- Calibration curves for SU03 + SU06 within tolerance
- Quarterly Trust Center publication signed by CTO + Chief Trust Officer

> **Gate failure ≠ delay.** Gate failure means **the phase does not advance**. Fix, or roll back. Not "we'll fix it next sprint."

---

## 9. Risk Register (`R###`)

A live, owner-bound, decision-dated register. Schema (`delivery/risks/R###.yaml`):

```yaml
id: R001
title: "Foundation models for SS03 video may not meet Q01 latency"
status: active | mitigated | realized | retired
opened: 2026-01-15
owner_pod: POD08
owner_named: "Chief Scientist"
mitigation: ["pre-warming candidate set", "L2 cache for hot variants", "fallback to text-only Director loop"]
trigger: "Three consecutive weeks of p95 > Q01 in staging"
decision_date: 2026-03-31
escalation: ["pod-lead → CTO → CEO at +5/+10/+15 days past decision date"]
related_ids: [SS03, Q01, DK001, PH00]
```

**Aging rule.** Risks past `decision_date` without a disposition (`mitigated` / `realized` / `retired`) auto-escalate every 5 days: pod-lead → CTO → CEO.

**Cadence.** Reviewed in monthly Architecture Council. Changes during the month require an ADR if the mitigation strategy shifts.

**Initial register seeded in `delivery/risks/`** (not enumerated here — Risks are written when discovered, not pre-invented):
- R001 Foundation model latency (POD08)
- R002 SU03 ranking cold-start without perf memory (POD05)
- R003 Spine SS00 over-scope risk in PH00 (POD01)

---

## 10. First Two Quarters — Backlog Summary

Full decomposition lives in:

- [`docs/backlog/Q1-PH00-spine.md`](backlog/Q1-PH00-spine.md) — DK001 + Epics E001–E008 (~24 stories)
- [`docs/backlog/Q2-PH01-first-vertical.md`](backlog/Q2-PH01-first-vertical.md) — DK002 + Epics E009–E018 (~28 stories)

> **Why only two quarters.** Anything past PH01 exit is a guess until PH00 proves the spine. Q3 backlog is drafted *during* PH01 exit review. This is a feature, not a gap.

---

## 11. Anti-Patterns and How They Are Detected

Ten patterns and their detection mechanism. None of these are theoretical — every one is the cause of a real-world enterprise dilution incident.

| # | Anti-pattern | How it slips in | Detection mechanism |
|---|---|---|---|
| 1 | **Horizontal slicing** ("Q1 = DB, Q2 = API, Q3 = UI") | Architects love it; users see nothing | Phase exit gate (§4) requires demoable end-to-end user journey |
| 2 | **Shared ownership** ("the platform team and the showrunner team co-own this") | Avoidance of conflict | RACI lint: every ID has exactly one owner (POD##) |
| 3 | **Skipping DoR** ("we'll figure it out in the sprint") | Schedule pressure | Tracker config rejects stories without DoR fields populated |
| 4 | **Silently lowering DoD** ("ship now, harden later") | End-of-quarter pressure | DoD enforced by CI; "harden later" creates an `R###` that ages and escalates |
| 5 | **Adding a 26th subsystem mid-phase** | Scope creep | Append-only ID lint requires ADR + phase change to add `SS##` |
| 6 | **Parallel killshots** ("let's do DK001, DK002, DK005 at once") | Optimism | Hard cap: ≤3 active `DK###` per quarter, each owned by one lead pod |
| 7 | **Skipping the spine** ("we'll add observability later") | Demo pressure | PH00 cannot be skipped; no PH01 work merges before PH00 gate |
| 8 | **Telemetry-after** ("ship the feature, instrument next sprint") | Speed | DoD requires telemetry probe in same PR |
| 9 | **The hero engineer** | Single point of failure | Pair-programming + code-owner rotation; bus factor ≥ 2 per `SS##` |
| 10 | **Drift between docs and code** | Time | Doc updates ship in the same PR; CI cross-references |

---

## 12. The Three Numbers the CEO Tracks Weekly

Out of all the metrics, three reveal whether the build is diluting:

1. **DoD compliance rate** — % of merged stories that met every Done checkbox without exception. **Target: 100%.** Below 95% = phase at risk.
2. **Phase gate slip distance** — days the current phase gate has slipped from original plan. **Target: 0.** Above 14 days = re-plan, don't push.
3. **Trust capital index `N04`** — composite of provenance coverage, calibration freshness, anti-pattern detector hit rate, evidence pack completeness (composed from M## primitives in 01-VISION §8). **Target: trending up.** Flat or down = stop and fix before next feature.

> If those three are green, the build is not diluting. If any one is red for two consecutive weeks, **the next phase does not start, and the current sprint is reduced to fix-only work.**

---

## 13. Governance

- **Source of truth:** this document + `delivery/{killshots,risks,pods,backlog}/*.yaml`.
- **CI lint jobs introduced (added to README):**
  - `epic-traceability-lint` — every `E###` references ≥1 `DK###` and ≥1 `MT##`; every `S###-###` references exactly one `E###`; orphaned work blocks merge.
  - `id-introduction-requires-spec` — any PR adding a new `SS##/AB##/SU##/EV##` must link an `RFC-####` or `ADR-####` from `docs/rfcs/` or `docs/adrs/`.
- **Append-only:** `POD##`, `DK###`, `E###`, `S###-###`, `R###`, `RFC-####`, `ADR-####` namespaces are append-only. Renumbering forbidden. Gaps allowed (mirrors existing namespace rules).
- **Cadence:** sprint (2w), release (1w → staging, 2w → prod), council (1m), phase exit (quarterly), killshot planning (quarterly).
- **Cross-doc invariants enforced:**
  - Every `POD##` SS## ownership in §2 = SS## ownership declared in [04-SUBSYSTEMS](04-SUBSYSTEMS.md).
  - Every `DK###` references real `MS##` from [06-ROADMAP](06-ROADMAP.md).
  - Every `E###` references `MT##` from [01-VISION §1](01-VISION.md), `Q##` from [01-VISION §6](01-VISION.md), and (when generation/agent work) `AB##/SU##` from [01-VISION §11/§12](01-VISION.md).
  - Every `R###` references at least one `KS##` (kill switch from 06-ROADMAP) as its reversal mechanism.

---

## 14. Cross-References

- **MT01–MT10** (mission tenets) → [01-VISION §1](01-VISION.md)
- **N01–N20** (north-star metrics) → [01-VISION §10](01-VISION.md)
- **AB01–AB30** (agent doctrine) → [01-VISION §11](01-VISION.md)
- **SU01–SU20** (suggestion engine) → [01-VISION §12](01-VISION.md)
- **Q01–Q75** (quality gates) → [01-VISION §6](01-VISION.md)
- **SS00–SS25** (subsystems) → [04-SUBSYSTEMS](04-SUBSYSTEMS.md)
- **EV01–EV32** (backbone events) → [02-ARCHITECTURE §7.2](02-ARCHITECTURE.md)
- **PH00–PH10** (phases), **MS00–MS23** (milestones), **KS01–KS14** (kill switches) → [06-ROADMAP](06-ROADMAP.md)
- **SLO##/CT##/OB##** → [07-QUALITY_SECURITY_OPS](07-QUALITY_SECURITY_OPS.md)

---

## Audit Closure Addendum (added 2026-01-08)

> Additive section closing audit findings G10, G33, G34, G35. No existing POD##, R##, KS## ID is renamed.

### V.1 Story schema gains `kill_switch_dependencies` (closes G33, §3.3 addendum)

```yaml
# delivery/stories/<story_id>.yaml additional field
kill_switch_dependencies: [KS##, KS##]   # which KS## must remain green for this story to ship
```

CI lint `story-killswitch-dep-lint` blocks merge if a story touches code paths owned by an `KS##` not declared in this list.

### V.2 Per-Merge Accessibility Gate (closes G10, §8.1 addendum)

Every PR runs `axe-core` against the registered `UC##` components touched. Zero WCAG 2.2 AA violations required. Bound to N21 + Q08 + SLO-Q08-A11Y. The gate is non-overridable (no waiver path); accessibility regressions block merge full-stop.

### V.3 Risk Register Expansion (closes G34, §9 addendum)

| R## | Risk | Likelihood | Impact | Owner | Mitigation | Bound KS## |
|---|---|---|---|---|---|---|
| **R004** | GPU shortage at major vendor (cloud GPU outage / capacity squeeze) | M | H | POD03 | Multi-vendor router (RX## drill monthly); cross-region failover per 07 §Z.2 | KS04 |
| **R005** | Quality regression on model upgrade (vendor pushes new weights) | H | M | POD04 | Promptfoo regression suite gates every model swap; canary at 1% before promotion | KS06 |
| **R006** | Vendor lock-in via TTS or music (ElevenLabs / Suno proprietary) | M | M | POD06 | Adapter pattern enforced (BC09); fallback adapters maintained; quarterly swap drill | KS07 |
| **R007** | Cost-vs-revenue inversion (token cost rises faster than ARPU) | M | H | POD07 + POD03 | KS12 margin floor; cost-ceiling lint BC16; quarterly pricing review | KS12 |
| **R008** | EU AI Act enforcement action | L | H | Chief Trust Officer | Daily Art 50 scan per 07 §Z.4; legal counsel on retainer | KS13 |
| **R009** | Voice-clone consent breach lawsuit | L | H | Sec lead + GC | SS14 consent ledger; revocation workflow; insurance | KS09 |
| **R010** | C2PA signing key compromise | L | H | Sec lead | HSM-backed keys; rotation quarterly; revocation runbook | KS10 |
| **R011** | Single-vendor SaaS dependency outage (Supabase, Vercel, Inngest) | M | H | POD08 | Multi-region per 07 §Z.2; runbooks per vendor; quarterly DR drill | — |
| **R012** | Talent concentration (single-pod knowledge silo) | M | M | All pod leads | Pair-PR rule on critical paths; quarterly knowledge transfer day | — |
| **R013** | Open-source license compliance miss in shipped artifact | M | M | POD04 | SBOM scan in CI; license-allowlist lint | — |
| **R014** | Prompt injection escalating to data exfiltration | M | H | POD05 (Safety) | OPA + Llama Guard 3 input filter; output safety verdict; sandboxed tool exec | KS08 |
| **R015** | Regulatory deepfake-disclosure mandate not met | L | H | Chief Trust Officer | EVP-PUBLIC C2PA on every published asset; daily compliance scan | KS13 |
| **R016** | Cross-tenant data leak via shared embedding cache | L | H | POD01 | Per-tenant pgvector namespacing; RLS test in CI; quarterly red team | KS01 |
| **R017** | Stripe / payments processor account suspension | L | H | POD07 + Finance | Backup processor (Adyen) onboarded but inactive; payout reconciliation evidence retained | — |
| **R018** | Founder bus factor | M | H | Board | Documentation discipline (this doc set); ADR-driven decisions; succession plan in `delivery/governance/` | — |
| **R019** | Generative-AI training-data lawsuit affecting upstream model | M | M | POD03 | Multi-vendor router; ability to swap models within 24h; vendor indemnification clauses | KS04 |
| **R020** | Brand/reputation incident from a viral mis-generation | M | H | POD05 + Comms | KS08 safety floor; SEV1 incident response; public communication runbook in `delivery/runbooks/` | KS08 |

(R021+ to be seeded as risks are identified; risk register reviewed monthly.)

### V.4 Cross-references

- [10-BUILD_PLAN §8 (flag registry)](10-BUILD_PLAN.md)
- [07-QUALITY_SECURITY_OPS §Z.5 (incident SLAs)](07-QUALITY_SECURITY_OPS.md)
- ADR-0000 / 0001 / 0002 / 0003

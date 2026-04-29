# Q1 — PH00 Spine

> **Killshot:** **DK001 — Prove the spine end-to-end.**  
> One external user produces one production-grade artifact via the full SS00 backbone (EV01–EV10) with a complete evidence pack visible in the Trust Center (SS21), within Q01 latency budget, with zero outstanding P0/P1.

> **Phase:** PH00 (per [06-ROADMAP](../06-ROADMAP.md))  
> **Mission tenets advanced:** MT01, MT09, MT10  
> **Milestones:** MS00, MS01  
> **Lead pod:** POD01 (Platform-Spine)  
> **Co-pods:** POD02 (Intent-Showrunner), POD04 (Quality-Trust), POD06 (Surface-Apps)  
> **North-stars moved:** N04 (trust capital), N12 (text-to-first-output ≤ 30 s — measured but not gated this quarter)  
> **Duration:** 12 weeks (W1–W12)

---

## 1. Why this killshot first

If we cannot prove SS00 — the spine that owns identity, tenancy, transcripts, evidence pack, cost meter, telemetry routing, and the EV01–EV10 backbone — end-to-end with **one** real user producing **one** real artifact, then nothing built on top of it can be trusted to scale, audit, or roll back. PH00 is non-negotiable, non-skippable, non-parallelizable with vertical features. This is rule #1 of [docs/08-DELIVERY.md §1](../08-DELIVERY.md): **spine before limbs**.

---

## 2. Epics

8 Epics. Owners assigned. Gate weeks declared.

### E001 — Identity, tenancy, auth, RBAC

> **Owning pod:** POD01 · **SS touched:** SS00 · **EV touched:** EV01, EV02 · **Quality anchors:** Q11, Q23, Q44 · **Gate week:** W3

Build the floor. Tenants, users, roles, RBAC matrix, audit log entries flowing into the evidence pack via EV01.

**Stories:**

- **S001-001** — Tenant create + delete API. _5d, POD01._  
  Given an authenticated org-admin, when POST `/v1/tenants`, then 201 + tenant_id, EV01 emitted, visible in tenant list ≤ 1s. Quality: Q01 p95 ≤ 200ms; Q23 default-deny.
- **S001-002** — User invite + role assignment. _4d, POD01._  
  Given a tenant org-admin, when POST `/v1/users/invite`, then email sent, role assigned, EV01 emitted with actor + target. Quality: Q23 RBAC matrix matches default-deny.
- **S001-003** — RBAC enforcement middleware. _3d, POD01._  
  Every API call evaluates against role-permission matrix; deny by default; deny audit-logged.
- **S001-004** — Audit log → EV01 evidence pack writer. _3d, POD01._  
  Audit entries flow into per-artifact evidence pack with cryptographically chained hashes (Q44 tamper-evidence).

### E002 — Evidence pack v0 + transcripts spine

> **Owning pod:** POD01 · **SS touched:** SS00, SS21 · **EV touched:** EV03, EV04 · **Quality anchors:** Q44, Q49 · **Gate week:** W5

The single most important thing we will ship in PH00. Every artifact in the system carries a complete, queryable, externally-renderable evidence pack from second one.

**Stories:**

- **S002-001** — Evidence pack schema v1 + storage. _5d, POD01._  
  Schema: blueprint, transcripts, model hashes, seeds, critiques, licenses, C2PA, cost ledger, safety verdicts (per Q44).
- **S002-002** — Transcript writer (append-only, hash-chained). _5d, POD01._  
  Every agent step writes a structured transcript entry; chained SHA-256; tamper-evident.
- **S002-003** — Trust Center read-only viewer (SS21 v0). _4d, POD04._  
  Internal route serves a per-artifact evidence pack page; no auth-gating in v0; gated by tenant in v1.
- **S002-004** — `evidence-lint` CI rule. _2d, POD01._  
  PR fails if a code path that emits an artifact lacks an evidence-pack writer.

### E003 — Cost meter + telemetry routing (SS00 instrumentation)

> **Owning pod:** POD01 · **SS touched:** SS00 · **EV touched:** EV05 · **Quality anchors:** Q01, CT01, OB05 · **Gate week:** W6

You cannot manage what you cannot measure. Cost meter and telemetry must exist before any feature meters anything.

**Stories:**

- **S003-001** — Cost meter library (per-call provider cost capture). _4d, POD01._  
  Wraps every external model call; emits CT01 line items into evidence pack.
- **S003-002** — Telemetry router (M## primitives → N## dashboards). _5d, POD01._  
  Single SDK; pods ship one line of code per metric; M## → N## composition is config, not code.
- **S003-003** — Default dashboards (spine, latency, cost, error budget). _3d, POD01._  
  Four canonical dashboards live by W6.

### E004 — EV01–EV10 backbone (event spine)

> **Owning pod:** POD01 · **SS touched:** SS00 · **EV touched:** EV01–EV10 · **Quality anchors:** Q01, Q44 · **Gate week:** W7

The event backbone every later subsystem will consume. Built once, owned forever by POD01.

**Stories:**

- **S004-001** — Event bus selection + adapter (per [03-TECH_STACK](../03-TECH_STACK.md) SC##). _4d, POD01._  
  Adapter pattern; vendor-pluggable.
- **S004-002** — EV01–EV10 producer SDK. _5d, POD01._  
  One-line emit; schemas validated; routed to evidence pack.
- **S004-003** — EV01–EV10 consumer SDK + replay. _4d, POD01._  
  Replay against evidence pack proves no-event-lost.

### E005 — Anti-pattern detector + propose_strawman v0

> **Owning pod:** POD02 · **SS touched:** SS01, SS02 · **AB touched:** AB01 (Director mode handshake) · **EV touched:** EV06 · **Quality anchors:** Q11, Q19 · **Gate week:** W8

The first AB##. The handshake that proves the spine carries agent intent end-to-end. Director mode only this quarter (per N15 — Quiet/Operator/Autopilot ship in PH01).

**Stories:**

- **S005-001** — AB01 Director handshake API + schema. _4d, POD02._  
  Per [01-VISION §11.1](../01-VISION.md). Single request → single strawman → user accept / reshape / reject.
- **S005-002** — `propose_strawman` failure-mode binding. _3d, POD02._  
  Per [01-VISION §11.10](../01-VISION.md). Fall through, never silent fail.
- **S005-003** — Director-mode autonomy honoring (N15 invariant). _3d, POD02._  
  Telemetry catches unsolicited proactivity; auto-pages POD02 owner.
- **S005-004** — Director handshake transcripts → evidence pack. _2d, POD02._  

### E006 — SU01 + SU05 + SU07 (suggestion engine v0)

> **Owning pod:** POD02 · **SS touched:** SS01, SS02 · **SU touched:** SU01 (intent extractor), SU05 (provenance tagger), SU07 (rendering) · **AB touched:** AB01 · **Quality anchors:** Q11, Q19 · **Gate week:** W8

The minimum suggestion engine slice that lets AB01 ship a real strawman with real provenance. SU03 ranking + SU06 calibration land in PH01 (when there's data to learn from).

**Stories:**

- **S006-001** — SU01 intent extractor (LLM call + schema validation). _4d, POD02._  
- **S006-002** — SU05 provenance tagger (taste/brand/reference/performance/peer/policy/cost). _3d, POD02._  
  Required before any rendered suggestion; CI lint `suggestion-provenance-lint` enforces.
- **S006-003** — SU07 suggestion rendering API + schema. _3d, POD02._  
  Strict shape, surface-agnostic, accessibility-clean per Q01 + WCAG.

### E007 — Quality gate engine v0 (SS05 minimal)

> **Owning pod:** POD04 · **SS touched:** SS05 · **EV touched:** EV08 · **Quality anchors:** Q01, Q11, Q23, Q44 · **Gate week:** W10

The quality gate scaffold every later QC## critic plugs into. Not the critics themselves (those land per format) — just the engine.

**Stories:**

- **S007-001** — Critic plug-in API (interface + lifecycle). _4d, POD04._  
- **S007-002** — Q01/Q11/Q23/Q44 default critics wired. _5d, POD04._  
- **S007-003** — Gate verdict → evidence pack writer. _3d, POD04._  
- **S007-004** — `evidence-lint` extension to require gate verdicts. _2d, POD04._  

### E008 — One surface, one use case, end-to-end (PH00 exit slice)

> **Owning pod:** POD06 · **SS touched:** SS00, SS01, SS02, SS05, SS21 + 1 surface (S05 mobile) · **AB touched:** AB01 · **SU touched:** SU01, SU05, SU07 · **EV touched:** EV01–EV10 · **Quality anchors:** Q01, Q11, Q23, Q44 · **Gate week:** W12 — **PHASE EXIT**

The slice that proves it all. One persona (P01), one use case (U01), one surface (S05), end-to-end through every layer built in E001–E007. **This is the demo that decides whether PH00 closes.**

**Stories:**

- **S008-001** — Surface S05 (mobile) thin client + AB01 binding. _5d, POD06._  
- **S008-002** — End-to-end happy path: prompt → strawman → accept → generated artifact → evidence pack visible in Trust Center. _5d, POD06._  
- **S008-003** — Load test under Q01 latency budget for one external concurrent user. _3d, POD06 + POD01._  
- **S008-004** — PH00 exit demo dry-run + sign-off. _2d, all pods._  

---

## 3. Weekly Gates

| Week | Gate | Owner | Criteria |
|---|---|---|---|
| W3 | E001 done | POD01 | Tenant + RBAC + EV01 emitting |
| W5 | E002 done | POD01 + POD04 | Evidence pack viewable in Trust Center |
| W6 | E003 done | POD01 | Cost meter + telemetry routing live |
| W7 | E004 done | POD01 | EV01–EV10 spine green; replay test passing |
| W8 | E005 + E006 done | POD02 | AB01 Director handshake + SU01/05/07 live in dev |
| W10 | E007 done | POD04 | Quality gate engine accepting first critics |
| W11 | Pre-exit dry run | All | E008 happy path runs end-to-end in staging |
| W12 | **PH00 EXIT REVIEW** | CTO + CTrO + CEO | DK001 exit criteria all met; sign / hold / rollback |

---

## 4. Risks (initial — see [docs/08-DELIVERY.md §9](../08-DELIVERY.md))

- **R001** — Foundation models for SS03 video may not meet Q01 latency. _Owner: POD08. Decision date: 2026-03-31._ (Pre-empts PH01; tracked in Q1 to inform PH00 exit decision.)
- **R002** — SU03 ranking cold-start without perf memory. _Owner: POD05. Decision date: 2026-03-31._
- **R003** — Spine SS00 over-scope risk in PH00 — pressure to add features beyond E001–E008. _Owner: POD01. Decision date: weekly review._

---

## 5. Out of scope this quarter

> **Explicitly forbidden in PH00.** Pull requests touching these items get auto-closed by CI's `phase-scope-lint`.

- Generation fabric (SS03, SS04) — PH01
- Perf memory (SS20) — PH02
- Marketplace (SS13–SS17) — PH04
- Multi-surface continuity (SS07–SS12) — PH05
- Any AB## other than AB01 — PH01+
- Any SU## other than SU01, SU05, SU07 — PH01+
- Any persona other than P01 — PH01+
- Any use case other than U01 — PH01+

If the team feels pressure to pull any of these into Q1, that pressure **is** the dilution risk and the answer is no.

# 04 — Subsystems Specification

> 🟢 **In plain English.** This doc lists **every subsystem one team owns end-to-end** — Intent/Blueprint, Render Farm, Knowledge, Rights, Safety, Brand Steward, Localization, Monetization, Revenue Intelligence, Trust Center, and so on. Each subsystem (`SS##`) is one team's responsibility, with one set of promises (SLOs), one runbook, one swap path. Subsystems only talk to the rest of the world through declared contracts and the Orchestration Brain. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

A subsystem is the **smallest unit of organizational ownership**: one team, one mission, one stable contract surface, one SLO sheet, one runbook, one budget, one swap path. Every subsystem is independently shippable, replaceable behind its contract, and observable end-to-end. All subsystems consume the **Orchestration Brain** (CMP07–CMP12) as the entry point and emit decisions, telemetry, and lineage to the **Performance Memory** (CMP25, DS02, EV12).

This document defines: subsystem records (`SS##`), subsystem capabilities (`SUB-SC##` — namespaced to avoid collision with stack swap criteria `SC##`), subsystem-internal contracts (`SS##.SK##` — SK = Subsystem Contract, scoped per-subsystem; never collides with global `C##` in 02-ARCH), subsystem invariants (`SX##`), subsystem maturity tiers (`ST##`), and subsystem governance. Subsystems consume/emit **backbone events** `EV01–EV32` defined in 02-ARCH §7.2 (single source of truth). All catalogs are stable IDs that never rename.

---

## 1. Subsystem Schema (Contract for Every `SS##`)

```yaml
subsystem:
  id: SS01_intent_blueprint              # stable slug, never renamed
  name: "Intent & Blueprint Service"
  mission: "one-sentence reason to exist"
  owner_team: team_id                    # single owning team (D33)
  on_call: rotation_id
  tier: T1|T2|T3|T4                      # availability + blast-radius tier (RP10)
  maturity: ST01..ST05
  status: ga|preview|provisioned|sunsetted
  capabilities: [SUB-SC##…]              # what it can do, IDed
  internal_contracts: [SS##.SK##…]       # subsystem-local API surfaces (this doc)
  contracts:
    inbound: [C##…]                      # 02-ARCHITECTURE global integration contracts
    outbound: [C##…]
    events_in: [EV##…]                   # 02-ARCH §7.2 backbone topics (EV01–EV32)
    events_out: [EV##…]
  components: [CMP##…]                   # 02-ARCHITECTURE components realizing it
  stack: [TS##…]                         # 03-TECH_STACK picks
  data_stores: [DS##…]
  slos:
    availability: "%"                    # M61
    p50_latency_ms: int
    p95_latency_ms: int
    p99_latency_ms: int
    error_budget: "monthly minutes"
    cost_p50_per_unit: "string"          # M56–M57
  quality_anchors: [Q##…]
  safety_anchors: [X##…]
  rights_anchors: [Q31, X01…X18]
  metrics: [M##…]
  cross_refs:
    personas: [P##…]
    surfaces: [S##…]
    use_cases: [U##…]
    moats: [D##…]
    exclusions: [X##…]
  failure_modes: [...]                   # named, with detection + mitigation
  fallback_policy: "deterministic|degraded|read-only|reject"
  swap_path: "interface contract + alt impl + cell isolation"
  i18n: { surfaces_localized: yes|no, ids_localized: no }
  governance:
    adr_refs: [ADR-####]
    deprecation_policy: "12mo public / 6mo internal"
    runbook_ref: "url"
  version_pin: "semver"
  last_reviewed: date
```

> **Invariants:** every subsystem is **owned, contracted, observed, fallback-bound, replaceable, and audited**. No subsystem enters production without owner + tier + SLOs + safety anchors + ADR.

---

## 2. Subsystem Maturity Tiers (`ST01–ST05`)

| # | Tier | Meaning |
|---|---|---|
| **ST01** | Concept | mission stated, owner assigned, ADR draft |
| **ST02** | Prototype | cell-isolated, internal users only, T4 SLOs |
| **ST03** | Limited GA | T3 SLOs, partner-controlled rollout |
| **ST04** | GA | T1/T2 SLOs, full safety + provenance + monetization integration |
| **ST05** | Standardized | external interfaces published; deprecation policy in force; replaceable |

---

## 3. Subsystem Catalog (`SS00–SS25`)

> Every subsystem below is a registered record in `subsystems/*.yaml`; this is the **index**.
> `SS00` is the horizontal **Platform Foundation** that every other subsystem runs on; `SS01–SS22` are active product subsystems; `SS23–SS25` are forward (provisioned, off-by-default).

### SS00 — Platform Foundation (Spine)

- **Mission:** The shared horizontal substrate every other subsystem runs on — orchestration, runtime, observability, cost router, GPU/render pool, storage tiers, networking, secrets, tenancy, evidence pipeline. "Audit-from-day-1" is enforced here.
- **Scope:** workflow engine (Temporal), event bus (NATS/Kafka), model & capability router (LiteLLM-class), GPU scheduler + spot/reserve mix, storage tiers (hot/warm/cold/archive), CDN/egress, observability stack (OTel + Prom + Grafana + per-asset trace replay), secrets/KMS, tenancy isolation, evidence-pack assembler, cost ledger.
- **Inputs:** every subsystem's task, span, meter, cost, evidence, secret-fetch, model-route request.
- **Outputs:** routed model decisions, cost meters, traces/metrics/logs, signed evidence packs, capacity decisions, kill-switch fan-out.
- **Capabilities (`SUB-SC00.x`):** Orchestrator, Capability Router, GPU Scheduler, Cost Ledger, Trace Replayer, Evidence Pack Assembler, Kill-Switch Fanout, Tenancy Isolator, Secrets Broker.
- **Components:** CMP01 (orchestrator), CMP02 (event bus), CMP03 (router), CMP05 (GPU pool), CMP06 (storage), CMP10 (observability), CMP12 (tenancy), CMP14 (KMS/secrets), CMP31 (evidence assembler), CMP33 (cost ledger), CMP41 (incident pipeline).
- **Stack:** TS01 (Temporal), TS04 (NATS/Kafka), TS06 (LiteLLM), TS07 (GPU pool), TS08 (storage), TS09 (CDN), TS22 (Postgres), TS25 (ClickHouse), TS33 (Redis), TS44 (OTel), TS51 (Grafana), TS54 (KMS), TS55 (Vault), TS65 (OPA).
- **Contracts (subsystem-internal `SS00.SK##`):** SK01 (TaskEnvelope), SK02 (RouteDecision), SK03 (CostMeter), SK04 (EvidencePack), SK05 (KillSwitchSignal). **Backbone events:** in *all* EV## (cross-cutting); out EV13 (meter.usage), EV17 (audit.event), EV20 (cost.event).
- **Tier:** T1. **Maturity:** ST05 (foundational; no other subsystem ships without SS00).
- **Quality anchors:** Q01 (latency), Q06 (reproducibility — seeds, hashes, deterministic re-render), Q26/Q31 (cost transparency), Q41 (observability completeness), Q42 (kill-switch drill pass), Q44/Q45 (router fallback).
- **SLO:** orchestrator p99 task-dispatch ≤ 200 ms; router fallback ≤ 5 s; observability data-loss budget < 0.1%; evidence-pack assembly ≤ 60 s post-publish; KS fanout ≤ 30 s end-to-end.
- **Failure modes:** vendor model outage → router fallback (KS01); GPU shortage → spot/reserve rebalance + queue shed (KS02); SLO breach → auto-rollback (KS04); region failure → multi-region failover (KS11).
- **Cross-refs:** owns or co-owns CT01–CT09 (07-OPS), SE03 (07-OPS), OB02/OB04/OB06 (07-OPS), QC12 (07-OPS), KS01/KS02/KS04/KS11 (06-ROADMAP), PH00 (06-ROADMAP). Every other SS## consumes SS00.SK01–SK05.
- **Agent Interaction Doctrine ownership (01-VISION §11):** owns AB17 (Progress Narration), AB18 (Course-Correction Without Loss), AB19 (Cross-Surface Continuity), AB21 (Multi-Modal), AB22 (Autonomy Slider), AB23 (Hand-the-Wheel-Back), AB25 (Stop / Undo / Replay / Branch). Owns Suggestion Engine components SU04 (Constraint Filter), SU05 (Provenance Annotator), SU11 (Anti-Pattern Detector), SU12 (Mode-Aware Output Shaper) per 01-VISION §12. Enforces N15 (Autonomy-Mode Honored) end-to-end via SU11 + SU12 streaming guardrails.

### SS01 — Intent & Blueprint Service

- **Mission:** Convert raw user intent into a deterministic, structured production blueprint.
- **Inputs:** brief (text/voice/reference), brand context, persona (P##), surface target (S##), monetization goal, constraints (budget, deadline, jurisdiction, policy pack).
- **Outputs:** `Blueprint` — narrative beats, shot list, audio plan, visual language, pacing, hook strategy, retention map, CTA, thumbnail concepts, distribution plan, monetization plan, success criteria, QC gates, jurisdictional notes, provenance metadata.
- **Capabilities (`SUB-SC01.x`):** Intent Modeler, Audience Modeler, Reference Retriever, Blueprint Compiler, Approval Workflow, Counterfactual Brief Coach, Constraint Solver, Reusable-Brief Library.
- **Components:** CMP07, CMP08, CMP09, CMP24 (brand graph), CMP30 (rights/continuity), CMP56 (model registry).
- **Stack:** TS24, TS27, TS28, TS31, TS33, TS39, TS40, TS61, TS65, TS66.
- **Contracts (subsystem-internal `SS01.SK##`):** SK01 (Intent), SK02 (Blueprint), SK03 (BFF). **Backbone events:** in EV01; out EV02, EV03 (02-ARCH).
- **Tier:** T1. **Maturity:** ST04.
- **Quality anchors:** Q01 (concept→draft latency), Q06 (reproducibility), Q07 (reviewer-pass first compile ≥ 95%), Q08 (counterfactual coverage).
- **SLO:** p95 ≤ 5 s for blueprint compile on standard brief; reproducibility ≥ 99%; reviewer-pass first compile ≥ 95%.
- **Failure modes:** under-specified brief → coach loop; jurisdictional conflict → policy pack rejection; brand drift → brand-lock fail.
- **Cross-refs:** P01–P10, S01, S02, S04, S07; U-everything begins here.
- **Agent Interaction Doctrine ownership (01-VISION §11):** owns AB01 (Proactive Briefing), AB02 (Strawman-First), AB03 (Bounded Clarifying Qs), AB04 (Reference Drop Intake), AB24 (Conversational Repair). Owns Suggestion Engine components SU08 (Next-Best-Action Planner), SU09 (Course-Correction Re-Planner) per 01-VISION §12. Latency commitment: AB01 p95 ≤ 8 s text / ≤ 30 s media; AB18 re-plan p95 ≤ 6 s with ≥ 99% session-state retention (N14).

### SS02 — Showrunner & Department Agent Mesh

- **Mission:** Execute blueprints by orchestrating department agents under budget, policy, and SLO.
- **Capabilities:** hierarchical planning, tool-call budgeting, cross-department conflict resolution, replay, deterministic transcripts, per-decision lineage.
- **Departments (named agents):** Writer, Director, DP, Production Designer, Editor, Colorist, Sound Designer, Composer, VO Director, Marketer, SEO, Thumbnailer, Localization, Compliance, Rights, Analyst, Continuity, Researcher, Brand Steward.
- **Inter-agent protocol:** typed messages (TS27 Buf/Connect), explicit contracts, signed transcripts (CMP39), reputation registry (TS94).
- **Components:** CMP07–CMP12, CMP14 (workflow), CMP21 (safety in-loop), CMP25 (perf memory), CMP56.
- **Stack:** TS22 (Python), TS23 (Rust hot paths), TS28 (Temporal), TS29 (NATS/Kafka), TS31–TS33, TS41 (evals).
- **Contracts (subsystem-internal `SS02.SK##`):** SK01 (AgentCall), SK02 (DepartmentMessage), SK03 (Transcript). **Backbone events:** in EV03; out EV04, EV05 (02-ARCH).
- **Tier:** T1. **Maturity:** ST04.
- **Quality anchors:** Q05 (deterministic replay), Q09 (cross-dept conflict resolution), Q10 (tool-call budgets), Q11 (transcript completeness).
- **SLO:** plan→dispatch p95 ≤ 30 s for short-form; replay determinism = 100%.
- **Failure modes:** agent loop, budget overrun, capability miss, conflicting decisions → Showrunner adjudication; persistent failure → human review.
- **Agent Interaction Doctrine ownership (01-VISION §11):** owns AB05 (Plan-First), AB06 (Next-Best-Action), AB07 (Constraint Surfacing), AB08 (Skill Discovery), AB09 (Variant-First Delivery), AB10 (Divergent Ideation Mode), AB11 (Inline Edit Suggestions), AB12 (Worked Examples), AB13 (Visible Reasoning), AB14 (Confidence + Uncertainty), AB15 (Convergent Self-Critique), AB16 (Suggestion Provenance). Owns Suggestion Engine components SU01 (Candidate Generator), SU02 (Diversity Critic), SU07 (Rationale Composer) per 01-VISION §12. Director-mode invariant: every generation ships ≥ 3 ranked, diverse, provenance-tagged variants (N13).

### SS03 — Generation Fabric

- **Mission:** Capability-aware routing across model providers and self-hosted models.
- **Capabilities:** Capability Registry, Model Router, Style Memory, Seed Layer, Cost Governor, Quota Manager, Residency Router, Fallback Chains, Eval Hooks, Canary Routing, Energy-aware Routing.
- **Components:** CMP15 (router), CMP16 (style memory / LoRA), CMP17 (seed layer), CMP18 (cost governor), CMP19 (self-host), CMP56 (registry).
- **Stack:** TS31–TS44, TS33 (router), TS41 (evals), TS44 (self-host inference), TS83 (FinOps), TS84 (carbon-fwd).
- **Contracts (subsystem-internal `SS03.SK##`):** SK01 (Capability), SK02 (RouteRequest), SK03 (RouteDecision). **Backbone events:** in EV15 (model.registered); out EV13 (meter.usage), EV20 (cost.event).
- **Tier:** T1. **Maturity:** ST05 (standardized — every other subsystem depends on it).
- **SLO:** routing decision p95 ≤ 50 ms; capability availability ≥ 99.95% with fallback; **never single-source any capability** (D03 / X38 / SI03).
- **Failure modes:** primary provider outage → deterministic fallback; license/jurisdiction mismatch → reject; capability gap → degrade with explicit explanation.

### SS04 — Video Production

- **Mission:** Short-form, long-form, episodic, documentary, ads, cinematic — at broadcast bar.
- **Capabilities:** storyboard, shot generation (T2V/I2V/V2V), continuity pass, editorial assembly, color (OCIO/ACES), motion graphics, captions, masters per platform variant; cinematic mode via UE5 (MetaHuman/Nanite/Lumen); volumetric & gaussian-splat ingest; multi-language dubs; ad-safe variants; autoscripted reshoot loop.
- **Components:** CMP31 (render farm), CMP32 (Remotion), CMP33 (color), CMP35 (3D/UE5/Bevy), CMP36 (captions/dubs), CMP37 (variant ladder).
- **Stack:** TS07, TS08, TS34 (video models), TS44 (self-host), TS51–TS58, TS60.
- **Contracts (subsystem-internal `SS04.SK##`):** SK01 (Asset), SK02 (Variant), SK03 (Master). **Backbone events:** in EV04 (asset.produced); out EV11 (provenance.signed).
- **Tier:** T1. **Maturity:** ST04.
- **Quality anchors:** Q12 (continuity), Q13 (color), Q14 (caption accuracy), Q15 (dub quality), Q16 (broadcast-safe), Q17 (loudness/LUFS), Q41 (provenance signed).
- **SLO:** short-form (≤60 s) p95 end-to-end ≤ 6 min; long-form p95 ≤ 60 min; first-pass continuity ≥ 95%.
- **Failure modes:** drift → continuity pass; render farm contention → CMP18 cost governor + cell isolation; license mismatch → reject.

### SS05 — Music & Audio

- **Mission:** Composition → arrangement → vocals → mix → master → distribution-ready packages.
- **Capabilities:** composition (genre/mood/tempo/key/structure), instrumentals, vocal generation (consent-bound, Q31 / X02), stems delivery, mastering to platform LUFS targets, sync-rights packaging, podcast pipeline (script → multi-voice TTS → ambience → mastering → chaptering → show notes → distribution), restoration (denoise, declip), spatial audio (Atmos/Sony 360).
- **Components:** CMP10 (audio gen), CMP34 (mastering), CMP36 (ASR/TTS), CMP30 (rights).
- **Stack:** TS35, TS36, TS37, TS54, TS58.
- **Contracts (subsystem-internal `SS05.SK##`):** SK01 (Track), SK02 (Mix), SK03 (Master). **Backbone events:** in EV04 (asset.produced); out EV12 (safety.verdict) when audio safety triggered.
- **Tier:** T1. **Maturity:** ST04.
- **Quality anchors:** Q17 (LUFS), Q18 (clip-free), Q19 (vocal naturalness), Q31 (voice consent), Q41 (provenance).
- **SLO:** track p95 ≤ 90 s; podcast episode p95 ≤ 4 × runtime.

### SS06 — News & Informational

- **Mission:** Fact-aligned, broadcast-grade news and explainer content.
- **Capabilities:** source ingestion (vetted feeds, primary sources), claim extraction, multi-source corroboration, citation graph, editorial guardrails (dual-source rule, correction workflow, transparency labels, jurisdictional packs), anchor presentation (avatar or VO), broadcast graphics, lower-thirds, B-roll selection, motion graphics, retraction workflow.
- **Components:** CMP20 (claim graph), CMP21 (safety), CMP24 (brand), CMP30 (rights), CMP39 (C2PA), CMP53 (policy packs).
- **Stack:** TS40 (RAG), TS39 (embeddings), TS41 (evals), TS42 (safety classifiers), TS59/TS95 (C2PA), TS96 (policy packs).
- **Contracts (subsystem-internal `SS06.SK##`):** SK01 (Claim), SK02 (Source), SK03 (Story). **Backbone events:** in EV04 (asset.produced); out EV12 (safety.verdict — claim/source verification).
- **Tier:** T1. **Maturity:** ST04.
- **Safety anchors:** X07 (election interference forbidden), X08 (deceptive impersonation), X19 (unprovable claims), X20 (a11y mandatory), X06 (deceptive deepfake).
- **Quality anchors:** Q20 (dual-source), Q21 (citation completeness), Q22 (correction SLA), Q23 (transparency labels), Q41 (provenance).
- **SLO:** correction publish ≤ 30 min from confirmed error; dual-source rule = 100%.

### SS07 — Channel / Influencer / YouTube

- **Mission:** Channel-grade strategy + creative + ops.
- **Capabilities:** niche & audience modeling, content calendar, hook engineering, thumbnail A/B testing, title/description/tag optimization, end-screen and chapter design, retention curve modeling, comment ops, cadence + persona + monetization plan, weekly performance review and self-tuning.
- **Components:** CMP25 (perf memory), CMP24 (brand), CMP41 (publisher I/O), CMP54 (experiments).
- **Stack:** TS62 (ClickHouse), TS78 (flags/experiments), TS40 (retrieval), TS41 (evals).
- **Contracts (subsystem-internal `SS07.SK##`):** SK01 (Channel), SK02 (Calendar), SK03 (AssetVariants). **Backbone events:** in EV06 (publish.requested); out EV07 (publish.confirmed), EV09 (analytics.metric).
- **Tier:** T1. **Maturity:** ST04.
- **Quality anchors:** Q24 (CTR baseline), Q25 (hook success), Q26 (retention curve fit).

### SS08 — Marketing & Advertising

- **Mission:** Campaigns from brief to multi-platform delivery, measurable end-to-end.
- **Capabilities:** concepting, audience modeling, creative variants, media plan, asset packs per channel (Meta/Google/TikTok/CTV/DOOH/Programmatic), brand-safety QC, performance learnings, brand lock, attribution model, incrementality testing.
- **Components:** CMP24 (brand), CMP41 (publisher I/O), CMP54 (experiments), CMP25 (perf memory).
- **Stack:** TS41 (evals), TS62 (OLAP), TS78 (flags/experiments).
- **Contracts (subsystem-internal `SS08.SK##`):** SK01 (Campaign), SK02 (Variant), SK03 (Placement). **Backbone events:** in EV09 (analytics.metric); out EV19 (revenue.event), EV20 (cost.event).
- **Tier:** T1. **Maturity:** ST04.

### SS09 — Education

- **Mission:** Curriculum-aligned video, audio, interactive — pedagogically sound.
- **Capabilities:** learning objective mapping, scaffolded scripts, formative assessments, captions/transcripts, accessibility, multilingual delivery, LMS-ready packages (SCORM/xAPI/LTI 1.3/QTI), reading-level controls, COPPA-aware paths.
- **Components:** CMP30 (rights), CMP36 (captions/dubs), CMP53 (policy packs — COPPA / regional).
- **Stack:** TS97 (compliance — COPPA), TS59/TS95 (provenance).
- **Contracts (subsystem-internal `SS09.SK##`):** SK01 (LearningObjective), SK02 (LessonPackage). **Backbone events:** in EV04 (asset.produced); out EV24 (learning.outcome).
- **Tier:** T2. **Maturity:** ST04.
- **Safety anchors:** X05 (minors), X10 (medical/therapeutic claims), X20 (a11y).

### SS10 — 3D / Cinematic / Real-Time

- **Mission:** Cinematic and interactive media beyond 2D video.
- **Capabilities:** UE5 pipeline (MetaHuman, Nanite, Lumen, Sequencer), volumetric capture integration, gaussian splat scenes, real-time render farms, interactive runtime delivery (web/CTV/console), VR/AR build targets, photometric lighting.
- **Components:** CMP35 (3D/realtime), CMP31 (render farm).
- **Stack:** TS08, TS38, TS55, TS56, TS57.
- **Contracts (subsystem-internal `SS10.SK##`):** SK01 (Scene), SK02 (RenderJob). **Backbone events:** in EV03 (dispatch.task); out EV04 (asset.produced), EV20 (cost.event).
- **Tier:** T2. **Maturity:** ST03 (Limited GA, expanding).

### SS11 — Distribution

- **Mission:** Multi-platform publishing with platform-native packaging.
- **Capabilities:** per-platform encoder profiles, captions/subtitles, thumbnails, metadata, scheduling, geo-restrictions, content-ID alignment, takedown handling, A/B title/thumbnail rollouts.
- **Connectors:** YouTube Data API, TikTok Content API, Meta Graph, X API, LinkedIn, Spotify, Apple Podcasts/Music, podcast hosts (RSS), ad platforms (Google Ads, Meta Ads, TikTok Ads, DV360, The Trade Desk), CTV/OTT (Roku, Samsung, FireTV), web CDN (Cloudflare Stream).
- **Components:** CMP41 (publisher I/O), CMP37 (variant ladder), CMP39 (C2PA), CMP53 (policy packs).
- **Stack:** TS25 (GraphQL), TS26 (REST/Webhooks), TS72 (Cloudflare Stream).
- **Contracts (subsystem-internal `SS11.SK##`):** SK01 (PublishJob), SK02 (PlatformProfile). **Backbone events:** in EV06 (publish.requested); out EV07 (publish.confirmed).
- **Tier:** T1. **Maturity:** ST04.
- **Failure modes:** platform API breakage → versioned adapter + fallback retry; rate-limit → backoff + queue; takedown → workflow + appeal.

### SS12 — Monetization

- **Mission:** Convert assets into revenue with auditable splits.
- See [05-MONETIZATION.md](05-MONETIZATION.md). **Hooks:** ad slot detection, sponsor matching, affiliate link injection, paywall logic, licensing storefront, royalty splits, dynamic pricing, regional packs.
- **Components:** CMP44 (storefront), CMP45 (royalty engine), CMP46 (paywall), CMP47 (sponsor match).
- **Stack:** TS61 (Postgres), TS62 (OLAP), TS83 (FinOps), TS97 (compliance).
- **Contracts (subsystem-internal `SS12.SK##`):** SK01 (Listing), SK02 (License), SK03 (Payout). **Backbone events:** out EV21 (listing.event), EV22 (license.event), EV23 (payout.event).
- **Tier:** T1. **Maturity:** ST04.

### SS13 — Performance & Learning

- **Mission:** Close the loop — outcomes feed memory.
- **Capabilities:** ingest platform analytics (views, retention, CTR, RPM, conversions), join to blueprint decisions (hook, thumbnail, pacing, voice), feed Style Memory + Hook Library + Thumbnail Library + Pacing Models, generate "what worked / what didn't" reports per asset and per channel, propose next-week experiments.
- **Components:** CMP25 (perf memory), CMP54 (experiments), CMP56 (registry).
- **Stack:** TS62 (ClickHouse), TS40 (RAG), TS78 (flags/experiments).
- **Contracts (subsystem-internal `SS13.SK##`):** SK01 (Outcome), SK02 (Lesson). **Backbone events:** in EV09 (analytics.metric); out EV24 (learning.outcome).
- **Tier:** T1. **Maturity:** ST04.
- **Moats:** D01 (orchestration), D02 (performance memory), D03 (capability moat).

### SS14 — Rights, Consent & Provenance

- **Mission:** Make the platform safe to ship at scale.
- **Capabilities:** likeness and voice consent registry (per-use scope, expiry, revocation), music sync rights, SFX licenses, stock footage licensing, training-data lineage, C2PA manifest signing on every output, verifier service, takedown / dispute workflow, jurisdiction-aware enforcement, biometric retention controls, age-gating.
- **Components:** CMP30 (rights/consent), CMP39 (C2PA), CMP40 (verifier), CMP53 (policy packs).
- **Stack:** TS59/TS95 (C2PA), TS66 (Neo4j), TS68 (lakehouse for lineage), TS97 (compliance), TS98 (PII/consent).
- **Contracts (subsystem-internal `SS14.SK##`):** SK01 (ConsentToken), SK02 (LicenseCert), SK03 (ProvenanceManifest). **Backbone events:** in EV10 (rights.changed); out EV11 (provenance.signed), EV22 (license.event).
- **Tier:** T1. **Maturity:** ST05 (standardized — every output is gated by SS14).
- **Safety anchors:** X01 (CSAM), X02 (non-consensual likeness), X03 (synthetic political deepfakes), X06 (deceptive deepfake), X19 (unprovable claims).

### SS15 — Safety, Policy & Compliance

- **Mission:** Pre-, mid-, and post-generation enforcement.
- **Capabilities:** prompt classification (pre-gen), jurisdictional gates, persona/likeness check, content classifiers in the rendering loop (mid-gen), NSFW/violence/IP/face match/audio likeness/factual checks before publish (post-gen), policy DSL (OPA/Rego) per region, per platform, per use case, election windows, sanctions screening, age gating, dual-control on high-risk publishes.
- **Components:** CMP21 (safety in-loop), CMP53 (policy packs), CMP79 (red team — forward).
- **Stack:** TS42 (safety classifiers), TS81 (OPA/Rego), TS96 (policy packs), TS97 (compliance), TS99 (red team / bounty).
- **Contracts (subsystem-internal `SS15.SK##`):** SK01 (PolicyDecision), SK02 (PolicyPack), SK03 (IncidentReport). **Backbone events:** out EV12 (safety.verdict), EV16 (incident.opened), EV25 (policy.decision).
- **Tier:** T1. **Maturity:** ST05 (standardized — gates every other subsystem).
- **Quality anchors:** Q26–Q34 (safety), Q41 (provenance), Q42 (jurisdictional), Q-never-waivable list.

### SS16 — Marketplace

- **Mission:** Styles, voices, characters, presets, packs — rights-cleared, revenue-shared.
- **Capabilities:** submissions, review, signing (C2PA + author identity), royalty splits, abuse reporting, fraud detection, search, recommendations, version history, takedown.
- **Components:** CMP44 (storefront), CMP45 (royalty), CMP30 (rights), CMP39 (C2PA), CMP56 (registry).
- **Stack:** TS61, TS62, TS65 (vector for similarity), TS66 (Neo4j for graph), TS97.
- **Contracts (subsystem-internal `SS16.SK##`):** SK01 (Listing), SK02 (Submission), SK03 (Royalty). **Backbone events:** out EV21 (listing.event), EV23 (payout.event).
- **Tier:** T2. **Maturity:** ST04.

### SS17 — Admin, Billing & Governance

- **Mission:** Tenant management, plans, quotas, audit, export, deletion.
- **Capabilities:** SSO/SCIM, tenant CRUD, plan & quota management, usage metering per modality and per model, chargeback per project, evidence pack export (provenance + decisions + licenses + SBOM), data export, right-to-deletion workflow, role-based access, audit log, residency selection per tenant.
- **Components:** CMP49–CMP56 (control plane), CMP43 (audit), CMP67 (FinOps).
- **Stack:** TS70/TS80 (Vault/KMS), TS83 (FinOps), TS91/TS92/TS93 (SSO/SCIM/WebAuthn), TS97 (compliance).
- **Contracts (subsystem-internal `SS17.SK##`):** SK01 (Tenant), SK02 (Plan), SK03 (UsageRecord), SK04 (EvidencePack). **Backbone events:** out EV13 (meter.usage), EV17 (audit.event), EV20 (cost.event).
- **Tier:** T1. **Maturity:** ST05.

### SS18 — Brand Steward (extracted)

- **Mission:** Brand graph as a first-class subsystem (palette, type, voice, do/don'ts, logo usage, motion language, sonic logo, regional adaptations, accessibility variants).
- **Components:** CMP24, CMP30 (rights for marks), CMP41 (publisher I/O for guideline enforcement).
- **Contracts (subsystem-internal `SS18.SK##`):** SK01 (BrandPack). **Backbone events:** out EV26 (brand.update).
- **Tier:** T2. **Maturity:** ST04.
- **Co-ownership:** POD08 (brand research, regional adaptation guidance) + POD09 Design-System (motion language, sonic logo, palette/type tokens — see [09-FRONTEND_DESIGN §12](09-FRONTEND_DESIGN.md#12-pod09-charter--cadence); also covers `SD##` sound design, `HC##` haptic choreography, `AP##` agent presence, `CN##` cinematic transitions, `IM##` identity moments, `GA##` generative aesthetics, `LX##` light & optics per [09-FRONTEND_DESIGN §15–§23](09-FRONTEND_DESIGN.md#15-voice--sound-design-sd)). Per [08-DELIVERY §2](08-DELIVERY.md#2-pod-registry-pod) co-ownership rule, every `SS18.SK##` artifact has one accountable pod declared in pod YAML.

### SS19 — Localization & Cultural QA

- **Mission:** Multi-language and culturally appropriate adaptation across all subsystems.
- **Capabilities:** language coverage matrix, cultural QA reviewers, dialect handling, RTL & vertical scripts, locale-specific date/number/honorifics, idiom transcreation, on-screen text reflow, dub lip-sync, captions hierarchy, religious/holiday awareness, banned-symbol detection per region.
- **Components:** CMP36 (captions/dubs), CMP24 (brand), CMP53 (policy packs).
- **Stack:** TS37 (ASR), TS36 (TTS), TS96 (policy packs).
- **Contracts (subsystem-internal `SS19.SK##`):** SK01 (LocalePackage). **Backbone events:** out EV27 (locale.update).
- **Tier:** T1. **Maturity:** ST04.
- **Co-ownership:** POD08 (cultural QA panels, dialect handling, region/holiday matrix) + POD09 Design-System (RTL mirror of `IX##`/`MO##`, vertical-script `LZ##` rotation, caption-driven visual cues — see [09-FRONTEND_DESIGN §11](09-FRONTEND_DESIGN.md#11-accessibility-twin-mandate); also covers `SD##` locale variants and `HC##` cultural muting per [09-FRONTEND_DESIGN §15–§16](09-FRONTEND_DESIGN.md#15-voice--sound-design-sd)). Per [08-DELIVERY §2](08-DELIVERY.md#2-pod-registry-pod) co-ownership rule.

### SS20 — Analytics, Pricing & Revenue Intelligence

- **Mission:** Unit economics, pricing experiments, churn/retention, LTV, attribution, cost-of-goods.
- **Components:** CMP25, CMP54 (experiments), CMP67 (FinOps).
- **Stack:** TS62, TS78, TS83.
- **Contracts (subsystem-internal `SS20.SK##`):** SK01 (PricingExperiment), SK02 (RevenueReport). **Backbone events:** in EV09 (analytics.metric); out EV19 (revenue.event).
- **Tier:** T1. **Maturity:** ST04.
- **Agent Interaction Doctrine ownership (01-VISION §11):** owns AB20 (Taste Memory) suggestion-ranking signal. Owns Suggestion Engine components SU03 (Ranking Model), SU06 (Confidence Calibrator), SU10 (Suggestion Memory Loop) per 01-VISION §12. Owns north-stars N09 (Performance-Memory Lift), N11 (Suggestion Acceptance Rate); calibration curves for SU03 + SU06 published quarterly to Trust Center (SS21).

### SS21 — Trust Center & Transparency

- **Mission:** Public-facing trust surface — provenance verifier, policies, model cards, region packs, incident history, audit summaries.
- **Components:** CMP40 (verifier), CMP43 (audit), CMP53 (policy packs), CMP56 (registry).
- **Contracts (subsystem-internal `SS21.SK##`):** SK01 (TrustReport), SK02 (PolicyPublication). **Backbone events:** out EV28 (trust.report), EV25 (policy.decision).
- **Tier:** T2. **Maturity:** ST04.
- **Cross-refs:** D14 (provenance), D17 (compliance), D30 (open standards), Q41, X19.

### SS22 — Developer Platform & Public API

- **Mission:** Programmable surface (S05 / S06) — SDKs, GraphQL/REST, webhooks, OAuth, rate limits, sandbox, marketplace integrations.
- **Capabilities:** SDK code-gen from contracts, sandbox tenants, replay tooling, dev portal, rate-limit & quota management, webhooks delivery (signed, retryable, idempotent), partner certification.
- **Components:** CMP05 (BFF), CMP06 (public API gateway), CMP41.
- **Stack:** TS24/TS25/TS26, TS27 (Buf/Connect), TS78 (flags), TS91 (OIDC).
- **Contracts (subsystem-internal `SS22.SK##`):** SK01 (SDKManifest), SK02 (Webhook), SK03 (Quota). **Backbone events:** out EV29 (sdk.event), EV13 (meter.usage).
- **Tier:** T1. **Maturity:** ST05.

### SS23 — Edge & Real-Time Collaboration

- **Mission:** Sub-100 ms collaborative editing, multi-user sessions, presence, CRDT sync, low-latency previews, mobile parity.
- **Components:** CMP02 (web), CMP03 (collab), CMP05 (BFF).
- **Stack:** TS01/TS04/TS09, TS06 (Yjs/Liveblocks), TS30, TS72 (Cloudflare).
- **Contracts (subsystem-internal `SS23.SK##`, forward):** SK01 (CollabSession). **Backbone events:** out EV30 (collab.session).
- **Tier:** T1. **Maturity:** ST04.

### SS24 — Forward Subsystem: On-Device / Edge Inference (provisioned)

- **Mission:** Push selective generation/inference to device or edge for latency, privacy, residency.
- **Components:** CMP75 (edge inference, fwd), CMP78 (open-standards bridge).
- **Stack:** TSF2 (edge inference), TSF6 (hardware-attested), TS83/TS84.
- **Contracts (subsystem-internal `SS24.SK##`, forward):** SK01 (EdgeJob). **Backbone events:** out EV31 (edge.event, forward).
- **Tier:** T3. **Maturity:** ST01 (concept) → ST02 (prototype). **Status:** provisioned.
- **Gating:** D46, X70 (no on-device unless attested + revocable + auditable).

### SS25 — Forward Subsystem: Federated Tenant Fine-Tunes (provisioned)

- **Mission:** Allow tenants to safely contribute to capability improvements without leaking data, IP, or persons.
- **Components:** CMP77 (federated, fwd), CMP56 (registry), CMP30 (rights/consent).
- **Stack:** TSF3, TS68 (lakehouse), TS97.
- **Contracts (subsystem-internal `SS25.SK##`, forward):** SK01 (FederationRound). **Backbone events:** out EV32 (federation.round, forward).
- **Tier:** T3. **Maturity:** ST01. **Status:** provisioned.
- **Gating:** X71 reversal (consent + lineage + bounded contribution).

---

## 4. Subsystem Dependency Map (ASCII)

```
                     ┌──────────────────────────────────────────────┐
                     │                Surfaces (S##)                 │
                     │  Web · Mobile · Desktop · API · Partner · CTV │
                     └──────────────┬───────────────────────────────┘
                                    │ SS01.SK03 BFF / SS22.SK01 SDK
                                    ▼
                  ┌──────────────────────────────────────────────────┐
                  │ SS01 Intent & Blueprint  ──►  SS02 Showrunner    │
                  └──────────────┬─────────────────┬─────────────────┘
                                 │                 │
                                 ▼                 ▼
                ┌──────────────────────┐   ┌──────────────────────┐
                │  SS03 Generation     │   │ SS15 Safety/Policy   │── policy packs (SS15.SK02)
                │   Fabric (router)    │◄──│   (gates everything) │
                └──────────┬───────────┘   └─────────┬────────────┘
                           │                         │
       ┌──────────┬────────┼─────────────┬───────────┴───────────┐
       ▼          ▼        ▼             ▼                       ▼
   SS04 Video  SS05 Audio SS06 News   SS09 Edu / SS10 3D    SS18 Brand · SS19 Localize
       │          │        │             │
       └──────────┴────────┴─────────────┘
                  │
                  ▼
        ┌──────────────────┐    SS14 Rights/Consent/Provenance ──── C2PA sign / verify ──► SS21 Trust Center
        │ SS11 Distribution│◄────────────────────────────────────────────────────────────┐
        └────────┬─────────┘                                                              │
                 │                                                                         │
                 ▼                                                                         │
        ┌───────────────────┐    SS12 Monetization ────► SS16 Marketplace ────► SS20 Revenue Intel
        │ Platforms / CDNs  │             │
        └────────┬──────────┘             ▼
                 │              SS13 Performance & Learning ──► feeds Style/Hook/Pacing memory ──► SS01/SS02/SS03
                 ▼
        SS22 Developer Platform · SS23 Edge/Realtime · SS17 Admin/Billing/Governance
                 │
                 ▼
        SS24 Edge/On-device (fwd) · SS25 Federated Fine-Tune (fwd)
```

---

## 5. Subsystem Lifecycle (ASCII)

```
charter (mission + owner)
      │
      ▼
ADR + contracts (C##) drafted   ──►   ST01 Concept
      │
      ▼
prototype in sandbox cell       ──►   ST02 Prototype     (T4 SLOs, internal users)
      │
      ▼
limited rollout, partner gated  ──►   ST03 Limited GA    (T3 SLOs, allow-listed tenants)
      │
      ▼
T1/T2 SLOs, full safety + provenance + monetization ──► ST04 GA
      │
      ▼
public interfaces stable, deprecation policy in force ──► ST05 Standardized
      │
      ▼
swap (interface preserved) | deprecate (12mo public) | sunset
```

---

## 6. Subsystem Coverage Matrix (No Gaps)

| Axis | Coverage |
| --- | --- |
| **01-VISION §3 personas (P##)** | every persona has at least one entry-point subsystem (SS01 + SS22) |
| **01-VISION §4 surfaces (S##)** | every surface served by SS22 (API), SS23 (collab), SS01–SS17 (functional) |
| **01-VISION §5 use cases (U##)** | every use case is realized by SS01 → SS02 → SS03 → (SS04…SS10) → SS11 → SS12 → SS13 |
| **01-VISION §6 quality (Q##)** | every Q## has a subsystem owner + SLO + dashboard |
| **01-VISION §7 moats (D##)** | D01 → SS02; D02 → SS13; D03 → SS03; D14 → SS14; D17 → SS15+SS17; D29 → SS22; D30 → SS21 |
| **01-VISION §8 metrics (M##)** | every M## has a producing subsystem and an OLAP path (TS62) |
| **01-VISION §9 exclusions (X##)** | every X## maps to SS14 (rights), SS15 (policy), or SS17 (governance) |
| **02-ARCH planes (PL##)** | every plane is realized by ≥1 SS## |
| **02-ARCH components (CMP##)** | every CMP## belongs to exactly one SS## (single ownership, AI17) |
| **02-ARCH contracts (C##)** | every C## is owned, versioned, and tested by an SS## |
| **03-TECH_STACK (TS##)** | every SS## declares its `stack: [TS##]` |

---

## 7. Subsystem Anti-Patterns (Will Not Adopt)

- **Cross-subsystem reach-around** (touching another subsystem's data or DB directly) — banned (AI06, SX04).
- **Implicit ownership** — every CMP## / C## belongs to exactly one SS## (SX01).
- **Subsystem without on-call** — banned (SX02).
- **Subsystem without SLOs** — banned (SX03).
- **Subsystem without fallback** — banned (SX08).
- **Subsystem without provenance hook** for any output that ships externally — banned (SX09 / Q41 / D14).
- **Subsystem without policy gate** for any user-visible output — banned (SX10 / SS15).
- **Hardcoded model / vendor / region inside a subsystem** — must go through SS03 / SS17 (SX11 / D03 / X38).
- **Long-running shadow features in production** — banned (X58).
- **Subsystem that absorbs scope creep** (e.g., "let SS04 also do music") — split into a new SS## with its own owner.
- **PII or biometric data outside SS14** — banned (SX12 / X01–X06).

---

## 8. Subsystem Invariants (`SX##`) — CI-Enforced

| # | Invariant | Enforcement |
|---|---|---|
| **SX01** | Every CMP## belongs to exactly one SS## | CI cross-ref linter |
| **SX02** | Every SS## has on-call rotation + runbook | registry CI |
| **SX03** | Every SS## (T1/T2) has documented SLOs (avail, p50/p95/p99, error budget) | release gate |
| **SX04** | Subsystems communicate **only** via published contracts (C##); no direct DB or queue access across SS boundary | CI + service mesh policy |
| **SX05** | Every SS## that emits user-visible content emits provenance (CMP39 / Q41 / D14) | publish gate |
| **SX06** | Every SS## passes through SS15 (Safety/Policy) before publish | publish gate |
| **SX07** | Every SS## that meters usage emits to TS83 (FinOps) and SS17 | runtime |
| **SX08** | Every SS## (T1/T2) declares fallback policy + degraded mode | registry CI |
| **SX09** | Every output bound to a tenant has consent/license (SS14) | publish gate |
| **SX10** | Every SS## emits OTel traces + structured logs + audit events | runtime |
| **SX11** | No SS## hardcodes a model/vendor/region; all routed via SS03 + SS19 + SS17 | code lint |
| **SX12** | PII / biometric / consent data is owned **only** by SS14 / SS17 | CI + DLP scan |
| **SX13** | Every SS## has a swap path documented (alt impl + cell isolation) | ADR review |
| **SX14** | Every SS## has eval coverage (TS41) for its capabilities | CI |
| **SX15** | Every contract change (C##) has a subsystem-owned migration path | release gate |
| **SX16** | No SS## reverses a never-reverse-list X## (CSAM, election deepfake, biometric without consent…) | CI policy |
| **SX17** | Every SS## has a documented capacity model + cost target (TS83) | quarterly review |
| **SX18** | Every SS## has localization stance (SS19); ids never localize | CI |
| **SX19** | Every forward SS## (SS24/SS25) has explicit gating criteria + reversal triggers | governance |
| **SX20** | Diagrams & tables don't drive the build — `subsystems/*.yaml` is the source of truth | CI |

---

## 9. Subsystem Governance

- **Source of truth:** `subsystems/*.yaml`, `subsystems/contracts/*.yaml`, `subsystems/runbooks/*.md`, `subsystems/slos/*.yaml`, `adr/####-*.md`.
- **ADR discipline:** every SS## creation, capability addition, contract change, tier change, swap, deprecation, or sunset is an ADR with context, decision, alternatives, exit criterion, owner, rollback.
- **Single ownership (D33):** one team owns each SS##; no shared ownership; no orphan subsystems. Ownership transfer is an ADR.
- **Cell isolation (RP10):** every SS## runs in its own cell at T1/T2; blast radius bounded.
- **Quarterly review:** SLOs, error budgets, costs, security posture, license posture, capacity, dependencies, deprecations.
- **Annual maturity review:** ST## advancement or regression decided via ADR.
- **Cross-reference linter:** CI fails if any P## / S## / U## / Q## / D## / M## / X## / CMP## / C## / TS## lacks an SS## anchor.
- **Capability registry:** every `SUB-SC##` is registered, versioned, tested, costed.
- **Public stack page:** non-secret SS## summaries (mission + maturity + SLO + safety posture) published in Trust Center (SS21).
- **Versioning:** semver per SS##; status transitions logged; deprecation calendar honored (12 mo public / 6 mo internal).
- **Localization:** SS## ids never localize; mission, runbook, and surface copy localize via SS19.
- **Forward subsystems (SS24/SS25):** allowed to exist as ST01/ST02 with explicit gating, reversal, and audit.
- **Never-reverse list (SX16):** every SS## is bound by 01-VISION §9 never-reverse list; violations are release-blocking.

---

## 10. Cross-Subsystem Invariants (Summary)

- **One owner per subsystem.** No shared ownership; no orphan code (D33 / SX01 / SX02).
- **Contracts before code.** Every cross-SS interaction is a versioned C## (TS27 / SX04).
- **Safety & rights are gates, not afterthoughts.** SS14 + SS15 sit on the publish path of every SS## (SX05 / SX06 / SX09).
- **Generation is routed, not pinned.** Every model/vendor/region call goes through SS03 + SS17 (SX11 / D03 / X38).
- **Memory is the moat.** SS13 closes the loop into SS01/SS02/SS03 (D01 / D02).
- **Localization is a product property.** SS19 covers every output (SX18).
- **Forward subsystems are provisioned, not pretended.** SS24 / SS25 with explicit gates and reversal (SX19).
- **The registry is the source of truth.** Diagrams and tables describe; YAML decides (SX20).

---

## Audit Closure Addendum (added 2026-01-08)

> Additive section closing audit findings G29, G30. No SS##, SX##, SK##, ST## ID is renamed.

### W.1 ST## Tier Acceptance Criteria (closes G29)

`ST01`–`ST05` are referenced as a maturity ladder per subsystem but never bound to acceptance criteria. Binding:

| Tier | Stage | Required to advance |
|---|---|---|
| **ST01** | sketch | design doc + interface stub committed; no production traffic |
| **ST02** | happy path | end-to-end happy-path Vitest + 1 Playwright spec; manual QA pass; observability hooks emitted |
| **ST03** | prod-soft | ≥ 80% line coverage; main error paths tested; SLO published (no breach budget yet); 1 week of staging traffic without SEV2 |
| **ST04** | prod-hard | ≥ 95% line coverage; SLO honored 7 consecutive days in staging; runbook in `delivery/runbooks/`; 1 DR drill rehearsed |
| **ST05** | spine-grade | 100% critical-path coverage; SLO honored 30 consecutive days in production; multi-tenant isolation verified by Playwright + RLS test; quarterly DR drill scheduled; KS## defined and tested |

CI lint `subsystem-tier-acceptance-lint` reads `delivery/subsystems/SS##.yaml` and blocks tier promotion in catalog if criteria are not green.

### W.2 SS## × SK## (Skill / Contract surface) Index pointer (closes G30)

Every `SK##` (skill / contract surface, e.g. `SS00.SK01`..`SK05`) is enumerated and frozen per [ADR-0000](adrs/ADR-0000-ss00-spine-contract.md) at WK00.5. The Zod schemas live in `packages/contracts/{ss00,events}/`; this doc describes; the package decides.

### W.3 Cross-references

- [ADR-0000](adrs/ADR-0000-ss00-spine-contract.md), [ADR-0002](adrs/ADR-0002-evidence-pack-split.md)
- [10-BUILD_PLAN §4.1 WK00.5](10-BUILD_PLAN.md)

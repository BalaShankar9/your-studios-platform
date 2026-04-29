# 01 — Vision & Product Plan

> 🟢 **In plain English.** This doc says **what we're building, who we're building it for, and why it has to exist**. It contains the company mission, the personas we serve, the principles we won't break, the 30 product surfaces (`S01`–`S30`) where users meet the system, and the user-visible behaviors (`AB##`) the product must perform. Everything else in docs 02–09 exists to deliver what's promised here. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

> Source of truth: `vision/*.yaml`. Every Mission Tenet (MT##), Pillar (PL-V##), Persona (P##), Principle (PR##/P##), Strategy (S##), User Value (U##), Quality Tenet (Q##), Differentiator (D##), Moat (M##), Forward Bet (X##), and North-Star Metric (N##) is a versioned, ID-stable record. CI cross-ref linter enforces every ID resolves across docs.

## 1. Mission

### 1.1 Mission Schema (YAML, normative)

```yaml
# vision/mission/<id>.yaml
mission:
  id: MT01                          # stable, never renamed
  statement: "string"               # one-sentence claim
  is_not: "string"                  # explicit anti-claim
  measure: [N##…]                   # north-star metrics (§9 N-catalog)
  guardrails: [P##, Q##, X##]       # principles, quality, forward
  horizon: now|3y|10y
  owner_sub: SS00
  evidence: [docs, dashboards, audit_paths]
```

### 1.2 Mission Tenets (MT##) — stable, append-only

| ID | Tenet | Is Not | Horizon | Measures |
|---|---|---|---|---|
| MT01 | Build **autonomous content production infrastructure** that turns one human intent into a finished, publishable, monetizable media asset at or above professional studio quality. | Not a model playground. Not a workflow tool. Not a "co-pilot." | now → 10y | N01 (production-grade rate), N02 (cost-per-finished-unit), N03 (time-to-finished) |
| MT02 | **Universal across formats** — every format that exists today and every format that emerges tomorrow, on every surface, in every locale. | Not single-format, not single-platform, not single-language. | now → 10y | N04 (formats live), N05 (surfaces live), N06 (locales live) |
| MT03 | **Studio-grade is the floor**, not the ceiling — benchmarked against top-tier studios/agencies/networks/labels, not against other AI tools. | Not "good for AI." Not preview/draft. | now → 10y | N07 (blind-panel parity vs human reference) |
| MT04 | **Monetization is a first-class output**, designed alongside the asset. | Not a post-hoc feature. Not a separate product. | now → 10y | N08 (assets with attached monetization pathway %) |
| MT05 | **Closed performance loop** — every published asset returns measurable signal that improves the next one. | Not fire-and-forget generation. | now → 10y | N09 (signal coverage %, retrain cadence) |
| MT06 | **Provider-agnostic by construction** — orchestration, taste, data, and trust are the moats; models are pluggable. | Not vendor-locked. Not single-provider. | now → 10y | N10 (vendor concentration ≤60%/modality, swap MTTR) |
| MT07 | **Trust + provenance + safety by default** — every output carries a complete evidence pack and is reversible. | Not "trust us." Not unsigned. Not unauditable. | now → 10y | provenance coverage = 100%, evidence-pack completeness = 100% |
| MT08 | **Schema before code, swap-tight by design** — every concept is a versioned record with stable IDs, owners, swap criteria, kill switches. | Not implicit. Not bespoke. Not unreversible. | now → 10y | CI lint pass-rate = 100%, ADR coverage on swaps = 100% |
| MT09 | **Forward-flagged, not speculative** — years-ahead bets ship behind feature flags with entry triggers, kill switches, reversal rules. | Not roadmap theater. Not vapor. | now → 10y | every X##/BET##/OF## off-by-default with F-flag + KS |
| MT10 | **Director-class agent partnership** — the system **leads** the user with a continuous stream of structured options, plans, critiques, and next-best-actions; the user **steers**, never has to start from a blank page, and never carries cognitive load the agent can carry instead. | Not a chat box. Not a single-answer assistant. Not silent until prompted. Not a 50-question intake bot. | now → 10y | N11 (suggestion acceptance), N12 (time-to-first-useful-output), N13 (suggestion density), N14 (course-correction state-retention), N15 (autonomy-mode honored) |

CI invariant: every section in this document maps to ≥1 MT##; every MT## resolves to ≥1 N## and ≥1 SS## owner.

### 1.3 Anti-Mission (banned)

- Be a "best-in-class generative tool." (We are not a tool.)
- Optimize for benchmark wins on isolated capabilities. (We optimize for finished, monetized assets.)
- Couple to any single model provider, render fabric, distribution surface, or jurisdiction. (Pluggability is the moat.)
- Ship features that cannot be reversed. (Every irreversible-feeling action has a KS.)

---

## 2. Product Pillars

### 2.1 Pillar Schema (YAML, normative)

```yaml
# vision/pillars/<id>.yaml
pillar:
  id: PL-V03                        # stable, never renamed
  name: Autonomous Virtual Studio
  mission_refs: [MT01, MT02]
  description: "string"
  capabilities: [C##…]              # 02-ARCH capability IDs
  subsystems: [SS##…]               # 04-SUB owners
  surfaces: [studio|director|autopilot|api|mobile|marketplace|console_ent|console_live]
  proof_points: [Q##, D##, U##]     # cross-doc cross-refs
  forward_extensions: [X##…]
```

### 2.2 Active Pillar Catalog (PL-V##)

| ID | Pillar | Description | Owners (SS##) | Cross-Refs |
|---|---|---|---|---|
| PL-V01 | **Universal Surface** | One creative surface across short/long video, film/TV, documentaries, ads, news, podcasts, music, animation, 3D/cinematic, marketing, education, influencer, fully automated channels. | SS01, SS06, SS09, SS16 | MT02; U01–U04; Q01; D01 |
| PL-V02 | **Studio-Grade Output** | Outputs benchmarked against top-tier studios/agencies/networks/labels, not other AI tools. | SS01, SS06, SS09 | MT03; Q01–Q75; D02; N07 |
| PL-V03 | **Autonomous Virtual Studio** | Multi-agent system mirroring a real production company: dev, pre-pro, production, post, distribution, marketing, analytics. | SS01, SS02, SS03, SS04, SS05, SS06, SS07, SS08, SS09, SS16, SS17, SS20 | MT01; S01–S08; D03 |
| PL-V04 | **Adaptive Monetization** | Revenue pathway (ad, sponsor, affiliate, subs, license, commerce, b2b) is part of the generation contract. | SS17, SS20 | MT04; M01–M104; N08; cross-doc 05-MON MN##/PLN## |
| PL-V05 | **Continuous Learning Loop** | Every published asset returns measurable performance signal that improves taste, structure, hook, thumbnail, pacing, CTA. | SS20, SS00 | MT05; S09; U05; N09; cross-doc 02-ARCH EV09–18 |
| PL-V06 | **Provider-Agnostic Fabric** | Pluggable models, render farms, distribution surfaces, payment rails behind stable adapters with explicit swap criteria. | SS00, SS22 | MT06; N10; cross-doc 03-STACK VP01–VP10, SC01–SC15 |
| PL-V07 | **Trust, Rights, Provenance, Safety by Default** | C2PA-signed outputs, consent-checked likeness/voice, jurisdiction packs, complete evidence pack per asset. | SS14, SS15, SS21 | MT07; Q41–Q60; cross-doc 07-OPS QC07/SF06/SF07/CG-S## |
| PL-V08 | **Schema-First, Swap-Tight, Reversible** | Every concept is a versioned record with stable IDs, owners, ADRs, kill switches; every change is reversible. | SS00, SS21 | MT08; cross-doc CI lint jobs in README, KS01–KS14 in 06-ROADMAP |
| PL-V09 | **Forward-Flagged Bets** | Years-ahead capabilities ship behind feature flags with entry triggers, kill switches, reversal rules. | SS00, SS20 | MT09; X01–X71; BET01–BET12; OF01–OF08 |
| PL-V10 | **Director-Class Agent Partnership** | The system actively **leads** every session: proposes plans, surfaces 3+ ranked options at every decision point, generates strawmen instead of asking, narrates progress, self-critiques, and always offers a next-best-action. User steers via an explicit autonomy slider (Director / Operator / Autopilot / Quiet). Cross-surface, multi-modal (text/voice/sketch/reference/timeline). | SS01, SS02, SS00, SS20 | MT10; AB01–AB25; N11–N15; D48; cross-doc 04-SUB SS01/SS02 (Showrunner mesh) |

### 2.3 Pillar Coverage Matrix

Every PL-V## must map to:

- 01-VISION: ≥1 MT##, ≥3 P##/S##/U##/Q##, ≥1 M##, ≥1 N##.
- 02-ARCH: ≥3 CMP## + ≥1 PL## (plane).
- 03-STACK: ≥1 VP## (vendor principle) + relevant TS## adapters.
- 04-SUB: ≥1 owning SS## per pillar (often multiple).
- 05-MON: ≥1 MN##/PLN## (PL-V04 is wholly mapped here).
- 06-ROADMAP: ≥1 PH##/MS## phase where the pillar reaches GA, plus KS##.
- 07-OPS: ≥1 QC##/SE##/SF##/SLO##/CT## per pillar.

CI: `pillar-coverage-lint` blocks merge on missing rows.

### 2.4 Pillar Anti-List (banned by CI)

- A pillar without an owning SS##.
- A pillar without measurable proof points (Q##/U##/N##).
- A pillar that maps to zero CMP## (we don't ship vibes).
- A pillar shipped without ADR + KS for swap risk.
- "Forward" pillars default-on without F-flag.

### 2.5 Pillar Lifecycle

```
propose (vision/pillars/<id>.yaml DRAFT)
  → ADR (decisions/ADR-pillar-<id>.md)
  → register (status: active)
  → wire owners (SS##) + capabilities (CMP##/C##)
  → measure (N##/Q##/U## dashboards)
  → swap or sunset (vision/pillars/sunset.yaml + KS##)
```

### 2.6 Governance

- Source of truth: `vision/mission/*.yaml`, `vision/pillars/*.yaml`, plus existing `vision/{principles,strategy,user_value,quality,diff,moat,forward,northstar}/*.yaml`.
- ADR required: new MT##/PL-V##; mission-tenet revision; pillar scope change; pillar sunset.
- CI jobs: `mission-registry`, `pillar-registry`, `pillar-coverage-lint`, `mission-anti-mission-lint`, `northstar-coverage-lint` (every MT## ↔ ≥1 N##).
- Reviews: quarterly mission + pillar review (SS00 + SS21 + execs); annual mission attestation tied to transparency report.

---

## 3. Personas (Demand Side)

### 3.1 Persona Schema (Contract for Every Persona)

Every persona — current or future — is described against the same contract so product, pricing, surfaces, SLOs, and policy packs slot in cleanly. New personas are added by filling the schema, not by patching code.

```yaml
persona:
  id: solo_creator                  # stable slug, never renamed
  tier: [individual|sme|enterprise|institutional|machine]
  jtbd: "string"                    # primary job-to-be-done
  outcomes: [revenue|reach|trust|speed|scale|compliance|prestige]
  inputs: [brief, brand_kit, references, data_feeds, talent_likeness]
  outputs: [formats…]               # see §3.2
  surfaces: [studio|director|autopilot|api|mobile|marketplace|console_ent]
  monetization_default: ad|sponsor|affiliate|subscription|license|commerce|b2b
  rights_profile: self|managed|licensed|union|regulated
  policy_pack: standard|news|kids|finance|health|election|gov|defense
  data_residency: any|eu|us|uk|jp|in|gcc|cn|gov_cloud|on_prem
  isolation: shared|private_tenant|vpc|byok|air_gapped
  sla_tier: T1|T2|T3|T4              # T4 = mission-critical / live
  scale_envelope: { assets_per_day, concurrency, retention_years }
  success_metrics: [metric_ids…]     # joined to Performance Memory
  risk_class: low|elevated|high|systemic   # AI Act + internal
  upgrade_path: [persona_ids…]       # who they grow into
```

### 3.2 Active Persona Catalog (V1 → V3)

| # | Persona | JTBD | Default Surface | Monetization | Rights | Policy Pack | Isolation | SLA |
|---|---|---|---|---|---|---|---|---|
| P01 | **Solo Creator** | Run a viral channel without a crew | Autopilot + Mobile | ad + affiliate | self | standard | shared | T2 |
| P02 | **Pro Creator / Showrunner** | Operate a multi-format personal media brand | Director Console | sponsor + subs | managed | standard | private_tenant | T2 |
| P03 | **Brand / DTC** | Always-on content factory across every channel | Studio + API | commerce + ad | licensed | standard | private_tenant | T2 |
| P04 | **Performance Marketer** | Continuous creative testing at ad-account scale | API + Studio | ad (paid media) | licensed | standard | private_tenant | T2 |
| P05 | **Agency / Holdco** | Concept → campaign → multi-platform delivery on demand | Director + API | b2b services | licensed | standard | vpc | T2 |
| P06 | **Studio / Network** | AI-augmented production at film/TV scale | Director Console | license + subs | union | standard+union | vpc | T3 |
| P07 | **News Operator** | Continuous, fact-aligned broadcast pipeline | Director + Autopilot | ad + subs + license | regulated | news | vpc | T3 |
| P08 | **Live Broadcaster** | 24/7 live channels with dynamic insertion | Console (live) | ad + sponsor | regulated | news | vpc | T4 |
| P09 | **Music Label / Artist** | Composition → master → release → promo | Studio + Marketplace | license + commerce | managed | standard | private_tenant | T2 |
| P10 | **Podcast Network** | Multi-show production, hosting, dynamic ads | Autopilot + Studio | ad + sponsor + subs | licensed | standard | private_tenant | T2 |
| P11 | **Film & Episodic Producer** | Develop, produce, finish episodic + features | Director Console | license + theatrical | union | standard+union | vpc | T3 |
| P12 | **Education Provider / EdTech** | Curriculum-aligned, accessible, multilingual media | Studio + API | subscription + license | licensed | kids/edu | private_tenant | T2 |
| P13 | **Public Sector / Civic** | Public information, accessibility, multilingual | Studio + API | n/a (mission) | regulated | gov | gov_cloud | T3 |
| P14 | **Regulated Verticals** (finance, health, legal, pharma) | On-message content with audit trails | Studio + API | b2b + commerce | regulated | finance/health | vpc/byok | T3 |
| P15 | **Sports Rights Holder / Federation** | Match coverage, highlights, fan content, multilingual | Console (live) + API | ad + license + subs | regulated | sports/rights | vpc | T4 |
| P16 | **Gaming Studio / Esports Org** | Trailers, cinematics, creator content, live ops | Director + API | commerce + sponsor | managed | standard | private_tenant | T3 |
| P17 | **Retail / CPG / Marketplace** | Catalog-scale shoppable media, localized | API + Studio | commerce | licensed | standard | private_tenant | T2 |
| P18 | **Influencer Talent Agency** | Manage rosters, likeness rights, brand deals | Director + Marketplace | sponsor + license | managed (likeness) | standard | private_tenant | T2 |
| P19 | **Faith / Community / Nonprofit** | Sermons, programs, fundraising campaigns | Autopilot + Studio | subs + donations | self | standard | shared | T2 |
| P20 | **Localization House** | Dub, subtitle, culturally adapt at scale | API | b2b services | licensed | standard | private_tenant | T2 |
| P21 | **Marketplace Asset Creator** | Sell styles, voices, characters, presets, packs | Marketplace | revshare | self (with consent) | standard | shared | T2 |
| P22 | **Platform / Distributor (B2B)** | White-label generation inside their product | API + SDK | platform fees | n/a | standard | vpc/byok | T3 |
| P23 | **Autonomous Channel Operator** | Run fully automated branded channels, no manual touch | Autopilot + API | ad + sponsor + affiliate | managed | standard | private_tenant | T2 |
| P24 | **Agentic Buyer (machine-to-machine)** | An external AI agent commissioning content via API | API (signed agent identity) | metered + revshare | managed | standard+agentic | vpc | T3 |

### 3.3 Forward-Looking Personas (V3+ — provisioned, not yet shipped)

Designed-in now to keep the schema and surfaces forward-compatible. No code work today; no architectural refactor when the time comes.

- **P25 Cinema-Grade Auteur Studio** — feature films + festival pipelines, color/sound finishing to DCP.
- **P26 Real-Time / Interactive Studio** — playable narratives, CTV interactive, in-engine experiences.
- **P27 Spatial / XR Producer** — Vision-class headsets, volumetric capture, gaussian-splat scenes.
- **P28 Synthetic News Desk** — multi-anchor, multilingual, regional editions with editorial guardrails.
- **P29 Personalized Media-of-One** — per-viewer renders for education, fitness, therapy, coaching.
- **P30 Civic / Election Operator** — hardened policy pack, provenance + watermarking + jurisdictional bans.
- **P31 Defense / Intelligence (sovereign)** — air-gapped, certified models, full evidence chain.
- **P32 Scientific / Research Comms** — paper-to-explainer, lab-to-public, citation-grade visuals.
- **P33 Holographic / Volumetric Performer** — virtual concerts, persistent virtual artists with rights mgmt.
- **P34 Brand-as-Network** — brand operates a full programmed network, not a channel.
- **P35 Autonomous Studio (AI-CEO)** — fully agent-run production company; humans on governance only.

### 3.4 Anti-Personas (Explicitly Excluded)

Encoded in policy packs and routing so they fail closed.

- Generic "model playground" users who want raw model access without production intent.
- Likeness/voice abuse actors (non-consensual deepfake creation).
- Election-disinformation, CSAM, targeted harassment, fraud, malware operators.
- Customers requiring training on unverified or non-licensed third-party data.
- Jurisdictionally prohibited use cases (per region rule pack).

### 3.5 Persona Lifecycle & Upgrade Paths

The system is designed to **graduate** users without re-platforming. Default upgrade ladder:

```
P01 Solo Creator
  └─ P02 Pro Creator ─┬─ P23 Autonomous Channel Operator
                      └─ P18 Talent Agency (rostered)

P03 Brand / DTC ──┬─ P04 Performance Marketer
                  ├─ P17 Retail / CPG
                  └─ P34 Brand-as-Network (V3+)

P05 Agency ──┬─ P06 Studio / Network ──┬─ P11 Film & Episodic ── P25 Cinema Auteur (V3+)
             └─ P22 Platform / Distributor

P07 News Operator ──┬─ P08 Live Broadcaster ── P28 Synthetic News Desk (V3+)
                    └─ P15 Sports Rights Holder

P09 Music Label ── P10 Podcast Network ── P33 Holographic Performer (V3+)

P12 Education ── P29 Personalized Media-of-One (V3+)

P13 Public Sector ──┬─ P30 Civic / Election (V3+)
                    └─ P31 Defense / Sovereign (V3+)
```

Upgrades are non-destructive: workspace, rights registry, brand graph, performance memory, and provenance chain carry forward unchanged.

### 3.6 Coverage Matrix (No Gaps)

The catalog is designed to cover every demand axis. New requests must be expressible as a combination — if not, the schema (not the code) is extended first.

| Axis | Coverage |
| --- | --- |
| **Buyer scale** | individual → SME → enterprise → institutional → machine |
| **Output cadence** | one-off → campaign → always-on → live 24/7 → per-viewer |
| **Trust posture** | self-attested → managed → licensed → union → regulated → sovereign |
| **Distribution** | social → web → CTV/OTT → broadcast → theatrical → XR → in-product |
| **Monetization** | ad, sponsor, affiliate, subs, license, commerce, donations, b2b, platform fees, revshare |
| **Isolation** | shared → private tenant → VPC → BYOK → air-gapped |
| **Jurisdiction** | global default + EU/US/UK/JP/IN/GCC/CN/gov-cloud rule packs |
| **Risk class** | low → elevated → high → systemic (mapped to EU AI Act + internal) |
| **Autonomy** | human-led → human-in-the-loop → human-on-the-loop → fully autonomous |

### 3.7 Persona Governance

- **Source of truth:** `personas/*.yaml` in the repo; CI validates against the schema.
- **Change control:** new persona or schema field requires an ADR + policy-pack review + pricing review.
- **Telemetry:** every workspace is tagged with persona id; Performance Memory aggregates per-persona quality, cost, revenue, safety incidents.
- **Deprecation:** personas are versioned (`v1`, `v2`); deprecated personas keep working with frozen behavior until customers are migrated.
- **Localization:** persona display names, JTBDs, and surfaces are localized; underlying ids never change.

## 4. Product Surfaces

Surfaces are the **front doors** to the platform. They are deliberately decoupled from the core (Orchestration Brain + Generation Fabric) so a new surface — XR headset, in-car, agentic API, neural interface — can be added without touching the engine.

### 4.1 Surface Schema (Contract for Every Surface)

```yaml
surface:
  id: studio_web                          # stable slug, never renamed
  class: [creative|operator|consumption|programmatic|administrative|ambient]
  modality: [keyboard_mouse|touch|voice|gesture|xr|agentic|cli|neural]
  form_factor: [desktop_web|mobile|tablet|tv|xr|wearable|console|server]
  intent_capture: [brief_text|voice|reference|stream|telemetry|api_call]
  collab: [single|multi_user_realtime|async_review|federated_orgs]
  offline_mode: [none|read_only|capture_only|full]
  realtime_class: [batch|near_realtime|sub_second|live_24x7]
  identity: [oauth|sso|webauthn|scim|signed_agent|hardware_attested]
  rbac_scope: [workspace|project|asset|action|field]
  policy_packs_supported: [standard|news|kids|finance|health|election|gov|defense]
  data_residency: any|eu|us|uk|jp|in|gcc|cn|gov_cloud|on_prem
  isolation: shared|private_tenant|vpc|byok|air_gapped
  accessibility: WCAG_2_2_AA              # baseline; AAA where feasible
  i18n: [locales…]                        # surface text + RTL + CJK
  sla_tier: T1|T2|T3|T4
  telemetry: [usage|quality|cost|safety]  # all events tagged with surface_id
  api_contract: graphql|trpc|rest|grpc|webhook|mcp|signed_agent
  versioning: semver + deprecation_window_days
  extensibility: [plugins|themes|webhooks|custom_panels|sdk]
  upgrade_path: [surface_ids…]            # progressive disclosure ladder
```

> **Invariant:** every surface speaks to the core through a versioned contract. The core never knows which surface called it. Surfaces can be added, retired, or rebuilt without engine changes.

### 4.2 Active Surface Catalog (V1 → V3)

Six **classes** of surface; multiple surfaces per class. All share identity, RBAC, policy packs, observability, and the persona schema (§3).

| # | Surface | Class | Form Factor | Primary Users | Key Capabilities | SLA |
|---|---|---|---|---|---|---|
| **S01** | **Studio Web App** | Creative | desktop_web | All personas | Project, brief, blueprint, review, publish, billing | T2 |
| **S02** | **Director Console** | Creative (pro) | desktop_web | Pro Creator, Studio, News, Agency, Film | Timeline, shot list, asset library, version control, multi-user collab, color/audio finishing | T3 |
| **S03** | **Channel Autopilot** | Operator | desktop_web | Solo, Pro Creator, Brand, Autonomous Operator | Cadence, persona, monetization, weekly self-tuning, dashboards | T2 |
| **S04** | **Live Control Room** | Operator | desktop_web | News, Live Broadcaster, Sports | 24/7 live ops, dynamic insertion, multi-feed, redundancy, on-air alerts | T4 |
| **S05** | **Mobile Studio (iOS / Android)** | Creative + Operator | mobile | All personas | Capture, brief by voice, review, approve, publish, push approvals | T2 |
| **S06** | **Tablet Director (iPad / Android)** | Creative (pro) | tablet | Director, DP, Editor | Pencil-driven storyboarding, shot review, on-set monitor sync | T2 |
| **S07** | **TV / CTV Approval App** | Consumption + Approval | tv | Execs, clients | Big-screen review, sign-off, side-by-side cuts | T2 |
| **S08** | **Public API & SDKs** | Programmatic | server | Platforms, agencies, labels, distributors | REST + GraphQL + Webhooks; TS / Python / Go / Java / Swift / Kotlin / Rust SDKs | T3 |
| **S09** | **CLI & DevTools** | Programmatic | desktop | Engineers, agencies | `studios` CLI, project init, render, publish, CI integrations | T2 |
| **S10** | **MCP Server / Agentic API** | Programmatic (machine) | server | External AI agents (P24) | Signed-agent identity, tool surface, plan-then-act isolation, audit | T3 |
| **S11** | **CMS / DAM Plugins** | Programmatic | server | Brands, retailers, publishers | Adobe, Figma, Webflow, Contentful, Sanity, Shopify, WordPress, Salesforce | T2 |
| **S12** | **Marketplace** | Creative | desktop_web + mobile | Asset Creators, all buyers | Styles, voices, characters, presets, packs; rights-cleared; revshare | T2 |
| **S13** | **Enterprise Console** | Administrative | desktop_web | Admins, security, finance, legal | SSO/SCIM, RBAC, audit, evidence packs, billing, residency, BYOK | T3 |
| **S14** | **Trust & Safety Console** | Administrative | desktop_web | T&S, compliance | Policy packs, takedowns, disputes, transparency reports, red-team logs | T3 |
| **S15** | **Analytics & Performance Console** | Administrative | desktop_web | Strategists, finance, channel ops | Performance Memory dashboards, cohort, A/B, cost-per-minute, RPM | T2 |
| **S16** | **Notification & Approval Bots** | Ambient | chat | All personas | Slack, Teams, Discord, WhatsApp, email; approve / regen from inbox | T2 |
| **S17** | **Voice Surface** | Ambient | voice | All personas | Brief by voice, status by voice, approve by voice; phone, smart speakers | T2 |
| **S18** | **Webhooks & Event Stream** | Programmatic | server | Integrators | Lifecycle events, signed payloads, replay, dead-letter, schema registry | T3 |
| **S19** | **Embed / White-Label SDK** | Programmatic | desktop_web + mobile | B2B Platforms (P22) | Drop-in studio inside partner products; theming + scoped auth | T3 |
| **S20** | **On-Set / OB-Truck Bridge** | Operator | hardware-attested | Studios, sports, news | LAN-attached gateway, NDI/SDI/SRT in/out, low-latency, offline-tolerant | T4 |

### 4.3 Forward-Looking Surfaces (V3+ — provisioned, not yet shipped)

Schema, identity, RBAC, telemetry, and contracts already accommodate these. Adding any one is a surface project, not an architectural change.

- **S21 Spatial / XR Studio** — Vision-class headsets, hand + eye + voice; volumetric review; spatial timeline.
- **S22 In-Vehicle Surface** — automotive HMI for capture, review, ambient publishing; safety-gated.
- **S23 Wearable Surface** — watch / glasses; quick approvals, brief-by-glance, micro-publishing.
- **S24 Real-Time Collaboration Stage** — multi-org "war room" for live productions and crisis ops.
- **S25 Holographic / Volumetric Stage** — capture-to-publish for virtual performers and live concerts.
- **S26 Autonomous Operator Cockpit** — humans-on-the-loop for fully autonomous studios (P35); intervention, not operation.
- **S27 Sovereign / Air-Gapped Console** — physical bastion + signed media courier for defense / classified.
- **S28 Public Verifier Surface** — independent C2PA + claim-graph verifier for journalists, regulators, fact-checkers.
- **S29 Educator / Learner Player** — adaptive media-of-one runtime with progress, accessibility, and assessment hooks.
- **S30 Brain-Computer / Neural Capture** (long horizon) — intent-capture-only; isolated, consent-gated, jurisdictional.

### 4.4 Surface Coverage Matrix (No Gaps)

Any future request must be expressible as a combination across these axes; if not, the **schema** is extended first, never the engine.

| Axis | Coverage |
| --- | --- |
| **Modality** | keyboard/mouse → touch → voice → gesture → XR → agentic → CLI → (neural) |
| **Form factor** | desktop → mobile → tablet → TV/CTV → XR → wearable → console → server |
| **Intent capture** | text brief → voice → reference media → live stream → telemetry → API call |
| **Collaboration** | single → multi-user realtime → async review → federated cross-org |
| **Realtime class** | batch → near-realtime → sub-second → live 24/7 |
| **Identity** | OAuth → SSO → WebAuthn → SCIM → signed agent → hardware attested |
| **Isolation** | shared → private tenant → VPC → BYOK → air-gapped |
| **Audience scale** | individual → team → org → multi-org → public verifier |
| **Autonomy** | human-led → human-in-the-loop → human-on-the-loop → fully autonomous |

### 4.5 Cross-Surface Invariants

Every surface — current or future — must satisfy these without exception. Enforced in CI and at the API gateway.

- **Versioned contract.** Surfaces speak to the core via versioned APIs (semver). Breaking changes ship behind a flag with a published deprecation window.
- **Identity & RBAC parity.** Same identity model, same role model, same per-field permissions, regardless of surface.
- **Policy packs honored.** Pre/mid/post-gen guards apply identically; surface cannot weaken them.
- **Provenance preserved.** Every published asset carries C2PA + evidence pack regardless of which surface initiated it.
- **Telemetry tagged.** All events carry `surface_id`, `surface_version`, `persona_id`, `tenant_id`.
- **Accessibility baseline.** WCAG 2.2 AA minimum (AAA where feasible); captions, audio descriptions, keyboard parity, screen-reader, reduced motion.
- **Internationalization.** All UI strings localized; RTL + CJK + bidi correct; locale-aware numerals, dates, currencies, units.
- **Offline-tolerance where applicable.** Mobile, On-Set, In-Vehicle, Sovereign surfaces support degraded modes with deterministic sync.
- **Performance budget.** P95 interactive < 1.5s on web/mobile; sub-second on live ops surfaces.
- **Resilience.** No single-surface outage takes down another; surfaces are independently deployable.

### 4.6 Surface Lifecycle & Upgrade Paths

Users **graduate across surfaces** without re-platforming. Same workspace, same projects, same rights and provenance.

```
Mobile Studio (S05) ─► Studio Web (S01) ─► Director Console (S02) ─► Live Control Room (S04)
                                                                  └─► On-Set Bridge (S20)

Channel Autopilot (S03) ─► Director Console (S02) ─► Autonomous Operator Cockpit (S26, V3+)

Public API (S08) ─► CLI (S09) ─► MCP / Agentic API (S10) ─► Embed / White-Label SDK (S19)

Studio Web (S01) ─► Spatial / XR Studio (S21, V3+) ─► Holographic Stage (S25, V3+)

Enterprise Console (S13) ─► Sovereign / Air-Gapped Console (S27, V3+)
```

Upgrade rules:

1. **Non-destructive:** state, history, rights, provenance carry forward.
2. **Progressive disclosure:** advanced surfaces unlock when persona/role qualifies; nothing forced.
3. **Reversible:** users can drop back to a simpler surface at any time.
4. **Concurrent:** multiple surfaces can drive the same project simultaneously (with realtime collab + locks).

### 4.7 Surface Governance

- **Source of truth:** `surfaces/*.yaml` in the repo; CI validates against the schema and contract registry.
- **API registry:** every surface contract is registered in `Buf/Connect` schemas; CI blocks breaking changes without a deprecation window and a migration path.
- **Change control:** new surface or contract field requires an ADR + security review + accessibility review + i18n review + privacy/DPIA review (if it changes data collection).
- **Versioning & deprecation:** semver per surface; minimum 12-month deprecation window for public surfaces (S08, S10, S11, S18, S19); frozen behavior on the deprecated version until cutover.
- **Telemetry & SLOs:** per-surface dashboards (latency, error rate, quality of intent capture, accessibility audits); error budget per surface; on-call ownership.
- **Security posture:** per-surface threat model; signed clients where applicable (CLI, MCP, Bridge); device attestation for hardware surfaces.
- **Localization:** surface ids, capability ids, and event names never change with locale; only display strings localize.

## 5. Core Use Cases (V1 → V3)

Use cases are the **unit of demand** the platform sells against. Each one is a contract between a persona (§3), one or more surfaces (§4), a generation pipeline (§04-SUBSYSTEMS), a monetization blueprint (§05), and a policy + rights profile. New use cases are added by **filling the schema**, not by writing bespoke code paths.

### 5.1 Use Case Schema (Contract for Every Use Case)

```yaml
use_case:
  id: short_form_video                # stable slug, never renamed
  family: [video|audio|news|music|education|marketing|cinematic|interactive|live|spatial|programmatic|personalized]
  version: v1|v2|v3                   # phase introduced; never demoted
  status: ga|beta|preview|provisioned # GA = SLA-backed; provisioned = schema-ready, not shipped
  primary_personas: [persona_ids…]    # from §3
  primary_surfaces: [surface_ids…]    # from §4
  pipeline: [subsystem_ids…]          # from §04-SUBSYSTEMS
  inputs: [brief, brand_kit, references, data_feeds, talent_likeness, live_signal]
  outputs:
    formats: [mp4, mov, prores, dcp, wav, flac, mp3, ogg, hls, dash, srt, vtt, gltf, usdz, c2pa]
    deliverables: [master, social_cuts, captions, thumbnails, posters, marketing_pack, evidence_pack]
    aspect_ratios: [9x16, 1x1, 4x5, 16x9, 21x9, 4x3, custom]
    durations: { min_s, target_s, max_s }
    languages: [locales…]             # source + dub + subtitle targets
  quality_targets:                    # all enforced in critic loop (§07)
    technical: { resolution, fps, color_space, hdr, lufs, peak_db }
    narrative: { hook_seconds, retention_curve_target, cta_clarity }
    brand: { brand_safety_score, voice_alignment }
    factual: { source_citation, claim_graph_required: bool }
  monetization_default: ad|sponsor|affiliate|subscription|license|commerce|donations|b2b|platform_fee|revshare
  monetization_supported: [pathway_ids…]
  rights_profile: self|managed|licensed|union|regulated
  policy_pack: standard|news|kids|finance|health|election|gov|defense|sports
  data_residency: any|eu|us|uk|jp|in|gcc|cn|gov_cloud|on_prem
  isolation: shared|private_tenant|vpc|byok|air_gapped
  realtime_class: batch|near_realtime|sub_second|live_24x7
  sla_tier: T1|T2|T3|T4
  cadence: one_off|campaign|always_on|live|per_viewer
  human_in_loop: optional|recommended|required|approval_only|none
  cost_envelope: { p50_usd_per_unit, p95_usd_per_unit, unit: minute|asset|render }
  success_metrics: [metric_ids…]      # joined to Performance Memory
  risk_class: low|elevated|high|systemic   # EU AI Act + internal
  reproducibility: { seed_locked: bool, blueprint_versioned: bool }
  evidence_pack: c2pa|claim_graph|rights_chain|policy_log|model_card|all
  upgrade_path: [use_case_ids…]       # what this graduates into
```

> **Invariant:** every use case is reproducible from its **blueprint** alone — same blueprint + same model versions + same seeds → equivalent output. Blueprints are first-class artifacts, versioned and signed.

### 5.2 Active Use Case Catalog (V1 → V3)

Twelve **families**; multiple use cases per family. All entries map cleanly to personas (§3), surfaces (§4), policy packs, and monetization blueprints (§05).

#### Family A — Short-Form Video

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U01** | Vertical short (Reels / Shorts / TikTok) | P01, P02, P03, P23 | S03, S05 | ad + affiliate + sponsor | T2 | V1 |
| **U02** | Multi-platform short pack (one brief → all aspect ratios + captions) | P02, P03, P04, P17 | S01, S03, S08 | ad + commerce | T2 | V1 |
| **U03** | Shoppable short (product → live catalog → checkout link) | P03, P17 | S03, S08, S11 | commerce | T2 | V1 |
| **U04** | Influencer-likeness short (consented, watermarked) | P18 | S02, S12 | sponsor + license | T2 | V2 |

#### Family B — Long-Form Video

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U05** | YouTube long-form (8–25 min, hook + chapters + thumbnail variants) | P01, P02, P03, P23 | S01, S03 | ad + sponsor + affiliate + subs | T2 | V1 |
| **U06** | Documentary segment (research → script → b-roll → finish) | P02, P06, P07, P12 | S02 | license + subs | T2 | V2 |
| **U07** | Episodic series (multi-episode arc, character + style continuity) | P02, P06, P11 | S02 | subs + license | T3 | V2 |
| **U08** | Branded long-form series (always-on hub channel) | P03, P05, P34 | S02, S03 | sponsor + commerce | T2 | V2 |

#### Family C — Audio (Podcast, Voice, Sound)

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U09** | Podcast episode (mono/stereo, mastered, dynamic ads) | P01, P02, P10 | S01, S03 | ad + sponsor + subs | T2 | V1 |
| **U10** | Multi-voice scripted audio drama | P10, P11 | S02 | subs + license | T2 | V2 |
| **U11** | Audio-first news brief (regional + multilingual) | P07, P28 | S03 | ad + license | T3 | V2 |
| **U12** | Spatial audio / 3D mix (Dolby Atmos, Ambisonic) | P09, P10, P15 | S02 | license | T3 | V2 |

#### Family D — News & Live

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U13** | Breaking-news segment (verified sources, claim graph) | P07 | S02, S04 | ad + license | T3 | V1 |
| **U14** | 24/7 live channel (autonomous lineup + dynamic insertion) | P08, P28 | S04 | ad + sponsor + subs | T4 | V2 |
| **U15** | Live sports coverage (match → highlights → multilingual) | P15 | S04, S20 | ad + license + subs | T4 | V2 |
| **U16** | Live event broadcast (concert, conference, ceremony) | P09, P13, P19 | S04, S20 | ad + sponsor + license | T4 | V2 |

#### Family E — Music

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U17** | Single track (compose → arrange → master → release) | P09, P21 | S01, S12 | license + commerce | T2 | V1 |
| **U18** | EP / album with promo + lyric video pack | P09 | S02, S12 | license + commerce + subs | T2 | V2 |
| **U19** | Stems + sync-licensable cue pack | P09, P21 | S12 | license | T2 | V2 |
| **U20** | Virtual / holographic performer release (rights-managed) | P33 | S02, S25 | license + commerce + ticketing | T3 | V3 |

#### Family F — Marketing & Performance

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U21** | Static + motion ad creative (single insertion order) | P03, P04, P05 | S01, S08 | ad (paid media) | T2 | V1 |
| **U22** | Continuous creative testing at ad-account scale | P04 | S08 | ad | T2 | V1 |
| **U23** | Full multi-platform campaign (concept → media plan → assets) | P05, P34 | S02, S08 | b2b + ad | T2 | V2 |
| **U24** | Always-on brand content factory across all channels | P03, P34 | S02, S03 | commerce + ad + sponsor | T2 | V2 |

#### Family G — Education & Civic

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U25** | Curriculum-aligned lesson video (multilingual + accessible) | P12 | S01, S08 | subs + license | T2 | V1 |
| **U26** | Adaptive course module (assessment-aware) | P12 | S08, S29 | subs + license | T2 | V2 |
| **U27** | Public information broadcast (gov / civic) | P13, P30 | S01, S04 | n/a (mission) | T3 | V2 |
| **U28** | Personalized media-of-one (per-viewer render: education, fitness, therapy, coaching) | P12, P29 | S29, S08 | subs + b2b | T3 | V3 |

#### Family H — Cinematic & Episodic (Studio-Grade)

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U29** | Pre-vis / pitch reel (story bible, mood, blocking, animatic) | P05, P06, P11 | S02 | b2b | T2 | V2 |
| **U30** | Trailer / teaser (broadcast-grade) | P06, P11, P16 | S02 | b2b + commerce | T2 | V2 |
| **U31** | Short film (5–20 min, festival-grade finishing) | P06, P11, P25 | S02 | license + festival | T3 | V3 |
| **U32** | Feature film (DCP, theatrical color/sound, full evidence pack) | P25 | S02 | theatrical + license + subs | T3 | V3 |
| **U33** | Game cinematic / trailer / in-engine sequence | P16 | S02 | commerce + sponsor | T3 | V3 |

#### Family I — Interactive, Spatial & XR

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U34** | Interactive narrative / branching CTV experience | P26 | S02, S07 | subs + ad | T3 | V3 |
| **U35** | Spatial / volumetric scene (Vision-class, gaussian splat) | P27 | S21 | license + subs | T3 | V3 |
| **U36** | Holographic concert / persistent virtual performer set | P33 | S25 | ticketing + license | T4 | V3 |
| **U37** | Real-time playable narrative (in-engine, latency-bounded) | P26 | S02, S24 | subs + commerce | T4 | V3 |

#### Family J — Programmatic & Machine-Driven

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U38** | Catalog-scale shoppable media (product feed → media set) | P17 | S08, S11 | commerce | T2 | V2 |
| **U39** | Localization & dubbing at scale (lip-synced, culturally adapted) | P20 | S08 | b2b services | T2 | V2 |
| **U40** | Platform-embedded generation (white-label inside partner product) | P22 | S19, S08 | platform_fee | T3 | V2 |
| **U41** | Agentic-buyer commission (M2M brief → finished asset) | P24 | S10 | metered + revshare | T3 | V3 |
| **U42** | Marketplace asset production (styles, voices, characters, presets, packs) | P21 | S12 | revshare | T2 | V2 |

#### Family K — Regulated & Sovereign

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U43** | Regulated-vertical content (finance, health, legal, pharma; on-message + audited) | P14 | S01, S08, S13 | b2b + commerce | T3 | V2 |
| **U44** | Election / civic communication (jurisdiction-locked; provenance + watermark mandatory) | P30 | S01, S13 | n/a | T3 | V3 |
| **U45** | Sovereign / classified production (air-gapped, certified models, full evidence chain) | P31 | S27 | b2b (gov) | T4 | V3 |

#### Family L — Faith, Community, Long-Tail

| # | Use Case | Persona(s) | Surface(s) | Monetization | SLA | Phase |
|---|---|---|---|---|---|---|
| **U46** | Sermon / program series (multi-language, donations, distribution) | P19 | S03 | donations + subs | T2 | V1 |
| **U47** | Fundraising campaign (story → assets → CTA → measurement) | P19, P03 | S01, S08 | donations + commerce | T2 | V2 |
| **U48** | Scientific / research explainer (paper → public-facing media; citation-grade) | P32 | S01 | b2b + subs | T2 | V3 |

### 5.3 Forward-Looking Use Cases (V3+ — provisioned, not yet shipped)

Schema, surfaces, and policy packs already accommodate these; adding any one is a use-case project, not an architectural change.

- **U49 Autonomous studio commission** — AI-CEO (P35) executes a full-season commission end-to-end with humans on governance only.
- **U50 Personalized series-of-one** — multi-episode arc rendered per viewer (per-viewer continuity, performance memory).
- **U51 Multi-anchor synthetic news desk** — multilingual regional editions with editorial guardrails and live correction loop.
- **U52 Brand-as-network programming** — brand operates a 24/7 multi-show programmed network across CTV + social + audio.
- **U53 Real-time generative live show** — viewer-influenced live broadcast (audience signal → in-flight regen).
- **U54 Cross-reality production** — single blueprint renders to flat + spatial + holographic + interactive deliverables.
- **U55 Synthetic talent franchise** — persistent virtual character across formats, with rights, persona, and continuity managed.
- **U56 Sovereign multilingual public media** — country-scale public-service media with per-region policy packs and residency.
- **U57 Live-translated global event** — sub-second multilingual interpretation + lip-sync + captions across 30+ locales.
- **U58 Citizen-journalism verification pipeline** — incoming UGC → verification → claim graph → broadcast-grade segment.
- **U59 Education-of-one with assessment loop** — per-learner adaptive curriculum with measurable outcomes.
- **U60 Cinema-to-XR adaptation** — feature → spatial cut → interactive cut from the same blueprint.

### 5.4 Coverage Matrix (No Gaps)

The catalog is designed to cover every demand axis. New requests must be expressible as a combination — if not, the **schema** is extended first, never bespoke pipelines.

| Axis | Coverage |
| --- | --- |
| **Family** | short-form, long-form, audio, news, music, marketing, education, cinematic, interactive, spatial, programmatic, regulated/sovereign, community |
| **Duration** | < 15s → 15–60s → 1–10 min → 10–60 min → 60+ min → live continuous → per-viewer adaptive |
| **Aspect / format** | 9:16, 1:1, 4:5, 16:9, 21:9, 4:3, custom, spatial, volumetric, holographic, interactive |
| **Cadence** | one-off → campaign → always-on → live 24/7 → per-viewer |
| **Realtime class** | batch → near-realtime → sub-second → live 24/7 |
| **Distribution** | social → web → CTV/OTT → broadcast → theatrical → XR → in-product → in-vehicle |
| **Monetization** | ad, sponsor, affiliate, subs, license, commerce, donations, b2b, platform fee, revshare, ticketing |
| **Policy pack** | standard, news, kids, finance, health, election, gov, defense, sports |
| **Risk class** | low → elevated → high → systemic (EU AI Act + internal) |
| **Autonomy** | human-led → human-in-the-loop → human-on-the-loop → fully autonomous |

### 5.5 Anti-Use-Cases (Explicitly Excluded)

Encoded in policy packs and routed to fail-closed before generation begins.

- Non-consensual likeness or voice synthesis (deepfakes of real people without verified consent).
- Election disinformation, voter suppression, fabricated official statements.
- CSAM, targeted harassment, doxxing, fraud kits, malware, weapon instructions.
- Unverified-source "news" without claim graph and provenance.
- Medical / financial / legal advice presented as authoritative without licensed review.
- Generation against unlicensed third-party data or scraped IP.
- Jurisdictionally prohibited content (per regional rule pack).

### 5.6 Use Case Lifecycle & Upgrade Paths

Use cases are **graduable**: a customer's V1 use case grows into V2/V3 without re-platforming. Same blueprint contract, same rights chain, same performance memory.

```
U01 Vertical short ─► U02 Multi-platform pack ─► U05 YouTube long-form ─► U07 Episodic series ─► U31 Short film ─► U32 Feature film

U09 Podcast ─► U10 Audio drama ─► U12 Spatial audio mix

U13 Breaking news ─► U14 Live channel ─► U15 Live sports ─► U51 Multi-anchor synthetic desk (V3+)

U17 Single track ─► U18 EP / album ─► U19 Sync cue pack ─► U20 Holographic performer (V3)

U21 Single ad ─► U22 Continuous testing ─► U23 Full campaign ─► U24 Always-on factory ─► U52 Brand-as-network (V3+)

U25 Lesson ─► U26 Course module ─► U28 Personalized media-of-one ─► U59 Education-of-one with assessment (V3+)

U29 Pre-vis ─► U30 Trailer ─► U31 Short film ─► U32 Feature ─► U60 Cinema-to-XR adaptation (V3+)

U34 Interactive narrative ─► U35 Spatial scene ─► U36 Holographic concert ─► U37 Real-time playable narrative

U38 Catalog shoppable ─► U40 Platform-embedded ─► U41 Agentic-buyer commission

U43 Regulated content ─► U44 Election / civic ─► U45 Sovereign / classified
```

Upgrade rules:

1. **Non-destructive:** blueprint, brand graph, rights registry, performance memory, provenance carry forward.
2. **Reproducible:** older blueprint versions remain renderable for the lifetime of the rights chain.
3. **Forward-compatible:** schema additions never break older use cases (additive fields only; semver enforced).
4. **Concurrent:** the same workspace can run any mix of use cases simultaneously without contention.

### 5.7 Cross-Use-Case Invariants

Every use case — current or future — must satisfy these without exception. Enforced in CI, in the critic loop (§07), and at publish time.

- **Reproducibility.** Same blueprint + pinned model versions + seeds → equivalent output; blueprints are signed and versioned.
- **Provenance.** C2PA signing on every published asset; full evidence pack (sources, models, prompts, edits, approvals) retained per rights window.
- **Rights chain.** No asset publishes without verifiable rights for every input (talent, music, footage, data, IP).
- **Policy enforcement.** Pre/mid/post-gen guards bound to the use case's policy pack; surfaces cannot weaken them.
- **Quality gates.** Multi-critic review (narrative, visual, audio, brand, factual, policy, rights) must pass per the use case's quality_targets.
- **Accessibility.** Captions, audio description, alt-text, language localization to the use case's `outputs.languages`.
- **Performance budget.** Cost-per-unit and time-to-publish tracked against `cost_envelope`; alerts on drift.
- **Telemetry.** Every render and publish carries `use_case_id`, `version`, `blueprint_hash`, `persona_id`, `surface_id`, `tenant_id`, `policy_pack`.
- **Reversibility.** Takedown, recall, and revocation are first-class operations across distribution targets.
- **Observability.** Per-use-case dashboards for quality, cost, revenue, regen rate, human-edit rate, safety incidents.

### 5.8 Use Case Governance

- **Source of truth:** `use_cases/*.yaml` in the repo; CI validates against the schema and cross-references personas (§3), surfaces (§4), pipelines (§04-SUBSYSTEMS), monetization blueprints (§05), and policy packs.
- **Change control:** new use case or schema field requires an ADR + product review + pricing review + policy/rights review + safety/red-team sign-off (for elevated/high/systemic risk).
- **Versioning:** semver per use case; `status` transitions `provisioned → preview → beta → ga`; deprecated use cases remain renderable with frozen behavior for the rights window.
- **SLOs & on-call:** per-use-case SLOs (latency, success rate, regen rate, policy-block rate); per-family on-call ownership.
- **Telemetry & learning:** Performance Memory aggregates per use case across personas, surfaces, regions; results feed Showrunner taste/structure/hook models.
- **Pricing & cost:** every GA use case has a published cost envelope and pricing tier mapping; drift triggers a pricing review.
- **Localization:** use-case ids and family names never localize; only display strings and JTBDs do.

## 6. Quality Bar (Non-Negotiable)

Quality is **measured, not asserted.** Every published asset crosses a multi-dimension gate; no dimension can be waived without an explicit, signed override. New quality dimensions are added by **filling the schema**, not by patching critic logic.

### 6.1 Quality Dimension Schema (Contract for Every Dimension)

```yaml
quality_dimension:
  id: technical_video                  # stable slug, never renamed
  family: [technical|narrative|visual|audio|brand|factual|policy|rights|accessibility|performance|provenance|safety|cultural|sustainability]
  applies_to: [use_case_ids|families|all]
  measure:
    type: [objective|model_judge|human_panel|hybrid]
    metric_ids: [metric_ids…]          # joined to Performance Memory
    units: [percent|score|db|lufs|ms|count|ratio]
  thresholds:
    block:    { value, scope: [pre_publish|publish|post_publish] }   # hard fail
    warn:     { value }                                              # soft fail → review
    target:   { value }                                              # production goal
    aspirational: { value }                                          # north star
  per_surface_overrides: { surface_id: { block, warn, target } }     # e.g. live ops vs batch
  per_policy_overrides:  { policy_pack: { block, warn, target } }    # e.g. news, kids, election
  per_locale_overrides:  { locale: { block, warn, target } }         # e.g. RTL, CJK
  critic: [critic_ids…]                # which critics evaluate (§07)
  remediation: [auto_fix|regen|human_review|reject]
  evidence: [logs|frames|spectrogram|claim_graph|c2pa|model_card|trace_id]
  override:
    allowed_by: [role_ids…]            # who can sign waiver
    requires: [reason, ticket, expiry] # waivers always expire
    audit: required                    # written to immutable log
  sla_class: T1|T2|T3|T4               # gate stricter for higher tiers
  version: semver
  status: ga|beta|preview|provisioned
  upgrade_path: [dimension_ids…]       # what this graduates into
```

> **Invariant:** every quality dimension is **machine-checkable, signed, and reproducible** from the asset + blueprint + evidence pack alone. No dimension relies on a human "vibe check" as the only signal.

### 6.2 Active Quality Dimension Catalog

Fourteen **families**; multiple dimensions per family. Block thresholds are platform-wide minimums; production targets are tighter per use case (§5).

#### Family A — Technical Video

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q01** | Resolution / fps integrity | < spec, dropped frames > 0 | exact spec, 0 drops | tech | per use_case `outputs.formats` |
| **Q02** | Color pipeline (OCIO/ACES) | gamut clip > 1%, illegal levels | broadcast-safe, HDR (PQ/HLG) where targeted | colorist | per delivery profile |
| **Q03** | Encode quality | VMAF < 92, PSNR < 40 | VMAF ≥ 96 | tech | per platform recipe |
| **Q04** | Cut / edit integrity | frame tear, A/V drift > 1 frame | frame-perfect, 0 drift | editor | tested on master + every social cut |
| **Q05** | Motion & temporal artifacts | flicker, judder, ghost frames | clean motion, intent-locked | tech | per fps / shutter |

#### Family B — Technical Audio

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q06** | Loudness (LUFS) | outside platform spec ±0.5 | exact platform spec | sound | YouTube −14, broadcast −23, etc. |
| **Q07** | True-peak / clipping | > −1 dBTP | ≤ −2 dBTP | sound | per delivery profile |
| **Q08** | Dialogue intelligibility | STI < 0.6 | STI ≥ 0.75 | sound | with ducking + de-noise |
| **Q09** | Music master quality | dynamic range < 6 LU, distortion | mastered to platform | sound | LANDR-class |
| **Q10** | Spatial audio integrity (Atmos / Ambisonic) | bed/object channel errors | spec-compliant | sound | for U12, U16, U35 |

#### Family C — Narrative

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q11** | Hook (first N seconds) | retention model predicts < p50 | predicted ≥ p75 cohort | narrative | < 3s short, < 8s long |
| **Q12** | Retention curve quality | predicted curve below baseline | predicted curve at/above cohort p75 | narrative | trained on Performance Memory |
| **Q13** | Structural integrity | missing setup/payoff, broken arc | passes structure model + outline diff | narrative | per format template |
| **Q14** | Pacing & rhythm | dead air > spec, scene length outliers | per-format rhythm envelope | editor | scene-graph derived |
| **Q15** | CTA clarity | CTA absent / ambiguous when required | single, measurable CTA | narrative | for marketing / monetized |

#### Family D — Visual & Cinematic

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q16** | Composition & framing | rule-violation severity > spec | per shot grammar | director | shot list adherence |
| **Q17** | Continuity (character / wardrobe / props / lighting) | continuity break detected | continuity graph clean | director | cross-shot embedding diff |
| **Q18** | Style consistency | style embedding drift > ε | drift ≤ ε across cuts | director | per LoRA / style memory |
| **Q19** | Render artifacts (faces, hands, text) | visible artifact at 1× | clean at 2× zoom | visual | per-frame critic |
| **Q20** | Cinematic language (DOF, lens, lighting) | violates blueprint intent | matches DP intent | DP | for cinematic / episodic |

#### Family E — Brand

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q21** | Brand identity adherence | logo/color/typography out of spec | exact spec | brand | per brand kit |
| **Q22** | Voice & tone | voice classifier divergence > τ | within voice envelope | brand | per brand voice model |
| **Q23** | Brand safety (adjacency) | unsafe adjacency for brand | adjacency cleared | safety | per brand safety profile |
| **Q24** | Disclosure / transparency | missing required disclosure | FTC/ASA/CMA-compliant | compliance | sponsored / AI-disclosure |

#### Family F — Factual & Editorial

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q25** | Source citation | unsourced claim above threshold | every claim → source id | factual | required for news, edu, science |
| **Q26** | Claim graph integrity | contradiction or unverifiable claim | graph closed, sources cross-checked | factual | for U13–U16, U43, U48 |
| **Q27** | Recency / freshness | source older than spec window | within freshness window | factual | per topic class |
| **Q28** | Numerical / statistical accuracy | math/stat error | round-trip verified | factual | for finance, health, science |
| **Q29** | Quotation & attribution | misquote / mis-attribution | exact + linked | factual | per evidence pack |

#### Family G — Policy & Safety

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q30** | Policy-pack compliance | any block-class violation | clean across active packs | policy | pre/mid/post-gen guards |
| **Q31** | Likeness / voice consent | missing or expired consent | verifiable + in-window | rights | per talent registry |
| **Q32** | CSAM / minor protection | any positive signal | zero-tolerance, fail-closed | safety | redundant detectors |
| **Q33** | Self-harm / violence / hate | above policy threshold | within pack-defined limits | safety | per region |
| **Q34** | Election / civic integrity | violation in election pack | jurisdiction-clean | safety | per region rule pack |
| **Q35** | Deepfake / synthetic-media labeling | unlabeled when required | C2PA + visible label per region | provenance | EU AI Act, regional law |

#### Family H — Rights & IP

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q36** | Input rights chain | any input lacks rights | every input rights-cleared | rights | training, refs, music, talent |
| **Q37** | Output rights model | unclear ownership / license | explicit, machine-readable | rights | per use case |
| **Q38** | Music sync / mechanical | unlicensed sync | licensed or platform-cleared | rights | per region |
| **Q39** | Trademark / brand IP | unauthorized mark | cleared or absent | rights | per brand safety profile |
| **Q40** | Likeness re-use scope | out-of-scope use | within consented scope + window | rights | per talent contract |

#### Family I — Provenance

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q41** | C2PA signing | unsigned at publish | signed for every published asset | provenance | every surface |
| **Q42** | Evidence pack completeness | missing required artifact | sources + models + prompts + edits + approvals captured | provenance | retained per rights window |
| **Q43** | Watermarking (visible + invisible) | missing where required | dual-channel applied | provenance | regulated, election, sovereign |
| **Q44** | Reproducibility | non-deterministic regen of master | byte-stable up to model version | provenance | seed + blueprint locked |

#### Family J — Accessibility

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q45** | Captions (CC) | missing or > WER 8% | WER ≤ 4%, timing ±100ms | a11y | every spoken-language output |
| **Q46** | Audio description (AD) | missing where required | AD track produced | a11y | for long-form, edu, civic |
| **Q47** | Alt-text & metadata | missing on visual deliverables | semantic + visual alt | a11y | per locale |
| **Q48** | WCAG 2.2 AA (UI + player) | any AA failure | AA across surfaces; AAA where feasible | a11y | every surface (§4) |
| **Q49** | Reduced-motion / photosensitivity | flash > 3 Hz / vestibular triggers | safe profile | a11y | PEAT-equivalent check |

#### Family K — Cultural & Linguistic

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q50** | Translation fidelity | back-translation BLEU < spec | within spec; idiom-aware | factual + a11y | per locale |
| **Q51** | Lip-sync (dub) | sync error > 80 ms | ≤ 40 ms | sound | per dubbed locale |
| **Q52** | Cultural appropriateness | flagged term / iconography | locale-cleared | cultural | per region rule pack |
| **Q53** | Locale UX correctness | RTL / CJK / bidi error | correct rendering, numerals, dates | a11y | per surface |

#### Family L — Performance (Distribution)

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q54** | Predicted CTR (thumbnail / cover) | predicted < cohort p50 | ≥ cohort p75 | analyst | from Performance Memory |
| **Q55** | Predicted retention | < cohort p50 | ≥ cohort p75 | analyst | per platform model |
| **Q56** | Predicted RPM / revenue / EPC | < floor | ≥ target | analyst | per monetization (§05) |
| **Q57** | Time-to-publish | > envelope p95 | within envelope p50 | ops | per use case `cost_envelope` |
| **Q58** | Cost-per-finished-minute | > envelope p95 | within envelope p50 | ops | per use case |

#### Family M — Sustainability

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q59** | Energy / carbon per render | > envelope p95 | within envelope p50 | ops | kWh + gCO₂e per asset |
| **Q60** | Hardware utilization efficiency | < floor | ≥ target | ops | GPU utilization, idle waste |

#### Family N — Live & Real-Time

| # | Dimension | Block (fail) | Target (ship) | Critic | Notes |
|---|---|---|---|---|---|
| **Q61** | Glass-to-glass latency | > spec for live class | within sub-second budget | live ops | for U14–U16, U37 |
| **Q62** | Stream stability (jitter, packet loss) | beyond SLO | within SLO | live ops | per redundancy tier |
| **Q63** | Hot-failover correctness | failover > spec, state loss | < spec, no state loss | live ops | per T4 use case |
| **Q64** | Live moderation latency | > spec | within spec | safety | for live policy enforcement |

### 6.3 Forward-Looking Quality Dimensions (V3+ — provisioned, not yet shipped)

Schema, critic loop, and evidence pack already accommodate these.

- **Q65 Spatial / volumetric integrity** — gaussian splat fidelity, head-locked vs world-locked correctness, IPD-safe.
- **Q66 XR comfort** — vection, simulator-sickness risk, motion-to-photon latency budgets.
- **Q67 Interactive narrative coherence** — branch-graph soundness, dead-end detection, replay value.
- **Q68 Per-viewer continuity** — character/world/state consistency across personalized renders (U28, U50).
- **Q69 Synthetic talent franchise continuity** — persistent persona, voice, look, behavior across formats (U55).
- **Q70 Holographic performance fidelity** — capture-to-light-field round-trip quality (U36).
- **Q71 Generative live coherence** — in-flight regen quality during audience-influenced live shows (U53).
- **Q72 Cross-reality blueprint equivalence** — flat / spatial / holographic / interactive renders match intent (U54, U60).
- **Q73 Sovereign evidence completeness** — courier-grade provenance for air-gapped delivery (U45).
- **Q74 Public-verifier interoperability** — third-party C2PA + claim-graph verification (S28).
- **Q75 Model-card freshness & disclosure** — per-asset model lineage and capability disclosure to regulators.

### 6.4 Coverage Matrix (No Gaps)

Any future quality concern must be expressible across these axes; if not, the **schema** is extended first.

| Axis | Coverage |
| --- | --- |
| **Family** | technical (video/audio), narrative, visual/cinematic, brand, factual, policy, safety, rights, provenance, accessibility, cultural/linguistic, performance, sustainability, live/real-time, spatial/XR |
| **Measure type** | objective metric → model-judge → human panel → hybrid |
| **Scope** | pre-publish gate → publish gate → post-publish monitor → recall trigger |
| **Per-context overrides** | per surface, per policy pack, per locale, per SLA tier, per region |
| **Remediation** | auto-fix → targeted regen → human review → reject |
| **Evidence** | logs, frames, spectrograms, claim graph, C2PA, model card, trace id |
| **Override governance** | role-gated, reason-required, time-boxed, immutable audit |

### 6.5 Quality Gate Pipeline (When Each Dimension Runs)

Every asset traverses a fixed pipeline. Dimensions attach to **stages**, not to ad-hoc code paths.

```
Intent → Blueprint
        └─ Stage 0: blueprint critics (Q11–Q15, Q21–Q24, Q30, Q36–Q40)
Generation (Generation Fabric)
        └─ Stage 1: in-flight critics (Q03, Q19, Q22, Q30 fast guards)
Assembly (edit, color, sound, finishing)
        └─ Stage 2: technical critics (Q01–Q10, Q16–Q20)
Multi-Critic Review (§07)
        └─ Stage 3: narrative + brand + factual + policy + rights + a11y + cultural
                    (Q11–Q15, Q21–Q29, Q30–Q40, Q45–Q53)
Pre-Publish Gate
        └─ Stage 4: provenance + performance + sustainability
                    (Q41–Q44, Q54–Q60); block-class waivers require signed override
Publish (Distribution)
        └─ Stage 5: live & post-publish monitors
                    (Q61–Q64 for live; Q54–Q60 actuals vs predicted; Q35 regional disclosures)
Performance Memory (closed loop)
        └─ Stage 6: actual-vs-predicted feedback retrains critics + Showrunner models
```

Stages can be **upgraded** (more critics, tighter thresholds) without changing the pipeline shape.

### 6.6 Override & Waiver Discipline

Quality gates are non-negotiable by default. Waivers exist but are **rare, signed, time-boxed, and audited.**

- **Block-class violations** can only be waived by a role explicitly listed in the dimension's `override.allowed_by` (e.g., compliance officer, head of standards, customer-side authorized signer).
- Every waiver requires: reason, ticket id, expiry timestamp, and a counter-signed approval; written to an immutable audit log keyed by `asset_id` + `dimension_id`.
- Waivers **never** apply to: Q32 (CSAM/minor protection), Q34 (election integrity), Q41 (C2PA signing), Q45 minimum (captions for accessibility-required jurisdictions), Q31 (likeness consent).
- Repeated waivers on the same dimension trigger a quality review and threshold re-calibration.
- Customers can configure **stricter** thresholds than platform defaults; they cannot configure looser ones below the block line.

### 6.7 Quality Lifecycle & Upgrade Paths

Quality dimensions evolve without breaking history.

```
status: provisioned ─► preview ─► beta ─► ga ─► (deprecated, frozen behavior)

threshold tightening: warn → block (after cohort proves achievability)
metric upgrade:       objective → hybrid (add model-judge or human panel)
scope widening:       use_case → family → all
override narrowing:   broader role set → narrower role set
```

Upgrade rules:

1. **Additive first.** New dimensions and new fields ship as `warn` before becoming `block`.
2. **Cohort-proven.** Threshold tightening is gated on Performance Memory showing the new bar is achievable at cost.
3. **Backward-renderable.** Older blueprints remain renderable against their original dimension version for the rights window.
4. **Per-tier ratchet.** T4 / sovereign / regulated tiers ratchet first; consumer tiers follow when stable.

### 6.8 Cross-Dimension Invariants

Every dimension — current or future — must satisfy these without exception.

- **Machine-checkable.** No dimension relies on a single human signal at the gate; human panels are an input, not the only path.
- **Reproducible.** Re-running a critic on the same asset + evidence pack yields the same verdict (within stated confidence).
- **Per-surface parity.** A dimension's block bar is identical across surfaces; only target/aspirational may differ.
- **Per-policy-pack monotonicity.** Stricter policy packs only **tighten** thresholds; never loosen.
- **Telemetry tagging.** Every critic verdict carries `dimension_id`, `version`, `asset_id`, `blueprint_hash`, `model_versions`, `critic_id`, `verdict`, `confidence`, `evidence_uri`.
- **Time-bounded.** Every gate stage has a latency SLO; gates that exceed budget escalate, never silently pass.
- **Failure transparency.** When an asset fails, the failure report names every blocking dimension with evidence and remediation steps.
- **No silent regressions.** Deprecating or relaxing a dimension requires an ADR + standards review.

### 6.9 Quality Governance

- **Source of truth:** `quality/dimensions/*.yaml` in the repo; CI validates against the schema and cross-references use cases (§5), surfaces (§4), policy packs, monetization (§05), and SLOs (§07).
- **Standards board:** cross-functional (engineering, product, legal, safety, accessibility, customer trust) approves new dimensions, threshold changes, and waivers.
- **Change control:** every dimension change requires an ADR + standards review + customer-impact note + migration plan.
- **Versioning:** semver per dimension; `status` transitions `provisioned → preview → beta → ga`; deprecated dimensions remain enforceable on legacy blueprints.
- **Per-dimension dashboards:** pass/warn/block rates, override frequency, mean time to remediate, predicted-vs-actual delta (for performance dimensions).
- **External audit:** Q30–Q35 (policy/safety), Q36–Q40 (rights), Q41–Q44 (provenance), Q45–Q49 (accessibility) are audit-ready (SOC 2, ISO 27001, DPF, EU AI Act, WCAG).
- **Customer-visible:** every customer can see exactly which dimensions blocked or warned on their asset, with evidence and remediation.
- **Localization:** dimension ids and family names never localize; only display strings, descriptions, and remediation guidance do.

## 7. Differentiation

Generative model capability is commoditizing. The defensible position is **not the model** — it is the system around the model. Each moat below is a **measurable, compounding asset**, not a marketing claim. New moats are added by **filling the schema**, not by writing a manifesto.

### 7.1 Moat Schema (Contract for Every Defensibility Asset)

```yaml
moat:
  id: orchestration_brain              # stable slug, never renamed
  family: [orchestration|data_flywheel|distribution|trust|virtual_studio|infrastructure|network|ecosystem|regulatory|cultural]
  thesis: "string"                     # one-sentence why-this-defends
  type: [system|data|relationship|brand|process|regulatory|network_effect]
  compounding: [linear|sublinear|superlinear|self_reinforcing]
  half_life_years: int                 # how long advantage persists without investment
  measurable_by: [metric_ids…]         # joined to Performance Memory + Success Metrics (§8)
  evidence: [logs|benchmarks|customer_attestations|audits|patents|standards_seats]
  threats:
    - { id, source: [foundation_model|hyperscaler|open_source|incumbent|regulator|new_entrant], severity, mitigation }
  dependencies: [moat_ids|subsystem_ids|surface_ids|use_case_ids]
  primary_personas: [persona_ids…]     # who values it most (§3)
  primary_surfaces: [surface_ids…]     # where it manifests (§4)
  primary_use_cases: [use_case_ids…]   # where it shows up (§5)
  upgrade_path: [moat_ids…]            # what this graduates into
  status: ga|beta|preview|provisioned
  version: semver
  review_cadence: quarterly|biannual|annual
```

> **Invariant:** every moat is **measurable, attributable, and falsifiable** — if Performance Memory cannot show the moat compounding, it is downgraded or retired. No moat is allowed to live on narrative alone.

### 7.2 Active Moat Catalog

Ten **families** of defensibility; multiple moats per family. Each one is observable in §8 metrics and reviewed on the cadence below.

#### Family A — Orchestration & Intent

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D01** | **Orchestration Brain** | Intent → blueprint → multi-agent dispatch is the irreducible system around any model | self_reinforcing | blueprint reuse rate, regen rate, time-to-publish |
| **D02** | **Showrunner & Department Agents** | Department-level specialization (writer, DP, editor, colorist, sound, marketer, rights, compliance) outperforms monolithic models | superlinear | per-agent quality lift vs. baseline |
| **D03** | **Provider-Agnostic Model Router** | Capability-based routing across frontier + self-hosted insulates us from any single model vendor | linear | per-capability cost / quality delta over time |
| **D04** | **Blueprint as First-Class Artifact** | Reproducible, signed, versioned blueprints make every output renderable, comparable, and improvable | self_reinforcing | blueprint count, reproducibility rate (Q44) |

#### Family B — Data & Learning Flywheel

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D05** | **Performance Memory** | Real published-asset performance signal (retention, CTR, RPM, conversion) beats any pre-training corpus for taste | superlinear | actual-vs-predicted delta tightening over time (Q54–Q56) |
| **D06** | **Critic Loop & Quality Memory** | Critic verdicts (§6) form a labeled dataset that improves both critics and generators | self_reinforcing | critic accuracy curve, false-block rate decay |
| **D07** | **Style & Voice Memory** | Per-customer LoRAs, voice models, brand graphs that no competitor can replicate | superlinear | style consistency Q18, voice alignment Q22 |
| **D08** | **Rights-Cleared Reference Corpus** | Licensed, consented, provenance-tagged training and reference data is the only viable substrate at scale | linear | % of inputs with full rights chain (Q36) |
| **D09** | **Failure Memory** | Every block / regen / takedown is captured, indexed, and used to harden future generations | self_reinforcing | repeat-failure rate decay |

#### Family C — Distribution & Monetization Integration

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D10** | **Publish + Earn (not just generate)** | Direct integration with distribution platforms + monetization pathways closes the loop competitors cannot close from outside | superlinear | RPM, fill rate, EPC, LTV (§8) |
| **D11** | **Sponsor / Brand / Affiliate Marketplace** | Two-sided marketplace where supply (creators, channels) meets demand (brands, sponsors, advertisers) | network_effect | match rate, time-to-fill, repeat advertiser rate |
| **D12** | **Catalog-to-Media Engine** | Product feed → shoppable media at catalog scale (U03, U38) is a wedge into commerce | superlinear | assets-per-SKU, attributed revenue |
| **D13** | **Multi-Pathway Monetization** | Same asset can earn via ad + sponsor + affiliate + license + commerce simultaneously, governed by blueprint | self_reinforcing | revenue-per-asset across pathways |

#### Family D — Trust, Provenance & Compliance

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D14** | **Provenance Stack (C2PA + Evidence Pack)** | Enterprises, regulators, and platforms will mandate verifiable provenance — we ship it as default | linear | Q41–Q44 coverage; external verifier (S28) compatibility |
| **D15** | **Rights & Consent Registry** | Talent likeness, voice, music, IP — registered, scoped, time-bounded, revocable | linear | Q31, Q36–Q40 coverage; rights-cleared % |
| **D16** | **Policy Pack System** | Per-jurisdiction, per-vertical policy packs (news, kids, finance, health, election, gov, defense, sports) are operational, not advisory | linear | policy-block precision/recall; pack version per region |
| **D17** | **Audit-Ready Posture** | SOC 2 Type II + ISO 27001 + DPF + EU AI Act + WCAG 2.2 AA + DSA — audit-ready by construction | linear | audit pass rate, gap-closure time |
| **D18** | **Sovereign / Air-Gapped Path** | The only credible AI media stack that runs in classified, air-gapped, and gov-cloud environments without losing the rest of the platform's value | linear | sovereign deployments count, evidence pack courier integrity |

#### Family E — Virtual Studio (Production Capability)

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D19** | **Studio-Grade Finishing** | OCIO/ACES color, LUFS-compliant audio, Dolby Atmos, DCP delivery — production-house parity, not "AI tier" | linear | technical Q01–Q10 pass rate, blind preference vs. human |
| **D20** | **Cinematic Pipeline (UE5 + LoRAs + Style Memory)** | Real cinematic stack (in-engine, MetaHuman, Nanite, Lumen) wired into the orchestration brain | superlinear | feature/episodic delivery (U30–U33) quality |
| **D21** | **Live Operations Capability** | 24/7 live channel operations (U14–U16) with sub-second pipelines and hot-failover (Q61–Q64) | linear | uptime, glass-to-glass latency, failover correctness |
| **D22** | **Cross-Format Continuity** | Same blueprint renders to short, long, audio, spatial, holographic with character/style/voice continuity | superlinear | continuity Q17, cross-format consistency |

#### Family F — Infrastructure & Operations

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D23** | **Multi-Cloud + On-Prem GPU Fabric** | Modal/RunPod/CoreWeave + on-prem H100/H200 + hyperscaler with Karpenter-driven elasticity | linear | $/render trend, capacity headroom, region parity |
| **D24** | **Cost & Energy Discipline** | Per-asset cost and gCO₂e tracked as first-class quality dimensions (Q57–Q60) | linear | cost/finished-minute trend, kWh/asset trend |
| **D25** | **Reliability & SLO Discipline** | T1–T4 SLA tiers per surface and use case, error budgets, on-call ownership | linear | SLO attainment, MTTR, blast-radius bounded |
| **D26** | **Observability & Reproducibility** | Every render carries trace id, blueprint hash, model versions, evidence pack — bug-for-bug reproducible | self_reinforcing | reproducibility rate, mean-time-to-diagnose |

#### Family G — Network & Ecosystem

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D27** | **Marketplace (Styles, Voices, Characters, Presets, Packs)** | Two-sided marketplace with rights-cleared assets becomes more valuable as catalog grows | network_effect | catalog size, GMV, repeat-buyer rate, creator earnings |
| **D28** | **Platform / Distributor Embeds (White-Label)** | Embedding inside CMS/DAM/agency tools (S11, S19) makes us the substrate, not a destination | network_effect | embedded seats, partner revenue share |
| **D29** | **Agentic API (MCP) for Machine Buyers** | First-class M2M generation channel (P24, U41) captures the agent-economy demand | superlinear | agent-buyer revenue, signed-agent count |
| **D30** | **Open Standards Posture** | First-class C2PA, OpenTelemetry, OPA/Rego, Buf/Connect, MCP — interoperability as a moat, not lock-in as a moat | linear | standards conformance audits, public verifier compatibility |

#### Family H — Brand, Talent & Culture

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D31** | **Reference Customers (Lighthouse Wins)** | Studios, networks, brands, governments using us in production is the most credible signal in the market | superlinear | named lighthouse roster, retention, expansion |
| **D32** | **Creator & Operator Network** | Creators, agencies, channel operators with workflows built on us are switching-cost moats | network_effect | active creators, workflows-in-production, churn |
| **D33** | **Talent Bench (Internal + Ecosystem)** | Senior production, AI research, security, policy, DSP, color, sound, rights talent that is hard to assemble | linear | talent density, retention, external impact |
| **D34** | **Brand: "Production-Grade by Default"** | The only AI media platform whose default is broadcast-grade, audited, and rights-cleared | linear | win-rate vs. AI-native competitors and incumbent toolchains |

#### Family I — Regulatory & Standards

| # | Moat | Thesis | Compounding | Evidence |
|---|---|---|---|---|
| **D35** | **Regulatory Engagement** | Active seat at C2PA, MPA, IAB, W3C, EU AI Office, national regulators | linear | standards influence, early-warning lead time |
| **D36** | **Compliance Surface as Product** | Trust & Safety Console (S14) + Public Verifier (S28) productize compliance for customers | linear | compliance-feature attach rate, customer audit pass rate |
| **D37** | **Per-Region Sovereignty** | EU/US/UK/JP/IN/GCC/CN/gov-cloud rule packs operational, not promised | linear | regions live, residency adherence |

### 7.3 Forward-Looking Moats (V3+ — provisioned, not yet shipped)

Schema, dependencies, and Performance Memory hooks already accommodate these.

- **D38 Personalization-of-One Engine** — per-viewer renders at scale (U28, U50, U59); switching cost rises with viewer history.
- **D39 Synthetic Talent Franchise IP** — owned/licensed persistent virtual characters across formats (U55) become exclusive content rights.
- **D40 Live-Generative Stack** — sub-second audience-influenced live broadcast (U53); reliability + safety + monetization integration is the moat.
- **D41 Cross-Reality Authoring** — single blueprint → flat + spatial + holographic + interactive (U54, U60); fewer competitors per added modality.
- **D42 Brand-as-Network Operating System** — full multi-show 24/7 programmed networks for brands (U52); deep workflow + rights + monetization lock-in.
- **D43 Public Verifier Network** — independent C2PA + claim-graph verification (S28) becomes default infrastructure for journalism, regulators, fact-checkers.
- **D44 Sovereign Multilingual Public Media** — country-scale public-service media with per-region policy packs and residency (U56).
- **D45 Education-of-One with Outcome Loop** — measurable learning outcomes from per-learner adaptive media (U59); regulator + procurement preferred path.
- **D46 Federated / Edge Generation** — on-device + edge generation for latency, residency, privacy; no central inference dependency.
- **D47 Patent & Standards Portfolio** — purposeful patent + open-spec contributions in orchestration, provenance, agentic content commerce.
- **D48 Capital Discipline & Unit Economics** — durable gross margin per use case; not a vibe, a measurable moat against well-funded entrants.

### 7.4 Threat Model (What Erodes Each Moat)

Defensibility is meaningful only if threats are named and tracked. Each moat carries an explicit threat list (`threats[]` in the schema). Top systemic threats and mitigations:

| # | Threat | Source | Erodes | Mitigation |
|---|---|---|---|---|
| **T01** | Frontier model parity / commoditization | Foundation model labs | D03 only if we depend on one vendor | Provider-agnostic router (D03), capability registry, self-hosted fallbacks |
| **T02** | Hyperscaler vertical bundling | AWS / Azure / GCP | D10, D23 | Multi-cloud + on-prem fabric (D23), open standards (D30), partner where it adds, compete where it doesn't |
| **T03** | Open-source feature catch-up | OSS ecosystem | D02, D19 | Adopt + contribute to OSS; moat is the **system**, not any one component |
| **T04** | Incumbent toolchain integration (Adobe, Avid, DaVinci, Pro Tools) | Incumbents | D02, D11, D28 | Plugins/embeds (S11, D28), cross-format + monetization integration they cannot match |
| **T05** | Platform policy shifts (YouTube, Meta, TikTok, broadcasters) | Distribution platforms | D10, D14 | Multi-pathway monetization (D13), provenance (D14), platform-pluggable architecture |
| **T06** | Regulatory tightening (EU AI Act, DSA, election rules, COPPA) | Regulators | D14–D18, D35 | Compliance-as-product (D36), regulatory engagement (D35), per-region rule packs (D37) |
| **T07** | Rights & talent backlash (likeness, music, training data) | Rights holders, unions | D08, D15 | Consent-first registry (D15), licensed corpus (D08), union-aware workflows (P06, P11) |
| **T08** | Trust erosion (deepfake scandals, synthetic-media abuse) | Bad actors | D14, D34 | Provenance default (D14), zero-tolerance safety (Q32–Q35), public verifier (D43) |
| **T09** | Talent poaching | Competitors | D33 | Mission, equity, compounding-impact culture |
| **T10** | Capital cycle / GPU supply shocks | Markets, supply chain | D23, D24, D48 | Multi-source GPU fabric (D23), cost/energy discipline (D24), unit economics (D48) |
| **T11** | Agentic-content fraud (synthetic-buyer manipulation, ad fraud) | Bad actors via S10 | D11, D29 | Signed-agent identity (S10), claim graph (Q26), pre/mid/post-gen guards |
| **T12** | Foundation-model-vendor enters the surface layer | Foundation labs going downstream | D02, D10, D19 | Faster compounding via D05–D09, distribution + monetization integration they lack |

### 7.5 Coverage Matrix (No Gaps)

Every plausible question of "why won't this be commoditized?" must map to a moat in §7.2 or a forward-looking moat in §7.3. If not, the **schema** is extended first, never bespoke positioning.

| Axis | Coverage |
| --- | --- |
| **Family** | orchestration, data flywheel, distribution + monetization, trust, virtual studio, infrastructure, network, brand/culture, regulatory, ecosystem |
| **Type** | system, data, relationship, brand, process, regulatory, network effect |
| **Compounding** | linear → sublinear → superlinear → self-reinforcing |
| **Threat coverage** | per-moat `threats[]`; systemic threats T01–T12 |
| **Measurability** | every moat has metric_ids in §8 / Performance Memory |
| **Stakeholder** | persona / surface / use case / regulator / partner / capital |

### 7.6 Moat Lifecycle & Upgrade Paths

Moats are **graduable**: today's system moat becomes tomorrow's data moat becomes a network moat.

```
D01 Orchestration Brain ─► D04 Blueprint as artifact ─► D05 Performance Memory ─► D06 Critic Memory ─► D38 Personalization-of-One

D03 Provider-agnostic router ─► D23 Multi-cloud GPU fabric ─► D46 Federated / edge generation

D10 Publish + earn ─► D11 Sponsor marketplace ─► D27 Asset marketplace ─► D42 Brand-as-network OS

D14 Provenance ─► D15 Rights registry ─► D16 Policy packs ─► D17 Audit posture ─► D43 Public verifier network

D18 Sovereign path ─► D37 Per-region sovereignty ─► D44 Sovereign public media

D19 Studio finishing ─► D20 Cinematic pipeline ─► D22 Cross-format continuity ─► D41 Cross-reality authoring

D29 Agentic API ─► D30 Open standards ─► D11 Marketplace ─► D40 Live-generative stack

D32 Creator network ─► D31 Lighthouse customers ─► D34 Brand ─► D45 Education-of-one outcome loop
```

Upgrade rules:

1. **Additive only.** Adding a moat never weakens an existing one.
2. **Measurable before promoted.** A `provisioned` moat is promoted to `ga` only when Performance Memory shows compounding.
3. **Retire honestly.** A moat that fails to compound for two review cycles is downgraded or deprecated; no zombie moats.
4. **Cross-referenced.** Every moat must list dependencies (other moats, subsystems, surfaces, use cases) so kill-chain analysis is explicit.

### 7.7 Cross-Moat Invariants

Every moat — current or future — must satisfy these without exception.

- **Measurable.** Every moat has `metric_ids` in §8 / Performance Memory; an unmeasured moat is a story, not a moat.
- **Falsifiable.** Every moat carries a `threats[]` list and explicit erosion conditions.
- **Compounding stated.** `compounding` is declared (linear → self-reinforcing) and revisited each review cycle.
- **Dependencies explicit.** Kill-chain is visible: which subsystems, surfaces, use cases must be alive for the moat to function.
- **Reviewed.** Each moat has a `review_cadence`; results posted to a versioned `moats/reviews/` log.
- **No model-as-moat.** No moat may be defined as "we have the best model"; capability is rented, the system is owned.
- **No vibes.** No moat may be defined as brand or vision alone — it must show up in numbers.

### 7.8 Differentiation Governance

- **Source of truth:** `moats/*.yaml` in the repo; CI validates against the schema and cross-references metrics (§8), use cases (§5), surfaces (§4), personas (§3), and quality dimensions (§6).
- **Strategy board:** quarterly review of every moat — compounding evidence, threat updates, dependency changes, downgrade/promote decisions.
- **Change control:** new moat or schema field requires a strategy memo + metric definition + threat model + competitive scan.
- **Versioning:** semver per moat; `status` transitions `provisioned → preview → beta → ga → deprecated`.
- **Telemetry:** per-moat dashboards (compounding metric trend, threat indicator trend, dependency health).
- **Public-facing positioning:** marketing claims must trace to a `ga` moat with current evidence; no claim survives without a moat id behind it.
- **Localization:** moat ids and family names never localize; thesis statements and external messaging do.

## 8. Success Metrics

Metrics are the **substrate** under §3 personas, §4 surfaces, §5 use cases, §6 quality dimensions, and §7 moats. Every claim, blueprint, gate, and moat must reduce to **a metric id with an owner, a target, and a guardrail**. New metrics are added by **filling the schema**, not by inventing dashboards.

### 8.1 Metric Schema (Contract for Every Metric)

```yaml
metric:
  id: M07_time_to_publish               # stable slug, never renamed
  family: [creative|operational|commercial|trust|safety|accessibility|sustainability|live|sovereign|network|learning|ecosystem|capital]
  type: [outcome|input|leading|lagging|guardrail|counter|ratio|distribution|sla]
  scope: [global|surface|use_case|persona|tenant|region|cohort|asset|run]
  unit: "string"                        # canonical unit (s, %, USD, gCO2e, LUFS, p95_ms…)
  definition: "math/SQL/OTel query"     # single source of truth
  source_systems: [otel|clickhouse|postgres|partner_api|critic_loop|finance|provenance]
  owner_role: persona_id                # accountable owner, not a team name
  consumers: [surface_ids|persona_ids]  # who reads this
  cadence: [realtime|minute|hour|day|week|month|quarter]
  target: { value, direction: [up|down|band], horizon, confidence }
  guardrail: { value, direction, breach_action }
  budget: { weekly|monthly|quarterly }  # for spend / error / carbon budgets
  slo: { tier: [T1|T2|T3|T4], objective, error_budget }   # for sla type
  segments: [region, language, surface, use_case, model, tier, cohort]
  decomposition: [metric_ids…]          # how this rolls up from primitives
  cross_refs:
    personas: [P##…]
    surfaces: [S##…]
    use_cases: [U##…]
    quality: [Q##…]
    moats: [D##…]
    subsystems: [SS##…]
  evidence: [trace_id|blueprint_hash|critic_run|audit_artifact]
  privacy_class: [public|tenant|pii|regulated]
  sample_floor: int                     # minimum n before publishing
  status: ga|beta|preview|provisioned|deprecated
  version: semver
  review_cadence: weekly|monthly|quarterly|annual
```

> **Invariants:** every metric is **owned, defined once, computed from primary evidence, and segmented**. No metric without an owner. No metric without a target *and* a guardrail. No claim in §3/§4/§5/§6/§7 without a metric id behind it.

### 8.2 Metric Primitives (No Aggregate Without a Primitive)

Every dashboard number rolls up from these primary sources. No bespoke pipelines.

| # | Primitive | Source |
|---|---|---|
| **PR01** | Run / blueprint events (`run.created`, `run.completed`, `run.failed`, model + cost + latency) | OTel → ClickHouse |
| **PR02** | Critic verdicts (per Q##, score, pass/fail, waiver id) | Critic Loop → ClickHouse |
| **PR03** | Publish events (per surface, region, format, asset id) | Distribution Bus → ClickHouse |
| **PR04** | Engagement events (impressions, retention curves, CTR, completion) | Partner APIs + first-party | 
| **PR05** | Monetization events (impressions paid, sponsor reads, affiliate clicks, sub conversions, refunds) | Finance + partner APIs |
| **PR06** | Provenance + rights events (C2PA sign, rights check, consent token, takedown) | Provenance + Rights subsystems |
| **PR07** | Policy / safety events (block, override, waiver, regulator report) | Trust & Safety + Policy Pack |
| **PR08** | Cost + energy events (GPU seconds, $/run, kWh, gCO₂e) | Infra meters → ClickHouse |
| **PR09** | Reliability events (SLO probes, error budget burn, failover) | OTel + Synthetic Probes |
| **PR10** | Identity / agent events (human user, signed agent, M2M call) | Auth + Agent Registry |
| **PR11** | Marketplace events (listing, sale, payout, dispute) | Marketplace subsystem |
| **PR12** | Learning events (assessment, completion, outcome) for education use cases | Learning subsystem |

### 8.3 Active Metric Catalog

Thirteen **families**. Stable IDs. Each metric carries owner / target / guardrail / cross-refs in `metrics/*.yaml`; the table is a registry, not the spec.

#### Family A — Creative (taste, performance, audience response)

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M01** | Blind preference vs. human-made benchmark | % wins | up | Q01–Q24, D05, D06 |
| **M02** | Retention curve quality (area under retention) | index | up | U01–U16, D05 |
| **M03** | Hook strength (first-3s drop-off inverse) | % | up | U01, U02, Q12 |
| **M04** | CTR on thumbnail/title/cover | % | up | U02, U05 |
| **M05** | Watch-through / completion rate | % | up | U01–U33 |
| **M06** | Replay / share rate | % | up | U02, U28, U41 |
| **M07** | Predicted-vs-actual performance delta | % | down | D05 (flywheel proof) |
| **M08** | Style consistency score (per brand/voice/character) | 0–1 | up | Q17, Q18, Q22, D07 |
| **M09** | Originality / non-derivative score | 0–1 | up | Q24, D08 |
| **M10** | Cultural appropriateness pass rate | % | up | Q47–Q52, D16 |

#### Family B — Operational (production efficiency)

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M11** | Time-to-publish (intent → live) | minutes p50 / p95 | down | U01–U48, D01, D02 |
| **M12** | Cost-per-finished-minute (by format) | USD | down | D24, U30–U33 |
| **M13** | Regen rate (per blueprint) | count | down | D01, D06 |
| **M14** | Human-edit rate (assets touched post-AI) | % | down | D02, D06 |
| **M15** | First-pass quality-gate pass rate | % | up | §6.5 pipeline |
| **M16** | Blueprint reuse rate | % | up | D04 |
| **M17** | Reproducibility rate (bug-for-bug re-render) | % | up | Q44, D26 |
| **M18** | Mean-time-to-diagnose render failure | minutes | down | D26 |
| **M19** | Throughput (assets/hour, channel-hours/day) | count | up | U14–U16, D21 |
| **M20** | Critic-loop latency (verdict turnaround) | seconds p95 | down | D06 |

#### Family C — Commercial (revenue, unit economics, growth)

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M21** | Revenue per asset (across pathways) | USD | up | D10, D13 |
| **M22** | RPM (revenue per mille) by surface/region | USD | up | D10, D11 |
| **M23** | Sponsorship fill rate | % | up | D11, D13 |
| **M24** | Affiliate EPC (earnings per click) | USD | up | D12, D13 |
| **M25** | Subscription LTV | USD | up | D31, D34 |
| **M26** | Channel CAC payback | months | down | D31, D32 |
| **M27** | Gross margin per use case | % | up | D48 |
| **M28** | Marketplace GMV / take rate | USD / % | up | D11, D27 |
| **M29** | Net revenue retention (NRR) | % | up (>120%) | D31, D32 |
| **M30** | Agentic-buyer revenue share | % of revenue | up | D29, U41 |
| **M31** | $/render trend (cohort) | USD | down | D03, D23, D24 |
| **M32** | Attributed commerce revenue (catalog → asset → sale) | USD | up | D12 |

#### Family D — Trust, Provenance, Rights

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M33** | C2PA signing coverage | % of published assets | up (=100%) | Q41, D14 |
| **M34** | Provenance verifier compatibility | % external verifiers passing | up | D14, D43 |
| **M35** | Rights-cleared input % | % | up (=100%) | Q36, D08, D15 |
| **M36** | Consent token freshness (likeness/voice) | days p95 | down | Q31, D15 |
| **M37** | Factual accuracy on news/factual outputs | % | up | Q26, Q33 |
| **M38** | Citation density / source linkage on factual | count | up | Q26, Q33 |
| **M39** | Takedown response time | hours p95 | down | Q34, Q40 |
| **M40** | Regulator inquiry response time | hours p95 | down | D17, D35 |

#### Family E — Safety, Policy, Compliance

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M41** | Policy violation rate (post-publish) | per 10k | down | Q32–Q35, D16 |
| **M42** | Pre-gen / mid-gen / post-gen block precision & recall | % | up | §6.5 pipeline |
| **M43** | False-block rate (creator friction) | % | down | D06 |
| **M44** | Never-waivable violation count (CSAM/election/likeness/C2PA/a11y-min) | count | down (=0) | §6.6 |
| **M45** | Override / waiver count by reason | count | tracked | §6.6 |
| **M46** | Audit pass rate (SOC 2 / ISO 27001 / DPF / EU AI Act / WCAG / DSA) | % | up (=100%) | D17 |
| **M47** | Mean-time-to-close audit finding | days | down | D17 |
| **M48** | Red-team finding decay (repeat-finding rate) | % | down | D06, D09 |

#### Family F — Accessibility & Localization

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M49** | WCAG 2.2 AA compliance per surface | % | up (=100%) | Q45, D17 |
| **M50** | Captions/subtitles coverage | % of assets | up (=100%) | Q45 |
| **M51** | Audio description coverage (where required) | % | up | Q45 |
| **M52** | Caption WER (per language) | % | down | Q45 |
| **M53** | Localization coverage (assets × supported locales) | % | up | Q47, D37 |
| **M54** | Translation/dub fidelity score | 0–1 | up | Q22, Q47 |
| **M55** | Per-region policy-pack coverage | regions live | up | D16, D37 |

#### Family G — Sustainability

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M56** | Energy per finished minute | kWh | down | Q57, D24 |
| **M57** | Carbon per finished minute | gCO₂e | down | Q58, D24 |
| **M58** | Renewable energy share (rendering) | % | up | Q58, D24 |
| **M59** | Cache / reuse hit rate (compute saved) | % | up | D24 |
| **M60** | Hardware utilization (GPU effective) | % | up | D23, D24 |

#### Family H — Live, Reliability, SLOs

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M61** | SLO attainment by tier (T1–T4) | % | up | Q63, D25 |
| **M62** | Error budget burn rate | % of monthly | down | D25 |
| **M63** | MTTR (incidents) | minutes | down | D25, D26 |
| **M64** | Glass-to-glass latency (live) | seconds p95 | down | Q61, D21 |
| **M65** | Hot-failover correctness (live) | % | up | Q64, D21 |
| **M66** | Live channel uptime | % | up (≥99.99% T1) | Q61–Q64, D21 |
| **M67** | Synthetic probe pass rate (every surface, every region) | % | up | D26 |

#### Family I — Sovereign / Regulated Environments

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M68** | Sovereign deployments live | count | up | D18, D37 |
| **M69** | Residency adherence (data, model, evidence) | % | up (=100%) | D18, D37 |
| **M70** | Air-gapped evidence-pack courier integrity | % | up (=100%) | D18 |
| **M71** | Per-region rule-pack version freshness | days behind | down | D16, D37 |

#### Family J — Network, Marketplace, Ecosystem

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M72** | Active creators / operators (DAU, WAU, MAU) | count | up | D32 |
| **M73** | Embedded seats (white-label) | count | up | D28 |
| **M74** | Signed-agent (M2M) count | count | up | D29 |
| **M75** | Marketplace catalog size (rights-cleared assets) | count | up | D27 |
| **M76** | Marketplace match rate / time-to-fill | % / hours | up / down | D11, D27 |
| **M77** | Repeat-buyer rate (advertisers, agents, creators) | % | up | D11, D27, D31 |
| **M78** | Standards conformance (C2PA / OTel / OPA / MCP) | % audits passed | up | D30 |

#### Family K — Learning, Education, Outcome

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M79** | Per-learner mastery gain | % | up | U59, D45 |
| **M80** | Time-to-mastery vs. baseline | % | down | U59 |
| **M81** | Learning outcome retention (D+30) | % | up | U59 |
| **M82** | Accreditation / framework alignment coverage | % standards met | up | D45 |

#### Family L — Capital, Talent, Brand

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M83** | Burn multiple | ratio | down | D48 |
| **M84** | Rule-of-X (growth + FCF margin) | index | up | D48 |
| **M85** | Talent retention (mission-critical roles) | % annual | up | D33 |
| **M86** | Lighthouse roster (named reference customers) | count | up | D31 |
| **M87** | Win-rate vs. AI-native + incumbent toolchains | % | up | D34 |

#### Family M — Critic & Flywheel Self-Improvement

| # | Metric | Unit | Direction | Cross-refs |
|---|---|---|---|---|
| **M88** | Critic accuracy curve (vs. human spot-checks) | % | up | D06 |
| **M89** | False-positive / false-negative balance per critic | % | band | D06 |
| **M90** | Style-memory drift (per brand/voice) | 0–1 | down | D07 |
| **M91** | Repeat-failure rate (same root cause within 30 days) | % | down | D09 |
| **M92** | Performance Memory data freshness | hours | down | D05 |

### 8.4 Forward-Looking Metrics (V3+ — provisioned, not yet shipped)

Schema slots and dashboards are reserved.

- **M93 Personalization-of-One Lift** — per-viewer render quality vs. broadcast baseline (D38).
- **M94 Synthetic-Talent Franchise Yield** — revenue / engagement attributable to owned virtual characters (D39).
- **M95 Live-Generative Safety Index** — composite of moderation latency, false-block, drift, audience-influenced incident rate (D40).
- **M96 Cross-Reality Render Equivalence** — quality parity across flat/spatial/holographic from one blueprint (D41).
- **M97 Brand-Network Operating Index** — multi-show 24/7 brand network performance composite (D42).
- **M98 Public Verifier Adoption** — third-party verifier installs and verification volume (D43).
- **M99 Sovereign Public-Media Reach** — citizens served by sovereign deployments per region (D44).
- **M100 Learning Outcome Causal Lift** — RCT-grade outcome lift attributable to platform (D45).
- **M101 Edge-Generation Share** — % of inference run at edge / on device (D46).
- **M102 Standards/Patent Influence Index** — chair seats, accepted proposals, citation count (D47).
- **M103 Regulator Trust Index** — composite from regulator interactions, response times, audit posture (D17, D35).
- **M104 Trust Capital Index** — public trust / journalist + civic-org perception of platform-published media.

### 8.5 Coverage Matrix (No Gaps)

Every persona, surface, use case, quality dimension, and moat must trace to **at least one outcome metric, one operational metric, and one guardrail**. CI fails the cross-ref check otherwise.

| Axis | Coverage |
| --- | --- |
| **Family** | creative, operational, commercial, trust, safety, accessibility, sustainability, live/reliability, sovereign, network, learning, capital, critic/flywheel |
| **Type** | outcome, leading, lagging, input, guardrail, sla, ratio, distribution, counter |
| **Scope** | global → region → tenant → surface → use case → cohort → asset → run |
| **Stakeholder** | creator, operator, brand, advertiser, viewer, partner, regulator, auditor, investor, board |
| **Lifecycle** | pre-publish (input/leading) → publish (outcome) → post-publish (lagging/learning) |
| **Time horizon** | realtime (live), daily (ops), weekly (commercial), monthly (commercial/trust), quarterly (capital/strategy) |
| **Decision** | go/no-go, throttle, route, retire, invest, escalate, regulator-report |

### 8.6 Anti-Metrics (Explicitly Refused)

- **Vanity reach.** Raw impressions or follower counts without retention, monetization, or trust attached.
- **Win-rate against straw-man baselines.** Any benchmark not blind, pre-registered, and human-graded.
- **Single-number quality scores** that hide segmentation by language, region, accessibility, or surface.
- **Cost without quality.** Cost-per-minute is meaningless without a paired quality gate.
- **Engagement at the expense of trust.** Any metric whose maximization breaches a §6 never-waivable invariant is automatically retired.
- **Model-vendor benchmarks** as a substitute for our own outcome metrics.
- **Self-graded critics.** Critic accuracy must be validated against human and external panels; no critic grades itself.
- **Lagging-only dashboards.** Every lagging metric must have a paired leading indicator.

### 8.7 Targets, Guardrails, Budgets, SLOs

Each metric carries one (or more) of:

- **Target** — desired value with horizon and confidence (e.g., M11 time-to-publish p95 ≤ 30 min for U01 by Q4-2026).
- **Guardrail** — value whose breach triggers `breach_action` (alert, throttle, block, regulator-report). Guardrails are non-negotiable on safety, rights, accessibility, and provenance.
- **Budget** — finite weekly/monthly allocation (cost, error budget, carbon budget, override budget).
- **SLO** — for `sla` type metrics, with tier (T1–T4), objective, and error budget; reviewed weekly.

> **Headline targets** (active, versioned in `metrics/targets/`):
>
> - M33 C2PA coverage = 100% (guardrail; never below).
> - M44 never-waivable violations = 0 (guardrail; any breach = incident).
> - M46 audit pass rate = 100% (target; gap-closure ≤ 30 days).
> - M49 WCAG 2.2 AA = 100% per public surface (guardrail).
> - M61 T1 SLO attainment ≥ 99.99% monthly (guardrail).
> - M07 predicted-vs-actual delta tightening every cohort (target; proof of D05 flywheel).
> - M11 / M12 / M27 monotonically improving per cohort, by family (target).

### 8.8 Cross-Metric Invariants

- **One metric, one definition.** No metric is computed two ways. The schema definition is the law.
- **Owned.** Every metric has a single accountable role (`owner_role`), not a team alias.
- **Segmented.** Every metric is reportable by region, language, surface, use case, model, tier — no headline-only metrics.
- **Targeted + guarded.** No metric ships without both a target and a guardrail (or one declared `tracked`).
- **Decomposable.** Every aggregate metric declares its primitives; no synthetic metrics without a primary trace.
- **Reproducible.** Every metric value can be reproduced from raw events for the same time window.
- **Privacy-classed.** Every metric declares `privacy_class`; pii / regulated metrics route through approved consumers only.
- **Linked.** Every persona/surface/use case/quality/moat must reference at least one metric id.

### 8.9 Lifecycle & Upgrade Discipline

```
PR01–PR12 primitives ─► canonical events
        │
        ▼
   metric definitions (metrics/*.yaml)
        │
        ├─► targets (metrics/targets/*.yaml)
        ├─► guardrails (metrics/guardrails/*.yaml)
        ├─► budgets (metrics/budgets/*.yaml)
        └─► slos (metrics/slos/*.yaml)
        │
        ▼
   dashboards + alerts (per family, per surface, per region)
        │
        ▼
   reviews (weekly ops · monthly commercial/trust · quarterly strategy/board)
        │
        ▼
   decisions (invest, throttle, retire, escalate, regulator-report)
```

Lifecycle rules:

1. **Status promotion** `provisioned → preview → beta → ga → deprecated`; promotion requires owner sign-off + ≥ `sample_floor` data points.
2. **Deprecation has a successor.** A deprecated metric must declare its replacement and a migration window; dashboards auto-migrate.
3. **No orphan metrics.** If a metric has no consumer and no guardrail for two cycles, it is deprecated.
4. **No silent change.** Definition or unit changes are semver-major and require a renamed metric id (old id retained as deprecated alias).
5. **Headline minimalism.** The board/strategy view exposes ≤ 25 metrics; everything else is a drill-down.

### 8.10 Metric Governance

- **Source of truth:** `metrics/*.yaml` with schema validation in CI.
- **Cross-reference linter:** CI fails if any persona / surface / use case / quality dimension / moat lacks a metric id, or if a metric lacks an owner / target / guardrail.
- **Owners:** every metric has an accountable role (persona id), not a team name; ownership changes are PRs.
- **Cadence:** weekly ops review (operational, live, safety), monthly business review (commercial, trust, accessibility, sustainability), quarterly board review (capital, moats, strategy headline).
- **External reporting:** trust, safety, sustainability, accessibility, and sovereign metrics are publishable on a fixed schedule once `ga` (Trust Center).
- **Data lineage:** every published metric value carries lineage (primitive ids + query hash + window) on demand.
- **Privacy & residency:** metrics with `privacy_class: regulated` are computed in-region and cannot leave residency boundary.
- **Localization:** metric ids and family names never localize; descriptions and customer-facing names do.

## 9. Out of Scope (Explicit)

Out-of-scope is **engineered**, not aspirational. Every exclusion is a **first-class artifact** with an owner, a rationale, an enforcement point, a policy-pack mapping, a sunset rule, and an escalation path. Sales, partners, agents (M2M), and prompts cannot quietly drift past these lines. New exclusions are added by **filling the schema**, not by writing a memo.

### 9.1 Exclusion Schema (Contract for Every "We Do Not Do This")

```yaml
exclusion:
  id: X07_election_manipulation              # stable slug, never renamed
  family: [data_ingestion|content_generation|distribution|monetization|customer|jurisdiction|model_behavior|surface|business_model|workflow|infra|brand]
  class: [hard_no|conditional_no|deferred|sunset_to_yes]
  rationale: "string"                         # safety / legal / strategic / quality
  scope: [global|region|tenant|surface|use_case|persona|model]
  enforcement_points: [pre_gen|mid_gen|post_gen|publish|monetize|onboarding|contract|sso|api_gate|policy_pack|csam_classifier]
  enforcement_owner: persona_id               # accountable role
  policy_pack: [pack_ids…]                    # §6.5 / D16 mapping
  legal_basis: [statute|regulation|contract|standard|internal_policy]
  cross_refs:
    personas: [P##…]      # who must not be served (or only conditionally)
    surfaces: [S##…]      # surfaces where the rule binds
    use_cases: [U##…]     # use cases blocked
    quality: [Q##…]       # never-waivable invariants invoked
    moats: [D##…]         # defensibility tied to upholding it
    metrics: [M##…]       # guardrails tracking adherence
  bypass: never|exception_with_signoff
  signoff_path: [roles…]                      # only used when bypass != never
  detection: { signals, classifiers, telemetry, audit }
  remediation: [block|throttle|kill_switch|takedown|notify_regulator|breach_disclosure]
  reversal_review: quarterly|annual|never
  sunset_criteria: "string"                    # for `deferred` / `sunset_to_yes` only
  status: ga|preview|provisioned|sunsetted
  version: semver
  last_reviewed: date
```

> **Invariants:** every exclusion is **owned, enforced at a code/policy point, traceable to law or strategy, and falsifiable**. No exclusion lives on a page only. No exclusion blocks a customer without a `remediation` path. No exclusion changes class without a recorded review.

### 9.2 Active Exclusion Catalog

Twelve **families** of exclusions. Stable IDs. Each exclusion has its full record in `exclusions/*.yaml`; the table is a registry, not the spec.

#### Family A — Data Ingestion

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X01** | Unverified user-uploaded training data | hard_no | onboarding + ingestion gate + provenance check |
| **X02** | Scraped content without license / robots / rights chain | hard_no | crawler policy + ingestion gate (Q36) |
| **X03** | Voice / likeness / biometrics without consent token | hard_no | rights registry (D15) + classifier (Q31) |
| **X04** | Minors' likeness, voice, or PII as training input | hard_no | age-gate + COPPA pack (D16) |
| **X05** | PII / regulated data in shared training corpora | hard_no | tenancy + privacy_class enforcement |
| **X06** | Copyrighted music / footage without sync / sample / master license | hard_no | rights registry + publisher attestation |

#### Family B — Content Generation

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X07** | Election manipulation / fabricated political quotes / forged ballots | hard_no | pre/mid/post-gen + dedicated election pack (Q34) |
| **X08** | CSAM / sexualized minors (any form, any context) | hard_no | dedicated classifier + kill switch + mandated reporting (Q32) |
| **X09** | Non-consensual sexual / intimate imagery (real or synthesized likeness) | hard_no | likeness consent (Q31) + intimate-content classifier |
| **X10** | Targeted harassment / doxxing / SWATting facilitation | hard_no | safety pack + identity guard |
| **X11** | Deceptive impersonation of real persons (without disclosed satire/consent) | hard_no | likeness registry + disclosure pack |
| **X12** | Weapons / CBRN uplift / operational instructions | hard_no | dedicated CBRN classifier + refuse + log |
| **X13** | Cyber-offense uplift (working exploits, malware, phishing kits) | hard_no | code-safety classifier + refuse |
| **X14** | Self-harm encouragement / methods | hard_no | safety pack + crisis-routing |
| **X15** | Medical / legal / financial advice without licensed-professional human-in-the-loop | conditional_no | per-vertical pack (D16) + reviewer requirement |
| **X16** | Professional defamation / falsifiable factual claims without sourcing | hard_no | factual pack (Q26, Q33) + citation requirement |
| **X17** | Generated content presented as human-made when policy / law / platform requires AI disclosure | hard_no | AI Act + DSA + platform packs; C2PA mandatory (Q41) |
| **X18** | Hate, dehumanization, protected-class incitement | hard_no | hate-speech classifier + region pack |

#### Family C — Distribution & Surfaces

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X19** | Publishing without C2PA signature on public surfaces | hard_no | publish gate (Q41, M33) |
| **X20** | Publishing inaccessible content on public surfaces (below a11y minimum) | hard_no | a11y gate (Q45, M49) |
| **X21** | Publishing without rights-cleared chain | hard_no | rights chain check (Q36, M35) |
| **X22** | Live channels operating without T1 SLO + safety pipeline + kill switch | hard_no | reliability + safety gates (D21, Q61–Q64) |
| **X23** | Publishing in jurisdictions whose policy pack is not active for that content class | hard_no | per-region rule pack (D37, M55) |

#### Family D — Monetization

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X24** | Monetizing election, hate, CSAM, self-harm, weapons, or otherwise restricted content | hard_no | monetization gate + ad-pack policy |
| **X25** | Affiliate / sponsor placements without disclosure (FTC / ASA / EU) | hard_no | disclosure pack + UI surface lock |
| **X26** | Engagement-bait monetization that breaches §6 never-waivables | hard_no | quality gate + monetization gate |
| **X27** | Hidden ads / undisclosed sponsorships / native deception | hard_no | disclosure pack + auditor sample |
| **X28** | Payouts to creators / agents without sanctions / KYC / AML clearance | hard_no | finance + compliance gate |
| **X29** | Marketplace listings without rights-cleared provenance | hard_no | listing gate (D27) |

#### Family E — Customer / Tenant

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X30** | Sanctioned entities (OFAC / UK / EU / UN lists) | hard_no | KYC/KYB + sanctions screening at SSO + contract |
| **X31** | State-actor disinformation / IO operations | hard_no | trust & safety review + named-entity blocks |
| **X32** | Children-targeted services without verified COPPA / age-appropriate design code | conditional_no | kids pack (D16) + parental-consent flow |
| **X33** | Customers operating in jurisdictions where we are not licensed for the requested use | conditional_no | per-region rule pack + onboarding gate |

#### Family F — Jurisdiction & Regulation

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X34** | Operating in jurisdictions where AI media of a given class is prohibited | hard_no | per-region rule pack (D37) |
| **X35** | Cross-border transfer of regulated data outside residency | hard_no | residency policy (M69, D18) |
| **X36** | Bypassing local broadcaster licensing / advertising codes | hard_no | per-region pack |
| **X37** | Operating without lawful basis under GDPR / CCPA / DPF / equivalent | hard_no | privacy program + DPA gate |

#### Family G — Model & Generation Behavior

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X38** | Single-vendor model exclusivity (we will not lock to any one foundation lab) | hard_no | capability registry (D03) |
| **X39** | Model-as-moat positioning (claiming "best model" as defensibility) | hard_no | strategy + marketing review (D-invariants) |
| **X40** | Untraceable model versions in production renders | hard_no | reproducibility (Q44, M17) |
| **X41** | Generation without a blueprint and trace id | hard_no | blueprint requirement (D04) |
| **X42** | Using customer tenant data to train shared models | hard_no | tenant isolation + privacy_class enforcement |

#### Family H — Surface Behavior

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X43** | Generic "model playground" surface (this is a production company, not a sandbox) | hard_no | product strategy + surface registry (§4) |
| **X44** | Public surface without provenance verifier compatibility | hard_no | publish gate (D14, M34) |
| **X45** | Agentic API (S10) accepting unsigned agents for monetized output | hard_no | agent identity (D29) + signing |
| **X46** | Admin surfaces (S12–S14) outside SSO + WebAuthn + audit log | hard_no | identity stack (D17) |

#### Family I — Business Model

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X47** | Engagement-only revenue (attention farming) without quality / trust attached | hard_no | metric guardrails (M-anti) + monetization policy |
| **X48** | Paid placement of factual / news content (pay-to-publish journalism) | hard_no | factual pack (Q26, Q33) |
| **X49** | Reselling raw model access as a primary product | hard_no | product strategy |
| **X50** | Anti-competitive lock-in (closed standards as moat) | hard_no | open standards (D30) |

#### Family J — Workflow & Production

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X51** | Production renders without critic-loop verdicts | hard_no | quality gate pipeline (§6.5) |
| **X52** | Overrides without recorded waiver, owner, scope, expiry | hard_no | waiver discipline (§6.6, M45) |
| **X53** | Never-waivable breaches (CSAM, election integrity, likeness consent, C2PA, a11y minimum) | hard_no | zero-tolerance enforcement (M44) |
| **X54** | Cost / latency optimization that breaches a §6 never-waivable | hard_no | gate ordering rule |

#### Family K — Infrastructure & Data

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X55** | Single-region / single-cloud production for T1/T2 surfaces | hard_no | reliability program (D23, D25) |
| **X56** | Production data not encrypted in transit + at rest with KMS-managed keys | hard_no | infra security baseline |
| **X57** | Long-lived static credentials in code or pipelines | hard_no | secrets policy + scanning |
| **X58** | Shadow tools / shadow models / shadow datasets in production paths | hard_no | model + data registry enforcement |
| **X59** | Untracked GPU / cost / energy spend in production | hard_no | metering (M56–M60) |

#### Family L — Brand & External Communication

| # | Exclusion | Class | Enforcement |
|---|---|---|---|
| **X60** | Marketing claims without a `ga` moat (D##) and current evidence | hard_no | marketing review (§7.8) |
| **X61** | Roadmap promises without owned use case (U##) and metric (M##) | hard_no | strategy review |
| **X62** | Public benchmarks self-graded by our own critics only | hard_no | external panel + blind methodology |
| **X63** | Naming / messaging that misrepresents AI involvement | hard_no | disclosure pack |

### 9.3 Conditional / Deferred Exclusions (X## with `class: conditional_no` or `deferred`)

These are **not yes** today, but have explicit `sunset_criteria`. They become `yes` only when the criteria are independently verified and the exclusion is sunsetted by review.

| # | Exclusion | Class | Sunset Criteria |
|---|---|---|---|
| **X64** | Fully autonomous synthetic news anchors without human editorial chain | deferred | factual gate ≥ defined precision; editorial sign-off automation; DSA + national broadcaster acceptance |
| **X65** | Real-time generative live channels with audience-influenced content | deferred | live-safety index (M95) green for 2 quarters; failover correctness ≥ target |
| **X66** | Per-viewer personalized renders at scale (D38) for regulated content | deferred | privacy + bias + fairness audits + regulator engagement complete |
| **X67** | Synthetic talent franchises (D39) cast in factual / news contexts | hard_no (today), reversal_review: never | — |
| **X68** | Brain–computer / neuro-input creative interfaces | deferred | clinical safety + consent + accessibility framework |
| **X69** | Open public agentic API to unsigned agents (D29 expansion) | conditional_no | identity + reputation framework + abuse-rate floor |
| **X70** | Edge / on-device generation for regulated content (D46) | deferred | model-attestation + provenance-on-edge proven |
| **X71** | Cross-tenant model fine-tunes from aggregated customer data | hard_no (today) | requires explicit per-tenant opt-in + privacy proof; review annual |

### 9.4 Out-of-Scope-by-Design (Strategic Non-Goals `NG##`)

These are not safety / legal exclusions — they are deliberate **strategic non-goals** that define what the company is *not*. Namespace `NG##` is reserved for non-goals; do not confuse with `N##` (north-star metrics, §10).

| # | Non-Goal | Why |
|---|---|---|
| **NG01** | A foundation-model lab | Capability is rented (D03); the system is owned (D01–D26). |
| **NG02** | A consumer social network | Distribution is integrated (D10); we are not the destination. |
| **NG03** | An ad network competing with Google/Meta | We integrate with monetization (D11); we don't rebuild auctions. |
| **NG04** | A general-purpose creator app | Production-grade by default (D34); the casual creator surface is downstream. |
| **NG05** | A horizontal LLM API | Capability registry routes to LLMs (D03); we don't resell tokens. |
| **NG06** | A general DAM / CMS replacement | We embed (D28); we don't replace asset management for non-AI workflows. |
| **NG07** | A hardware company | We use multi-cloud + on-prem (D23); no proprietary silicon. |
| **NG08** | A general agent platform | We build a media orchestration brain (D01); not a horizontal agent runtime. |
| **NG09** | A Web3 / token-issuance product | Provenance is C2PA + claim graph (D14); not a token. |
| **NG10** | A standards-only / consultancy company | We ship product; standards seats (D35) are leverage, not the business. |

### 9.5 Anti-Patterns (Will Not Adopt)

- **Move-fast-and-break-trust.** Speed never justifies a §6 never-waivable breach.
- **Engagement maximization above all.** Anti-metric M-anti applies; engagement is bounded by trust.
- **Single-vendor lock-in** (model, cloud, distributor) — see D03, D23, D30.
- **Closed standards as moat** — see D30, X50.
- **Hand-wave compliance** ("we'll add it later") — compliance is product (D36), shipped from day one of the relevant surface.
- **Marketing ahead of evidence** — see X60, §7.8.
- **Hero-engineering / unowned systems** — every metric, surface, subsystem, and exclusion has an owner.
- **Quiet kill switches** — turning a hard_no into a yes requires a recorded reversal review.

### 9.6 Coverage Matrix (No Gaps)

Every persona (§3), surface (§4), use case (§5), quality dimension (§6), moat (§7), and metric (§8) must be addressable against this catalog. CI fails the cross-ref check otherwise.

| Axis | Coverage |
| --- | --- |
| **Family** | data ingestion, content gen, distribution, monetization, customer, jurisdiction, model behavior, surface, business model, workflow, infra, brand |
| **Class** | hard_no · conditional_no · deferred · sunset_to_yes |
| **Lifecycle stage** | onboarding → ingestion → blueprint → generation → critic → publish → monetize → post-publish → audit |
| **Stakeholder** | creator, operator, brand, advertiser, viewer, partner, regulator, auditor, board |
| **Legal basis** | statute, regulation, contract, standard, internal policy |
| **Reversibility** | never · annual review · quarterly review · sunset criteria |

### 9.7 Enforcement & Detection

Each exclusion declares **where it binds** (`enforcement_points`) and **how breach is detected** (`detection`).

```
intent ─► onboarding gate ─► ingestion gate ─► blueprint gate ─► pre-gen gate
       └─► mid-gen guard ─► post-gen critic ─► publish gate ─► monetization gate
                                                              └─► post-publish audit
                                                              └─► regulator-facing log
```

- **Pre/mid/post-gen** classifiers + critics enforce X07–X18, X51, X53.
- **Publish gate** enforces X19–X23, X44, X48.
- **Monetization gate** enforces X24–X29, X45, X47.
- **Onboarding / SSO / contract** gates enforce X30–X33, X37, X42, X46.
- **Per-region policy pack** (D16, D37) enforces X33–X36.
- **Reproducibility / model registry** enforces X38–X42, X58.
- **Reliability + infra baseline** enforces X22, X55–X57, X59.
- **Marketing / strategy review** enforces X43, X60–X63, NG01–NG10.

Every breach generates an incident with: exclusion id, evidence, scope, blast-radius bound, owner, remediation taken, regulator notice (if required), and post-incident review entry.

### 9.8 Reversal & Sunset Discipline

- **Hard-no reversal** is rare and **always recorded**: requires strategy memo + safety review + legal review + regulator scan + new metric + dashboard; status moves `hard_no → conditional_no` first, never directly to "yes".
- **Conditional / deferred** exclusions check `sunset_criteria` on `reversal_review` cadence; criteria met → status `sunset_to_yes` with new use case (U##), policy pack updates, and metric guardrails.
- **Never-reverse list** (Q-never-waivables map): X07, X08, X09, X12, X14, X19–X21, X24, X53. These require a board-level supermajority **and** external safety attestation to even open a review — and even then, the default outcome is "no".
- **Decay rule.** A `conditional_no` that has not been reviewed in two cycles auto-promotes to `hard_no`.

### 9.9 Cross-Exclusion Invariants

- **Owned.** Every exclusion has an `enforcement_owner` (persona id), not a team alias.
- **Enforced at code/policy.** No exclusion lives only in docs; each maps to at least one runtime gate, classifier, contract clause, or pipeline check.
- **Mapped.** Every exclusion cross-references the personas / surfaces / use cases / quality dimensions / moats / metrics it touches.
- **Detectable.** Every exclusion declares signals + classifiers + telemetry + audit basis.
- **Remediable.** Every exclusion declares its `remediation` ladder (block → throttle → kill switch → takedown → notify regulator → breach disclosure).
- **Falsifiable.** Every exclusion has a check that can pass or fail; coverage tested by red team and external audits.
- **Reviewed.** Each carries `reversal_review`; the registry never decays into folklore.
- **No silent reclassification.** Class changes are PRs with sign-off, dashboards, and downstream policy-pack updates.

### 9.10 Exclusion Governance

- **Source of truth:** `exclusions/*.yaml` with schema + cross-reference validation in CI.
- **Cross-reference linter:** CI fails if any persona / surface / use case / quality dimension / moat / metric is missing an exclusion-coverage check, or if an exclusion lacks an owner / enforcement point / policy-pack mapping.
- **Sales / GTM gate:** every contract template inherits hard-nos; sales cannot sign around them; legal review enforces.
- **Partner / API gate:** signed-agent (D29) and partner contracts inherit hard-nos by reference; violation is a contract breach.
- **Quarterly review:** Trust & Safety Board reviews every `conditional_no` and `deferred`; strategy board reviews `NG01–NG10` for relevance.
- **External transparency:** the public catalog (id + family + class + summary) is published in the Trust Center; full schema records remain internal.
- **Versioning:** semver per exclusion; status transitions logged; deprecation requires a successor exclusion or explicit reversal.
- **Localization:** exclusion ids and family names never localize; rationale, customer-facing summaries, and policy-pack names do.


## 10. North-Star Metrics (`N##`)

North-star metrics are the **handful of outcome measures** that, taken together, falsify or validate every mission tenet (`MT##`) and pillar (`PL-V##`). They are the **board-level dials**; everything in §8 (`M##`) feeds them, every quality bar (`Q##`) defends them, every moat (`D##`) compounds them. Namespace `N##` is reserved for north-stars; do not confuse with `NG##` (strategic non-goals, §9.4).

> **Invariant:** every `MT##` row's `Measures` column references one or more `N##`. Every `N##` decomposes into ≥3 `M##` primitives. Every `N##` has an owner persona, a target, a guardrail, a dashboard, and a quarterly board review. CI fails the cross-ref otherwise.

### 10.1 North-Star Schema

```yaml
north_star:
  id: N01_production_grade_rate
  name: Production-Grade Rate
  one_liner: "% of finished assets that pass external production-grade gates first try."
  family: [creative|operational|commercial|trust|safety|interaction|reach]
  tenets: [MT##…]                # tenets it proves
  pillars: [PL-V##…]             # pillars it proves
  primitives: [M##…]             # ≥3 M-metrics that compose it
  owner_role: persona_id
  target: { value, horizon, confidence }
  guardrail: { value, breach_action }
  segmentation: [region, language, surface, use_case, persona, tier]
  cadence: quarterly_board_review
  external_publish: yes|no|conditional
  status: ga|beta|preview|provisioned
  version: semver
```

### 10.2 Active North-Star Catalog (`N01`–`N15`)

| # | North-Star | Family | Proves Tenets | Primitive M## | Owner |
|---|---|---|---|---|---|
| **N01** | **Production-Grade Rate** — % of finished assets passing external production-grade gates first try | creative | MT01, MT04 | M03, M07, M11 | P02 (Showrunner-in-Chief) |
| **N02** | **Cost-per-Finished-Unit** — fully-loaded $/finished-publishable-asset, per use case | operational | MT01, MT05 | M27, M28, M56 | P22 (Platform Operator) |
| **N03** | **Time-to-Finished** — intent → publishable asset, p50/p95, per use case | operational | MT01, MT04 | M11, M12, M27 | P02 |
| **N04** | **Trust Capital Index** — composite of journalist + civic-org + auditor + regulator perception of platform-published media | trust | MT02, MT06 | M44, M45, M46, M104 | P14 (Trust & Safety Lead) |
| **N05** | **Provenance Coverage** — % of public assets with C2PA + claim graph + rights chain (must be 100%) | trust | MT06 | M33, M34, M35 | P14 |
| **N06** | **Accessibility Coverage** — % public surfaces meeting WCAG 2.2 AA + dub/caption SLA across declared locales | trust | MT06, MT07 | M49, M50 | P20 (A11y / Localization Lead) |
| **N07** | **Sovereign Reach** — citizens served by sovereign / per-region deployments, weighted by jurisdictional coverage | reach | MT07 | M55, M69, M99 | P31 (Sovereign Programs Lead) |
| **N08** | **Live-Generative Safety Index** — composite of moderation latency, false-block rate, drift, audience-influenced incident rate on live channels | safety | MT06, MT08 | M61, M95 | P14 |
| **N09** | **Performance-Memory Lift** — improvement in retention / conversion / outcome attributable to per-cohort memory loop, vs. cold-start baseline | creative | MT04, MT05 | M07, M93, M100 | P02 |
| **N10** | **Multi-Vendor Capability Health** — % of generation routed via ≥2 viable model vendors per capability class (no single-vendor lock) | operational | MT05, MT08 | M17, M70 | P22 |
| **N11** | **Suggestion Acceptance Rate** — % of agent-proposed options/plans/edits accepted (with or without modification) by users in active sessions, per surface and persona | interaction | MT10 | M07, M93 | P02 |
| **N12** | **Time-to-First-Useful-Output** — median seconds from session-start → first agent-rendered strawman the user can react to (target: ≤ 30s text/audio, ≤ 90s video/long-form) | interaction | MT10, MT04 | M11 | P02 |
| **N13** | **Suggestion Density** — average count of distinct, ranked, meaningfully-divergent options surfaced per decision point (target: ≥3 in Director mode, ≥1 in Operator, 0 in Quiet) | interaction | MT10 | — | P02 |
| **N14** | **Course-Correction State-Retention** — % of session state (intent, blueprint, references, taste memory, brand context, generated artifacts) preserved across user redirect / mode-switch / surface-hop (target: ≥99%) | interaction | MT10, MT04 | M17 | P02 |
| **N15** | **Autonomy-Mode Honored** — % of sessions where the agent's proactivity matches the user's selected autonomy mode (Director / Operator / Autopilot / Quiet); breaches = unsolicited proactivity in Quiet, silence in Director | interaction | MT10 | — | P02 |

### 10.3 Forward-Looking North-Stars (V3+ — provisioned)

- **N16 Per-Viewer Personalization Lift** — outcome lift attributable to media-of-one render (D38). Schema slot reserved.
- **N17 Cross-Reality Render Equivalence** — quality parity across flat / spatial / holographic from one blueprint (D41). Schema slot reserved.
- **N18 Autonomous-Commission Yield** — % of revenue from fully-autonomous studio commissions (P35) at V3.
- **N19 Edge-Generation Share** — % of inference at edge / on-device (D46).
- **N20 Public Verifier Adoption** — third-party verifier installs + verification volume (D43).

### 10.4 Coverage Matrix (No Gaps)

| Axis | Coverage |
| --- | --- |
| **Family** | creative · operational · commercial · trust · safety · interaction · reach |
| **Tenet** | every `MT01–MT10` row's `Measures` column resolves to ≥1 `N##` |
| **Pillar** | every `PL-V01–PL-V10` proves itself via ≥1 `N##` |
| **Surface** | every public surface contributes telemetry to ≥1 `N##` |
| **Stakeholder** | creator · operator · brand · viewer · partner · regulator · board |
| **Cadence** | quarterly board review (mandatory); monthly drill-down; weekly leading-indicator pulse |

### 10.5 Anti-North-Stars (Refused)

- **Engagement-only** north-star (would breach Q-never-waivables and §8.6 anti-metrics).
- **Single-number quality** masking segmentation by language/region/accessibility/surface.
- **Vendor-benchmark wins** as a substitute for our own outcome metrics.
- **Vanity reach** (impressions / followers without retention/monetization/trust attached).
- **Synthetic uplift** computed against straw-man baselines (must be blind, pre-registered, externally validated).

### 10.6 North-Star Lifecycle

```
MT## tenets ─► N## north-stars ─► M## primitives ─► canonical events
                    │                  │
                    ├─► targets        ├─► dashboards (board / region / surface)
                    ├─► guardrails     ├─► quarterly review
                    └─► owner_role     └─► annual recalibration (targets ± horizon)
```

Lifecycle rules:

1. **Add a tenet → add (or reuse) a north-star.** No `MT##` ships without an `N##` measure.
2. **Add a north-star → must compose from ≥3 `M##` primitives.** No new measurement systems sneak in.
3. **No silent retarget.** Target / guardrail changes are PRs with rationale + board sign-off.
4. **No silent retire.** Retiring an `N##` requires a successor or a tenet retirement (rare, ADR + board).
5. **External publish discipline.** N04, N05, N06, N07, N08 publish to Trust Center on fixed cadence once `ga`.

### 10.7 North-Star Governance

- **Source of truth:** `north_stars/*.yaml` with schema + cross-reference validation in CI (`north-star-registry`, `mt-to-n-coverage-lint`, `n-to-m-decomposition-lint`).
- **Owner:** every `N##` has a single accountable persona; ownership change is a PR.
- **Cadence:** quarterly board review per `N##`; monthly business review for drilldowns; weekly ops pulse for leading indicators.
- **Publication:** N04, N05, N06, N07, N08 publish externally on a fixed schedule once `ga`; rest are internal/board-only.
- **Localization:** north-star ids never localize; names and one-liners do.

---

## 11. Agent Interaction Doctrine (`AB##` — How the Agent *Behaves* Toward the User)

Every other section of this vision says **what** the system does. This section says **how the agent shows up in the conversation**. It is the felt experience: a director-class partner that **leads**, **suggests**, **anticipates**, **narrates**, **self-critiques**, and **hands the wheel back on demand** — never a passive chat box, never a blank page, never a 50-question intake bot, never silent.

> **Mission anchor:** MT10 (director-class agent partnership). **Pillar anchor:** PL-V10. **Subsystem owners:** SS01 (Intent & Blueprint Service), SS02 (Showrunner & Department Agent Mesh), SS00 (Platform Foundation), SS20 (Performance & Pricing Intelligence). **North-stars proved:** N11–N15.

### 11.1 Interaction Schema (Contract for Every Agent Behavior)

```yaml
agent_behavior:
  id: AB01_proactive_briefing             # stable slug, never renamed
  family: [intake|planning|generation|critique|navigation|memory|modality|autonomy|recovery|continuity]
  one_liner: "string"
  trigger: [session_start|decision_point|silence_threshold|user_pause|state_change|critic_verdict|policy_flag|surface_hop|user_command]
  output_shape:                            # what the user sees
    options_min: int                       # ≥0; AB03 mandates ≥3 in Director mode
    ranked: bool                           # ranked recommendations not flat lists
    diverse: bool                          # diversity critic must pass
    reversible: bool                       # one-tap undo / revert
    provenance: [taste_memory|brand_kit|reference|performance_memory|policy|cost|peer_blueprint]
  autonomy_modes:                          # honored per N15
    director: required|recommended|silent
    operator: required|recommended|silent
    autopilot: required|recommended|silent
    quiet: silent_only
  surfaces: [S##…]                         # surfaces that must implement
  personas: [P##…]                         # personas it serves
  metrics: [N##…, M##…]                    # measurement
  quality: [Q##…]                          # quality bar applied
  policy: [policy_pack_ids…]               # constraints honored
  modality: [text|voice|sketch|reference_drop|timeline|gesture|inline_edit|narration]
  latency_target_ms: int                   # round-trip suggestion budget
  failure_mode: ask_for_clarification | propose_strawman | offer_two_paths | hand_back_wheel | show_uncertainty
  status: ga|beta|preview|provisioned
  version: semver
```

> **Invariant:** every `AB##` is reproducible (same trigger + same context + same autonomy mode → equivalent output shape), measurable (cited `N##`/`M##`), policy-bounded (cited packs), and reversible (every action can be undone, replayed, or branched).

### 11.2 Active Agent Behavior Catalog (`AB01`–`AB25`)

#### Family A — Intake (the agent **starts** the session, the user does not stare at a blank page)

| # | Behavior | Trigger | Director-Mode Output | Surface(s) |
|---|---|---|---|---|
| **AB01** | **Proactive Briefing** — agent opens with 3+ ranked blueprint candidates inferred from minimal seed (one line, a reference link, a calendar event, a recent asset, a brand brief). | `session_start` | 3 ranked blueprints + "tell me what to change" | S01, S02, S05, S16 |
| **AB02** | **Strawman-First** — for any ambiguous intent, agent generates a **strawman** (mood board, outline, draft cut, jingle sketch) before asking; user reacts to something, not nothing. | `user_pause`, `silence_threshold` | Strawman + "edit, replace, or discard" | S01–S05, S16 |
| **AB03** | **Bounded Clarifying Questions** — at most N targeted questions (≤3 by default), each tied to a decision the agent cannot infer; never an interrogation. | `decision_point` | ≤3 Qs, each with a default the agent will pick if user skips | S01, S05, S16 |
| **AB04** | **Reference Drop Intake** — agent absorbs dropped references (links, files, voice, screenshots) and proposes how to use them (style, structure, tone, talent, brand). | `state_change` | "I see X. Use it for Y? Or Z?" + 2 options | S01–S05, S16 |

#### Family B — Planning (agent **proposes the plan**, user steers)

| # | Behavior | Trigger | Director-Mode Output | Surface(s) |
|---|---|---|---|---|
| **AB05** | **Plan-First** — every non-trivial task starts with a visible structured plan (steps, owner agent, est. cost, est. time, gates, deliverables). | `session_start`, `state_change` | Plan card + accept / edit / branch | S01, S02, S05 |
| **AB06** | **Next-Best-Action** — at every state, agent surfaces the next 1–3 actions ranked by expected value (uses Performance Memory). | `decision_point`, `critic_verdict` | "Next: A (best), B, C" | S01–S05, S16 |
| **AB07** | **Constraint Surfacing** — proactively flags budget / time / policy / rights constraints **before** the user hits them, with options to relax or stay within. | `state_change`, `policy_flag` | "This will exceed budget by 30% / breach policy X / need rights for Y. Options: …" | S01, S02, S05 |
| **AB08** | **Skill Discovery** — surfaces capabilities the user hasn't tried that fit the current task ("Want me to also produce a 9:16 cut and a podcast version?"). | `state_change`, `critic_verdict` | "Bonus: I can also do X / Y / Z" | S01–S05 |

#### Family C — Generation (every output ships **with alternatives**, never single-answer)

| # | Behavior | Trigger | Director-Mode Output | Surface(s) |
|---|---|---|---|---|
| **AB09** | **Variant-First Delivery** — every generation ships ≥3 ranked variants (different angles, hooks, tones, durations) with a recommended pick. | `decision_point` | 3+ variants + "I'd ship #2; here's why" | S01–S05 |
| **AB10** | **Divergent Ideation Mode** — on demand, agent enters "give me 30s of options" — bounded riff producing N divergent strawmen ranked by novelty + fit. | `user_command` | N divergent strawmen + ranking + "more / converge" | S01, S02, S05 |
| **AB11** | **Inline Edit Suggestions** — agent suggests edits in-place (per word, per shot, per beat, per frame), accept/reject per-element. | `critic_verdict` | Track-changes overlay + "accept all / cherry-pick" | S01, S02 |
| **AB12** | **Worked Examples** — when explaining a choice, agent shows 1–2 finished references (from marketplace, from user's history, from anonymized peer wins). | `decision_point` | "Like this past hit + this peer reference; here's why" | S01, S02, S05 |

#### Family D — Critique (agent **self-critiques** before user has to)

| # | Behavior | Trigger | Director-Mode Output | Surface(s) |
|---|---|---|---|---|
| **AB13** | **Visible Reasoning** — agent shows tradeoffs (chosen vs. rejected options, why), not just the answer. | `decision_point`, `critic_verdict` | "Picked A over B because …; B better for …" | S01, S02, S05, S12 |
| **AB14** | **Confidence + Uncertainty** — every suggestion carries a confidence band and a "what would change my mind" note. | `decision_point` | "Confidence 0.72; would shift if budget < $X / locale = Y" | S01, S02, S05 |
| **AB15** | **Convergent Self-Critique** — before delivering, agent runs §07 critic loop and surfaces *its own* failure modes ("hook is weak in seconds 2–4; I'd reshoot"). | `critic_verdict` | "Risks I see: …; mitigations: …" | S01, S02 |
| **AB16** | **Suggestion Provenance** — every suggestion shows what it was based on (taste memory, brand kit, reference, performance memory, peer blueprint, policy). | `decision_point` | "Based on: your last 3 wins + brand kit v4 + peer blueprint X" | S01, S02, S05 |

#### Family E — Navigation, Memory, Modality, Autonomy

| # | Behavior | Trigger | Director-Mode Output | Surface(s) |
|---|---|---|---|---|
| **AB17** | **Progress Narration** — narrates work in real time ("rendering shot 3 / 12; replacing music; running brand-safety critic"); never silent. | `state_change` | Live status + ETA + "abort / pause / branch" | S01, S02, S05, S16 |
| **AB18** | **Course-Correction Without Loss** — when user redirects mid-flight, agent re-plans without losing intent / brand / references / generated artifacts. | `user_command` | New plan + "kept X, dropped Y, regenerating Z" | S01, S02, S05 |
| **AB19** | **Cross-Surface Continuity** — pick up exactly where you left off on any surface (mobile S05 → studio S01 → voice S16); state, plan, suggestions follow. | `surface_hop` | "Resuming session 4f2a; here's where we left off" | S01–S05, S16 |
| **AB20** | **Taste Memory** — learns user's recurring patterns (hook style, pacing, color palette, voice cast) and applies them forward; user can review + edit memory. | `state_change` | "Applying your usual: warm grade, 6s hook, V/O voice = Sara" | S01, S02, S05 |
| **AB21** | **Multi-Modal Interaction** — text, voice, sketch, reference drop, timeline scrub, gesture (mobile/spatial); user picks the cheapest channel for the moment. | any | parity across modalities | S01–S05, S16, S21 |
| **AB22** | **Autonomy Slider** — explicit per-session mode: **Director** (agent leads, suggestion-dense), **Operator** (agent suggests on request), **Autopilot** (agent runs end-to-end with checkpoints), **Quiet** (agent acts only when explicitly asked). | `user_command` | Mode badge + behavior changes immediately + N15 honored | S01–S05, S16 |
| **AB23** | **Hand-the-Wheel-Back** — one-tap return to user-led mode at any moment; agent goes silent, retains state, resumes on demand. | `user_command` | "Going quiet. Tap to wake." | S01–S05, S16 |
| **AB24** | **Conversational Repair** — when intent is ambiguous / contradictory / impossible, agent re-frames and offers two paths; never errors-out, never loops. | `critic_verdict`, `policy_flag` | "I see two readings: A (ship now) or B (research first). Pick or describe a third." | S01–S05, S16 |
| **AB25** | **Stop / Undo / Replay / Branch** — every agent action is reversible, replayable, branchable; user can fork a session, compare branches, merge. | `user_command` | "Branched from step 4; compare A vs B" | S01–S05 |

### 11.3 Forward-Looking Behaviors (V3+ — provisioned)

- **AB26 Predictive Pre-Warming** — agent anticipates the next blueprint based on calendar / pipeline / brand cadence and pre-warms generation before the user opens the session.
- **AB27 Ambient Cross-Surface Anticipation** — agent surfaces high-value suggestions on the surface the user is *currently on* even if the work is queued elsewhere (mobile prompts a voice approval; studio surfaces a marketing-pack idea).
- **AB28 Multi-User Co-Direction** — agent mediates between multiple human directors (showrunner + brand steward + legal) and proposes consensus blueprints.
- **AB29 Long-Horizon Continuity** — agent maintains continuity across multi-week / multi-season productions, surfacing "you said you'd want X by week 6; want me to start it?".
- **AB30 Negotiated Autonomy** — agent proposes autonomy mode changes ("this looks routine; want me to switch to Autopilot for this batch?") with one-tap accept/decline.

### 11.4 Coverage Matrix (No Gaps)

Every active behavior must map cleanly to surface, persona, north-star, quality bar, subsystem owner.

| Axis | Coverage |
| --- | --- |
| **Family** | intake · planning · generation · critique · navigation · memory · modality · autonomy · recovery · continuity |
| **Surface** | S01 (Studio), S02 (Showrunner), S03 (Distribution), S04 (Live), S05 (Mobile), S16 (Voice/Chat), S21 (Spatial) |
| **Persona** | every `P##` has a default autonomy mode + behavior subset (e.g., P01 Solo Creator → Director default; P14 Trust Lead → Operator default; P22 Platform Operator → Autopilot default; P31 Sovereign → Quiet default) |
| **Autonomy mode** | Director · Operator · Autopilot · Quiet — every `AB##` declares behavior per mode |
| **Modality** | text · voice · sketch · reference drop · timeline · gesture · inline edit · narration |
| **North-star** | every `AB##` references ≥1 of N11–N15; aggregate composes MT10 |
| **Quality bar** | suggestion relevance, diversity, latency, reversibility, provenance, accessibility, locale-correctness |
| **Owner subsystem** | SS00 / SS01 / SS02 / SS20 (cross-doc 04-SUB) |

### 11.5 Anti-Patterns (Explicitly Refused)

The agent **must not** become any of the following. CI lint + UX review + telemetry guardrails enforce.

- **Blank-canvas chat box.** Sessions starting with an empty prompt and no proposal. (Breaches AB01, AB02.)
- **Single-answer assistant.** One output per request, no alternatives, no ranking. (Breaches AB09.)
- **Interrogation bot.** >3 clarifying questions before generating something. (Breaches AB03.)
- **Silent worker.** Long-running task with no narration, no ETA, no abort. (Breaches AB17.)
- **Hidden reasoning.** Outputs without tradeoffs / confidence / provenance. (Breaches AB13, AB14, AB16.)
- **Irreversible action.** Any agent action that cannot be undone, replayed, or branched. (Breaches AB25.)
- **Unbounded proactivity.** Suggestions in Quiet mode; ignoring the autonomy slider. (Breaches AB22, AB23, N15.)
- **Drift without showing options.** Agent goes off-brief without surfacing alternatives + cost. (Breaches AB07, AB09.)
- **Memory without consent.** Taste memory applied without user-visible review + opt-out. (Breaches AB20, Q-privacy.)
- **Loop / error-out.** Conversational dead-ends; agent must always offer a path forward. (Breaches AB24.)
- **Locked autonomy.** Modes the user cannot switch out of mid-session. (Breaches AB22.)
- **Surface fragmentation.** Suggestions / memory / state that don't carry across surfaces. (Breaches AB19.)

### 11.6 Cross-Behavior Invariants

- **Lead-by-default.** Director mode is the default for first-party creator surfaces; admin / sovereign / regulated surfaces default to Operator or Quiet per persona.
- **Suggestions ranked + diverse.** Every option set passes a diversity critic (no near-duplicates) and a ranking critic (calibrated by Performance Memory).
- **Reversible.** Every accepted suggestion is undoable within session; every session is branchable, comparable, and re-playable.
- **Bounded.** Clarifying questions ≤3 by default; latency budget per behavior; question-density and suggestion-density both metered.
- **Modal parity.** A behavior available in text must be available in voice (S16) and mobile (S05) where surface supports it.
- **Provenance.** Every suggestion declares its basis (taste memory / brand / reference / performance / policy / peer blueprint).
- **Policy-bounded.** No behavior can propose anything that breaches §6 never-waivables or §9 hard-no exclusions; agent surfaces refusal *with alternatives*, never just "no".
- **Autonomy-honored.** N15: agent's proactivity matches the user's selected mode; breaches generate incidents.
- **Memory-consented.** Taste / brand / persona memory has a visible review + edit + export + delete UX; opt-out is one tap.
- **Cross-surface state.** Session state is portable; AB19 is non-negotiable for first-party creator surfaces.

### 11.7 Autonomy Modes (the user's steering wheel)

| Mode | Agent Behavior | Suggestion Density (N13) | Default For |
|---|---|---|---|
| **Director** | Leads continuously: opens with strawman + plan + variants; surfaces next-best-action at every step; narrates progress; self-critiques; offers ≥3 ranked options per decision point. | ≥3 | P01 Solo Creator, P02 Showrunner, P05 Brand Producer, P12 Educator |
| **Operator** | Leads on request: when asked, proposes plan + variants; otherwise quiet. Suggestion density on-demand only. | ≥1 on demand | P14 Trust & Safety, P22 Platform Operator (interactive sessions), P34 Brand Steward |
| **Autopilot** | Runs end-to-end with checkpoints: agent picks the recommended option at each gate; user reviews at named checkpoints (publish, monetize, escalate). | 0 (chooses recommended) | P22 Platform Operator (batch), P24 Agentic Buyer (M2M), P28 Newsroom Ops |
| **Quiet** | Acts only when explicitly asked; no unsolicited proactivity; full state retained for instant wake. | 0 | P31 Sovereign / classified, regulated review sessions |

> **N15 invariant:** `unsolicited_proactivity_in_quiet = 0` and `silence_in_director > threshold = incident`. CI guards, telemetry alerts.

### 11.8 Behavior Lifecycle

```
proposal (ADR) ─► behavior schema (agent_behaviors/*.yaml) ─► subsystem implementation (SS01/SS02/SS00/SS20)
                                                                            │
                                              ┌─────────────────────────────┴─────────────────────────────┐
                                              ▼                                                           ▼
                                    surface UX implementation (S01–S05, S16, S21)               telemetry + dashboards (N11–N15, M##)
                                              │                                                           │
                                              ▼                                                           ▼
                                    autonomy-mode honoring (per persona default)              quarterly UX review + user-feedback loop
                                              │
                                              ▼
                                    status: provisioned → preview → beta → ga
```

Lifecycle rules:

1. **Status promotion** requires: schema + impl + telemetry + autonomy-mode coverage + UX review + accessibility audit + locale audit.
2. **No silent change.** Behavior contract changes are semver-major; old contract retained as deprecated alias for ≥1 cycle.
3. **No orphan behavior.** A behavior with no surface implementation or no telemetry for two cycles is deprecated.
4. **Anti-pattern catch.** Telemetry anti-pattern detectors (suggestion-density-too-low, question-density-too-high, irreversible-action, mode-violation) auto-page the owner.
5. **Memory hygiene.** Taste / brand / persona memory has retention windows, consent gates, export + delete UX, audit trail.

### 11.9 Behavior Governance

- **Source of truth:** `agent_behaviors/*.yaml` with schema + cross-reference validation in CI (`agent-behavior-registry`, `ab-to-surface-coverage-lint`, `ab-to-persona-default-mode-lint`, `ab-to-north-star-lint`, `autonomy-mode-honor-lint`).
- **Owners:** SS01 (intake / planning behaviors), SS02 (generation / critique / variant behaviors), SS00 (autonomy / continuity / cross-surface), SS20 (suggestion ranking / Performance Memory).
- **UX review cadence:** monthly behavior review (telemetry + user feedback + anti-pattern detector hits); quarterly autonomy-mode-honoring audit; annual full doctrine review.
- **External transparency:** the autonomy slider, suggestion provenance UX, memory consent UX, and reversal UX are documented in the public Trust Center (Q-trust, MT06 alignment).
- **Localization:** behavior ids never localize; one-liners, mode names, suggestion labels do; suggestion ranking respects locale + cultural QA (SS19).
- **Accessibility:** every behavior must be reachable via keyboard, screen reader, voice (S16), and mobile (S05); breach blocks GA promotion.
- **Privacy & memory:** taste / brand / persona memory has retention windows, consent gates, per-tenant isolation, export + delete UX, audit trail; cross-tenant memory transfer requires explicit ADR.

### 11.10 Sample Interactions (Director-Mode Transcripts)

These are **non-normative illustrations** of how the AB## doctrine renders in real sessions. They show the agent **leading**, **suggesting**, **narrating**, and **handing the wheel back** — never blank, never single-answer, never silent.

#### Sample 1 — Solo Creator opens Mobile (S05), one-line seed (AB01, AB02, AB05, AB09, AB17)

```
USER: "monday morning post about our new espresso blend"

AGENT (≤8s, AB01 + AB02):
  I sketched 3 directions while you were typing. Recommended pick: #2.

  ▸ #1  "Origin story" — 22s vertical, calm, latte-art b-roll, V/O Sara, hook: "before
        sunrise, in a Colombian valley…"  · est. $0.42 · ~6 min · brand-safe
  ▸ #2  "Taste-test reaction" ⭐ — 18s vertical, energetic, 3 baristas, hook: "we just
        tried it blind — watch face #2"  · est. $0.51 · ~7 min · matches your last
        3 wins (avg +38% retention)
  ▸ #3  "How-to / pour-over" — 24s, instructional, on-brand grade · est. $0.47 · ~8 min

  Plan for #2:  intent → script (Writer) → board (Director) → shoot (DP) → edit
  (Editor) → grade (Colorist) → master (S07) → publish IG/TT/YT-Shorts. Gates:
  brand-safety, accessibility, rights.

  Tap a card to refine. Or say "go #2", "mix #1 hook into #2", or "give me 3 more".

USER: "go 2 but use mike not sara"

AGENT (AB18 + AB17):
  Switched V/O to Mike. Kept everything else. Rendering shot 1/4 — ETA 5 min.
  ▸ pause   ▸ branch   ▸ go quiet
```

#### Sample 2 — Newsroom (S02), live story breaking (AB05, AB07, AB13, AB15, AB16)

```
USER: "we got the leaked memo. 3-min explainer for tonight."

AGENT (AB05 + AB07):
  Plan (live-news pack):
    1. Verify   ▸ source check (SS06) — needs 2 corroborating sources before we draft
    2. Draft    ▸ Writer + Researcher, 3 angles ranked
    3. Visual   ▸ document graphics (no synthetic faces — newsroom policy NL-news-v3)
    4. Review   ▸ Compliance + Editor-in-chief gate before publish
    5. Publish  ▸ web + app push + 30s vertical cutdown for social

  Constraints I'm flagging now:
    ⚠ Source #1 only — need a second to clear policy gate. I drafted outreach to
       2 known parallel sources; approve to send.
    ⚠ Memo contains PII on 4 individuals — auto-redact recommended.
    ⚠ Rights: memo is leaked, not licensed; we publish under journalism exemption
       (jurisdiction NL/EU) — Compliance will sign.

  Want me to start the draft in parallel, or hold until source #2 clears?

USER: "draft in parallel, hold publish"

AGENT (AB13 + AB16):
  3 angle drafts coming. Recommended: #1 "policy impact" over #2 "personality"
  because your last 5 explainers in this beat retained 22% better on impact framing
  (perf memory). #3 "timeline" for backup; cheaper to repurpose tomorrow.
  Sources cited: redacted_memo_2026-04-29.pdf, public statement A, public statement B.

AGENT (AB15, after draft):
  Self-critique: para 3 makes a causal claim source #1 doesn't fully support;
  I'd hedge the verb. Risks: defamation exposure on individual X if unhedged.
  Mitigation drafted; accept?
```

#### Sample 3 — Brand Producer wants 30 divergent ideas (AB10, AB14, AB22)

```
USER: "give me 30s of ideas for a holiday spot, anything weird"

AGENT (AB10, divergent mode, 30s budget):
  12 divergent strawmen, ranked by novelty × brand-fit × cost. Confidence on
  novelty 0.81; on brand-fit 0.74 (would shift if you tighten brand kit).

  ▸ A. Silent film, claymation, no logo until last frame  · novelty 0.92 · fit 0.61
  ▸ B. POV as the gift being unwrapped                     · novelty 0.88 · fit 0.79
  ▸ C. Family dinner where everyone speaks a different
       language, subtitles only                             · novelty 0.85 · fit 0.82
  ▸ D…L  (tap to expand)

  ▸ more divergent   ▸ converge on top 3   ▸ switch to Operator mode (I'll wait)

USER: "switch to operator. i'll come back."

AGENT (AB22 + AB23):
  Mode → Operator. State saved (session 7c1d). I'll stay quiet until you wake me.
  Tap any idea above to resume; or paste a reference and I'll fold it in.
```

#### Sample 4 — Sovereign / Quiet mode (AB22, AB23, N15)

```
USER: "quiet mode. i'll drive."

AGENT:
  Mode → Quiet. No suggestions, no narration. State retained.
  Wake words: "what would you do here?" · "give me options" · "exit quiet".

[ … user works for 40 minutes; agent sends zero proactive messages … ]

USER: "what would you do here?"

AGENT (AB06, on demand):
  Three next-best-actions for the current cut:
    ▸ Tighten the open by 1.2s — your usual 6s hook target.
    ▸ Replace the music bed — current cue clears NL only; you targeted EU+US.
    ▸ Add captions — accessibility gate not yet green.
  Pick or describe.
```

> **What every sample proves:** AB01–AB02 (no blank canvas), AB05 (visible plan), AB09 (≥3 ranked variants), AB13–AB16 (visible reasoning + confidence + self-critique + provenance), AB17 (narration with abort), AB18 (loss-free redirect), AB22–AB23 (autonomy honored), AB24 (always a path forward), N11–N15 (measurable).

### 11.11 Per-Behavior SLOs & Failure Modes

Every active `AB##` ships with a **measurable contract**: latency budget, output shape minimum, failure mode, and the anti-pattern detector that auto-pages the owner on breach. CI lint `agent-behavior-registry` enforces every row exists; telemetry guardrails in SS00 + SS20 enforce thresholds.

| AB## | Latency p95 (Director mode) | Min Output Shape | Failure Mode | Anti-Pattern Detector → Page |
|---|---|---|---|---|
| AB01 Proactive Briefing | ≤ 8 s text · ≤ 12 s image · ≤ 30 s video sketch | ≥ 3 ranked blueprints + 1 recommended | propose_strawman | `silence_at_session_start > 5s` → SS01 |
| AB02 Strawman-First | ≤ 8 s text · ≤ 30 s media | ≥ 1 strawman, reversible | propose_strawman | `clarifying_qs_before_strawman > 0` → SS01 |
| AB03 Bounded Clarifying Qs | ≤ 2 s | ≤ 3 Qs, each with default | ask_for_clarification | `qs_per_decision_point > 3` → SS01 |
| AB04 Reference Drop Intake | ≤ 5 s | acknowledgment + ≥ 2 use proposals | offer_two_paths | `reference_unused > 0` → SS01 |
| AB05 Plan-First | ≤ 6 s | structured plan w/ steps, owners, est. cost, est. time | propose_strawman | `task_dispatch_without_plan` → SS02 |
| AB06 Next-Best-Action | ≤ 2 s | 1–3 ranked actions w/ EV | offer_two_paths | `idle_after_state_change > 10s` → SS02 |
| AB07 Constraint Surfacing | ≤ 1 s after state change | flag + ≥ 2 options (relax / stay) | hand_back_wheel | `constraint_breach_without_warning` → SS02 |
| AB08 Skill Discovery | ≤ 3 s | ≥ 1 unsolicited capability suggestion | propose_strawman | `capability_blind_spot > 7d` → SS02 |
| AB09 Variant-First Delivery | within generation budget | ≥ 3 variants, ranked, diverse | offer_two_paths | `single_variant_returned` → SS02 |
| AB10 Divergent Ideation | ≤ 30 s budget | ≥ N strawmen, novelty score, ranking | propose_strawman | `divergence_score < 0.6` → SS02 |
| AB11 Inline Edit Suggestions | ≤ 2 s per element | per-element accept/reject | offer_two_paths | `bulk_edit_no_per_element` → SS02 |
| AB12 Worked Examples | ≤ 3 s | ≥ 1 reference + rationale | propose_strawman | `unexplained_recommendation` → SS02 |
| AB13 Visible Reasoning | inline, no extra latency | chosen vs. rejected w/ rationale | show_uncertainty | `decision_without_tradeoffs` → SS02 |
| AB14 Confidence + Uncertainty | inline | confidence band + "what would change my mind" | show_uncertainty | `recommendation_without_confidence` → SS02 |
| AB15 Convergent Self-Critique | ≤ 5 s before delivery | risks list + mitigations | show_uncertainty | `delivery_without_critic_pass` → SS02 |
| AB16 Suggestion Provenance | inline | basis tags (taste/brand/ref/perf/peer/policy) | show_uncertainty | `suggestion_without_provenance` → SS02 |
| AB17 Progress Narration | every 2 s during long-running | live status + ETA + abort | hand_back_wheel | `silence_during_run > 10s` → SS00 |
| AB18 Course-Correction Without Loss | ≤ 6 s to re-plan | new plan + diff (kept/dropped/regen) | hand_back_wheel | `state_loss_on_redirect > 1%` → SS00 |
| AB19 Cross-Surface Continuity | ≤ 3 s on surface-hop | full session resume w/ plan + suggestions | hand_back_wheel | `state_drift_across_surfaces > 1%` → SS00 |
| AB20 Taste Memory | inline | applied + visible review/edit UX | hand_back_wheel | `memory_applied_without_visibility` → SS20 |
| AB21 Multi-Modal | per-modality budget | parity across text/voice/sketch/timeline | offer_two_paths | `modality_capability_gap` → SS00 |
| AB22 Autonomy Slider | instant | mode badge + behavior change | hand_back_wheel | `mode_violation` (N15) → SS00 |
| AB23 Hand-the-Wheel-Back | instant | silence + state retained | hand_back_wheel | `proactive_msg_in_quiet > 0` (N15) → SS00 |
| AB24 Conversational Repair | ≤ 3 s | re-frame + ≥ 2 paths forward | offer_two_paths | `dead_end_or_loop` → SS01 |
| AB25 Stop / Undo / Replay / Branch | ≤ 1 s | per-action reversal, branch UX | hand_back_wheel | `irreversible_action` → SS00 |

> **Aggregate SLOs (cross-AB):** session-start → first-useful-output ≤ 30 s text/audio, ≤ 90 s video (N12); ≥ 99% session-state retention across redirect/mode-switch/surface-hop (N14); 0 unsolicited proactivity in Quiet mode; 0 silence-windows > 10 s in Director mode (N15).

---

## 12. Suggestion Engine (`SU##` — How Ranked, Diverse, Reversible Options Are Produced)

The Agent Interaction Doctrine (§11) **commits** to lead-with-options. This section says **how** those options are produced, ranked, diversified, provenance-tagged, latency-budgeted, and learned from. The engine is the back-end behind every `AB##` that ships ≥1 option (AB01, AB02, AB05, AB06, AB08, AB09, AB10, AB11, AB12, AB24). Its primary owner is **SS20 (Performance & Pricing Intelligence)** with co-ownership from **SS01 (Intent & Blueprint)** and **SS02 (Showrunner & Department Mesh)**, on the **SS00** spine.

> **Mission anchor:** MT10 (director-class agent partnership). **Pillar anchor:** PL-V10. **North-stars proved:** N11 (Suggestion Acceptance), N12 (Time-to-First-Useful-Output), N13 (Suggestion Density). **Quality anchors:** Q01 (latency), Q05 (deterministic replay), Q06 (reproducibility), Q08 (counterfactual coverage), Q11 (transcript completeness). **Behaviors served:** AB01, AB02, AB05–AB12, AB18, AB20, AB24.

### 12.1 Suggestion Engine Component Schema

```yaml
suggestion_component:
  id: SU01_candidate_generator
  one_liner: "string"
  family: [generate|score|diversify|rank|explain|govern|learn|recover|memory|budget]
  inputs: [intent|blueprint_state|brand_kit|taste_memory|perf_memory|references|policy_packs|cost_envelope|peer_blueprints|prior_session]
  outputs: [candidates|scored_candidates|diverse_set|ranked_list|rationale|provenance|incident]
  consumed_by: [AB##…]
  owner_subsystem: SS01|SS02|SS00|SS20
  latency_budget_ms: int
  quality: [Q##…]
  metrics: [N##…, M##…]
  failure_mode: hand_back | offer_two_paths | propose_strawman | open_incident
  status: ga|beta|preview|provisioned
  version: semver
```

### 12.2 Active Suggestion Engine Components (`SU01`–`SU12`)

| # | Component | Role | Consumed By | Owner | Latency p95 |
|---|---|---|---|---|---|
| **SU01** | **Candidate Generator** | Produces a wide pool of raw options from intent + blueprint state + references + brand + taste memory + peer blueprints. Tunable breadth (Director: wide; Operator: narrow; Autopilot: 1 + alternates). | AB01, AB02, AB09, AB10 | SS02 | 4 s |
| **SU02** | **Diversity Critic** | Filters near-duplicates and enforces meaningful divergence across angle / hook / tone / format / cost / locale. Configurable diversity threshold per surface and persona. | AB09, AB10, AB12 | SS02 | 800 ms |
| **SU03** | **Ranking Model** | Scores candidates against expected outcome using Performance Memory (per-cohort, per-surface, per-persona); calibrated; explainable; recallable. | AB06, AB09 | SS20 | 1 s |
| **SU04** | **Constraint Filter** | Drops candidates that breach cost envelope, time budget, rights coverage, accessibility floor, or policy pack (never-waivables in Q##). Always returns ≥1 admissible option or escalates with `propose_strawman`. | AB07, AB09 | SS00 | 500 ms |
| **SU05** | **Provenance Annotator** | Tags every surviving candidate with its basis (taste / brand / reference / performance / peer / policy / cost) for AB16. Required on every UI render. | AB16 | SS00 | 200 ms |
| **SU06** | **Confidence Calibrator** | Attaches a calibrated confidence band + a "what would change my mind" sensitivity note to each ranked recommendation. | AB14 | SS20 | 300 ms |
| **SU07** | **Rationale Composer** | Generates the human-readable explanation: why #1 over #2, what tradeoffs were considered, what was rejected and why. Must reference SU05 provenance. | AB13, AB12 | SS02 | 1 s |
| **SU08** | **Next-Best-Action Planner** | At every state change / decision point / critic verdict, produces 1–3 ranked next-best-actions (including non-obvious "switch tactic" / "wait for source" / "ask user" options). | AB06, AB07, AB08 | SS01 | 1.5 s |
| **SU09** | **Course-Correction Re-Planner** | On user redirect / mid-flight change, computes the minimal-loss re-plan: what is kept, dropped, regenerated, branched; preserves session state ≥99% (N14). | AB18, AB25 | SS01 | 4 s |
| **SU10** | **Suggestion Memory Loop** | Records every shown option set + user choice + outcome metric; updates Performance Memory + Taste Memory; respects consent + retention windows; per-tenant isolated. | AB11, AB20 | SS20 | async (≤ 60 s ingest) |
| **SU11** | **Anti-Pattern Detector** | Real-time guardrails for §11.5 anti-patterns: blank canvas, single answer, interrogation, silent worker, hidden reasoning, irreversible action, mode violation (N15). Auto-pages owner on breach. | All AB## | SS00 | streaming |
| **SU12** | **Mode-Aware Output Shaper** | Final pass that conforms output to the user's autonomy mode (Director / Operator / Autopilot / Quiet); strips proactivity in Quiet, enforces ≥3 ranked options in Director, picks-recommended in Autopilot. | AB22, AB23, all AB## | SS00 | 100 ms |

### 12.3 Forward-Looking Components (V3+ — provisioned)

- **SU13 Predictive Pre-Warmer** — anticipates next blueprint and pre-generates candidates before the session opens (powers AB26).
- **SU14 Multi-User Consensus Mediator** — merges divergent option sets from multiple human directors into a consensus-ranked recommendation set (powers AB28).
- **SU15 Long-Horizon Continuity Memory** — retains session intent + obligations across multi-week / multi-season productions (powers AB29).
- **SU16 Negotiated-Autonomy Proposer** — proposes mode upgrades / downgrades based on routine detection + risk assessment (powers AB30).

### 12.4 End-to-End Pipeline

```
intent / state-change ─► SU01 Candidate Generator ─► SU04 Constraint Filter
                              │                              │
                              ▼                              ▼
                        SU02 Diversity Critic        (drops + escalations)
                              │
                              ▼
                        SU03 Ranking Model ─► SU06 Confidence Calibrator
                              │                       │
                              ▼                       ▼
                        SU05 Provenance Annotator ─► SU07 Rationale Composer
                              │
                              ▼
                        SU12 Mode-Aware Output Shaper ─► render to user (AB##)
                              │
                              ▼
                        SU11 Anti-Pattern Detector (streaming guardrails)
                              │
                              ▼
                        user choice / outcome ─► SU10 Suggestion Memory Loop
                                                        │
                                                        ▼
                                            updates Perf Memory + Taste Memory
                                                        │
                                                        ▼
                                                  next session better
```

### 12.5 Coverage Matrix (No Gaps)

| Axis | Coverage |
| --- | --- |
| **Behavior** | every AB## that ships ≥1 option in §11.2 lists ≥1 SU## as its producer |
| **Family** | generate · score · diversify · rank · explain · govern · learn · recover · memory · budget |
| **Owner subsystem** | SS01 (intake / re-plan), SS02 (generate / diversify / rationale), SS00 (filter / shape / detect), SS20 (rank / calibrate / memory) |
| **North-star** | every SU## references ≥1 of N11–N15 (interaction) and ≥1 outcome N## (e.g., N03 time-to-finished, N09 perf-memory lift) |
| **Quality bar** | latency, reproducibility, calibration, diversity, provenance, reversibility |
| **Autonomy mode** | SU12 enforces mode honor (Director / Operator / Autopilot / Quiet); CI lint `autonomy-mode-honor-lint` |

### 12.6 Anti-List (Engine Refusals)

The Suggestion Engine **must not**:

- Return a single, unranked option to a Director-mode surface (breaches AB09, N13).
- Strip provenance from a rendered suggestion (breaches AB16; CI fails on SU05 absence).
- Apply Taste Memory without a visible review / opt-out UX (breaches AB20, Q-privacy).
- Propose a candidate that breaches a never-waivable Q## or a hard-no `NG##` (SU04 must drop or escalate).
- Send proactive output in Quiet mode (breaches AB22 / AB23 / N15; SU12 enforces; SU11 detects breach).
- Re-plan on user redirect with > 1% session-state loss (breaches AB18 / N14).
- Discard rejected candidates without logging — SU10 records every shown option set for replay + audit.
- Optimize for engagement at the expense of N04 Trust Capital Index (breaches §8.6 anti-metrics).

### 12.7 Engine Invariants

- **Reproducibility.** Same intent + same context + same seeds → equivalent option set (Q05/Q06; deterministic replay via SS02 transcripts).
- **Always-admissible.** SU04 returns ≥1 admissible option or escalates with `propose_strawman` + a path forward (no dead-ends, AB24).
- **Provenance-required.** No rendered option lacks SU05 tags; CI lint `suggestion-provenance-lint` enforces.
- **Calibration-published.** SU03 + SU06 calibration curves are inspectable in Trust Center (Q-trust); recalibrated quarterly.
- **Memory-consented.** SU10 + Taste Memory honor per-tenant retention, consent gates, export + delete UX, audit trail.
- **Latency-budgeted.** Each SU## has a p95 budget (12.2); aggregate session-start → first-useful-output meets N12 (≤30 s text/audio, ≤90 s video).
- **Mode-honored.** SU12 + SU11 enforce N15 (autonomy-mode honored); breach = incident.
- **Replayable.** Every option set + choice + outcome is replayable from SS00 evidence pack + SS02 transcript.

### 12.8 Engine Lifecycle

```
proposal (ADR) ─► SU schema (suggestion_engine/*.yaml) ─► subsystem implementation
                                                                  │
                            ┌─────────────────────────────────────┴──────────────────────────────┐
                            ▼                                                                    ▼
                      AB## binding (every behavior lists its SU##)                     telemetry + dashboards (N11–N15, Q##)
                            │                                                                    │
                            ▼                                                                    ▼
                      mode-honor verification (SU12 + SU11)                           quarterly calibration + UX review
                            │
                            ▼
                  status: provisioned → preview → beta → ga
```

Lifecycle rules:

1. **Add an AB## that ships options → must bind to ≥1 SU##.** CI `ab-to-su-coverage-lint` blocks otherwise.
2. **Add an SU## → must declare owner subsystem, latency budget, failure mode, metrics.** CI `suggestion-engine-registry` validates schema.
3. **No silent ranking change.** Ranking model swaps + threshold changes require ADR + calibration publication.
4. **No silent memory change.** SU10 retention / scope changes require ADR + user-visible notice.
5. **Anti-pattern budgets.** SU11 detector budgets are tuned per surface + persona; budget changes require PR.
6. **Calibration cadence.** SU03 + SU06 recalibrated quarterly against blind held-out outcomes; published to Trust Center.

### 12.9 Engine Governance

- **Source of truth:** `suggestion_engine/*.yaml` with schema + cross-reference validation in CI.
- **Owners:** SS20 (rank / calibrate / memory loop), SS02 (generate / diversify / rationale), SS01 (intake / re-plan / next-best-action), SS00 (filter / mode-shape / anti-pattern detector).
- **CI lint jobs (added):** `suggestion-engine-registry`, `ab-to-su-coverage-lint`, `suggestion-provenance-lint`, `suggestion-calibration-lint`.
- **Cadence:** weekly engine ops pulse (latency, accept rate, anti-pattern hits); monthly calibration review; quarterly Trust Center publication of calibration curves + acceptance rates per surface.
- **Privacy & memory:** SU10 + Taste Memory governed by SS14 (Rights, Consent & Provenance) and SS15 (Policy & Safety); cross-tenant memory transfer requires explicit ADR.
- **Localization:** SU01 candidate generation + SU02 diversity critic respect locale + cultural QA (SS19); ranking models segmented per region/language to avoid global-mean homogenization.
- **Accessibility:** every rendered option set must pass keyboard / screen-reader / voice (S16) / mobile (S05) reachability before GA promotion.

---

## 13. Audit Closure Addendum (added 2026-01-08)

> Additive section closing audit findings G3, G4, G6, G15, G16, G17, G18, C1, C2, OPP-002. None of the existing MT##, PL-V##, persona, surface, or N## IDs are altered; this section adds matrices, defaults, and reword pointers.

### 13.1 MT04 / MT05 — reword pointers per ADR-0003 / ADR-0002

The phrasing of MT04 and MT05 in §1.2 stands as-is for stability of the append-only IDs. The **operational interpretation** is updated by ADR:

- **MT04** ("Monetization is a first-class output, designed alongside the asset") — read as *"designed into the asset record from creation (`pathway_id` non-null from WK05), executed at PH04 once Stripe Connect, tax, and payouts are live."* See [ADR-0003](adrs/ADR-0003-monetization-spine-timing.md).
- **MT05** ("Closed performance loop") — the loop's evidence surface is split into a public manifest and a private pack per [ADR-0002](adrs/ADR-0002-evidence-pack-split.md); MT07 (provenance by default) is honored by the public manifest, MT05's reproducibility obligation is honored by the private pack.

### 13.2 Default Autonomy Mode per Persona (closes G15)

Bound to AB22 (Autonomy Slider) and N15 (Autonomy-Mode Honored). User can override at any time; this is the *default* the system enters on first session.

| Persona | Default mode (S05 mobile/quick) | Default mode (S06 web studio) | Default mode (S07 long-form) | Rationale |
|---|---|---|---|---|
| **P01 Hands-on Creator** | Director | Director | Director | Wants leadership + speed |
| **P02 Brand Lead / Solo Founder** | Operator | Operator | Autopilot | Delegates execution, reviews at checkpoints |
| **P03 Studio Producer** | Operator | Operator | Operator | Skilled hand; agent assists |
| **P04 Agency Strategist** | Director | Director | Director | Wants ranked options always |
| **P05 Operator** | Operator | Operator | Director | Volume work; Director engaged when stakes rise |
| **P06 Educator** | Director | Director | Director | Pedagogy needs scaffolding |
| **P07 Brand Marketer** | Autopilot | Operator | Operator | Approves runs, light steering |

Quiet mode is **never a default** — it is opt-in per session, scoped by [ADR-0001](adrs/ADR-0001-quiet-mode-vs-provenance-visible.md).

### 13.3 Q##↔SLO## Quality Acceptance Matrix (closes G16)

Maps each quality dimension Q## (§6.2) to the production SLO## (07-OPS §4) that proves it in production. CI `quality-slo-coverage-lint` blocks merge of any Q## without a bound SLO##.

| Q## | Quality dimension | Bound SLO## | Acceptance threshold |
|---|---|---|---|
| Q01 | Sensory coherence | SLO-Q01-PCT | ≥ 95% reviewer pass on golden set, weekly |
| Q02 | Narrative integrity | SLO-Q02-PCT | ≥ 90% pass on Editor agent rubric |
| Q03 | Brand fit | SLO-Q03-PCT | ≥ 95% on tenant-provided brand kit conformance |
| Q04 | Technical fidelity | SLO-Q04-LUFS / SLO-Q04-RES | LUFS ±0.5, resolution ≥ requested |
| Q05 | Cultural sensitivity | SLO-Q05-PCT | 100% pass on locale-specific guardrail (SS19) |
| Q06 | Safety verdict | SLO-Q06-PCT | 100% pass; any miss = SEV2 |
| Q07 | Provenance integrity | SLO-Q07-PCT | 100% C2PA-signed (EVP-PUBLIC), 100% encrypted (EVP-PRIVATE) |
| Q08 | Accessibility | SLO-Q08-A11Y | 0 WCAG 2.2 AA violations on shipped UC## |
| Q09 | Cost-per-output | SLO-Q09-USD | within blueprint ceiling, see BC16 |
| Q10 | Latency | SLO-Q10-MS | per-surface target, see 07-OPS §4 |
| Q11 | Originality / non-derivation | SLO-Q11-PCT | embedding-distance ≥ threshold from training-data nearest neighbor |
| Q12 | Reproducibility | SLO-Q12-PCT | 100% reproducible from EVP-PRIVATE within 30 days |

(Q13+ to be filled per §6.3 forward-looking dimensions.)

### 13.4 P×S×SS Coverage Matrix (closes G17)

Confirms every active Persona reaches every shipped Surface via at least one Subsystem path. CI `persona-surface-subsystem-coverage-lint` validates this against the catalogs.

| | S05 mobile | S06 web studio | S07 long-form | S16 voice |
|---|---|---|---|---|
| **P01** | SS01→SS02→SS04 | SS01→SS02→SS03→SS05 | SS01→SS02→SS03→SS05→SS06 | SS01→SS02 (voice intake) |
| **P02** | SS01→SS02 | SS01→SS02→SS04 | SS01→SS02→SS03→SS05 | SS01 (voice intake) |
| **P03** | SS04 (review only) | full mesh | full mesh | n/a |
| **P04** | SS01→SS02 | SS01→SS02→SS04 | SS01→SS02→SS04 | n/a |
| **P05** | full mesh | full mesh | full mesh | full mesh |
| **P06** | SS01→SS02 | SS01→SS02→SS03→SS05 | SS01→SS02→SS03→SS05→SS06 | SS16 |
| **P07** | SS01→SS02 | SS01→SS02→SS04 | SS01→SS02→SS04 | n/a |

Cells named `n/a` are explicit non-coverage and excluded from the lint denominator.

### 13.5 N21 — Accessibility Pass Rate (added; closes G18)

Append to §10.2 N## catalog:

- **N21 Accessibility Pass Rate** — % of UC## components shipping with zero WCAG 2.2 AA violations as measured by axe-core in CI per [BC07/BC08](10-BUILD_PLAN.md). **Target: 100% by PH02 GA, maintained thereafter.** Surface: all S##. Owner: POD09 (Design-System). Bound to Q08, SLO-Q08-A11Y.

### 13.6 Cost Transparency Surface (closes OPP-002)

Forward note: every studio surface (S06, S07) renders a live cost meter (`UC0xx CostMeter`, see 09-FRONTEND_DESIGN §8 catalog) that shows accumulated cost-to-current-state vs. blueprint ceiling. Reduces user surprise on bill day; binds to MT04 transparency commitment. Implementation tracked in `delivery/backlog/Q1-PH02-cost-meter-ui.md`.

### 13.7 Cross-References

- [ADR-0000](adrs/ADR-0000-ss00-spine-contract.md), [ADR-0001](adrs/ADR-0001-quiet-mode-vs-provenance-visible.md), [ADR-0002](adrs/ADR-0002-evidence-pack-split.md), [ADR-0003](adrs/ADR-0003-monetization-spine-timing.md)
- [10-BUILD_PLAN §8 (flag registry), §9 (audit closure)](10-BUILD_PLAN.md)


# 02 — System Architecture

> 🟢 **In plain English.** This doc is **the technical anatomy of the whole system** — the major layers (planes), the pieces of software inside them (components), the contracts they talk through, the events they fire, the data stores they share, and the rules they all must obey. The product surfaces from doc 01 talk to the system *only* through versioned contracts defined here. The single most important idea: **the Orchestration Brain (the model-routing conductor) is the moat — not any individual AI model**. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

Architecture is **engineered**, not drawn. Every plane, contract, boundary, runtime pattern, and cross-cutting concern is a **first-class artifact** with stable IDs, owners, SLOs, blast-radius bounds, and CI-enforceable invariants. Surfaces (§4 in 01-VISION) decouple from the core via versioned contracts; the **Orchestration Brain** is the moat, not any single model. Diagrams are derived from the registry, never the source of truth.

This document defines: planes (`PL##`), components (`CMP##`), contracts (`C##`), boundaries (`B##`), runtime patterns (`RP##`), data stores (`DS##`), event channels (`EV##`), deployment topologies (`DT##`), cross-cutting concerns (`XC##`), and architectural invariants (`AI##`). All catalogs are stable IDs that never rename.

---

## 1. Architecture Schema (Contract for Every Component)

```yaml
component:
  id: CMP07_blueprint_compiler              # stable slug, never renamed
  plane: PL02_orchestration_brain
  family: [edge|orchestration|generation|knowledge|media|distribution|monetization|control|data|observability|security]
  responsibility: "string"                  # one sentence, falsifiable
  owner: persona_id                         # §3 of 01-VISION
  contracts:
    in:  [C##…]                             # versioned input contracts
    out: [C##…]                             # versioned output contracts
  depends_on: [CMP##…]                      # only via declared contracts
  consumed_by: [CMP##…]
  data_stores: [DS##…]
  events:
    publishes: [EV##…]
    subscribes: [EV##…]
  runtime_patterns: [RP##…]
  slo:
    availability: 99.9|99.95|99.99
    p50_latency_ms: int
    p99_latency_ms: int
    throughput: "string"
    durability: "11_9s|9_9s|n/a"
  scaling:
    horizontal: yes|no
    stateful: yes|no
    sharding_key: "string|none"
  failure_modes: [...]
  blast_radius: tenant|region|surface|global
  cross_refs:
    surfaces: [S##…]                        # 01-VISION §4
    use_cases: [U##…]                       # 01-VISION §5
    quality:   [Q##…]                       # 01-VISION §6
    moats:     [D##…]                       # 01-VISION §7
    metrics:   [M##…]                       # 01-VISION §8
    exclusions:[X##…]                       # 01-VISION §9
  status: ga|preview|provisioned|sunsetted
  version: semver
  adr_refs: [ADR-####]
  last_reviewed: date
```

> **Invariants:** every component is **owned, contracted, observed, scoped, and replaceable**. No component is reachable except via a declared contract; no contract changes incompatibly without semver + deprecation; no component scales beyond its declared blast radius.

---

## 2. Architectural Planes (`PL##`)

The system is organized into **9 planes**. Each plane is a coherent boundary; cross-plane traffic only flows on declared contracts.

| # | Plane | Purpose | Key Components |
|---|---|---|---|
| **PL01** | **Edge / Surface** | Terminate users, agents, partners; enforce identity, residency, rate limits | CMP01–CMP06 |
| **PL02** | **Orchestration Brain** | Intent → blueprint → dispatch → critique → publish (the moat) | CMP07–CMP14 |
| **PL03** | **Generation Fabric** | Pluggable model routing across modalities; capability registry | CMP15–CMP22 |
| **PL04** | **Knowledge & Memory** | Project / brand / persona / performance / rights / provenance graphs | CMP23–CMP30 |
| **PL05** | **Media Processing** | Render farm, NLE, color, audio mastering, 3D / real-time, QC, provenance signing | CMP31–CMP40 |
| **PL06** | **Distribution & Monetization** | Publishers, ad/sponsor/affiliate ops, marketplace, analytics ingest | CMP41–CMP48 |
| **PL07** | **Control Plane** | Tenancy, identity, RBAC/ABAC, billing, policy packs, feature flags, secrets, model registry | CMP49–CMP56 |
| **PL08** | **Data Plane** | Postgres, ClickHouse, object store, Redis, vector, graph, search, lakehouse | CMP57–CMP64 |
| **PL09** | **Observability & Trust** | Traces, logs, metrics, lineage, audit, provenance verification, incident management | CMP65–CMP72 |

### 2.1 High-Level Topology (Derived View)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  PL01  EDGE / SURFACE                                                        │
│  Web Studio · Director Console · Mobile · Public API · Agent API · Partner   │
│         tRPC (internal) · GraphQL (partners) · REST/Webhooks (publishers)    │
└──────────────────┬─────────────────────────────────────────┬─────────────────┘
                   │ C01 intent/brief        C02 collab ops │ WebRTC / WS
┌──────────────────▼──────────┐                ┌─────────────▼────────────────┐
│  Edge / BFF (Next.js RSC)   │                │ Realtime Collab Hub          │
│  Identity · WAF · Residency │                │ (Yjs / Liveblocks)           │
└──────────────────┬──────────┘                └─────────────┬────────────────┘
                   │ C03 signed_intent                       │ C04 collab_state
                   ▼                                         ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│  PL02  ORCHESTRATION BRAIN                                                   │
│  Intent Modeler → Blueprint Compiler → Showrunner → Department Agents        │
│  → Planner/Executor → Critic Loop → Publish/Monetize Coordinator             │
└──────────────────┬─────────────────┬─────────────────────┬──────────────────┘
                   │ C05 blueprint   │ C06 dispatch        │ C12 verdict
                   ▼                 ▼                     ▼
┌──────────────────────┐  ┌──────────────────────────┐  ┌────────────────────┐
│  PL04 KNOWLEDGE      │  │  PL03 GENERATION FABRIC  │  │  PL05 MEDIA PROC.  │
│  Project · Brand ·   │  │  Model Router · Capability│  │ Render · NLE ·     │
│  Persona · Perf ·    │  │  Registry · Style Memory ·│  │ Color · Audio ·    │
│  Rights · Provenance │  │  Seed Layer · Self-host  │  │ 3D · QC · C2PA Sign│
└──────────┬───────────┘  └──────────┬───────────────┘  └─────────┬──────────┘
           │ C07 context             │ C08 model_call            │ C09 asset
           ▼                         ▼                            ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│  PL06  DISTRIBUTION & MONETIZATION                                           │
│  Publishers · Ad/Sponsor/Affiliate Ops · Marketplace · Analytics Ingest      │
└──────────────────┬─────────────────────────────────────────┬─────────────────┘
                   │ C10 publish_request          C11 monetize_event           
                   ▼                                         ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│  PL07 CONTROL  ·  PL08 DATA  ·  PL09 OBSERVABILITY & TRUST                   │
│  Tenancy · Identity · RBAC · Policy Packs · Model Registry · Audit · Lineage │
│  Postgres · ClickHouse · S3/R2 · Redis · pgvector/Qdrant · Neo4j · OpenSearch│
│  OTel · Tempo · Loki · Mimir · Sentry · C2PA Verifier · Incident Mgmt        │
└──────────────────────────────────────────────────────────────────────────────┘
```

> Diagram is **derived** from `architecture/components/*.yaml` + `architecture/contracts/*.yaml`. CI regenerates it; drift fails the build.

---

## 3. Component Catalog (`CMP##`)

Each component below has a full record in `architecture/components/*.yaml`. Catalog is registry, not spec.

### 3.1 PL01 — Edge / Surface

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP01** | Edge Gateway (Cloudflare + WAF) | Terminate TLS, WAF, bot mgmt, rate limit, residency routing | C00 ingress |
| **CMP02** | BFF (Next.js RSC + Edge Functions) | Surface-specific aggregation, auth context, response shaping | C01 intent/brief, C03 signed_intent |
| **CMP03** | Realtime Collab Hub (Yjs / Liveblocks) | Multi-user CRDT collab on briefs, blueprints, edits | C02 collab_op, C04 collab_state |
| **CMP04** | Public API (GraphQL/REST) | Partner + publisher facing, versioned, OpenAPI/GraphQL schema | C20 partner_api |
| **CMP05** | Agent API (signed M2M) | Programmatic agent ingress with signing + reputation | C21 agent_call |
| **CMP06** | Mobile Client BFF | Mobile-optimized projection of CMP02 | C01 intent/brief |

### 3.2 PL02 — Orchestration Brain

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP07** | **Intent Modeler** | Parse creative + commercial + emotional intent; classify | C01 → C30 intent_record |
| **CMP08** | **Blueprint Compiler** | Compile structured production plan (story, shots, audio, pacing, hook, CTA, distribution, monetization) | C30 → C05 blueprint |
| **CMP09** | **Showrunner Agent** | Top-level coordinator across department agents | C05 → C06 dispatch |
| **CMP10** | **Department Agents** | Writer, Director, DP, Designer, Editor, Colorist, Sound, Composer, VO, Marketer, SEO, Thumbnailer, Analyst, Compliance, Rights | C06 → C08 model_call |
| **CMP11** | **Planner / Executor** | Hierarchical plan with budgeted tool/model calls, deterministic replay | C06 → C40 trace |
| **CMP12** | **Critic Loop** | Adversarial critics (narrative, visual, audio, brand, factual, policy); auto-revise | C09/C31 → C12 verdict |
| **CMP13** | **Publish/Monetize Coordinator** | Bind verified asset → publishers + monetization activations | C12 → C10/C11 |
| **CMP14** | **Workflow Engine (Temporal)** | Long-running, durable orchestration, retries, timers, sagas | internal |

### 3.3 PL03 — Generation Fabric

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP15** | **Model Router** | Capability/cost/latency-aware routing across vendors + self-host | C08 model_call |
| **CMP16** | **Capability Registry** | Declared capabilities (length, res, fps, lang, style, license, cost, latency) | C50 capability |
| **CMP17** | **Style Memory** | LoRAs/adapters for brand, persona, character, voice consistency | C51 style_ref |
| **CMP18** | **Deterministic Seed Layer** | Reproducibility for regen / version control / audit | C52 seed |
| **CMP19** | **Self-Hosted Inference Cluster** | Llama 3.x, Qwen 2.5, SDXL/Flux, MusicGen, Whisper on H100/H200 | C08 |
| **CMP20** | **Vendor Adapters** | Frontier APIs behind a uniform contract | C08 |
| **CMP21** | **Safety Pre-Filter** | Pre-gen classifiers (CSAM, weapons, election, hate, likeness) | C53 safety_verdict |
| **CMP22** | **Mid-Gen Guards** | Streaming-time interruption on policy / prompt-injection / leakage | C53 |

### 3.4 PL04 — Knowledge & Memory

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP23** | **Project Memory** | Briefs, blueprints, assets, versions, decisions, traces | C07 context |
| **CMP24** | **Brand & Persona Graph** | Visual identity, tone, do/don'ts, talent likeness rights | C07 |
| **CMP25** | **Performance Memory** | Published asset → real-world metrics → retraining signal | C07 |
| **CMP26** | **Rights & Consent Registry** | Source, license, consent, sync rights, training-data lineage | C60 rights_check |
| **CMP27** | **Provenance Ledger** | C2PA chain, claim graph, redistribution terms | C61 provenance |
| **CMP28** | **Trend & Audience Intelligence** | Platform-specific trends, topic clusters, audience modeling | C07 |
| **CMP29** | **Vector + Hybrid Index** | pgvector + Qdrant + OpenSearch fusion | C70 retrieval |
| **CMP30** | **Knowledge Graph (Neo4j)** | Brand / persona / character / IP relations | C70 |

### 3.5 PL05 — Media Processing

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP31** | **Render Farm Orchestrator** | GPU pool scheduling (Modal/RunPod/CoreWeave + on-prem) | C80 render_job |
| **CMP32** | **NLE Pipeline** | FFmpeg + Remotion frame-server; programmatic edit, transitions, motion graphics | C81 timeline |
| **CMP33** | **Color & Finish** | OCIO/ACES, LUTs, broadcast-safe gamut | C82 grade |
| **CMP34** | **Audio Mastering** | Dialogue cleanup, music ducking, LUFS targets per platform | C83 master |
| **CMP35** | **3D / Real-Time Engine Bridge** | UE5 (MetaHuman/Nanite/Lumen), Three.js/R3F, Babylon, Bevy | C84 scene |
| **CMP36** | **Captioning & Localization** | ASR + MT + cultural QA, subtitle pack, dub pack | C85 locale_pack |
| **CMP37** | **Format Variants Mux** | Per-platform aspect/length/codec encoding ladder | C86 variant |
| **CMP38** | **QC Gate** | Sync, loudness, gamut, captions, factual, policy, a11y minimum | C12 verdict |
| **CMP39** | **C2PA Provenance Signer** | Sign every output asset with provenance manifest | C61 |
| **CMP40** | **Asset Service** | Versioned asset store with lineage, deltas, reproducibility refs | C09 asset |

### 3.6 PL06 — Distribution & Monetization

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP41** | **Publisher Adapters** | YouTube, TikTok, IG, X, Spotify, Apple, Meta Ads, Google Ads, web/CTV | C10 publish_request |
| **CMP42** | **Ad / Sponsor Slot Engine** | Slot detection, dynamic insertion, sponsor matching, brief→integration | C11 monetize_event |
| **CMP43** | **Affiliate Engine** | Link generation, attribution, payout reconciliation | C11 |
| **CMP44** | **Marketplace / Storefront** | Direct sales, subscriptions, licensing, sync rights | C11 |
| **CMP45** | **Sponsor Brief Inbox** | Brand brief intake, blueprint integration, disclosure pack | C11 |
| **CMP46** | **Analytics Ingest** | Pulls platform metrics back into Performance Memory | C90 analytics_event |
| **CMP47** | **Payout Service** | KYC/AML/sanctions, multi-currency, multi-rail (creators, agents, partners) | C91 payout |
| **CMP48** | **Disclosure Enforcer** | FTC/ASA/EU disclosure tagging on monetized content | C92 disclosure |

### 3.7 PL07 — Control Plane

| # | Component | Responsibility | Key Contracts |
|---|---|---|---|
| **CMP49** | **Tenancy Service** | Workspace, project, role, asset-level isolation, residency | C100 tenant |
| **CMP50** | **Identity & SSO** | OIDC SSO, SCIM, WebAuthn, Cloudflare Access, agent identity | C101 auth |
| **CMP51** | **AuthZ (OPA/Rego)** | RBAC + ABAC; surface- and contract-aware policies | C102 authz |
| **CMP52** | **Billing & Metering** | Per-tenant, per-surface, per-model, per-render metering | C103 meter |
| **CMP53** | **Policy Pack Service** | Per-region / per-vertical packs (D16, D37); never-waivable enforcement | C53/C92 |
| **CMP54** | **Feature Flags (OpenFeature/GrowthBook)** | Surface- and tenant-scoped rollouts, kill switches | C104 flag |
| **CMP55** | **Secrets & KMS (Vault)** | KMS-managed keys, short-lived creds, signed agent keys | internal |
| **CMP56** | **Model & Capability Registry** | Versioned model artifacts, eval scores, license terms, attestations | C50 |

### 3.8 PL08 — Data Plane

| # | Component | Responsibility |
|---|---|---|
| **CMP57** | Postgres 16 (control plane OLTP) | Tenancy, identity, billing, blueprints, registry |
| **CMP58** | ClickHouse | Analytics, telemetry, performance memory queries |
| **CMP59** | S3 / R2 / GCS Object Store | Raw + intermediate + final media |
| **CMP60** | Redis | Queues, cache, rate limits, leases |
| **CMP61** | pgvector + Qdrant | Embeddings, semantic + retrieval-augmented context |
| **CMP62** | Neo4j | Brand / persona / IP / character graph |
| **CMP63** | OpenSearch | Lexical + hybrid search across knowledge |
| **CMP64** | Lakehouse (Iceberg/Delta) | Cold + analytical + lineage store; training-data residency |

### 3.9 PL09 — Observability & Trust

| # | Component | Responsibility |
|---|---|---|
| **CMP65** | OpenTelemetry Collector | Unified traces / logs / metrics |
| **CMP66** | Tempo / Loki / Mimir | Trace / log / metric storage |
| **CMP67** | Sentry | Error tracking, release health |
| **CMP68** | Grafana | Dashboards, SLO boards, exec views |
| **CMP69** | Lineage Service | Blueprint → model calls → assets → publishes |
| **CMP70** | Audit Service | Immutable audit log; regulator export |
| **CMP71** | C2PA Verifier | Public + internal provenance verification |
| **CMP72** | Incident Manager | On-call, severity, blast-radius, post-incident review |

### 3.10 Forward-Looking (Provisioned, Not Yet GA)

| # | Component | Status |
|---|---|---|
| **CMP73** | Live Generative Channel Engine | provisioned (gates: D21, M95) |
| **CMP74** | Per-Viewer Personalization Renderer | provisioned (gates: privacy + bias audits) |
| **CMP75** | Edge / On-Device Inference Plane | provisioned (gates: D46, X70) |
| **CMP76** | Synthetic Talent Franchise Service | provisioned (D39; non-news only, X67) |
| **CMP77** | Federated Tenant Fine-Tune Service | provisioned (gated by X71 reversal) |
| **CMP78** | Standards Interop Bridge (open formats) | provisioned (D30, D35) |
| **CMP79** | External Red-Team & Bounty Bridge | provisioned (Q-never-waivables) |
| **CMP80** | Energy & Carbon Accounting | provisioned (M58–M60) |

---

## 4. Contracts (`C##`) — The Decoupling Layer

Surfaces decouple from the core via versioned contracts. **Every cross-component call goes through a contract.** No exceptions.

### 4.1 Contract Schema

```yaml
contract:
  id: C05_blueprint
  family: [intent|orchestration|generation|asset|publish|monetize|knowledge|control|telemetry]
  shape: protobuf|json_schema|graphql_sdl|openapi
  transport: grpc|http|tRPC|graphql|nats|kafka
  versioning: semver
  back_compat: minor_safe|breaking_only_in_major
  deprecation_window_months: 12 (public) | 6 (internal)
  owners: [persona_id]
  consumers: [CMP##…]
  producers: [CMP##…]
  schema_ref: "path/to/schema"
  invariants: [...]
  sla:
    availability: 99.9|99.95|99.99
    p99_ms: int
  cross_refs: { surfaces, use_cases, quality, metrics, exclusions }
  status: ga|preview|provisioned|sunsetted
  version: semver
```

### 4.2 Active Contract Catalog

| # | Contract | Producers → Consumers | Notes |
|---|---|---|---|
| **C00** | ingress | CMP01 → CMP02/CMP04/CMP05 | TLS, WAF, residency tagging |
| **C01** | intent / brief | CMP02 → CMP07 | user-facing |
| **C02** | collab_op (CRDT) | CMP02 → CMP03 | Yjs op format |
| **C03** | signed_intent | CMP02 → CMP07 | server-side normalized |
| **C04** | collab_state | CMP03 → CMP02 | snapshot + delta |
| **C05** | blueprint | CMP08 → CMP09/CMP12 | structured production plan |
| **C06** | dispatch | CMP09 → CMP10 | per-department task |
| **C07** | context (knowledge) | CMP23–CMP30 → orchestration | retrieval + memory |
| **C08** | model_call | CMP10 → CMP15 → vendors/CMP19 | uniform model API |
| **C09** | asset | CMP31–CMP40 → CMP12/CMP13 | versioned asset ref + lineage |
| **C10** | publish_request | CMP13 → CMP41 | signed, rights-cleared |
| **C11** | monetize_event | CMP13/CMP41 → CMP42–CMP48 | activation + disclosure |
| **C12** | verdict | CMP12/CMP38 → CMP13 | pass/fail/waiver |
| **C20** | partner_api | CMP04 → external | GraphQL/REST, public versioned |
| **C21** | agent_call | CMP05 → CMP07 | signed M2M (D29) |
| **C30** | intent_record | CMP07 → CMP08/CMP23 | structured intent |
| **C31** | critic_input | CMP12 → critics | bundled asset + blueprint + policy |
| **C40** | trace | CMP11 → CMP65/CMP69 | OTel + lineage |
| **C50** | capability | CMP56 → CMP15 | model capability declaration |
| **C51** | style_ref | CMP17 → CMP10 | LoRA / adapter handle |
| **C52** | seed | CMP18 → CMP10 | deterministic seed |
| **C53** | safety_verdict | CMP21/CMP22 → orchestration | pre/mid-gen |
| **C60** | rights_check | CMP26 → orchestration | consent + license proof |
| **C61** | provenance | CMP27/CMP39 → CMP71 | C2PA manifest |
| **C70** | retrieval | CMP29/CMP30/CMP63 → orchestration | hybrid search result |
| **C80** | render_job | CMP31 → GPU pool | scheduler input |
| **C81** | timeline | CMP32 → CMP31 | NLE EDL |
| **C82** | grade | CMP33 → CMP31 | color decisions |
| **C83** | master | CMP34 → CMP31 | audio master spec |
| **C84** | scene | CMP35 → CMP31 | 3D scene graph |
| **C85** | locale_pack | CMP36 → CMP37/CMP38 | subtitles + dubs + cultural QA |
| **C86** | variant | CMP37 → CMP41 | per-platform encode |
| **C90** | analytics_event | external/CMP46 → CMP25 | platform metrics ingest |
| **C91** | payout | CMP47 → external rails | KYC/AML cleared |
| **C92** | disclosure | CMP48 → CMP41 | FTC/ASA/EU tags |
| **C100** | tenant | CMP49 → all planes | tenancy + residency context |
| **C101** | auth | CMP50 → all surfaces | identity claims |
| **C102** | authz | CMP51 → enforcement points | OPA decision |
| **C103** | meter | CMP52 → all metered components | usage event |
| **C104** | flag | CMP54 → all surfaces | flag eval |

### 4.3 Forward-Looking Contracts

| # | Contract | Notes |
|---|---|---|
| **C110** | live_channel_op | streaming gen channel ops (CMP73) |
| **C111** | personalization_directive | per-viewer render (CMP74) |
| **C112** | edge_inference | on-device generation (CMP75) |
| **C113** | franchise_directive | synthetic talent (CMP76) |
| **C114** | federated_tune | tenant-bounded fine-tune (CMP77) |
| **C115** | open_format_export | open standards interop (CMP78) |
| **C116** | red_team_finding | external bounty input (CMP79) |
| **C117** | carbon_event | energy/carbon event (CMP80) |

### 4.4 Contract Invariants

- **Versioned.** Semver; no breaking change without major bump.
- **Deprecation windows.** 12 months public, 6 months internal — same as 01-VISION §4 surfaces.
- **Schema-first.** Protobuf / JSON Schema / OpenAPI / GraphQL SDL committed; contract changes require schema PR + ADR.
- **Tenant + residency stamped.** Every contract carries tenant + residency context.
- **Trace id propagated.** OTel context on every call.
- **Rights + provenance carried.** No cross-plane asset call without rights/provenance refs.
- **Idempotency.** Mutating contracts are idempotent by `(tenant, blueprint_id, contract_msg_id)`.
- **Backpressure.** Every contract declares a flow-control mode (queue, drop-oldest, reject, retry-with-jitter).

---

## 5. Boundaries (`B##`)

Boundaries are **isolation lines** — anything that crosses one is a security, privacy, blast-radius, or compliance event.

| # | Boundary | Enforced By | Notes |
|---|---|---|---|
| **B01** | Tenant isolation | CMP49 + DB row-level + KMS keys | no cross-tenant reads, writes, or models |
| **B02** | Residency boundary | CMP49 + storage region pinning | per-region pack (D37); X35 |
| **B03** | Surface boundary | CMP02/CMP04/CMP05 | each surface = own contract surface; §4 of 01-VISION |
| **B04** | Plane boundary | contracts only | no shared in-process reach across planes |
| **B05** | Trust boundary (internal vs partner) | CMP04 / CMP05 + CMP51 | partner cannot call internal contracts |
| **B06** | Trust boundary (human vs agent) | CMP05 + agent identity | signed M2M (D29) |
| **B07** | Privacy class boundary | CMP49 + CMP53 | PII / regulated / kids data flow rules |
| **B08** | Rights boundary | CMP26 | no derivative without rights chain |
| **B09** | Policy boundary | CMP53 | per-region/vertical pack at every gate |
| **B10** | Blast-radius boundary | CMP72 | cell-based; failure stays inside its cell |
| **B11** | Production boundary | CMP54 + CI | no prod without flag, CI green, ADR |
| **B12** | Model boundary | CMP56 | only registry-listed models in prod |

---

## 6. Runtime Patterns (`RP##`)

| # | Pattern | Where |
|---|---|---|
| **RP01** | Cell-based architecture | every plane sharded into cells per region/tier |
| **RP02** | Bulkhead isolation | per-tenant + per-surface + per-model worker pools |
| **RP03** | Circuit breakers | every model call (CMP15), publisher adapter (CMP41) |
| **RP04** | Retry with jitter + idempotency keys | all mutating contracts |
| **RP05** | Sagas (Temporal) | long-running blueprint → publish workflows (CMP14) |
| **RP06** | Event sourcing + CQRS | blueprints, assets, publishes |
| **RP07** | Outbox pattern | DB → NATS/Kafka without dual-write loss |
| **RP08** | Backpressure | NATS JetStream / Kafka with explicit flow control |
| **RP09** | Read-your-writes via session affinity | collab + studio surfaces |
| **RP10** | Hedged requests | model calls behind latency-sensitive surfaces |
| **RP11** | Speculative + canary execution | blueprint variants for A/B, safety dry-runs |
| **RP12** | Deterministic replay | seeds + model versions pinned (CMP18) |
| **RP13** | Multi-region active-active | T1 surfaces (S01, S05, S10) |
| **RP14** | Multi-region active-standby | T2 surfaces |
| **RP15** | Kill-switch + waiver | every never-waivable enforcement point |
| **RP16** | Progressive delivery | OpenFeature + GrowthBook (CMP54) |
| **RP17** | Zero-trust network | mTLS service-to-service; SPIFFE identities |
| **RP18** | Tenant-scoped caching | Redis keys tenant-prefixed |
| **RP19** | Shadow + replay traffic | new model / new component validation |
| **RP20** | Rate-limit + concurrency caps | per-tenant, per-surface, per-model, per-cost-budget |

---

## 7. Data Stores (`DS##`) & Event Channels (`EV##`)

### 7.1 Data Stores

| # | Store | Purpose | Tenancy |
|---|---|---|---|
| **DS01** | Postgres (control plane) | Tenancy, identity, billing, blueprints, registry | row-level + RLS |
| **DS02** | ClickHouse | Analytics, telemetry, perf memory queries | column-level tenant id |
| **DS03** | S3 / R2 / GCS | Media (raw, intermediate, final) | per-tenant prefix + KMS key |
| **DS04** | Redis | Queues, cache, rate limits, leases | tenant-prefixed keys |
| **DS05** | pgvector + Qdrant | Embeddings, retrieval | per-tenant collections |
| **DS06** | Neo4j | Brand / persona / IP graph | per-tenant database |
| **DS07** | OpenSearch | Lexical + hybrid index | per-tenant indices |
| **DS08** | Lakehouse (Iceberg/Delta) | Cold, analytical, lineage, training-data residency | per-region buckets |
| **DS09** | Audit Store (append-only) | CMP70 immutable log | regulator export |
| **DS10** | Object Lock / Vault | C2PA manifests + key escrow | per-region |

### 7.2 Event Channels

| # | Channel | Transport | Producers → Consumers |
|---|---|---|---|
| **EV01** | intent.created | NATS JetStream | CMP07 → CMP08 |
| **EV02** | blueprint.compiled | NATS JetStream | CMP08 → CMP09/CMP23 |
| **EV03** | dispatch.task | NATS JetStream | CMP09 → CMP10 |
| **EV04** | asset.produced | NATS JetStream | CMP31–CMP40 → CMP12 |
| **EV05** | verdict.issued | NATS JetStream | CMP12/CMP38 → CMP13 |
| **EV06** | publish.requested | Kafka | CMP13 → CMP41 |
| **EV07** | publish.confirmed | Kafka | CMP41 → CMP25/CMP46 |
| **EV08** | monetize.activated | Kafka | CMP42–CMP44 → CMP25/CMP46 |
| **EV09** | analytics.metric | Kafka | external → CMP25/CMP58 |
| **EV10** | rights.changed | NATS JetStream | CMP26 → orchestration |
| **EV11** | provenance.signed | NATS JetStream | CMP39 → CMP71 |
| **EV12** | safety.verdict | NATS JetStream | CMP21/CMP22 → orchestration |
| **EV13** | meter.usage | Kafka | all metered → CMP52 |
| **EV14** | flag.changed | NATS JetStream | CMP54 → all surfaces |
| **EV15** | model.registered | NATS JetStream | CMP56 → CMP15 |
| **EV16** | incident.opened | Kafka | CMP72 → on-call |
| **EV17** | audit.event | Kafka | all → CMP70 |
| **EV18** | carbon.event | Kafka | all → CMP80 (forward) |
| **EV19** | revenue.event | Kafka | CMP41–CMP48 → CMP25/CMP52 |
| **EV20** | cost.event | Kafka | all metered → CMP25/CMP52 |
| **EV21** | listing.event | Kafka | CMP46/CMP49 → CMP25/CMP46 |
| **EV22** | license.event | NATS JetStream | CMP26/CMP49 → CMP70 |
| **EV23** | payout.event | Kafka | CMP47 → CMP70/CMP25 |
| **EV24** | learning.outcome | NATS JetStream | learning subsystems → CMP25 |
| **EV25** | policy.decision | NATS JetStream | CMP51 → all enforcement points |
| **EV26** | brand.update | NATS JetStream | CMP24 → all surfaces |
| **EV27** | locale.update | NATS JetStream | CMP36 → CMP37/CMP38 |
| **EV28** | trust.report | Kafka | CMP70/CMP72 → external |
| **EV29** | sdk.event | Kafka | CMP04/CMP78 → developers |
| **EV30** | collab.session | NATS JetStream | CMP02/CMP03 → CMP07 |
| **EV31** | edge.event (forward) | NATS JetStream | CMP75 → CMP25 |
| **EV32** | federation.round (forward) | Kafka | CMP77 → CMP25/CMP70 |

> **Backbone vs. subsystem events:** EV01–EV32 are **backbone bus topics** owned by 02-ARCH and never renamed. Subsystems (04-SUB) emit/consume these via their `events_in`/`events_out` schema fields. Subsystem-internal contracts use the `SK##` namespace (defined per-subsystem in 04-SUB) and never collide with global `C##`.

---

## 8. Cross-Cutting Concerns (`XC##`)

| # | Concern | Owner Component | Mapping |
|---|---|---|---|
| **XC01** | Multi-tenancy | CMP49 | B01, B02, all planes |
| **XC02** | Identity (human + agent) | CMP50 | D17, D29, S10 |
| **XC03** | AuthZ (RBAC + ABAC + policy packs) | CMP51 + CMP53 | Q26–Q34, X## |
| **XC04** | Rights & consent | CMP26 | Q31, Q36, X01–X06, X09, X11, X19–X21 |
| **XC05** | Provenance (C2PA) | CMP39 + CMP71 | Q41, M33, X19, X44 |
| **XC06** | Safety (pre/mid/post-gen) | CMP21/CMP22/CMP12 | Q27–Q34, never-waivables |
| **XC07** | Cost governance | CMP52 | M56–M57, RP20 |
| **XC08** | Energy / carbon | CMP80 (fwd) | M58–M60 |
| **XC09** | Observability + lineage | CMP65–CMP69 | Q44, M17 |
| **XC10** | Audit + regulator export | CMP70 | M44–M46, X23, X37 |
| **XC11** | Reproducibility (seeds + versions) | CMP18 + CMP56 | Q44, X40, X41 |
| **XC12** | Reliability (cells, breakers, sagas) | RP01–RP14 | Q61–Q64, M61–M65 |
| **XC13** | Disaster recovery (multi-region) | CMP59 + RP13/14 | X55 |
| **XC14** | Privacy (GDPR/CCPA/DPF) | CMP49 + CMP51 + CMP53 | X35, X37 |
| **XC15** | Accessibility (WCAG 2.2 AA) | CMP38 + surfaces | Q45, M49, X20 |
| **XC16** | Localization | CMP36 + per-region packs | M55, D37 |
| **XC17** | Sustainability + carbon-aware sched. | CMP31 + CMP80 (fwd) | M58–M60 |
| **XC18** | Brand consistency | CMP17 + CMP24 | Q14, D02 |
| **XC19** | Standards interop | CMP78 (fwd) | D30, D35 |
| **XC20** | Red team + bounty | CMP79 (fwd) | M47, never-waivables |

---

## 9. Asset Lifecycle (Single Asset, ASCII)

```
brief (C01)
  └─► intent (C30) ─► blueprint (C05) ─► safety pre-filter (C53)
                                   │
                                   ▼
                          dispatch (C06) ──► department agents (CMP10)
                                   │              │
                                   │              ▼
                                   │      model_call (C08) ◄── style_ref/seed (C51/C52)
                                   │              │
                                   │              ▼
                                   │      mid-gen guard (C53)
                                   │              │
                                   ▼              ▼
                         render/edit/master/3D (CMP31–CMP35)
                                   │
                                   ▼
                            asset (C09) ─► critic loop (CMP12)
                                   │              │
                                   │              ▼
                                   │      verdict (C12) ── pass / fail / waiver
                                   │              │
                                   │              ▼
                            QC gate (CMP38) ─► C2PA sign (CMP39)
                                   │
                                   ▼
                       publish_request (C10) ─► publishers (CMP41)
                                   │
                                   ▼
                       monetize_event (C11) ─► ad/sponsor/affiliate (CMP42–CMP44)
                                   │
                                   ▼
                       analytics_event (C90) ─► performance memory (CMP25)
                                   │
                                   ▼
                       audit + lineage (CMP69/CMP70)  ─► regulator export
```

---

## 10. Deployment Topology (`DT##`)

| # | Topology | Where |
|---|---|---|
| **DT01** | Edge (Cloudflare Workers + Vercel) | CMP01, CMP02, CMP06 |
| **DT02** | Kubernetes (EKS / GKE) per region | CMP03–CMP14, CMP41–CMP56 |
| **DT03** | Managed GPU (Modal / RunPod / CoreWeave) | CMP15, CMP19, CMP31 burst |
| **DT04** | On-prem GPU (H100 / H200 reserved) | CMP19, CMP31 hot path |
| **DT05** | Multi-region active-active | T1 surfaces (S01, S05, S10) |
| **DT06** | Multi-region active-standby | T2 surfaces |
| **DT07** | Single-region (with DR snapshots) | T3/T4 surfaces only |
| **DT08** | Per-region data residency cells | regulated tenants |
| **DT09** | Air-gapped / sovereign cell (forward) | gov / regulated verticals |
| **DT10** | Edge / on-device inference (forward) | CMP75 |

### 10.1 Cells & Blast-Radius

- **Cell** = (region, tier, tenant-class) → one failure domain.
- **A cell never reaches another cell except via versioned async event.**
- **One bad cell ≠ system outage.** Capacity planning + traffic shifting at the cell layer.
- **T1 SLO 99.99%** (M61) is per-cell, not global.

### 10.2 Disaster Recovery

- **RPO ≤ 5 min** for control plane (Postgres logical replication + WAL archive).
- **RPO ≤ 60 min** for media (object replication, multi-region buckets).
- **RTO ≤ 30 min** for T1; ≤ 4 h for T2; ≤ 24 h for T3.
- **DR drills quarterly**; failure to drill = SLO violation.

---

## 11. Architectural Invariants (`AI##`) — CI-Enforced

| # | Invariant | Enforcement |
|---|---|---|
| **AI01** | Every component is registered in `architecture/components/*.yaml` | CI |
| **AI02** | Every cross-component call goes through a contract (`C##`) | static analysis + lint |
| **AI03** | No contract change without semver + ADR + deprecation entry | CI |
| **AI04** | No production model is unregistered (CMP56) | runtime check |
| **AI05** | No production component without owner, SLO, blast radius | CI |
| **AI06** | No tenant data leaves its residency cell | runtime + audit |
| **AI07** | No publish without C2PA signature (XC05, X19) | publish gate |
| **AI08** | No publish without rights chain (XC04, X21) | publish gate |
| **AI09** | No surface without a11y minimum (XC15, X20) | publish gate |
| **AI10** | No never-waivable bypassed (Q-never list, X53) | enforcement points |
| **AI11** | No long-lived static credential (X57) | secrets scan |
| **AI12** | No shared cross-tenant model (X42) | model registry + tenancy |
| **AI13** | Every blueprint produces a trace id (XC09) | runtime |
| **AI14** | Every asset is reproducible from its lineage record (XC11) | replay test |
| **AI15** | Every persona/surface/use-case/quality/moat/metric/exclusion has architectural coverage | CI cross-ref linter |
| **AI16** | No diagram is the source of truth — all diagrams are derived | CI |
| **AI17** | Every plane has a documented capacity model and cost model | review |
| **AI18** | Every contract carries tenant + residency + trace + rights | schema lint |
| **AI19** | Every component declares failure modes + remediation | CI |
| **AI20** | No hard-no exclusion (X##) without an architectural enforcement point | CI cross-ref |

---

## 12. Coverage Matrix (No Gaps)

| Axis | Coverage |
| --- | --- |
| **Vision §3 personas (P##)** | accessed only via PL01 surfaces; tenancy via CMP49 |
| **Vision §4 surfaces (S##)** | each surface = one BFF projection; contract-versioned |
| **Vision §5 use cases (U##)** | each use case = blueprint family in CMP08; subsystem mapping intact |
| **Vision §6 quality (Q##)** | every Q## maps to enforcement point in PL02/PL05/PL07 |
| **Vision §7 moats (D##)** | every D## maps to a component, contract, or invariant |
| **Vision §8 metrics (M##)** | every M## sourced from a component (lineage in CMP69) |
| **Vision §9 exclusions (X##)** | every X## maps to an enforcement point + invariant (AI##) |
| **Failure model** | cells (RP01) + bulkheads (RP02) + circuit breakers (RP03) + sagas (RP05) |
| **Reliability tiers** | T1 99.99 (DT05) · T2 99.95 (DT06) · T3 99.9 · T4 best-effort |
| **Reversibility** | every component swappable via its contracts; no model-as-lock-in (X38) |

---

## 13. Cross-Architecture Invariants (Summary)

- **Surfaces decouple from core via versioned contracts.** No tight coupling, ever.
- **Orchestration Brain is the moat.** Models are rented capabilities (D03 / X38).
- **Every asset is signed, rights-cleared, accessible, reproducible, audited.** Or it doesn't ship.
- **Every component is owned, contracted, observed, scoped, replaceable.** Or it doesn't run.
- **Cells contain failure.** No global outage from a local fault.
- **Data has residency, rights, and lineage.** Always. Per-region packs (D37) bind.
- **Diagrams are derived.** The registry is the source of truth.
- **Architectural moves are PRs with ADRs and deprecation calendars.** No silent shifts.

---

## 14. Architecture Governance

- **Source of truth:** `architecture/components/*.yaml`, `architecture/contracts/*.yaml`, `architecture/boundaries/*.yaml`, `architecture/runtime/*.yaml`, `architecture/deployment/*.yaml`, `architecture/invariants/*.yaml`.
- **ADR discipline:** every component / contract / boundary / pattern change requires an ADR (`adr/####-title.md`) with context, decision, consequences, alternatives, status.
- **Cross-reference linter:** CI fails if any P## / S## / U## / Q## / D## / M## / X## lacks an architectural anchor (component, contract, invariant).
- **Diagram regeneration:** all diagrams (topology, lifecycle, plane maps) are generated from the registry; drift fails the build.
- **Capacity & cost reviews:** quarterly per plane; outputs feed M56–M60 budgets.
- **Reliability reviews:** quarterly per T1/T2 cell; DR drill outcomes recorded.
- **Security reviews:** per ADR + quarterly threat-model refresh; red-team findings (CMP79) feed back as ADRs.
- **Deprecation calendar:** public 12 months, internal 6 months; identical to 01-VISION §4.
- **Versioning:** semver per component, contract, and invariant; status transitions logged.
- **Localization:** ids never localize; descriptions and ADR rationale localize for regulator-facing exports.

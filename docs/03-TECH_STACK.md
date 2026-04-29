# 03 — Technology Stack

> 🟢 **In plain English.** This doc is **the list of specific tools we picked** (frameworks, runtimes, AI models, vendors, databases) — and just as important, **the rules for replacing them when something better arrives**. Every pick sits behind an interface, so we can swap React, swap GPT-X, swap Postgres, without rewriting the system. We never let any single vendor or model become the moat. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

The stack is **engineered**, not chosen. Every component is a **first-class artifact** with a stable ID, owner, version policy, swap criteria, fallback, license posture, residency posture, cost model, security baseline, and CI-enforceable invariants. Picks are biased toward: top-tier engineering quality, scale, AI-native ergonomics, talent availability, long deprecation horizon, and **provider neutrality** — everything sits behind an interface, no model-as-moat (X38), no vendor-as-lock (X38, X50, D03).

This document defines: tech stack components (`TS##`), version policies (`VP##`), swap criteria (`SC##`), license tiers (`LT##`), residency postures (`RT##`), security baselines (`SB##`), and stack invariants (`SI##`). All catalogs are stable IDs that never rename.

---

## 1. Tech Stack Schema (Contract for Every Pick)

```yaml
tech_stack_component:
  id: TS04_react                              # stable slug, never renamed
  layer: [frontend|backend|ai|media|data|infra|devx|security|observability]
  category: "string"                          # framework / runtime / store / model class …
  primary: "vendor/product@version_pin"
  fallback: "open-source / second-vendor"
  alternatives_considered: [...]
  contract_anchor: [CMP##|C##]                # 02-ARCHITECTURE binding
  version_policy: VP##
  swap_criteria: [SC##…]
  license: LT##
  residency: RT##
  security_baseline: SB##
  cost_model:
    unit: "request|gpu_hour|seat|gb_month|token|render_minute"
    p50_unit_cost: "string"
    budget_owner: persona_id
  scaling: { horizontal: yes|no, stateful: yes|no, ceiling: "string" }
  fallback_policy: "deterministic|degraded|read-only|reject"
  failure_modes: [...]
  cross_refs:
    surfaces: [S##…]
    use_cases: [U##…]
    quality:   [Q##…]
    moats:     [D##…]
    metrics:   [M##…]
    exclusions:[X##…]
    architecture: [PL##|CMP##|C##|RP##]
  status: ga|preview|provisioned|sunsetted
  version_pin: "exact|range"
  last_reviewed: date
  adr_refs: [ADR-####]
```

> **Invariants:** every pick is **owned, pinned, fallback-bound, license-tagged, residency-tagged, observability-equipped, and replaceable**. No tech enters production without an ADR, an interface, a fallback, and an exit criterion.

---

## 2. Version Policies (`VP##`)

| # | Policy | Where applied |
|---|---|---|
| **VP01** | **Hard pin** (exact semver, lockfile, content hash) | every production dependency |
| **VP02** | **LTS only** for runtimes (Node, Python, Postgres, K8s) | TS21, TS22, TS41, TS61 |
| **VP03** | **N–1 baseline, N tested** (run on previous major; certify current) | TS21, TS22, TS61 |
| **VP04** | **Quarterly upgrade train** (security + minor) | all GA components |
| **VP05** | **Annual major review** (consider major upgrades + alternatives) | all GA components |
| **VP06** | **Frontier model: weekly capability review** + **monthly version bump** behind router | TS31–TS37 |
| **VP07** | **Open-source self-host: monthly version refresh** + **CVE patch within SLA** | TS38–TS44 |
| **VP08** | **Schema-first contracts: 12-month public deprecation, 6-month internal** | TS24, TS27 |
| **VP09** | **No alpha / no preview in T1** surfaces | T1 surfaces (S01, S05, S10) |
| **VP10** | **CVE SLA**: critical 24 h, high 7 d, medium 30 d, low 90 d | every component |

---

## 3. Swap Criteria (`SC##`) — When We Replace a Pick

A pick is **always replaceable**. Each component declares its swap triggers; passing one opens an ADR, not a panic.

| # | Criterion | Trigger |
|---|---|---|
| **SC01** | **Capability gap** (forward-looking work blocked > 1 quarter) | feature freeze on roadmap |
| **SC02** | **Quality regression** (Q## bar fails for two cycles) | quality dashboard |
| **SC03** | **Cost regression** (M56–M57 budget breach > 20% sustained) | cost dashboard |
| **SC04** | **Latency regression** (p99 SLO miss for two cycles) | SLO board |
| **SC05** | **Reliability regression** (T1/T2 SLO miss; M61 < target) | reliability board |
| **SC06** | **Security incident or unpatched critical CVE** | security review |
| **SC07** | **License change** (terms shift against our use, e.g., commercial restrictions) | legal review |
| **SC08** | **Vendor risk** (acquisition, runway, support SLA breach) | strategy review |
| **SC09** | **Residency / sovereignty failure** (cannot operate in required region) | per-region pack (D37) |
| **SC10** | **Standards drift** (vendor diverges from open standard we depend on, D30) | standards board |
| **SC11** | **Ecosystem decay** (talent pool, library health, community velocity) | DX review |
| **SC12** | **Lock-in pressure** (proprietary feature creep blocks alternatives) | architecture review |
| **SC13** | **Carbon / energy regression** (M58–M60 trend wrong way) | sustainability review |
| **SC14** | **Compliance gap** (SOC2 / ISO / EU AI Act / DSA evidence weakens) | compliance review |
| **SC15** | **Roadmap divergence** (vendor roadmap moves away from our needs) | quarterly review |

---

## 4. License Tiers (`LT##`) & Residency Postures (`RT##`)

### 4.1 License Tiers

| # | Tier | Meaning |
|---|---|---|
| **LT01** | Permissive OSS (MIT/Apache/BSD) | preferred for libraries |
| **LT02** | Weak copyleft (MPL/LGPL) | allowed; review |
| **LT03** | Strong copyleft (GPL/AGPL) | only at the edge of process boundaries; legal-cleared |
| **LT04** | Commercial OSS (BSL, SSPL, Elastic, etc.) | evaluated per use; second-source required |
| **LT05** | Proprietary SaaS | acceptable behind contract (C##) interface; replaceable |
| **LT06** | Frontier model API | acceptable through router (TS33); never sole source for any capability |
| **LT07** | Custom / internal | owned, versioned, and registered like any other component |

### 4.2 Residency Postures

| # | Posture | Meaning |
|---|---|---|
| **RT01** | Multi-region active-active | T1 surfaces, control plane critical |
| **RT02** | Per-region cell | regulated tenants, residency-bound data (D37, X35) |
| **RT03** | Sovereign cell | gov / regulated verticals (forward) |
| **RT04** | Single-region with DR | T3 / T4 only |
| **RT05** | Edge / on-device | forward (CMP75, X70) |

---

## 5. Security Baselines (`SB##`)

Every component must meet at least one baseline; T1 surfaces require SB-T1.

| # | Baseline | Includes |
|---|---|---|
| **SB-T1** | Production-critical | mTLS, SPIFFE identities, KMS-backed keys, no static creds (X57), CVE SLA enforced (VP10), audit log, IR runbook |
| **SB-T2** | Production-supporting | mTLS, KMS keys, CVE SLA, audit log |
| **SB-T3** | Internal / non-customer | SSO + WebAuthn, no static creds, CVE SLA |
| **SB-T4** | Sandbox / experimental | isolated cell, no production data, no public ingress |

---

## 6. Stack Catalog (`TS##`)

Each row is a registered component; full record in `stack/components/*.yaml`.

### 6.1 Frontend (`TS01–TS10`)

| # | Component | Pick | Fallback | Anchors |
|---|---|---|---|---|
| **TS01** | Framework | **Next.js 15** (App Router, RSC, server actions) | Remix; Astro for static surfaces | CMP02, S01–S07 |
| **TS02** | Runtime / SSR | **Node.js 22 LTS** (edge runtime where compatible) | Bun for tooling | CMP02 |
| **TS03** | Language | **TypeScript 5.x strict** | none | all FE/BE TS code |
| **TS04** | UI lib | **React 19** | Solid (forward eval) | CMP02 |
| **TS05** | Styling / DS | **Tailwind 4** + **shadcn/ui** + **Radix** | Vanilla Extract | a11y (Q45) |
| **TS06** | State | **TanStack Query** + **Zustand** + **Yjs/Liveblocks** | Redux Toolkit | CMP03 |
| **TS07** | Editor / Timeline | **Remotion** + custom **WebGL/WebGPU** timeline | FFmpeg.wasm fallback | CMP32, U-edit |
| **TS08** | 3D / Real-time (browser) | **Three.js / R3F**, **Babylon.js** (heavy) | Filament | CMP35 |
| **TS09** | Mobile | **Expo / React Native 0.7x** | Native modules per platform | S03 |
| **TS10** | Forms / a11y | Radix + react-aria + zod | downgraded to native HTML | Q45, M49 |

### 6.2 Backend / Application Plane (`TS21–TS30`)

| # | Component | Pick | Fallback | Anchors |
|---|---|---|---|---|
| **TS21** | App runtime | **Node.js 22 LTS** | LTS rollback to 20 | CMP02–CMP06 |
| **TS22** | AI services | **Python 3.12** (FastAPI) | 3.11 LTS rollback | CMP10, CMP15 |
| **TS23** | Hot paths | **Rust** (`tokio`, `axum`) | Go fallback | CMP15, CMP31 |
| **TS24** | Internal API | **tRPC** | gRPC/Connect | C01, C20 |
| **TS25** | Partner API | **GraphQL (Apollo/Yoga)** | REST | C20 |
| **TS26** | Publisher / partner I/O | **REST + Webhooks** | gRPC for high-volume | CMP41 |
| **TS27** | Schemas | **Buf / Protobuf / Connect** | JSON Schema for surfaces | every C## |
| **TS28** | Workflow | **Temporal** | Argo Workflows for batch | CMP14, RP05 |
| **TS29** | Eventing | **NATS JetStream** (Kafka at scale) | Redpanda | EV01–EV15, RP07–RP08 |
| **TS30** | Realtime collab | **Liveblocks** + **Yjs** over WS | self-hosted Yjs server | CMP03, S01 |

### 6.3 AI / Generation (`TS31–TS44`)

| # | Capability | Primary | Self-host fallback | Anchors |
|---|---|---|---|---|
| **TS31** | Reasoning / Planning LLM | Frontier reasoning models (Anthropic / OpenAI / Google) via router | **Llama 3.x**, **Qwen 2.5** | CMP07–CMP12 |
| **TS32** | Image | Top diffusion APIs | **SDXL**, **Flux** | CMP10 |
| **TS33** | Model Router | **Internal LiteLLM/OpenRouter-style router** + Capability Registry | n/a | CMP15, CMP56, D03 |
| **TS34** | Video | Frontier text-to-video / image-to-video / video-to-video | open-source video diffusion + AnimateDiff-class | CMP10, CMP31 |
| **TS35** | Music | Top music-gen APIs | **MusicGen**, **Stable Audio** | CMP10 |
| **TS36** | Voice / VO | Top neural TTS + cloning (with consent token, Q31) | **Coqui**, **OpenVoice** | CMP10, CMP26 |
| **TS37** | Speech-to-text | **Whisper-large** / Deepgram | **faster-whisper** | CMP36 |
| **TS38** | 3D / Avatars | Gaussian splatting + neural avatar pipelines | open mesh + skinned avatars | CMP35 |
| **TS39** | Embeddings | Frontier embedders | **bge-large**, **nomic** | CMP29 |
| **TS40** | RAG / hybrid retrieval | pgvector + Qdrant + OpenSearch fusion | single-store fallback | CMP29, CMP63 |
| **TS41** | Eval & guardrails | OpenAI Evals-style harness + custom critics; **Guardrails / NeMo Guardrails** | n/a | CMP12, Q26–Q34 |
| **TS42** | Safety classifiers | Dedicated CSAM, weapons, hate, election, likeness classifiers | layered ensembles | CMP21, X07–X18 |
| **TS43** | Style memory / LoRAs | Internal LoRA / adapter registry | per-tenant fine-tunes (gated, X42, X71) | CMP17, CMP56 |
| **TS44** | Self-host inference | **Llama / Qwen / SDXL / Flux / MusicGen / Whisper** on H100/H200 (vLLM, TGI, Triton) | Modal/RunPod burst | CMP19, DT04 |

> **Router rule:** every model is a capability spec (modality, length, fps, resolution, languages, style, latency p50/p95, $/unit, license, residency, jurisdictional restrictions). The router optimizes quality-at-budget, falls back deterministically, never single-sources a capability (D03 / X38).

### 6.4 Media Processing (`TS51–TS60`)

| # | Component | Pick | Notes |
|---|---|---|---|
| **TS51** | Transcode / mux | **FFmpeg** + **GStreamer** | reference build, hardware accel where available |
| **TS52** | Programmatic edit | **Remotion** + custom frame-server | CMP32 |
| **TS53** | Color / finish | OCIO / ACES pipeline; LUTs; broadcast-safe gamut | CMP33 |
| **TS54** | Audio mastering | **RNNoise**, **Demucs**, LANDR-class mastering models, LUFS per platform | CMP34 |
| **TS55** | Real-time / cinematic | **Unreal Engine 5** (MetaHuman, Nanite, Lumen) | CMP35 |
| **TS56** | Lighter 3D | **Bevy**, **Three.js / R3F** | CMP35 |
| **TS57** | GPU rendering | **Modal**, **RunPod**, **CoreWeave** + on-prem **H100/H200** | CMP31, DT03/DT04 |
| **TS58** | Captioning / dubbing | ASR (TS37) + MT + cultural QA | CMP36 |
| **TS59** | C2PA signing | C2PA libs (c2pa-rs/c2pa-node) | CMP39, Q41, X19 |
| **TS60** | Format ladder mux | per-platform aspect/length/codec | CMP37 |

### 6.5 Data (`TS61–TS70`)

| # | Component | Pick | Use |
|---|---|---|---|
| **TS61** | OLTP | **Postgres 16** (Neon / RDS / Aurora) | DS01, control plane |
| **TS62** | OLAP | **ClickHouse** | DS02, analytics, performance memory |
| **TS63** | Object store | **S3 / R2 / GCS** | DS03, media |
| **TS64** | Cache / queues | **Redis** | DS04 |
| **TS65** | Vector | **pgvector** + **Qdrant** | DS05 |
| **TS66** | Graph | **Neo4j** | DS06 |
| **TS67** | Search | **OpenSearch** | DS07 |
| **TS68** | Lakehouse | **Iceberg / Delta** on object store | DS08, training-data residency |
| **TS69** | Audit store | append-only WORM bucket / object lock | DS09 |
| **TS70** | KMS / vault | **HashiCorp Vault** + cloud KMS | DS10, SB-T1 |

### 6.6 Infrastructure & Platform (`TS71–TS84`)

| # | Component | Pick | Notes |
|---|---|---|---|
| **TS71** | Container orchestration | **Kubernetes** (EKS/GKE) + **Karpenter** | CMP49–CMP56 |
| **TS72** | Edge | **Cloudflare** (WAF, R2, Workers, Stream) + **Vercel** | CMP01, DT01 |
| **TS73** | IaC | **Terraform** + **Pulumi (TS)** | every component |
| **TS74** | GitOps | **Argo CD** | RP16 |
| **TS75** | Build | **Dagger** / **Earthly** (hermetic) | CI |
| **TS76** | CI/CD | GitHub Actions + self-hosted runners for GPU | CI |
| **TS77** | Observability | **OpenTelemetry** + **Grafana / Tempo / Loki / Mimir** + **Sentry** | CMP65–CMP68 |
| **TS78** | Feature flags | **OpenFeature** + **GrowthBook** | CMP54, RP16 |
| **TS79** | Service identity | **SPIFFE/SPIRE** | RP17 |
| **TS80** | Secrets | **Vault** + cloud KMS | TS70 |
| **TS81** | Policy | **OPA / Rego** | CMP51, CMP53 |
| **TS82** | Network | mTLS service mesh; eBPF policies | RP17 |
| **TS83** | Cost / FinOps | OpenCost + cloud billing exports | M56–M57, XC07 |
| **TS84** | Carbon | Cloud carbon APIs + custom carbon meter | M58–M60 (forward), XC08 |

### 6.7 Security & Compliance (`TS91–TS99`)

| # | Component | Pick | Notes |
|---|---|---|---|
| **TS91** | SSO | **OIDC** (Auth0/Okta/Entra) + **Cloudflare Access** | D17 |
| **TS92** | SCIM | enterprise provisioning | D17 |
| **TS93** | WebAuthn / passkeys | strong auth on admin surfaces | X46 |
| **TS94** | Agent identity | signed M2M keys, reputation registry | D29 |
| **TS95** | Provenance | **C2PA** signing + verifier | TS59, CMP39, CMP71 |
| **TS96** | Policy packs | per-region / per-vertical (D16, D37) | CMP53 |
| **TS97** | Compliance | **SOC 2 Type II**, **ISO 27001**, **GDPR/CCPA**, **DPF**, **EU AI Act**, **DSA**, **COPPA** | M44–M46 |
| **TS98** | PII / consent | redaction on ingest; consent registry (likeness, voice, biometrics) | Q31, X01–X06 |
| **TS99** | Red team / bounty | external bounty program + scheduled red team | CMP79 (forward), Q-never-waivables |

### 6.8 Developer Experience (`TSA1–TSA9`)

| # | Component | Pick | Notes |
|---|---|---|---|
| **TSA1** | Package manager | **pnpm** | monorepo |
| **TSA2** | Monorepo | **Turborepo** + **Nx** (graph-aware) | CI |
| **TSA3** | JS lint/format | **Biome** + **ESLint** + **Prettier** | TS03 |
| **TSA4** | Python lint/format | **Ruff** + **Black** | TS22 |
| **TSA5** | Rust lint/format | **rustfmt** + **clippy** | TS23 |
| **TSA6** | Testing FE | **Vitest** + **Playwright** + **Storybook** | Q01, Q45 |
| **TSA7** | Testing AI / BE | **pytest** + property tests + golden datasets | CMP12 |
| **TSA8** | Load testing | **k6** | M61–M63 |
| **TSA9** | Source control / release | trunk-based, stacked PRs, **Conventional Commits**, **Changesets** | VP04 |

### 6.9 Forward-Looking (Provisioned, Not GA)

| # | Component | Why provisioned |
|---|---|---|
| **TSF1** | WebGPU production pipeline | client-side preview parity (S01) |
| **TSF2** | On-device / edge inference (CMP75) | gated by D46, X70 |
| **TSF3** | Federated tenant fine-tunes (CMP77) | gated by X71 reversal |
| **TSF4** | Open standards bridges (CMP78) | D30, D35 |
| **TSF5** | Carbon-aware scheduler | M58–M60 |
| **TSF6** | Hardware-attested inference | regulated content + edge (X70) |
| **TSF7** | Cross-region active-active OLAP | M61 + multi-region analytics |
| **TSF8** | Sovereign / air-gapped cell tooling | DT09 |

---

## 7. Pick → Anchor Coverage Matrix (No Gaps)

| Axis | Coverage |
| --- | --- |
| **01-VISION §3 personas (P##)** | every persona-facing surface has a TS01–TS10 + TSA1–TSA9 baseline |
| **01-VISION §4 surfaces (S##)** | every surface maps to TS01/TS09/TS24/TS25/TS26 + a SB- baseline |
| **01-VISION §5 use cases (U##)** | every use case binds to a generation pick (TS31–TS44) + a media pick (TS51–TS60) |
| **01-VISION §6 quality (Q##)** | every Q## has a tooling anchor (TS41 evals, TS42 safety, TS59 C2PA, TS-FE a11y) |
| **01-VISION §7 moats (D##)** | D03 → TS33; D14 → TS59/TS95; D17 → TS91–TS93; D29 → TS94; D30/D35 → TSF4 |
| **01-VISION §8 metrics (M##)** | every M## has a pipeline (TS62 OLAP, TS77 OTel, TS83 FinOps, TS84 carbon-fwd) |
| **01-VISION §9 exclusions (X##)** | every X## has an enforcement-tech anchor (TS42 safety, TS81 OPA, TS96 packs, TS59 C2PA, TS70/TS80 vault) |
| **02-ARCH planes (PL##)** | every plane is realized by a TS## set; no plane is unfunded |
| **02-ARCH contracts (C##)** | every C## has a schema tool (TS27) + transport (TS28/TS29) |
| **02-ARCH invariants (AI##)** | every AI## is enforceable via a TS## (TS81 policy, TS27 schema, TS56-pinning, TS97 compliance) |

---

## 8. Stack Anti-Patterns (Will Not Adopt)

- **Single-vendor model** for any capability — TS33 router enforces D03 / X38.
- **Single-cloud production** for T1/T2 — RT01 / RT02 enforce X55.
- **Custom infra where managed solves it** — we own the orchestration moat (D01), not the K8s control plane.
- **Custom UI primitives where Radix solves it** — a11y is too important to re-derive (Q45 / X20).
- **Schema-less RPC** — TS27 mandates Buf/Proto/JSON Schema/GraphQL SDL.
- **Long-lived static credentials** — banned (X57, SB-T1).
- **Untracked GPU / cost / energy spend** — TS83/TS84 mandatory (X59).
- **Shadow tools / shadow models / shadow datasets in production paths** — banned (X58, AI04).
- **Alpha runtimes in T1** — VP09.
- **Proprietary lock-in** — SC12 + SC10 trigger swap.
- **"We'll harden it later"** — security baseline is a precondition, not a finish line.

---

## 9. Stack Lifecycle (ASCII)

```
proposal ── ADR ── PoC (cell-isolated, SB-T4) ── eval (TS41) ── threat model (TS99/SB-T1)
                                                                      │
                                              ┌───────────────────────┴───────────────┐
                                              ▼                                       ▼
                                 fallback bound + interface (C##)          PoC fails → archive
                                              │
                                              ▼
                                  preview (T3/T4 surfaces) ── SLO + cost + carbon baseline
                                              │
                                              ▼
                                  GA (T1/T2) ── version pin (VP01) ── CVE SLA (VP10)
                                              │
                                  ┌───────────┴───────────┐
                                  ▼                       ▼
                       quarterly upgrade train     swap criteria (SC##) tripped
                                  │                       │
                                  ▼                       ▼
                          minor / patch bump        ADR → swap plan → migration
                                                          │
                                                          ▼
                                               deprecation (12mo public / 6mo internal)
                                                          │
                                                          ▼
                                                       sunset
```

---

## 10. "Why Not X" — Recorded Decisions

These are not opinions; they are **decisions with exit criteria** (each maps to an ADR).

| # | Question | Answer | Exit criterion |
|---|---|---|---|
| **WN01** | Why not pick one model provider? | Capability churn + vendor risk; the moat is orchestration (D01), not a single model (X38). | only if the router (TS33) ceases to be necessary — i.e., one provider achieves both capability dominance and durable openness, neither of which is realistic. |
| **WN02** | Why Temporal over plain queues? | Asset production is hours-long, multi-step, replayable, auditable (RP05, Q44). | Temporal stalls roadmap or breaks SC15. |
| **WN03** | Why both Postgres and ClickHouse? | OLTP vs OLAP; performance memory is analytical (CMP25). | One store proves OLAP+OLTP at our scale + cost. |
| **WN04** | Why a Neo4j graph? | Brand / character / rights / continuity is fundamentally relational (CMP24, CMP30). | A query workload simplifies to relational/RAG only. |
| **WN05** | Why C2PA from day one? | Regulators + platforms converging; retrofitting is expensive (D14, Q41, X19). | never. |
| **WN06** | Why Next.js + RSC over Remix / Astro? | RSC + server actions + edge runtime + ecosystem; talent depth. | Remix/Astro reach RSC parity + ecosystem density. |
| **WN07** | Why pnpm + Turborepo + Nx? | Graph-aware caching at our build size; Nx for codegen and project graph. | Single tool covers graph + cache without losing speed. |
| **WN08** | Why Rust on hot paths? | Latency + safety in CMP15/CMP31; real-time guarantees. | Go matches latency + safety without ecosystem cost. |
| **WN09** | Why Cloudflare in front? | WAF, edge, R2, Stream, low egress; D23 multi-cloud preserved. | Better edge + R2-class storage emerges with equivalent breadth. |
| **WN10** | Why Argo CD over Flux? | UI + multi-tenant + ApplicationSet for our cell topology. | Flux reaches feature parity for cells. |
| **WN11** | Why OpenTelemetry only? | Vendor-neutral + open standard (D30); avoids agent lock-in. | never. |
| **WN12** | Why OpenFeature + GrowthBook? | Open standard + experimentation (RP16). | Vendor diverges from OpenFeature (SC10). |
| **WN13** | Why self-host Llama / Qwen / SDXL / Flux / MusicGen / Whisper? | Capability fallback + cost + residency (TS44, RT02, X38). | Frontier APIs reach unconditional residency + cost parity. |
| **WN14** | Why Buf / Protobuf / Connect for internal contracts? | Schema-first, codegen, evolution (TS27, AI03). | Vendor-neutral GraphQL Federation matches schema rigor. |
| **WN15** | Why Vault + cloud KMS together? | Defense in depth; Vault for app-level secrets, cloud KMS for envelope. | One solution proves both at SB-T1. |
| **WN16** | Why Kubernetes despite serverless? | Stateful AI infra, GPU pools, multi-cloud parity (TS71). | Serverless GPU + stateful patterns reach feature parity. |

---

## 11. Stack Invariants (`SI##`) — CI-Enforced

| # | Invariant | Enforcement |
|---|---|---|
| **SI01** | Every TS## is registered in `stack/components/*.yaml` | CI |
| **SI02** | Every production TS## has owner + version pin + fallback + ADR | CI |
| **SI03** | No production capability is single-sourced (D03 / X38) | router config + lint |
| **SI04** | No production component without SB- baseline | CI |
| **SI05** | No long-lived static credential anywhere (X57) | secret scanner |
| **SI06** | CVE SLA enforced (VP10) | dependency scanner |
| **SI07** | Every public surface has C2PA pipeline available (TS59 / TS95 / Q41) | publish gate |
| **SI08** | Every metered component emits to TS83 (FinOps) | runtime |
| **SI09** | Every production component emits to TS77 (OTel) | runtime |
| **SI10** | Every contract uses a schema (TS27) | CI |
| **SI11** | Every region pack (D37) maps to a residency posture (RT##) | CI |
| **SI12** | No alpha / preview pick in T1 (VP09) | release gate |
| **SI13** | Every license tier (LT##) tracked per dependency | SBOM gate |
| **SI14** | SBOM generated and signed every build | CI |
| **SI15** | Every swap criterion (SC##) has an owner + dashboard panel | review |
| **SI16** | Every "Why Not X" decision (WN##) has an ADR + exit criterion | CI |
| **SI17** | Every persona/surface/use-case/quality/moat/metric/exclusion has stack coverage | CI cross-ref linter |
| **SI18** | Every model entering production is in the model registry (TS33/CMP56, AI04) | runtime check |
| **SI19** | Every dependency upgrade goes through the quarterly train (VP04) or a hotfix exception | CI |
| **SI20** | No diagram or table drives the build — `stack/components/*.yaml` is the source of truth | CI |

---

## 12. Cross-Stack Invariants (Summary)

- **No model-as-moat.** The orchestration moat (D01) sits on top of a capability-routed (TS33) fabric.
- **No vendor-as-lock.** Every pick has a fallback (D03), an interface (C##), and a swap criterion (SC##).
- **Licensed, residency-tagged, observed.** Every dependency carries LT##, RT##, SB##.
- **Pinned, patched, replaceable.** VP01 + VP10 + SC## govern lifetime.
- **Schema-first.** TS27 is non-negotiable for cross-component traffic.
- **Compliance is product.** TS97 binds at design time, not retrofit time.
- **DX is a system property.** TSA1–TSA9 keep the org's velocity and quality stacked.
- **Forward picks are provisioned, not pretended.** TSF1–TSF8 with explicit gating criteria.

---

## 13. Tech Stack Governance

- **Source of truth:** `stack/components/*.yaml`, `stack/policies/*.yaml`, `stack/why-not/*.yaml`, `adr/####-*.md`.
- **ADR discipline:** every TS## addition, version major change, or swap is an ADR with context, decision, alternatives, exit criterion, owner.
- **Cross-reference linter:** CI fails if any P## / S## / U## / Q## / D## / M## / X## lacks a TS## anchor; or any TS## lacks a contract / SLO / fallback / SB- baseline.
- **Quarterly upgrade train (VP04):** scheduled minor + security upgrades; CVEs may bypass with a hotfix ADR.
- **Annual major review (VP05):** revisit each TS## against SC## and WN## — replace, retain, deprecate.
- **License & SBOM review:** every release; LT## drift triggers legal review; SBOM signed.
- **Compliance evidence pipeline:** TS97 evidence auto-collected from CI/runtime; M44–M46 dashboards.
- **Carbon & cost reviews:** quarterly; SC03 and SC13 bound by M56–M60 trends.
- **Public stack page:** non-secret summary published in the Trust Center; deep specs internal.
- **Versioning:** semver per stack record; status transitions logged; deprecation calendar (VP08) honored.
- **Localization:** TS## ids never localize; descriptions and procurement docs do.

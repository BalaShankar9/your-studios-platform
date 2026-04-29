# 10 — Build Plan: Concrete Stack, Micro-Phases, and AI-Builder Discipline

> 🟢 **In plain English.** This doc is **the buildable version of everything 01–09 specifies**. It locks the *exact vendors* we use (Supabase, Vercel, Railway, OpenRouter, Veo 3, ElevenLabs, etc.), it breaks the first 22 weeks into **week-by-week micro-phases** with binary deliverables, and it gives the AI builder a **strict scope-lock + stop-condition contract** so the work cannot dilute, drift, or skip the spine. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first, then [06-ROADMAP](06-ROADMAP.md), then this.

> **Purpose.** 06-ROADMAP says *which phases exist*. 08-DELIVERY says *who decomposes them and how the cadence works*. **This doc says exactly what we use, in what order, week by week — and what stops the AI builder from inventing scope.**

> **Operating principle.** *Lock the stack. Ship one slice per week. Refuse all scope creep until the week's binary DoD is green.* Every dilution incident in AI-built software traces to: (a) no vendor lock, (b) no week-shaped goal, (c) no stop condition.

> **Append-only.** IDs introduced here (`VND##`, `WK##`, `BC##`) are append-only, gap-allowed, never renamed.

---

## 0. Namespaces Introduced by This Document

| Namespace | Meaning | Form | Lives in |
|---|---|---|---|
| `VND##` | Vendor / SaaS / API the platform depends on, with adapter contract | `VND01`–`VND99` | §2 + `delivery/vendors.yaml` |
| `WK##` | Week-shaped micro-phase (1 calendar week, 1 PR train, 1 owner pod, binary DoD) | `WK01`–`WK99` | §4 + `delivery/weeks/WK##.yaml` |
| `BC##` | Builder Contract rule (the AI-builder discipline ruleset, CI-enforced) | `BC01`–`BC20` (20 fixed) | §5 |

> CI lint (planned): `vendor-registry-lint` (every vendor SDK import resolves to a `VND##` entry), `week-dod-lint` (every PR title cites the `WK##` it serves), `builder-contract-lint` (every PR passes all `BC##` checks).

---

## 1. The Three Forces That Cause AI Dilution (and the structural fix for each)

| Force | What it looks like | Structural fix in this doc |
|---|---|---|
| **F1 — Optionality fog** | "We'll pick the LLM later." "Maybe Vercel, maybe Render." | §2 vendor lock with explicit `VND##` + adapter — **no optionality past PH00 W03** |
| **F2 — Scope creep mid-task** | Builder "improves" surrounding code, refactors, adds features not in scope | §5 BC04 (forbid out-of-scope edits), BC05 (every diff must cite the WK## it serves) |
| **F3 — Skipped spine** | "We'll add observability / auth / provenance / cost meter later" | §4 hard ordering — Weeks 1–6 are spine; **no vertical feature merges before WK06 exit** (mirrors [06 RX13](06-ROADMAP.md) and [08 anti-pattern #7](08-DELIVERY.md)) |

---

## 2. Vendor Lock (`VND##`) — the buildable stack

> **Lock window.** Vendors picked here are the **default for PH00–PH02**. Swaps require ADR + adapter swap drill ([06 RX## drill cadence](06-ROADMAP.md), [03-TECH_STACK §swap drill](03-TECH_STACK.md)). After PH02, the BET01 adapter moat means **any vendor below can be swapped within 1 week** — but they cannot be *added* mid-week.

### 2.1 Layer-by-layer pick with rationale

| `VND##` | Layer | Pick | Why this, not the alternative | Adapter file |
|---|---|---|---|---|
| **VND01** | Source control + CI | **GitHub (org: `bala-labs`)** + GitHub Actions | Native to dev workflow, free for private orgs, MCP integrations work out of the box | n/a |
| **VND02** | Frontend hosting + edge runtime | **Vercel** (Pro plan when traffic > free) | Next.js 15 App Router parity, edge functions in 30 regions, preview deploys per PR (gives reviewers `Q##` evidence for free) | `infra/vercel.json` |
| **VND03** | Backend / long-running workers | **Railway** | Simpler than Render, Postgres-adjacent, persistent volumes, deploys from GH per service | `infra/railway.toml` |
| **VND04** | Database + auth + storage + realtime | **Supabase** (project in `bala-labs` org) — Postgres 16, RLS, Auth, Storage, Realtime, Edge Functions, **pgvector** for embeddings | One vendor for 5 concerns we'd otherwise wire 5 ways. RLS is the multi-tenant moat. Self-hostable escape hatch. | `src/db/supabase.ts` + `supabase/migrations/*.sql` |
| **VND05** | Job queue / durable workflows | **Inngest** | AI-native (retries, fan-out, parallel steps, sleep, idempotency), generous free tier, deterministic — perfect for `EV##` event backbone. Beats BullMQ for this use case because state is durable without us managing Redis. | `src/jobs/inngest.ts` |
| **VND06** | Cache / KV / rate-limit | **Upstash Redis** | Serverless, pay-per-request, Vercel-native | `src/cache/upstash.ts` |
| **VND07** | Object storage (large media at scale) | **Cloudflare R2** (activated PH02) | Zero egress fees — critical when we ship video. **Until PH02, use VND04 Supabase Storage.** | `src/storage/r2.ts` (stub WK04) |
| **VND08** | LLM router (text + reasoning) | **OpenRouter** (prod) + **Ollama local** (dev) + **Anthropic direct** + **Groq** (cheap-fast tier) | One key → all frontier models (Claude 4.5 Sonnet, GPT-5, Gemini 2.5 Pro, Llama 4, DeepSeek V3, Qwen 3). Ollama for $0 dev iteration. Anthropic direct for caching/streaming/CoT controls Claude has that OpenRouter abstracts away. | `src/llm/router.ts` |
| **VND09** | Image generation | **Replicate** (Flux 1.1 Pro Ultra, Imagen 3) + **fal.ai** (faster, cheaper for SDXL/Flux Schnell) | Replicate has the broadest catalog; fal.ai is faster + cheaper for iteration. Adapter pattern means we use both via one interface. | `src/gen/image.ts` |
| **VND10** | Video generation | **Google Veo 3** (Vertex AI) **for tier-1 cinematic** + **Luma Dream Machine** (Replicate) **for fast iteration** + **Kling 2.0** + **Pika 2.0** (Replicate/fal) **for cost tier** | Veo 3 is the only model shipping native audio + 8s coherence at this date. Luma is fastest. Kling/Pika are 1/5 the cost for B-roll. Router auto-selects per `Q##` tier. | `src/gen/video.ts` |
| **VND11** | Voice / TTS | **ElevenLabs** (tier 1) + **Cartesia Sonic** (tier 2 cheap+fast) + **OpenAI TTS** (fallback) | ElevenLabs Voice Design + Voice Cloning is unmatched. Cartesia is 5× cheaper for B-tier narration. | `src/gen/voice.ts` |
| **VND12** | Music generation | **Suno v4 API** + **Udio API** + **MusicGen via Replicate** (open fallback) | Suno + Udio are the only commercial-grade choices. MusicGen for cost tier and on-device path. | `src/gen/music.ts` |
| **VND13** | Audio mastering | **In-house FFmpeg + LUFS targeting** (-14 LUFS streaming, -16 LUFS podcast), escape hatch to **LANDR API** for finished EP delivery | Saves $0.50/track at PH00 scale, swap path proven before PH03 audio phase | `src/audio/master.ts` |
| **VND14** | Provenance signing (C2PA) | **truepic-c2pa** library + **Sigstore** for repo + **OpenTimestamps** | Open standards, no vendor lock. C2PA is becoming table-stakes (BET03). | `src/provenance/c2pa.ts` |
| **VND15** | Policy / safety | **OPA** (open-policy-agent via WASM in edge functions) + **OpenAI Moderation API** + **Llama Guard 3** (via OpenRouter) for output safety | OPA owns policy-as-code (auditable). Llama Guard is the cheap fast pre-filter. | `src/policy/opa.ts` + `src/safety/guard.ts` |
| **VND16** | Logs + metrics + traces | **Axiom** (logs + traces) + **Sentry** (errors) + **PostHog** (product analytics, self-hostable later) | Axiom free tier covers PH00–PH02. PostHog gives `Q##` reviewer evidence. | `src/obs/*.ts` |
| **VND17** | Secrets vault | **Doppler** (or **Infisical** as OSS escape hatch) | Versioned, audited, multi-env sync to Vercel/Railway/GH Actions in one click | n/a (env-only) |
| **VND18** | Payments + billing | **Stripe** + **Stripe Connect** (marketplace, activated PH04) | Industry default. Connect needed for `MN##` creator payouts. | `src/billing/stripe.ts` |
| **VND19** | Email transactional | **Resend** (DX) | React Email components, Vercel-native, $0 free tier covers PH00–PH02 | `src/email/resend.ts` |
| **VND20** | Design tokens + storybook + visual regression | **Style Dictionary** (token build) + **Storybook 8** + **Chromatic** (visual diff) | Style Dictionary turns `DT##` YAML into CSS/JS/iOS/Android. Chromatic gates `MO##` motion regressions per PR. | `design/build/*.ts` |
| **VND21** | Eval / prompt regression | **Promptfoo** (CI prompt eval) + custom critic harness | Promptfoo runs before merge — catches `QC##` regressions per PR | `eval/promptfoo.yaml` |
| **VND22** | Embeddings / semantic search | **pgvector on Supabase** (already in VND04) — model: `text-embedding-3-large` (OpenAI) or `voyage-3-large` (Voyage AI) for code | No new vendor needed; pgvector means the moat data stays inside Supabase RLS | `src/search/embed.ts` |
| **VND23** | E2E + unit testing | **Vitest** (unit) + **Playwright** (E2E) + **MSW** (mock SDKs) | Standard. MSW means we test the LLM router without paying for tokens. | `tests/` |

### 2.2 What this stack costs at PH00 (free-tier-first)

| Vendor | Free tier covers PH00? | Paid threshold |
|---|---|---|
| GitHub, Vercel, Railway, Supabase, Inngest, Upstash, Sentry, PostHog, Resend, Axiom, Doppler, Chromatic | ✅ all free up to ~10k MAU / 10k jobs / 50k logs/day | Activate paid only on PH01 W18 (first external user) |
| OpenRouter | Pay-per-token; budget ceiling: **$50/week PH00, $200/week PH01** (CT## cost gate) | Hard kill switch via VND05 Inngest rate-limit |
| Replicate / Veo 3 / ElevenLabs / Suno | Pay-per-call; **WK10 burns ≤ $30 total for the spine demo** | Per-job cost meter logged to VND16 Axiom |
| Stripe | $0 until first transaction (PH04) | n/a |

**PH00 cash burn target: < $200 total** (mostly LLM + Veo 3 demo). The architecture intentionally maximizes free-tier leverage so the spine ships before payroll matters.

### 2.3 Vendor adapter contract (every `VND##` obeys)

```ts
// src/_lib/adapter.ts — every vendor SDK is wrapped, never imported in features
export interface VendorAdapter<TInput, TOutput, TConfig> {
  readonly id: `VND${string}`;       // VND08, VND10, etc.
  readonly version: string;
  call(input: TInput, config: TConfig, ctx: CallCtx): Promise<TOutput>;
  estimateCost(input: TInput, config: TConfig): Promise<USD>;
  healthCheck(): Promise<HealthStatus>;
}

// CallCtx carries: tenant_id, user_id, request_id, cost_meter_handle,
//                  audit_emitter (EV##), policy_decision (OPA), trace_span
```

> CI lint `vendor-no-direct-import-lint` blocks any feature file from importing a vendor SDK directly. All calls go through an adapter. This is BET01's moat made mechanical.

---

## 3. The Repository Layout (locked at WK01)

```
your-studios/
├── apps/
│   ├── web/                         # Next.js 15, deploys to VND02 Vercel
│   ├── workers/                     # Node + Inngest, deploys to VND03 Railway
│   └── edge/                        # Vercel Edge Functions (auth, rate-limit, OPA)
├── packages/
│   ├── design/                      # 09-FRONTEND_DESIGN: tokens, motion, components
│   │   ├── tokens/                  # DT## YAML (source of truth)
│   │   ├── motion/                  # MO## with reduced-motion twins
│   │   ├── components/              # UC## (Storybook + Chromatic)
│   │   └── build/                   # Style Dictionary → CSS/JS
│   ├── llm/                         # VND08 router + adapters (OpenRouter, Anthropic, Ollama, Groq)
│   ├── gen/                         # VND09–13 generation adapters
│   ├── safety/                      # VND15 OPA + Llama Guard
│   ├── provenance/                  # VND14 C2PA + sigstore
│   ├── obs/                         # VND16 telemetry
│   ├── db/                          # VND04 Supabase client + types (generated)
│   └── contracts/                   # SS##.SK## interfaces, EV## event schemas (Zod)
├── supabase/
│   ├── migrations/                  # declarative SQL
│   └── functions/                   # Edge Functions (Deno)
├── design/
│   ├── tokens/DT###.yaml            # 09 §2 source of truth
│   ├── motion/MO##.yaml             # 09 §3
│   └── wireframes/WF##.md           # 09 §9
├── delivery/
│   ├── vendors.yaml                 # VND## registry
│   ├── weeks/WK##.yaml              # this doc §4 source of truth
│   ├── killshots/DK###.yaml         # 08-DELIVERY §3.1
│   ├── pods/POD##.yaml              # 08 §2
│   └── risks/R###.yaml              # 08 §9
├── docs/                            # 00–10 (this doc)
│   ├── adrs/                        # ADR-####
│   ├── rfcs/                        # RFC-####
│   └── backlog/                     # Quarterly Epic dumps
├── eval/                            # VND21 Promptfoo + critic harness
├── tests/                           # Vitest + Playwright
└── .github/workflows/               # all 37 CI lint jobs + tests + promptfoo
```

> **Locked at WK01.** Layout changes require ADR. Builder cannot create top-level folders without an ADR.

---

## 4. Week-by-Week Micro-Phases (`WK##`)

> Each `WK##` is **one calendar week, one PR train, one lead pod, one binary DoD**. The DoD is a YAML checklist in `delivery/weeks/WK##.yaml` — every item is true/false. **A week is "done" only when every box is true.** No partial credit. No "rolled to next week" without an ADR.

> **Hard ordering rule (BC07).** `WK02` cannot start until `WK01` DoD is green. `WK13` (PH01) cannot start until `WK12` (PH00 exit review) is green. CI enforces via `week-ordering-lint`.

### 4.1 PH00 — Spine (WK00.5 + WK01–WK12, lead: POD01)

> Goal: by WK12, **one external user produces one production-grade artifact through the full backbone with audit trail, provenance, cost log, and reviewer evidence pack.** No shortcuts, no stubs in the publish path.

> **WK00.5 — Schema Freeze** (added per [ADR-0000](../docs/adrs/ADR-0000-ss00-spine-contract.md), closing audit findings G1, G2, C4). PH00 is a 13-week phase; WK00.5 precedes WK01.

| `WK##` | Title | Binary DoD (every box must be true to advance) |
|---|---|---|
| **WK00.5** | **Schema Freeze (SS00 contracts + EV envelopes)** | • `packages/contracts/ss00/` exports Zod schemas for `SK01..SK05` (TaskEnvelope, RouteDecision, CostMeter, EvidencePack [public+private sum-type per [ADR-0002](../docs/adrs/ADR-0002-evidence-pack-split.md)], KillSwitchSignal) <br> • `packages/contracts/events/` exports Zod schemas for `EV01..EV32`, all extending `BackboneEventBase` with the 9 required fields (event_id, event_type, tenant_id, actor, trace_id, parent_span_id, timestamp, schema_version, payload) per [ADR-0000 §2](../docs/adrs/ADR-0000-ss00-spine-contract.md) <br> • `delivery/contracts/freeze.yaml` lists every contract + semver + owning pod, signed off by all 9 pod leads <br> • `BC14` lint promoted from planned → enforced; CI rejects any PR introducing an event without a registered schema <br> • Vitest payload-shape tests + Promptfoo round-trip tests (emit → deserialize → consumer-receipt within 1s) green for all 32 events <br> • README + 04-SUBSYSTEMS link to `packages/contracts/index.ts` as the single import surface |
| **WK01** | **Repo + accounts + CI bootstrap** | • `bala-labs/your-studios` repo created, branch protection on `main` (require PR + 1 review + green CI) <br> • Vercel project linked, preview deploys per PR working <br> • Railway project + 1 worker service deploying from GH <br> • Supabase project in `bala-labs` org, types generated to `packages/db/types.gen.ts` <br> • Doppler vault wired to Vercel + Railway + GH Actions <br> • Repo layout per §3 committed and frozen <br> • README.md links to docs/00 + docs/10 <br> • `.github/workflows/ci.yml` runs typecheck + lint + test on every PR |
| **WK02** | **Auth + tenancy + RLS + audit table + residency** | • Supabase Auth: email magic-link + Google OAuth working in `apps/web` <br> • `tenants`, `users`, `memberships` tables with RLS policies (every row scoped by `tenant_id`) <br> • `tenant.residency_region` column with enum `us-east-1 | eu-west-1 | ap-southeast-1` (default `us-east-1`); selected at tenant creation; immutable post-creation without admin migration (closes audit G21) <br> • `audit_log` table accepting `EV01–EV10` event stubs typed by the WK00.5 Zod schemas (just persistence, no business logic) <br> • One Playwright test: sign-up → create tenant → emit `EV01` → query audit log → assert tenant isolation works (different tenant cannot read) <br> • `vendor-no-direct-import-lint` job added to CI <br> • `tenant-residency-required-lint` blocks tenant inserts without `residency_region` |
| **WK03** | **LLM router (VND08) + cost meter** | • `packages/llm/router.ts` with adapters: OpenRouter, Anthropic, Ollama, Groq <br> • `call(prompt, model_tier, ctx)` returns text + token counts + USD cost <br> • Cost meter writes to `cost_ledger` table (tenant_id, request_id, vendor, model, usd, ts) <br> • Promptfoo (`eval/promptfoo.yaml`) running 5 baseline prompts in CI <br> • Edge Function `/api/llm/test` working from `apps/web` with auth + RLS <br> • Ollama dev path documented in `docs/dev/local-llm.md` |
| **WK04** | **Job queue (VND05 Inngest) + idempotency** | • Inngest wired to `apps/workers` <br> • One job: `text-to-script` (LLM call → store result) with retry, idempotency key, timeout <br> • Job emits `EV02` (job_started), `EV03` (job_completed), `EV04` (job_failed) to audit log <br> • Vitest test simulating 3 concurrent identical job calls returns same artifact (idempotent) <br> • Inngest dashboard accessible to POD01 |
| **WK05** | **Storage + provenance manifest stub + monetization-pathway registry** | • Supabase Storage bucket `assets` with RLS (only owner can read/write) <br> • `assets` table tracking artifacts (id, tenant, type, storage_path, sha256, parent_artifact_id, **`pathway_id` non-null**) <br> • `packages/monetization/registry.ts` exports the 25 `MN##` literals + `MN00 = none` (read-only until PH04 per [ADR-0003](../docs/adrs/ADR-0003-monetization-spine-timing.md), closes audit C2 / G7) <br> • Every asset write emits `EV05` (asset_created) with C2PA-compatible JSON manifest stub stored alongside <br> • `packages/provenance/manifest.ts` building the manifest (no signing yet — that's WK09) <br> • Test: upload → manifest auto-created → manifest references parent if derived → `pathway_id` defaults to `MN01` or explicit override <br> • `BC21 monetization-pathway-required-lint` blocks any asset insert with null `pathway_id` |
| **WK06** | **Observability complete (VND16)** | • OTel SDK in `apps/web`, `apps/workers`, `apps/edge` exporting traces to Axiom <br> • Sentry DSN wired to all 3 apps, source maps uploaded on Vercel build <br> • PostHog `posthog-js` in `apps/web` with feature-flag SDK <br> • One dashboard in Axiom showing: requests/min, p95 latency, error rate, cost/min <br> • Synthetic uptime check on `apps/web/healthz` running every 5 min <br> • **PH00 spine slice 1 of 2 complete.** No vertical feature work begins yet. |
| **WK07** | **Design system foundation + RTL + a11y per-merge gate** | • `packages/design/tokens/` has 50 `DT###` tokens (color, type, space, radius, elevation, motion-duration, motion-easing) sourced from [09 §2](09-FRONTEND_DESIGN.md) <br> • Style Dictionary builds CSS variables consumed by `apps/web` <br> • Storybook 8 running with 10 `UC###` components: `Button`, `Input`, `Surface`, `Glass`, `Stage`, `InstrumentPanel`, `Tag`, `Toast`, `Spinner`, `Avatar` <br> • Every component implements logical CSS properties (`margin-inline-start`, `padding-inline-end`, `text-align: start`) — no `left`/`right` outside layout primitives (closes audit G8: SS19 RTL stubs land in PH00, not retrofitted in PH06) <br> • Storybook stories render each component in `dir="ltr"` and `dir="rtl"` modes; Chromatic baselines both <br> • `axe-core` in Vitest blocks any PR that introduces a WCAG 2.2 AA violation in any registered `UC###` (closes audit G10: per-merge a11y gate, not GA-only) <br> • Chromatic baseline captured; visual diff blocking on PR <br> • `design-token-only-lint` blocking raw hex/px/ms in `apps/web` |
| **WK08** | **First wireframes + motion pack** | • `WF01` (sign-in / `IM01`), `WF02` (workspace shell), `WF03` (new-project) wireframes in `design/wireframes/*.md` bound to `AB##`+`S##` <br> • `MO01–MO10` motion patterns implemented in `packages/design/motion/` with reduced-motion twins per `VL10` <br> • `motion-has-reduced-motion-twin-lint` blocking <br> • `apps/web` renders WF01+WF02+WF03 using only `DT##` + `UC##` + `MO##` |
| **WK09** | **Policy engine + safety filter + signing** | • OPA WASM bundle running in Vercel Edge Function, blocking unsafe outputs per simple policies (PII redaction, banned-topic regex) <br> • Llama Guard 3 (via VND08 OpenRouter) running on every LLM output before persistence <br> • Sigstore + C2PA signing wired into `packages/provenance` — every published asset is signed <br> • Test: malicious prompt blocked by OPA pre-flight; offensive output blocked by Llama Guard post-flight; safe output signed and verifiable |
| **WK10** | **First end-to-end vertical slice** (the spine proof) | • Logged-in user enters a 1-sentence prompt in `apps/web` <br> • Inngest job orchestrates: LLM (VND08 OpenRouter Claude 4.5) → script → safety pass (VND15) → Veo 3 call (VND10) → 8s clip stored (VND04 Storage) → provenance manifest signed (VND14) → review screen <br> • Reviewer can approve/reject; approval triggers `EV09` (publish_intent) <br> • Full trace visible in Axiom; full cost line visible in `cost_ledger` (target: ≤ $1.50) <br> • All 37 CI lint jobs green |
| **WK11** | **Trust Center + reviewer evidence pack** | • Public `/trust/{artifact_id}` page renders: prompt, model used, vendor, cost, audit trail, signed C2PA manifest, "verify" button using truepic-c2pa <br> • Reviewer evidence pack: PDF/JSON export of the full trace + manifest + screenshots for any artifact (downloadable) <br> • `evidence-pack-completeness-lint` job verifies every published asset has all 8 required evidence fields |
| **WK12** | **PH00 exit review + KS drill + 30-day SLO baseline** | • KS01 (vendor outage) drill: kill OpenRouter key → router falls back to Anthropic direct in < 60s, no failed user requests <br> • KS02 (cost spike) drill: simulate 10× cost → cost gate triggers, jobs paused, alert fires <br> • SLO baseline: p95 e2e under 60s for the WK10 slice, error rate < 1%, cost/artifact ≤ $1.50 <br> • PH00 exit ADR written, ADR-0001 (architecture decision summary), ADR-0002 (vendor lock for PH00–PH02) <br> • **Phase exit review per [08 §4](08-DELIVERY.md) signed off by POD01 lead** |

### 4.2 PH01 — First Vertical: Short-Form Creator (WK13–WK22, lead: POD02 + POD03)

> Goal: by WK22, **one external creator persona (P01) runs the full Director-mode loop on the mobile-first surface (S05) hitting `N12` (≤ 30s text → first output) and reviewer first-compile pass ≥ 0.90.**

| `WK##` | Title | Binary DoD |
|---|---|---|
| **WK13** | **SS01 Intent & Blueprint service** | • `intent`, `blueprint`, `blueprint_revision` tables with RLS <br> • POST `/api/intent` accepts NL prompt, returns structured `Blueprint` (Zod-validated, conforms to [04 SS01.SK01](04-SUBSYSTEMS.md)) <br> • Blueprint includes: scenes, shots, audio cues, target duration, target platforms <br> • 20 baseline blueprints in Promptfoo regression suite |
| **WK14** | **SS02 Showrunner agent mesh + SU03 ranker wiring** | • Director, Writer, Editor, Critic agents orchestrated via Inngest fan-out/join <br> • Each agent uses VND08 with explicit model tier per [03-TECH_STACK](03-TECH_STACK.md) <br> • Agent hand-offs persist intermediate state in `agent_runs` table (debuggable) <br> • Director agent always passes ≥3 candidates through `SU03` ranker (Suggestion Engine) before presenting; ranker output logged with each `EV20` (closes audit G6 / OPP-001) <br> • AB01 (capability composition) implemented and tested |
| **WK15** | **SS03 Generation Fabric — multi-vendor video router** | • `packages/gen/video.ts` routes between Veo 3, Luma, Kling, Pika based on `Q##` tier + cost ceiling + latency budget <br> • Per-vendor health checks; auto-degrade if vendor down <br> • Router decision logged to `cost_ledger` with reason <br> • Promptfoo-style regression for video: 10 fixed prompts × 4 vendors → quality scores logged |
| **WK16** | **SS04 Video Pipeline — compose + caption + export** | • FFmpeg worker (Railway service, persistent volume) doing: scene splitting, asset assembly, caption burn-in, music duck, mastering to platform spec (TikTok 9:16 -14 LUFS) <br> • Output formats: MP4 + WebM + signed C2PA manifest <br> • End-to-end latency < 90s for 30s clip |
| **WK17** | **SS05 Audio — TTS + music + master + monetization gate** | • ElevenLabs adapter (VND11): voice library, voice cloning gated behind explicit consent log per [04 SS14](04-SUBSYSTEMS.md) <br> • Suno v4 adapter (VND12) for music beds — adapter reads asset's `pathway_id`; `MN10` (music sync) requires PRO-licensed path, all other pathways auto-degrade to royalty-free fallback per [ADR-0003 §2](../docs/adrs/ADR-0003-monetization-spine-timing.md) <br> • Mastering chain (VND13) hits target LUFS ± 0.5 <br> • Test: full audio pipeline for a 30s clip < $0.10; second test confirms Suno is rejected when `pathway_id ≠ MN10` |
| **WK18** | **AB05/09/13 — script→storyboard→video→caption→localize** | • AB05 (script→storyboard): blueprint becomes shot-list with auto-shot-suggest <br> • AB09 (auto-edit): Director agent picks pacing per platform <br> • AB13 (caption + localize): captions in 5 locales, RTL working, lip-sync flag set per [04 SS19](04-SUBSYSTEMS.md) <br> • Each AB exposed as Inngest function callable from `apps/web` |
| **WK19** | **S05 mobile-first creator surface** | • PWA-quality responsive UI for S05 per [09 §9](09-FRONTEND_DESIGN.md) wireframes WF04–WF08 <br> • Director-mode loop UI: prompt → live blueprint preview → vendor pick → render → review → publish <br> • Cinematic transitions `CN01–CN05` working with reduced-motion twins <br> • Lighthouse mobile score ≥ 90 |
| **WK20** | **Reviewer first-compile loop + perf-memory feeds SU03 ranker** | • Every review action emits `EV20` (review_decision) with structured feedback <br> • `perf_memory` table accumulating per-creator style preferences (embedding via VND22 pgvector) <br> • `perf_memory` is wired as a feature input to `SU03` ranker introduced in WK14 — closes the SS02↔SU loop (closes audit G6 fully) <br> • Next blueprint generation reads perf_memory and adapts (BET02 moat first proof) <br> • A/B harness: blueprints generated with vs. without perf_memory; reviewer pass rates compared |
| **WK21** | **Hits N12 + reviewer pass ≥ 0.90 (the PH01 gate)** | • N12: text → first viewable output ≤ 30s (instrument and prove with 100 sample runs) <br> • Reviewer first-compile pass ≥ 0.90 across 50 sample creator prompts <br> • Cost per finished short-form clip ≤ $0.75 <br> • All `Q##` quality bars for short-form format met |
| **WK22** | **PH01 exit review + 30-day SLO start + Q3 backlog draft** | • Phase exit review signed by POD02 + POD03 leads <br> • SLO measurement window starts (must hold for 30 days before PH02 can begin) <br> • Q3 backlog (PH02 weeks WK23–WK32) drafted during this review per [08 §10 lifecycle](08-DELIVERY.md) <br> • `MS04`, `MS05` flipped from `beta` → `ga` |

### 4.3 PH02 → PH06 — Month-shaped (re-decomposed at each phase exit)

> The first 22 weeks are decomposed weekly because they're the spine + first vertical. **Past WK22 we drop to month-shaped milestones** because: (a) [08 §10](docs/08-DELIVERY.md) says next quarter's backlog is drafted *during* the prior phase's exit review (drift-proof), and (b) over-specifying weeks 12 months out is the #1 source of plan rot.

| Phase | Months (post WK22) | Anchor outcomes (re-decomposed at phase entry) |
|---|---|---|
| **PH02 — Long-form + Channel Autopilot** | M6–M9 | YouTube long-form pipeline; channel autopilot v1 ([06 MS06](06-ROADMAP.md)); thumbnail/hook A/B engine ([06 MS07](06-ROADMAP.md)); R2 (VND07) activated for cost; sponsor match (MN02) |
| **PH03 — Audio: Music + Podcasts** | M9–M11 | Music EP pipeline ([06 MS08](06-ROADMAP.md)); podcast pipeline + dynamic ad insertion + chaptering ([06 MS09](06-ROADMAP.md)); MN10 |
| **PH04 — News + Education + Marketing** | M11–M14 | News desk dual-source rule ([06 MS10](06-ROADMAP.md)); WCAG 2.2 AA education + LMS ([06 MS11](06-ROADMAP.md)); marketing/agency campaigns ([06 MS12](06-ROADMAP.md)); Stripe Connect (VND18) for first agency tenant; SOC 2 Type 1 readiness begins |
| **PH05 — Cinematic + 3D + Interactive** | M14–M17 | UE5/MetaHuman pipeline ([06 MS13](06-ROADMAP.md)); volumetric/Gaussian splat capture ([06 MS14](06-ROADMAP.md)); interactive runtime ([06 MS15](06-ROADMAP.md)) |
| **PH06 — Autonomous Global Content Economy** | M17–M22 | Marketplace at scale ([06 MS16](06-ROADMAP.md)); B2B/Enterprise + SOC 2 + ISO 27001 + EU AI Act ([06 MS17](06-ROADMAP.md)); public API/SDK ([06 MS18](06-ROADMAP.md)); self-tuning loop GA ([06 MS19](06-ROADMAP.md)) |

> **Why this is not under-specified.** Each row is the entry contract for that phase. The week-by-week decomposition is *generated* at phase entry from the schemas in 04-SUBSYSTEMS + 09-FRONTEND_DESIGN — the plan rot risk is near-zero because the work is constrained by `SX01–SX12` invariants, `Q##` thresholds, and `RX01–RX16` roadmap invariants. Specifying weeks 12 months out without that constraint set is exactly how AI-built plans dilute.

---

## 5. Builder Contract (`BC01`–`BC22`) — the discipline ruleset

> The rules below are how we keep an AI builder (or any builder) on the rails. Every PR is checked against the relevant `BC##` items. CI failures are non-overrideable without an ADR. (BC21 + BC22 added 2026-01-08 per audit closure; see [§9](#9-audit-closure-cross-reference).)

### 5.1 Scope discipline

| `BC##` | Rule | Enforcement |
|---|---|---|
| **BC01** | Every PR title cites the `WK##` it serves: `[WK07] Add design tokens DT001–DT050` | `pr-title-lint` |
| **BC02** | A PR may only touch files declared in the `WK##.yaml` `scope.files` glob | `pr-scope-lint` |
| **BC03** | A PR may not introduce a new top-level folder unless the `WK##.yaml` permits it | `repo-layout-lint` |
| **BC04** | A PR may not "drive-by refactor" — formatting/style/typing changes outside scope go to a separate PR | `diff-noise-lint` (**hard-blocks if >25% of diff lines are outside scope files**, warns above 10%; closes audit G5 BC04 unimplementability) |
| **BC05** | Every commit message follows: `WK## | <change> | refs: <SS##/AB##/etc>` | `commit-msg-lint` |
| **BC06** | A PR may not add a new `VND##` without an ADR + entry in `delivery/vendors.yaml` + adapter file | `vendor-registry-lint` |
| **BC07** | Hard ordering: `WK(n+1)` cannot start until `WK(n).yaml.dod_complete = true` | `week-ordering-lint` |

### 5.2 Schema discipline

| `BC##` | Rule | Enforcement |
|---|---|---|
| **BC08** | No raw values in feature code: every color/duration/spacing/easing resolves to a `DT###` | `design-token-only-lint` (scans **compiled CSS + JS bundles** post-build, not just source — catches runtime-computed strings; closes audit G5 BC08 unimplementability) |
| **BC09** | No vendor SDK imported in feature code; every call goes through an adapter in `packages/{llm,gen,safety,provenance,obs,db}` | `vendor-no-direct-import-lint` |
| **BC10** | Every new `SS##/AB##/SU##/EV##/MO##/IX##/UC##/WF##` requires an RFC link in the PR description | `id-introduction-requires-spec` (already in [README CI](../README.md)) |
| **BC11** | Every published asset has a complete evidence pack (manifest, signature, audit chain, cost line) | `evidence-pack-completeness-lint` |
| **BC12** | Every motion has a reduced-motion twin; every glass surface has a high-contrast twin; every sonic flourish has a silent twin | `motion-has-reduced-motion-twin-lint` (already in [09](09-FRONTEND_DESIGN.md)) |

### 5.3 Quality + safety discipline

| `BC##` | Rule | Enforcement |
|---|---|---|
| **BC13** | TypeScript `strict: true` + no `any` (`@typescript-eslint/no-explicit-any` error) | `tsc + eslint` in CI |
| **BC14** | Every Zod schema for `EV##` events has a Promptfoo + Vitest contract test that **emits, deserializes, validates against the WK00.5 frozen schema, and confirms a downstream consumer receipt within 1s** | `event-contract-test-lint` (closes audit G5 BC14: now executable per [ADR-0000](../docs/adrs/ADR-0000-ss00-spine-contract.md)) |
| **BC15** | Every LLM-facing prompt is in `packages/llm/prompts/*.md` with a Promptfoo regression entry **and a registry row in `eval/promptfoo.yaml` that names model_tier, expected pass-rate ≥ 0.9, and golden output hashes** | `prompt-regression-lint` verifies the registry row exists and references a real prompt file (closes audit G5 BC15) |
| **BC16** | Every generation call has a cost ceiling parameter; ceiling breach raises `CostCeilingExceeded`, no silent overage. **Ceiling must be ≥ 5× the typical-call cost recorded in `cost_ledger` for that adapter+model combo** (anti-strangulation) | `cost-ceiling-required-lint` checks ceiling presence + sanity-checks ratio (closes audit G5 BC16) |
| **BC17** | Every output passes `VND15` policy (OPA pre-flight + Llama Guard post-flight) before persistence | `safety-gate-required-lint` |
| **BC18** | Every PR runs Promptfoo + Vitest + Playwright + Chromatic green before merge | branch protection + required checks |

### 5.4 AI-builder-specific anti-dilution

| `BC##` | Rule | Enforcement |
|---|---|---|
| **BC19** | **Stop condition.** Builder agent ends its session when the `WK##.yaml.dod` checklist is fully green OR when it cannot achieve a checkbox without violating BC01–BC18. It does **not** "improve" beyond scope. Out-of-scope ideas go into `delivery/weeks/WK##-overflow.md` for triage at week-end review. | session prompt template + reviewer enforcement |
| **BC20** | **Ledger of every AI-driven change.** Every commit by an AI builder includes a `Co-authored-by:` trailer naming the model + prompt hash + token spend. Logged to `cost_ledger` with reason `code_authoring`. | `ai-attribution-lint` + commit hook |
| **BC21** | Every asset write declares a `pathway_id` resolving to a registered `MN##` (or `MN00`); no null pathway from WK05 onward. Ensures monetization is designed-in per [ADR-0003](../docs/adrs/ADR-0003-monetization-spine-timing.md). | `monetization-pathway-required-lint` |
| **BC22** | Every feature flag follows the convention `{feature}.{sub_feature}.{env}` and is registered in `apps/workers/flags.yaml` with a default state, owner pod, expected sunset date, and rollout policy (forward=0%+ADR / non-breaking=10% auto-ramp / breaking=manual staged). | `feature-flag-registry-lint` (closes audit G26) |

### 5.5 The Builder Session Prompt Template (used by every AI build session)

```text
You are building exactly ONE micro-phase: WK{NN}.
Its DoD lives at delivery/weeks/WK{NN}.yaml.

Constraints (non-negotiable):
1. You may only touch files matching delivery/weeks/WK{NN}.yaml.scope.files
2. You must obey BC01–BC20 in docs/10-BUILD_PLAN.md
3. You must read these schemas before writing code:
   - docs/04-SUBSYSTEMS.md for the SS## you are building
   - docs/09-FRONTEND_DESIGN.md if any UI is involved
   - docs/02-ARCHITECTURE.md §7 (events) for any EV## you emit
4. You may use only vendors registered in delivery/vendors.yaml (VND##)
5. Every external call goes through its adapter in packages/{llm,gen,...}
6. You may NOT add a new SS## / AB## / SU## / EV## / VND## without writing an RFC first

Stop conditions (BC19):
- All WK{NN}.yaml.dod boxes green → STOP, open PR, summarize
- Cannot achieve a box without breaking BC01–BC18 → STOP, write blocker note in
  delivery/weeks/WK{NN}-blockers.md, do not proceed
- Out-of-scope improvement opportunity spotted → STOP touching it, log in
  delivery/weeks/WK{NN}-overflow.md, continue

Forbidden:
- "While I'm here, let me also fix..." (BC04)
- Importing a vendor SDK directly (BC09)
- Adding a new file outside scope.files (BC02)
- Skipping a safety/cost/policy gate (BC16, BC17)
- "Calendar dates in source" (06 anti-pattern)
```

> Save this template at `docs/builder/SESSION_TEMPLATE.md`. Every AI builder session must paste it as the system prompt. CI lint `ai-session-template-cited-lint` blocks PRs from AI authors that don't reference it.

---

## 6. The First Five Days (concrete commands, zero abstraction)

> This section exists so a builder can start *today*. WK01 is decomposable into 5 days.

**Day 1 — Accounts + repo**
```bash
# in bala-labs GitHub org
gh repo create bala-labs/your-studios --private --clone
cd your-studios
pnpm init -y
git mv * .* docs/ 2>/dev/null  # bring existing docs in
# Create accounts in this order, all in bala-labs / personal as appropriate:
# 1. Vercel — link bala-labs/your-studios
# 2. Railway — new project "your-studios"
# 3. Supabase — new project in bala-labs org, region: us-east-1
# 4. Doppler — new project, sync to Vercel + Railway + GH Actions
# 5. Inngest — new app "your-studios"
# 6. OpenRouter — new API key
# 7. Anthropic — new API key
# 8. Google AI Studio — Veo 3 access (Vertex AI Gemini)
# 9. ElevenLabs — new key
# 10. Replicate — new key
# 11. Sentry — new project (TS)
# 12. Axiom — new dataset "your-studios"
# 13. PostHog — new project
# 14. Resend — new key + verified domain
```

**Day 2 — Repo skeleton + branch protection**
```bash
pnpm dlx create-turbo@latest .  # or set up pnpm workspaces manually per §3
# Build the layout in §3
mkdir -p apps/{web,workers,edge} packages/{design,llm,gen,safety,provenance,obs,db,contracts}
mkdir -p supabase/{migrations,functions} delivery/{weeks,vendors,killshots,pods,risks} eval tests
# Branch protection on main: require PR + 1 review + green CI + linear history
gh api repos/bala-labs/your-studios/branches/main/protection ...
```

**Day 3 — Vercel + Railway + Supabase wired**
- `apps/web` = Next.js 15 App Router → Vercel (link the repo, deploy preview test)
- `apps/workers` = Node + Inngest → Railway (link the repo, persistent volume `/tmp/ffmpeg`)
- `supabase init`, `supabase link --project-ref <ref>`, first migration creates `tenants`, `users`, `audit_log`
- Doppler sync to all three

**Day 4 — Auth + first table + first event**
- Supabase Auth in `apps/web` (magic link)
- Create tenant on first sign-up
- Emit `EV01` (user_signed_up) to `audit_log`
- Playwright test for sign-up + tenant isolation

**Day 5 — CI green, all 37 lint jobs scaffolded (most as no-op for now), WK01 DoD audit**
- `.github/workflows/ci.yml` runs typecheck, eslint, vitest, playwright
- `delivery/weeks/WK01.yaml` checked: every box green → tag `wk01-done`, open PR for WK02

---

## 7. Why This Will Reach Full Scale (the dilution-proof argument)

| Risk | What this doc adds to defeat it |
|---|---|
| "AI starts strong, drifts at scale" | BC19 stop condition + WK## binary DoD + scope-file glob (BC02) |
| "We pick wrong vendors and waste 2 months migrating" | VND## adapter contract (§2.3) + swap drill cadence (06 RX## monthly) |
| "Cost runaway as we scale generation" | BC16 cost ceiling on every call + KS02 drill in WK12 + cost gates per phase |
| "Schema drift between docs and code" | BC10 forces RFCs; lint enforces schema → code mapping |
| "Spine never gets built (we go straight to features)" | WK01–WK06 are spine-only, locked-in order; BC07 prevents WK13+ until WK12 green |
| "We over-engineer too early" | Free-tier-first stack (§2.2) caps spend; `delivery/vendors.yaml` requires ADR for every paid upgrade |
| "Plan rots 6 months out" | §4.3 phases past PH01 are intentionally month-shaped; weekly decomposition generated at phase entry from schemas (no calendar dates baked in source per [06 anti-pattern](06-ROADMAP.md)) |
| "Multiple parallel builds collide" | One pod per `SS##` ([04 SX01](04-SUBSYSTEMS.md)); ≤ 3 active `DK###` per quarter ([08 §11](08-DELIVERY.md)); `cross-pod-shared-state-lint` |
| "AI builder invents new abstractions" | BC10 (no new ID without RFC) + BC03 (no new folder) + BC09 (no direct SDK use) |
| "Look & feel diverges across surfaces" | All UI work goes through `packages/design` tokens + Storybook + Chromatic visual diff ([09 §2](09-FRONTEND_DESIGN.md)) |

**The full-scale endpoint:** by month 22 (PH06 exit), Your Studios is a multi-tenant, multi-modal (video, audio, image, music, news, education, marketing, cinematic, 3D, interactive) creative platform with: marketplace + payouts (Stripe Connect), public API + SDK with SLA tiers, SOC 2 + ISO 27001 + EU AI Act compliance, federated forward bets (PH07–PH10) ready behind X## flags, observability + cost governance + safety gates wired from day 1, 9 long-lived pods, 23 vendor adapters all swappable in <1 week, and an evidence pack for every published artifact.

---

## 8. Feature Flag Registry & Rollout Policy (closes audit G26)

> Source of truth: `apps/workers/flags.yaml`. CI lint `feature-flag-registry-lint` (`BC22`) blocks any code reference to a flag not registered here.

### 8.1 Naming convention

`{feature}.{sub_feature}.{env}` — for example `monetization.marketplace.staging`, `agent.quiet_mode.prod`, `ss03.veo3_router.canary`.

### 8.2 Registry schema

```yaml
# apps/workers/flags.yaml
flags:
  - id: monetization.marketplace.prod
    owner_pod: POD07
    default: false
    rollout_policy: manual_staged    # forward=0%+ADR | non_breaking=10%_auto | manual_staged
    sunset_target: 2027-Q1            # required; "forever" requires ADR
    adr: ADR-0003
    introduced_in_wk: WK24
    last_reviewed: 2026-Q1
```

### 8.3 Rollout policy matrix

| Class of change | Default rollout | Approval |
|---|---|---|
| **Forward bet** (X## or BET##) | 0% (off-by-default), enable per-tenant via admin only | ADR + lead pod sign-off |
| **Non-breaking enhancement** | 10% canary auto-ramp to 100% over 7 days if zero SLO regressions | Owning pod lead |
| **Breaking change behind flag** | Manual staged (1% → 10% → 50% → 100%, 24h holds) | Owning pod lead + Chief Trust Officer |
| **Kill switch** (KS##) | N/A — KS## flags are *off-state inverted* — they enable the *fallback* when flipped | On-call + per [07-OPS](07-QUALITY_SECURITY_OPS.md) §10 SEV ladder |

### 8.4 Lifecycle

- Every flag has a `sunset_target` quarter. CI warns 1 quarter before; blocks merge if sunset is missed by >2 quarters without ADR.
- Flag-flip events emit `EV31` (flag.toggled) carrying the rollout policy + actor + before/after state.

---

## 9. Audit Closure Cross-Reference

This document closes the following audit findings (source: gap-closure pass 2026-01-08):

| Audit ID | Closure |
|---|---|
| G1, G2, C4 | WK00.5 added to §4.1; [ADR-0000](../docs/adrs/ADR-0000-ss00-spine-contract.md) |
| G5 | BC04, BC08, BC14, BC15, BC16 tightened to be CI-executable; BC21, BC22 added |
| G6, OPP-001 | WK14 + WK20 wire SU03 ranker into SS02 loop |
| G7, C2 | WK05 monetization-pathway registry stub; WK17 monetization gate; [ADR-0003](../docs/adrs/ADR-0003-monetization-spine-timing.md) |
| G8 | WK07 RTL stubs (logical CSS properties + `dir="rtl"` Storybook variants) |
| G10 | WK07 axe-core per-merge gate |
| G21 | WK02 `tenant.residency_region` |
| G26 | §8 flag registry + BC22 |
| OPP-005 | Future BC20 enhancement: AI-builder session replay (logged in `delivery/weeks/overflow.md`) |

---

## 10. Cross-Reference Index

- 00-READ_ME_FIRST: this doc is the *concrete plan* layered on top of the *plain-English tour*.
- 01-VISION: every WK## proves at least one `MT##` + `P##` + `Q##`.
- 02-ARCHITECTURE: every WK## emits `EV##` events on the backbone; vendor adapters realize `CMP##` boundaries.
- 03-TECH_STACK: `VND##` picks here are the concrete instances of `TS##/SC##` adapter slots; swap drills cadence enforced.
- 04-SUBSYSTEMS: every WK## advances exactly one `SS##` ownership; `SX01` single-owner enforced via pod RACI ([08 §2](08-DELIVERY.md)).
- 05-MONETIZATION: `MN##` activations sequenced into phases per WK## DoD (Stripe at WK PH04 entry; marketplace at PH04 mid).
- 06-ROADMAP: every PH##/MS## maps to one or more WK## blocks; phase exit gates [06 §8 DoD](06-ROADMAP.md) are inherited as hard checks at WK## block end.
- 07-QUALITY_SECURITY_OPS: `QC##/SLO##/SE##/SF##/CT##` are gates on every WK## DoD; `OX##` invariants block phase exit.
- 08-DELIVERY: every WK## belongs to exactly one `DK###` killshot; one POD## leads it; ADR/RFC cadence applies; the phase exit review per [08 §4](08-DELIVERY.md) is the gate that flips weeks → milestones → ga.
- 09-FRONTEND_DESIGN: every UI-touching WK## binds to `VL##` tenets, uses only `DT##` tokens, registers `MO##/IX##/UC##/WF##`, and ships reduced-motion + high-contrast + silent + locale twins.

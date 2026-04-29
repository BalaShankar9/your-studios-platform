# 06 — Phased Roadmap

> 🟢 **In plain English.** This doc is **the order we build things in, and how we know each step worked**. Not a calendar — a sequence of phases (`PH##`) and milestones (`MS##`), each with **entry gates** (what must be true to start), **exit gates** (what must be true to call it done), and **kill switches** (what makes us stop and pivot). Every phase ships independent value. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

A roadmap is a registry of **bets**, not a list of features. Every milestone is a versioned record with entry gates, exit gates, owners, dependencies, risks, and reversal triggers. Phases are independently valuable; ordering is a default — re-ordering requires ´  qaADR.

> Source of truth: `roadmap/phases/*.yaml`, `roadmap/milestones/*.yaml`, `roadmap/bets/*.yaml`, `roadmap/kill_switches/*.yaml`. CI cross-ref linter enforces every PH##/MS##/BET## resolves to MN##/SS##/CMP##/TS##/X## owners.

---

## 1. Roadmap Schema (YAML, normative)

```yaml
# roadmap/phases/<id>.yaml
phase:
  id: PH02                                 # stable, never renamed
  name: Long-Form Video & Channel Autopilot
  status: planned                          # planned|active|ga|sunset
  duration_estimate: T-shirt              # S|M|L|XL (no calendar dates in source)
  entry_gates:
    - PH01.exit_gates ALL_PASSED
    - capacity_review PASSED
  exit_gates:
    - autopilot_channel_revenue ≥ target_USD over 60d
    - reviewer_first_compile_pass ≥ 0.95
    - cost_per_finished_minute ≤ target
  owns_subs: [SS01, SS06, SS09, SS17, SS20]
  depends_on_subs: [SS14, SS15, SS16, SS21]
  delivers_milestones: [MS04, MS05, MS06]
  risks: [R03, R07, R12]
  forward_flags_required: []               # X## that must be live first
  cross_refs:
    vision: [P02, S03, U04, Q05, M02]
    arch: [CMP12, CMP18, CMP41]
    stack: [TS04, TS11]
    sub: [SS01, SS06, SS09]
    mon: [MN01, MN02, MN05]
```

```yaml
# roadmap/milestones/<id>.yaml
milestone:
  id: MS06
  name: Channel Autopilot v1
  phase: PH02
  ga_definition:                           # explicit, measurable
    - F-flag CHANNEL_AUTOPILOT.v1 = 100%_default_on
    - 30-day autopilot run on N pilot channels with revenue ≥ target
  entry: [MS04, MS05]
  exit_metrics:
    revenue_per_channel_usd_30d: ≥ X
    reviewer_pass_rate: ≥ 0.95
    sla_publish_p95_min: ≤ Y
    cost_per_finished_min_usd: ≤ Z
  rollout: [internal, alpha, beta, ga]
  rollback_plan: kill_switch KS04
  evidence: [SS21 audit, SS20 P&L, SS15 incident log]
  cross_refs: { vision: [P05, M02], sub: [SS09], mon: [MN01, MN02] }
```

```yaml
# roadmap/bets/<id>.yaml
bet:
  id: BET07
  name: On-device generation pack store
  thesis: > Sufficient on-device NPU + diffusion quality enables offline pack purchases (MN25).
  hypothesis_metrics: [npu_latency_ms, on_device_quality_score, attach_rate]
  evaluation_window: 2_release_trains
  go_signals: [X70 reached, D46 reached]
  no_go_signals: [hardware_regression, energy_cost_breach]
  forward_flags: [X70]
  reversal_trigger: kill_switch KS09
```

```yaml
# roadmap/kill_switches/<id>.yaml
kill_switch:
  id: KS04
  scope: MS06                              # phase|milestone|bet|capability
  trigger:                                 # any one
    - sla_breach > 1h continuous
    - safety_p1 incident
    - cost_per_min > 2x target for 24h
  action: rollback to MS05 + freeze writes + notify SS21
  owner: SS22 + SS20
  test_cadence: monthly
```

CI invariant: every BET## must have ≥1 KS##; every MS## must declare `rollback_plan`.

---

## 2. Phase Registry (PH##)

| ID | Phase | Status | Owns Subs | Forward-Flag Deps | Exit Gate Theme |
|---|---|---|---|---|---|
| PH00 | Foundations | active | SS00 platform, SS21, SS22 | — | spine + audit-from-day-1 |
| PH01 | First Vertical: Short-Form Video | planned | SS01, SS02–SS09 (subset), SS17 | — | one channel autopilot |
| PH02 | Long-Form + Channel Autopilot | planned | SS01, SS06, SS09, SS17, SS20 | — | revenue threshold per channel |
| PH03 | Audio: Music, Podcasts, VO | planned | SS04, SS05, SS09, SS17 | — | EP + podcast network shipped |
| PH04 | News, Education, Marketing | planned | SS01, SS14, SS15, SS18, SS19, SS21 | — | trust-grade + brand-grade verticals |
| PH05 | Cinematic, 3D, Interactive | planned | SS06, SS09, SS23 | partial X05/X09 | festival/agency-grade output |
| PH06 | Autonomous Global Content Economy | planned | SS17, SS20, SS22, SS25 (forward) | X18, X20 | marketplace + B2B + self-tuning |
| PH07 | Forward: Federated Sovereign Co-ops | bet | SS25, SS21, SS17 | X71 reversal | privacy-preserving cross-tenant value |
| PH08 | Forward: On-Device + Edge Distribution | bet | SS24, SS23 | X70, D46 | offline + sovereign edge |
| PH09 | Forward: Real-Time Generative Sets | bet | SS06, SS09, SS23 | X05, X12 | live-rendered live shows |
| PH10 | Forward: Provenance-Tier Marketplace | bet | SS14, SS22 | X66 | C2PA-priced licensing |

Phase-ordering note: PH00 strictly precedes all; PH01–PH06 default order but each is independently shippable. PH07–PH10 are bets, not commitments — each gated by its X## reversal/activation.

---

## 3. Milestones (MS##)

Each milestone is a registered record with entry/exit gates, F-flag, KS##.

### Phase PH00 — Foundations
| ID | Milestone | Exit signal |
|---|---|---|
| MS00 | Repo + IaC + CI/CD + observability spine | SLOs measurable, audit log live |
| MS01 | Identity, multi-tenancy, RBAC, workspaces | tenant isolation tests pass |
| MS02 | Capability Registry + Model Router skeleton | adapter swap rehearsal green (TS swap drill) |
| MS03 | Policy engine (OPA), C2PA signer, rights stubs | every test asset signed + verifiable |

### Phase PH01 — Short-Form Vertical
| ID | Milestone | Exit signal |
|---|---|---|
| MS04 | Blueprint→short-form pipeline E2E | first-compile reviewer pass ≥ 0.90 |
| MS05 | Performance Memory v1 + monetization v1 (MN05) | per-asset P&L closed T+24h |

### Phase PH02 — Long-Form + Autopilot
| ID | Milestone | Exit signal |
|---|---|---|
| MS06 | Channel Autopilot v1 | 60-day autopilot revenue ≥ target |
| MS07 | Thumbnail/Hook engines + A/B + sponsor match (MN02) | RPM uplift ≥ target on cohort |

### Phase PH03 — Audio
| ID | Milestone | Exit signal |
|---|---|---|
| MS08 | Music pipeline (compose→master→distribute) + MN10 | mastering-grade LUFS, EP shipped |
| MS09 | Podcast pipeline + ad insertion + chaptering | weekly network running unattended |

### Phase PH04 — Trust + Brand verticals
| ID | Milestone | Exit signal |
|---|---|---|
| MS10 | News desk: dual-source rule + anchor + graphics | retraction rate < target, audit clean |
| MS11 | Education + LMS packaging + accessibility (WCAG 2.2 AA) | one provider live, AC pass 100% |
| MS12 | Marketing/agency campaigns + brand lock | first agency live with evidence pack |

### Phase PH05 — Cinematic / 3D / Interactive
| ID | Milestone | Exit signal |
|---|---|---|
| MS13 | UE5 / MetaHuman pipeline + Sequencer integration | short film delivered festival-grade |
| MS14 | Volumetric / Gaussian-splat scene capture | one scene shipped in production blueprint |
| MS15 | Interactive runtime (web/CTV/console) | playable build with telemetry |

### Phase PH06 — Global Economy
| ID | Milestone | Exit signal |
|---|---|---|
| MS16 | Marketplace at scale (MN16) + revenue share | GMV ≥ target, take rate stable |
| MS17 | B2B / Enterprise (PLN03, PLN04) + SOC2/ISO/EU AI Act | first regulated tenant live |
| MS18 | Public API/SDK (PLN05, MN17) + SLA/quota tiers | SLO p95 met for 90 days |
| MS19 | Self-tuning loop GA across SS20 surfaces | weekly retrain cadence stable |

### Forward Phases — Bets
| ID | Milestone | Bet | Activation |
|---|---|---|---|
| MS20 | Federated tenant model market (MN24) | BET06 | X71 reversal + SS25 GA |
| MS21 | On-device pack store (MN25) | BET07 | X70 + D46 |
| MS22 | Real-time generative live show v1 | BET08 | X05 + X12 |
| MS23 | Provenance-tier pricing live (MF06) | BET09 | C2PA adoption ≥ target |

---

## 4. Bet Registry (BET##) — explicit hypotheses

| ID | Bet | Thesis (1-line) | Go Signal | No-Go / Reversal |
|---|---|---|---|---|
| BET01 | Pluggable model router as moat | swap costs decline, frontier churn rises | adapter swap drill < 1 day | adapter cost > vendor lock savings |
| BET02 | Style/Voice memory drives retention | per-creator embeddings improve repeat-eng | retention uplift ≥ target | drift > guardrail |
| BET03 | C2PA + provenance becomes table-stakes | regulators + platforms mandate | adoption % per quarter | adoption stalls |
| BET04 | Channel autopilot ≥ human-run revenue | autonomy + analytics close the loop | revenue ≥ matched human cohort | reviewer override > target |
| BET05 | Marketplace network effects | seller cohort GMV growth | take rate + LTV ≥ target | seller churn |
| BET06 | Federated model rentals (MN24) | privacy-preserving cross-tenant value | tenant demand + privacy proofs | regulatory regression |
| BET07 | On-device pack store (MN25) | NPU + diffusion quality good enough | quality + latency benchmarks | hardware regression |
| BET08 | Real-time generative live | latency floor + safety filters meet bar | p95 latency target met | safety incident |
| BET09 | Provenance-tier pricing | buyers pay for verified rights | premium uplift on C2PA tier | no premium emerges |
| BET10 | Sustainability premium (MF05) | carbon-aware buyers exist | LCO₂eq cert demand | greenwash risk |
| BET11 | Synthetic-talent royalty pools (MF07) | guild-aligned terms unlock catalog | uptake by talent agencies | regulation tightens |
| BET12 | API quality-tier SLAs (MF12) | enterprise pays for SLO tiers | tier upgrades + retention | unmet SLA cost > revenue |

---

## 5. Risk Register (R##)

| ID | Risk | Class | Owner | Mitigation | Linked KS |
|---|---|---|---|---|---|
| R01 | Frontier model API outage / price hike | vendor | SS00+SS22 | router fallback, multi-vendor, self-host critical paths | KS01 |
| R02 | GPU shortage / cost spike | infra | SS00 | multi-cloud, spot+commit ladder, render budgeter | KS02 |
| R03 | Quality regression after model swap | quality | SS20 | shadow eval + canary + auto-rollback | KS03 |
| R04 | Safety / policy breach (P1) | trust | SS15+SS21 | red-team, kill-switch, public incident comms | KS05 |
| R05 | Rights / IP claim | legal | SS14+SS21 | C2PA + opt-out registry + insurance | KS06 |
| R06 | Privacy / data breach | trust | SS21 | least-privilege + encryption + audit | KS07 |
| R07 | Distribution platform policy change | external | SS16 | policy packs + variant pre-publish | KS08 |
| R08 | Regulatory change (EU AI Act, DSA, state laws) | legal | SS21 | jurisdiction matrix + freeze list | KS10 |
| R09 | Talent backlash / synthetic-likeness disputes | brand | SS21+SS18 | consent registry + opt-out + revocation | KS11 |
| R10 | Burn rate / unit economics regression | finance | SS20 | budget guardrails + auto-tier downgrade | KS12 |
| R11 | Cyber attack (supply-chain, prompt-injection, model exfil) | sec | SS21 | SBOM, sigstore, sandbox, secrets vault | KS13 |
| R12 | Talent pipeline (specialist hires) | org | leadership | structured pipeline + EOR + apprenticeships | — |
| R13 | Founder/key-person risk | org | board | succession + decision logs | — |
| R14 | Concentration on single distribution | external | SS16 | always ≥3 surfaces per blueprint | — |
| R15 | Hidden bias / harm | trust | SS15 | continuous evals + bias dashboards | KS05 |
| R16 | Adversarial misuse (deepfake harm) | trust | SS15+SS21 | watermark + moderation + report pipeline | KS05 |
| R17 | Vendor sub-processor change | legal | SS21 | DPA registry + SCC + transfer impact | KS10 |
| R18 | Sustainability / energy cost / carbon disclosure | ESG | SS21+SS00 | LCO₂eq metering, carbon-aware scheduling | KS14 |
| R19 | Open-source license drift | legal | SS22 | SBOM + license scanner + ADR | — |
| R20 | Forward bet over-investment | strategy | leadership | F-flag + reversal trigger + capacity cap | — |

Every R## maps to ≥1 mitigation owner and (where applicable) a KS## kill switch.

---

## 6. Kill Switches (KS##)

| ID | Scope | Trigger Examples | Action |
|---|---|---|---|
| KS01 | model_provider | provider outage > 30m or price > 2x | route via fallback adapter; SS22 alert |
| KS02 | gpu_region | spot evictions > X% / hr | drain region; reroute renders; carbon-aware re-plan |
| KS03 | model_swap | quality eval regression > δ | revert to prior adapter; ADR review |
| KS04 | autopilot_channel | SLA/cost/safety breach | rollback to last MS, freeze writes |
| KS05 | safety_p1 | confirmed P1 unsafe output | freeze affected pipelines; SS21 incident; public notice |
| KS06 | rights_violation | claim verified | takedown + revocation hook + comms |
| KS07 | data_breach | unauthorized access detected | isolate tenant; rotate keys; legal notice |
| KS08 | distribution_platform | platform policy change | pause publish to surface; variant rebuild |
| KS09 | forward_bet | no-go signal hit | turn off F-flag; sunset window |
| KS10 | regulatory | new ban / mandate | jurisdiction freeze list updated |
| KS11 | likeness_dispute | takedown demand | revoke license; remove derived assets |
| KS12 | unit_economics | margin breach 24h | tier downgrade for tenant cohort |
| KS13 | security_incident | active exploit detected | rotate, isolate, forensic snapshot |
| KS14 | sustainability | carbon budget breach | shift renders to greener regions/windows |

KS test cadence: monthly tabletop, quarterly full failover for KS01/KS02/KS04/KS07.

---

## 7. Always-On Workstreams (WS##)

| ID | Workstream | Owner |
|---|---|---|
| WS01 | Quality benchmarking (blind preference) | SS20 |
| WS02 | Safety + red team + jailbreak hunts | SS15+SS21 |
| WS03 | Cost governance + router improvements | SS00+SS22 |
| WS04 | Provenance + rights coverage to 100% + verifier ecosystem | SS14 |
| WS05 | Talent & culture (in-house directors/editors/colorists/sound) | leadership |
| WS06 | Compliance / jurisdiction matrix | SS21 |
| WS07 | DevX + API + SDK + docs | SS22 |
| WS08 | Brand / partnerships / publishers | SS17+SS18 |
| WS09 | Sustainability (carbon, water, energy intensity) | SS00+SS21 |
| WS10 | Accessibility (WCAG 2.2 AA across surfaces) | SS22+SS19 |
| WS11 | Open-source program (SBOM, sigstore, license hygiene) | SS22 |
| WS12 | Research bench (forward bets, evals, prompt programs) | leadership |

Each WS## has quarterly OKRs that link to ≥1 PH## and ≥1 X## (forward).

---

## 8. Definition of Done (per phase + per milestone)

A phase or milestone is **done** only when ALL of:

1. SLOs met for ≥ 30 days (latency, success, quality benchmark from WS01).
2. Cost-per-finished-unit ≤ target (per modality).
3. Safety incident budget not exceeded (WS02).
4. Provenance + rights coverage 100% on published assets (WS04).
5. Reviewer first-compile pass rate ≥ 0.95 (in-scope formats).
6. Operator runs N days unattended (where applicable).
7. KS## drill executed and passed within current quarter.
8. ADR written + linked + accepted.
9. Coverage matrix complete (P##/S##/U##/Q##/M##/X## ↔ MS##/PH##).
10. Sunset/migration plan exists for any item being replaced.

---

## 9. Coverage Matrix (must hold)

Every PH## maps to:
- 01-VISION: ≥1 P## + ≥1 S## + ≥1 U## + ≥1 Q## + ≥1 M## (and X## if it advances a forward direction).
- 02-ARCHITECTURE: ≥1 CMP## owner + ≥1 C## capability + ≥1 EV## emitted.
- 03-STACK: ≥1 TS## + ≥1 SC## or VP##.
- 04-SUB: ≥1 SS## owner + invariants SX01 (single owner) + SX02 (gates).
- 05-MON: ≥1 MN## + applicable PLN## + MX02 (gates) + MTR## (metering).

CI: `roadmap-coverage` blocks merge on missing rows.

---

## 10. Lifecycle of a Milestone

```
       propose ADR
            │
            ▼
       register MS## (draft)
            │
            ▼
       internal ──► alpha ──► beta ──► GA
            │           │         │
            │           ▼         ▼
            │     evaluate    evaluate
            │     gates+KS    gates+KS
            ▼
        kill (KS) ──► rollback to prior MS ──► postmortem ADR
                     │
                     ▼
                  sunset (≥2 trains)
```

State machine enforced by `roadmap-registry` CI; downgrades require ADR + KS evidence.

---

## 11. Forward Roadmap (years ahead)

Tracked in `roadmap/forward/*.yaml`; every entry is a BET## with explicit go/no-go signals and a KS09. None advance without F-flag.

| ID | Direction | Activates | Reverses |
|---|---|---|---|
| F-PH07 | Federated sovereign co-ops | X71 reversal + SS25 GA | privacy regression |
| F-PH08 | On-device + edge distribution | X70 + D46 | hardware regression |
| F-PH09 | Real-time generative live | X05 + X12 | safety incident |
| F-PH10 | Provenance-tier marketplace | X66 + buyer demand | adoption stall |
| F-MF05 | Sustainability-premium pricing | MTR20 baselined | greenwash risk |
| F-MF11 | Tokenized rights ledger (off by default) | regulatory clarity | regulatory rollback |
| F-WS12 | Public research + eval transparency | brand readiness | comp-leak risk |
| F-Edu | Synthetic-talent guild royalty pool | SAG-aligned terms | regulation tightens |

---

## 12. Anti-Patterns (banned by CI)

- Calendar dates baked into source-of-truth YAML (use T-shirt + entry/exit gates).
- Milestone without F-flag, KS##, or rollback plan.
- Bet without falsification metric + reversal trigger.
- Phase advancing while prior phase exit-gates failing.
- Forward bet shipped to default-on without F-flag.
- Workstream OKRs not linked to any PH##/X##.
- KS## not drilled within last quarter.
- Roadmap entry without coverage matrix row.

---

## 13. Roadmap Invariants (RX##) — CI-enforced

| ID | Invariant |
|---|---|
| RX01 | Every PH## has entry + exit gates and ≥1 owner SS##. |
| RX02 | Every MS## has F-flag, KS##, rollback plan, evidence list. |
| RX03 | Every BET## has go + no-go signals, evaluation window, reversal trigger. |
| RX04 | Every R## has owner + mitigation + (if applicable) KS##. |
| RX05 | Every KS## has trigger, action, owner, test cadence; tested per quarter. |
| RX06 | No GA milestone before SLOs met for ≥ 30 days. |
| RX07 | Coverage matrix complete for every PH##/MS##. |
| RX08 | Forward PH##/BET## off by default; activation only via F-flag + ADR. |
| RX09 | Sunset window ≥ 2 release trains with migration doc. |
| RX10 | Phase order overrides require ADR + capacity review. |
| RX11 | Workstream OKRs linked to ≥1 PH## or X##. |
| RX12 | KS09 (forward-bet kill) reachable within 1 deploy. |
| RX13 | Audit-from-day-1: no PH00 exit until tamper-evident audit live. |
| RX14 | Accessibility (WCAG 2.2 AA) gate on every user-facing MS##. |
| RX15 | Sustainability metering (MTR20) live before MF05 activates. |
| RX16 | Roadmap.yaml diffs require ADR; no silent re-ordering. |

---

## 14. Governance

- Source of truth: `roadmap/phases/*.yaml`, `roadmap/milestones/*.yaml`, `roadmap/bets/*.yaml`, `roadmap/risks/*.yaml`, `roadmap/kill_switches/*.yaml`, `roadmap/workstreams/*.yaml`, `roadmap/forward/*.yaml`, `roadmap/sunset.yaml`.
- ADR required: new PH##/MS##/BET##/KS##; phase re-order; GA promotion; bet kill; risk class change; OKR rewrite mid-quarter.
- CI jobs: `roadmap-registry`, `roadmap-coverage`, `roadmap-gate-lint`, `roadmap-killswitch-lint`, `roadmap-bet-falsifier-lint`.
- Reviews: weekly milestone health (SLO + cost + safety + reviewer pass); monthly bet review; quarterly KS drill + risk review; bi-annual phase strategy.
- Dashboards: PH## state, MS## gate progress, BET## hypothesis tracking, R## heatmap, KS## drill status, WS## OKR progress.

---

## 15. Cross-Reference Index

- 01-VISION: P01–P35, S01–S30 (each PH## maps to ≥1), Q01–Q75 (DoD), M01–M104 (moats deepen by phase), X01–X71 (forward bets are X##-gated).
- 02-ARCHITECTURE: PL01–PL09 (foundations PH00), CMP## owners per MS##, EV## emissions per gate.
- 03-TECH_STACK: TS##/SC## adapters proven via swap drills (RX## requires drill within quarter), VP## anchor PH00 + WS03.
- 04-SUBSYSTEMS: SS## ownership per PH## + MS##; SX01 single-owner, SX02 always-gated invariants.
- 05-MONETIZATION: MN## activated per phase; PLN## introduced PH02→PH06; MX## invariants enforced; MF## forward gated by BET##/KS##.
- 07-QUALITY_SECURITY_OPS: every MS## DoD requires SLO## met ≥30 days (RX06), QC## multi-critic pass on output formats, SF## safety budget honored (WS02), CT## cost-per-finished-unit ≤ target, SE## controls active, OB## telemetry shipping, INC## drill cadence current; OX## invariants gate phase exit.
- 08-DELIVERY: every PH## decomposes into one or more DK### (≤3 active per quarter), each DK### owned by one POD##, each MS## proven by E### → S###-### with RFC-####/ADR-#### where required; phase exit review (08 §4) is the gate that flips MS## state from beta → ga in this doc.
- 09-FRONTEND_DESIGN: every user-facing MS## inherits the VL01–VL10 tenets, must respect PB## per-surface frame budgets, must register any new flow as a WF## bound to AB##/SU##, and must ship reduced-motion, high-contrast, silent, and locale twins (RX14 accessibility gate).

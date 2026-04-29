# 07 — Quality, Security & Operations

> 🟢 **In plain English.** This doc is **how we make sure we don't ship bad work**. Critics (`QC##`) automatically grade every artifact. Quality bars (`Q##`) say what "good enough" looks like. SLOs (`SLO##`) say how reliable the system has to be. Security (`SE##`), safety (`SF##`), runbooks (`RB##`), cost ceilings, incident response — every guardrail lives here, with an owner and an evidence trail. This is the doc that turns "AI-generated" into "production-grade." New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

The operating contract that turns "AI-generated" into "production-grade." Every quality, security, safety, reliability, cost, and ops control is a registered, versioned, CI-enforced record with a stable ID, an owner, an evidence trail, and a kill switch.

> Source of truth: `ops/quality/*.yaml`, `ops/security/*.yaml`, `ops/safety/*.yaml`, `ops/slo/*.yaml`, `ops/runbooks/*.yaml`, `ops/cost/*.yaml`, `ops/incidents/*.yaml`, `ops/compliance/*.yaml`. CI cross-ref linter enforces every Q##/SE##/SF##/SLO##/RB##/CG##/CT##/QC## resolves to ≥1 SS##/CMP##/PH##/MN##.

---

## 1. Ops Schema (YAML, normative)

```yaml
# ops/quality/critics/<id>.yaml
critic:
  id: QC03                           # stable, never renamed
  name: Audio Critic
  scope: [audio, dialogue, music, sfx]
  owner_sub: SS09
  inputs: [master_wav, transcript, target_loudness, brand_voice]
  metrics: [LUFS_integrated, true_peak, dialogue_intelligibility, sync_error_ms]
  thresholds:
    LUFS_integrated: -14 ± 1
    true_peak_dbfs: ≤ -1
    sync_error_ms: ≤ 40
  blocking: true                     # failure blocks publish
  human_escalation: ambiguous_only
  cross_refs: { vision: [Q21, Q22], sub: [SS04, SS05, SS09] }
```

```yaml
# ops/slo/<id>.yaml
slo:
  id: SLO04
  surface: generation_short_form
  objective: success_rate ≥ 0.99 (ex policy denials)
  latency_p95: ≤ 90s
  measurement_window: 30d
  error_budget_min_per_30d: 7h
  burn_rate_alerts: [fast_2h, slow_24h]
  owner_sub: SS00
  rollback: KS04
```

```yaml
# ops/security/controls/<id>.yaml
control:
  id: SE12
  name: Prompt Injection Defense
  framework_refs: [OWASP_LLM01, NIST_AI_RMF_GOVERN, ISO_42001]
  enforcement_layers: [input, plan, tool, output]
  tests: [redteam_suite_v3, canary_payloads_weekly]
  owner_subs: [SS15, SS21]
  evidence: [traces, classifier_scores, redteam_reports]
  kill_switch: KS05
  cross_refs: { sub: [SS15, SS21], vision: [Q41, Q42] }
```

```yaml
# ops/runbooks/<id>.yaml
runbook:
  id: RB07
  alert: render_farm_saturation
  severity: SEV2
  on_call_sub: SS00
  triage_steps: [...]
  mitigations: [drain_region, scale_spot, downshift_quality_tier]
  rollback: KS02
  postmortem_template: ops/templates/postmortem.md
```

CI invariant: every Q##/SE##/SF##/SLO## must list `owner_sub`, `evidence`, and (where applicable) `kill_switch` from KS catalog (06).

---

## 2. Quality System (Q##/QC##/QM##)

### 2.1 Quality Critic Catalog (QC##) — multi-critic gate

| ID | Critic | Scope | Owner | Blocking |
|---|---|---|---|---|
| QC01 | Narrative | beats, hook, pacing, payoff, structure | SS01 | yes (long-form) |
| QC02 | Visual | composition, continuity, color, motion, lensing | SS06 | yes |
| QC03 | Audio | clarity, balance, mastering, sync, intelligibility | SS09 | yes |
| QC04 | Brand | palette, type, voice, do/don't, lockup | SS18 | yes |
| QC05 | Factual | claim verification, dual-source rule (news/edu) | SS14 | yes (news/edu) |
| QC06 | Policy | jurisdiction + platform + monetization safety | SS15 | yes |
| QC07 | Rights | likeness, music sync, stock, training lineage | SS14 | yes |
| QC08 | Accessibility | WCAG 2.2 AA: captions, AD, contrast, readable rate | SS19 | yes (user-facing) |
| QC09 | Localization & Cultural | locale, idiom, taboo, register, RTL/CJK | SS19 | yes (localized) |
| QC10 | SEO / Discovery | titles, tags, chapters, schema | SS16 | warn |
| QC11 | Monetization | disclosures, ad-slot health, pathway match | SS17 | yes (monetized) |
| QC12 | Reproducibility | seeds, prompts, model hashes, deterministic re-render | SS00 | yes |
| QC13 | Sustainability | LCO₂eq per asset within budget | SS21 | warn |
| QC14 | Forward: On-device parity | offline render parity vs cloud master | SS24 | F-flag X70 |
| QC15 | Forward: Federated quality drift | per-tenant fine-tune drift bounds | SS25 | F-flag X71 |

Failure semantics: targeted regen with failing critique as constraint, never full restart. Repeated failure → human escalation per QC.escalation rule.

### 2.2 Format Quality Metrics (QM##)

| ID | Surface | Objective Metrics | Threshold |
|---|---|---|---|
| QM01 | Short-form video | retention curve quality, hook strength, captioning WER | per-format target |
| QM02 | Long-form video | cut-on-action acc, lip-sync error, chapter coherence, mid-roll detection | per-format target |
| QM03 | Music | LUFS, true-peak, key/tempo consistency, mastering grade | LUFS −14±1, TP ≤−1 |
| QM04 | Podcast | dialogue intelligibility, ambience LUFS, ad insertion accuracy | per-format target |
| QM05 | News | source coverage, dual-source rule pass, correction latency | dual_source ≥ 0.99 |
| QM06 | Education | curriculum alignment, accessibility AC pass | WCAG AA = 1.0 |
| QM07 | Marketing | brand-lock pass, message recall (panel), CTA conversion | per-brief target |
| QM08 | 3D / Cinematic | shot continuity, color (ACES), HDR, tonemap | spec-driven |
| QM09 | Interactive | input-to-render latency p95, frame budget | per-platform target |
| QM10 | Live | uplink stability, recovery time, super-chat latency | per-event target |

### 2.3 Reviewer Loop & Reproducibility

- Every published asset ships an **Evidence Pack** (EVP##): blueprint + agent transcripts + model versions + seeds + critiques + licenses + C2PA manifest + cost ledger entry + safety verdicts.
- Pinned model hashes, prompts, seeds, datasets per asset; deterministic re-render guaranteed (QC12).
- Blind preference panel (BP##): monthly vs. top-tier human reference set per format. Targets: parity by PH01, +20% by PH03 (06-ROADMAP).

### 2.4 Quality Invariants (referenced)

Cross-ref: 01-VISION Q01–Q75; 04-SUB SX02 (always-gated); 06-ROADMAP RX06 (no GA before SLOs hold 30d).

---

## 3. Security (SE##)

Frameworks tracked: OWASP ASVS L2 (L3 for enterprise), OWASP LLM Top-10, NIST AI RMF, ISO 42001, ISO 27001, MITRE ATLAS, SLSA L3+.

| ID | Control Family | Selected Controls | Owner |
|---|---|---|---|
| SE01 | Identity & Access | OIDC, WebAuthn, SCIM, RBAC, scoped service accts, signed agent actions | SS21 |
| SE02 | Multi-tenancy | per-tenant keys, BYOK, tenant isolation tests, key rotation | SS21 |
| SE03 | Network | zero-trust, mTLS, private networking, egress allow-list, SSRF defense | SS00 |
| SE04 | Application Security | OWASP ASVS L2/L3, CSP, SRI, HSTS, output encoding, IDOR/RCE/SSRF tests | SS22 |
| SE05 | Dependency / Supply Chain | SBOM (CycloneDX), Sigstore, in-toto attestations, license scanner | SS22 |
| SE06 | Secrets | Vault/KMS, no secrets in code/logs, automatic rotation, HSM for root | SS21 |
| SE07 | Data at Rest / Transit | AES-256, TLS 1.3, PFS, FIPS-validated where required | SS21 |
| SE08 | PII / DSR | classify on ingest, redact at rest, right-to-erasure, cryptographic deletion | SS21 |
| SE09 | Logging & SIEM | tamper-evident audit log, central SIEM, anomaly detection | SS21 |
| SE10 | Endpoint / Workforce | MDM, hardware keys, JIT prod access, break-glass logged | SS21 |
| SE11 | Vendor / Sub-processor | DPA registry, transfer impact, SCCs, vendor risk reviews | SS21 |
| SE12 | LLM01 Prompt Injection | tool allow-lists, plan/act separation, untrusted-context isolation, output classifiers | SS15+SS21 |
| SE13 | LLM02 Insecure Output Handling | output validation, sandboxed exec, no privileged tool from untrusted text | SS22 |
| SE14 | LLM03 Training Data Poisoning | dataset provenance, opt-out registry, anomaly detection on fine-tunes | SS14+SS21 |
| SE15 | LLM04 Model DoS | per-tenant rate limits, token quotas, queue isolation, abuse heuristics | SS22 |
| SE16 | LLM05 Supply Chain | signed model artifacts, hash pin, weight provenance, registry whitelist | SS22 |
| SE17 | LLM06 Sensitive Info Disclosure | PII filters on outputs, embeddings firewall, RAG scrubber | SS21+SS15 |
| SE18 | LLM07 Plugin / Tool Risk | tool registry, scopes, capability tokens, auditable tool calls | SS22 |
| SE19 | LLM08 Excessive Agency | step budgets, human-in-loop on irreversible, plan diff review | SS01+SS21 |
| SE20 | LLM09 Overreliance | confidence display, dissent prompts, fallback paths | SS22 |
| SE21 | LLM10 Model Theft | rate caps, watermark probes, anomaly on weight access, BYOK enclave | SS21 |
| SE22 | Likeness / Voice Abuse | match against consent registry on every output; revocation hooks | SS14+SS21 |
| SE23 | Deepfake Misuse | watermarking + C2PA + abuse-report pipeline | SS14+SS15 |
| SE24 | Red Team & Bug Bounty | standing program, weekly canary, public bounty | SS21 |
| SE25 | Forward: Confidential Compute | TEEs (SEV-SNP/TDX), attestation, sealed inference for MN24/PLN09 | SS21 + F-flag |
| SE26 | Forward: Post-Quantum Crypto | hybrid TLS/KEM, signed-asset PQ migration plan | SS21 + F-flag |

---

## 4. Safety & Policy (SF##)

| ID | Layer | Description | Owner | Blocking |
|---|---|---|---|---|
| SF01 | Pre-generation | brief / blueprint policy lint (jurisdiction + platform + brand) | SS15 | yes |
| SF02 | Mid-generation | classifier hooks on intermediate text/image/audio/video frames | SS15 | warn→block |
| SF03 | Post-generation | output classifier + multimodal moderation + watermark | SS15 | yes |
| SF04 | Jurisdiction packs | EU AI Act, DSA, UK OSA, COPPA, US states, IN, BR, JP, KR, AU | SS21 | per-target |
| SF05 | Domain packs | election integrity, medical, legal, financial, minors, crisis | SS15+SS21 | yes |
| SF06 | Likeness/voice consent | registry check + revocation hooks | SS14+SS21 | yes |
| SF07 | Watermarking | C2PA + invisible watermark across modalities | SS14 | yes |
| SF08 | Abuse-report pipeline | takedown + appeal + transparency report | SS21 | SLA |
| SF09 | Human-in-the-loop | escalation on ambiguous; SLA per severity | SS21 | yes |
| SF10 | Bias & harm evals | continuous + sliced (geo, age, ability, language) | SS15 | warn→block |
| SF11 | Election integrity windows | tighter rules within N days of named elections | SS21 | yes |
| SF12 | Crisis mode | rapid jurisdiction freeze + comms pre-approved | SS21 | yes |
| SF13 | Synthetic-likeness disclosure | ALL synthetic talent labeled per jurisdiction | SS14 | yes |
| SF14 | Forward: real-time live moderation | sub-second filters for live generative output | SS15 + F-flag X05 |
| SF15 | Forward: federated safety policy harmonization | cross-tenant policy convergence proofs | SS25 + F-flag X71 |

Public transparency: SS21 publishes quarterly transparency report (takedowns, appeals, jurisdictional actions, safety incidents).

---

## 5. Reliability & SLOs (SLO##)

| ID | Surface | Objective | Latency p95 | Error Budget |
|---|---|---|---|---|
| SLO01 | Studio Web App | 99.95% / 30d | TTI ≤ 1.5s | 21m |
| SLO02 | Public API (control plane) | 99.9% / 30d | ≤ 200ms | 43m |
| SLO03 | Public API (data plane / streaming) | 99.9% / 30d | ≤ 1s first byte | 43m |
| SLO04 | Generation: short-form video | success ≥ 99% (ex policy) | ≤ 90s | 7h |
| SLO05 | Generation: long-form video | success ≥ 99% | ≤ target/min | 7h |
| SLO06 | Generation: music master | success ≥ 99% | ≤ target | 7h |
| SLO07 | Generation: podcast episode | success ≥ 99% | ≤ target | 7h |
| SLO08 | Publish to surface | 99.9% / 30d | retry+backoff | 43m |
| SLO09 | Webhooks delivery | 99.9% / 30d | ≤ 5s p95 | 43m |
| SLO10 | Search / Discovery | 99.9% / 30d | ≤ 200ms p95 | 43m |
| SLO11 | Provenance verifier | 99.99% / 30d | ≤ 100ms p95 | 4m |
| SLO12 | Audit log ingest | 100% delivery (durable) | n/a | 0 (must hold) |
| SLO13 | Forward: Live generative | success ≥ 99% | sub-second | F-flag X05 |
| SLO14 | Forward: On-device | offline parity ≥ 0.95 | per-device | F-flag X70 |

- **Active/active control plane** across regions; regional GPU pools with cross-region failover.
- **Chaos engineering** standing program; **DR drills** quarterly with measured RTO/RPO targets.
- **Burn-rate alerts** (fast 1h–2h, slow 24h) per SLO; auto-rollback on multi-window breach (KS04 family).

---

## 6. Cost Governance (CT##)

| ID | Lever | Description | Owner |
|---|---|---|---|
| CT01 | Per-project budgets | hard caps + soft alerts per tenant/project | SS20+SS21 |
| CT02 | Per-model spend caps | router enforces; auto-downshift on breach | SS00 |
| CT03 | Capability-tier routing | cheapest model meeting Q-SLO (TS##/SC##) | SS00 |
| CT04 | Caching | prompt, embedding, intermediate frame, render layer caches | SS00 |
| CT05 | GPU mix optimization | spot + reserved + on-prem; bin-packing | SS00 |
| CT06 | Carbon-aware scheduling | grid signals shift renders to greener regions/windows | SS00+SS21 |
| CT07 | Storage tiering | hot/warm/cold/archive policies per asset class | SS00 |
| CT08 | Egress optimization | CDN, regional caches, multi-CDN | SS00 |
| CT09 | Dataset / weights mgmt | dedupe, content-addressable, retention windows | SS00 |
| CT10 | Forecasting | run-rate + seasonality + bet activation; tenant-level | SS20 |
| CT11 | Anomaly detection | spend/asset spikes → freeze + ADR | SS20 |
| CT12 | Vendor concentration cap | no provider > 60% of any modality spend | SS22 |
| CT13 | Forward: NPU/edge offload | shift inference to user device when permitted | SS24 + F-flag X70 |
| CT14 | Forward: Federated cost-share | tenants pool fine-tune costs (MN24) | SS25 + F-flag X71 |

Margins: each MN## (05-MON) has `unit_economics.target_margin_min`; CT## levers are accountable for hitting it. Margin breach 24h → KS12.

---

## 7. Observability (OB##)

| ID | Capability | Tooling Class | Owner |
|---|---|---|---|
| OB01 | Distributed traces (agents → models → render → publish) | OpenTelemetry | SS22 |
| OB02 | Metrics + dashboards | Prom-compatible + Grafana | SS00 |
| OB03 | Logs (structured, correlated) | OTel logs + warehouse | SS22 |
| OB04 | Per-asset trace replay | proprietary on top of OTel | SS00 |
| OB05 | Error tracking | Sentry-class | SS22 |
| OB06 | Synthetic monitoring | per surface, per region | SS00 |
| OB07 | Real-user monitoring (privacy-preserving) | RUM + sampling | SS22 |
| OB08 | Product analytics | event taxonomy versioned, no PII | SS20 |
| OB09 | Audit log (tamper-evident) | append-only + cryptographic chain | SS21 |
| OB10 | Cost telemetry | per-asset cost ledger (MTR##) | SS20 |
| OB11 | Safety telemetry | classifier scores, refusal reasons, escalations | SS15 |
| OB12 | Carbon telemetry | LCO₂eq per asset, region grid mix | SS21 |
| OB13 | Eval telemetry | per-model evals, drift, regression alerts | SS20 |
| OB14 | Provenance dashboards | C2PA coverage %, missing-evidence list | SS14 |
| OB15 | Forward: per-tenant quality drift (federated) | drift bounds + alerts | SS25 + F-flag |

SLO dashboards, error budgets, on-call rotation, runbook per subsystem (RB##).

---

## 8. Engineering Practices (EP##)

| ID | Practice | Notes |
|---|---|---|
| EP01 | Trunk-based + stacked PRs | required reviews; CODEOWNERS |
| EP02 | Contract tests at every service boundary | Buf/Connect schemas |
| EP03 | Feature flags for every risky change | OpenFeature; progressive rollout |
| EP04 | Auto-rollback on SLO breach | tied to SLO## burn-rate alerts |
| EP05 | ADRs in repo | per RX02; required for swaps |
| EP06 | "You build it, you run it" | service teams own pager |
| EP07 | Code provenance | SBOM + Sigstore + in-toto |
| EP08 | Security tests in CI | SAST, DAST, SCA, secrets scan, IaC scan |
| EP09 | Eval gates in CI | per-model evals must pass before promote |
| EP10 | Migration playbooks | rollback + dual-write/read patterns |
| EP11 | Branch protection | required checks: lint, types, tests, evals, scans, ADR linter |
| EP12 | Performance budgets | per surface; perf regression blocks merge |

---

## 9. Compliance & Audit (CG##)

(Cross-ref 05-MON CG##; here = platform/ops scope.)

| ID | Regime | Status / Stage |
|---|---|---|
| CG-S1 | SOC 2 Type II | annual |
| CG-S2 | ISO 27001 + 27701 | annual |
| CG-S3 | ISO 42001 (AI mgmt system) | annual |
| CG-S4 | GDPR / UK GDPR / DPF / CCPA / CPRA | continuous |
| CG-S5 | EU AI Act (risk class + transparency + Art. 50 labels) | continuous |
| CG-S6 | EU DSA (Art. 26 ad transparency, risk reporting if VLOP partner) | continuous |
| CG-S7 | UK OSA, IN DPDP, BR LGPD, JP APPI, KR PIPA, AU Privacy Act | continuous |
| CG-S8 | COPPA / age-appropriate design code | continuous |
| CG-S9 | FTC §5 / §255, ASA CAP, CMA, EU UCPD | continuous |
| CG-S10 | Accessibility: WCAG 2.2 AA, EN 301 549, ADA | continuous |
| CG-S11 | Industry codes (alcohol, gambling, finance, health, political) | per pack |
| CG-S12 | Forward: government / sovereign (FedRAMP-class, IL5/IL6 patterns) | F-flag PLN09 |

Auditor-ready by design: every published asset + control + incident has an evidence pack reachable via SS21 audit interface.

---

## 10. Incident Management (INC##)

| ID | Severity | Definition | Comms | Postmortem |
|---|---|---|---|---|
| INC-SEV1 | P1 safety / privacy / financial / legal | global comms; CEO+CTO+T&S+Legal | mandatory, public if user-facing |
| INC-SEV2 | partial outage / degraded SLO / single-tenant breach | tenant comms + status page | mandatory |
| INC-SEV3 | minor degradation, no SLO impact | engineering channels | mandatory |
| INC-SEV4 | informational | engineering channels | optional |

- IRTs on standing on-call rota; communication SLAs per severity.
- Postmortems blameless; action items tracked to closure with owner+date.
- Safety + privacy incidents auto-trigger KS05/KS07 evaluation.

---

## 11. People & Roles (PR## — extends 01-VISION PR##)

(See 01-VISION §M for full mission registry.)

- **Showrunner-in-residence** — keeps AI honest about what "good" means.
- **Heads of Department** — Director, DP, Editor, Colorist, Sound, Composer, News, Marketing, Localization, Accessibility — set quality bars; weekly review.
- **AI Platform team** — orchestration, generation fabric, evals, router (SS00).
- **Media Pipeline team** — render, NLE, color, audio, 3D (SS06–SS09).
- **Distribution team** — publishers, platform integrations (SS16).
- **Trust & Safety team** — policy, rights, provenance (SS14–SS15+SS21).
- **Security team** — appsec, AI sec, compliance, incident response.
- **SRE** — reliability, cost, observability, chaos, DR.
- **DevX / Platform Eng** — APIs, SDKs, docs, marketplace (SS22).
- **Legal & Policy** — jurisdiction matrix, DPAs, transparency reports.
- **Sustainability & ESG** — carbon, energy, water, supplier audit.
- **Talent Relations** — likeness, voice, consent, royalty pools.

---

## 12. Forward Ops (years ahead)

| ID | Direction | Activates | Reverses |
|---|---|---|---|
| OF01 | Confidential compute (TEEs) for sensitive tenants (PLN09, MN24) | SE25 + tenant demand | TEE perf gap |
| OF02 | Post-quantum crypto migration (signed assets + TLS hybrid) | SE26 + provider readiness | NIST guidance change |
| OF03 | Real-time live-generative SLO (sub-second filters) | SLO13 + SF14 + F-flag X05 | safety regression |
| OF04 | On-device offline ops parity | SLO14 + QC14 + F-flag X70 | hardware regression |
| OF05 | Federated drift dashboards (per-tenant fine-tunes) | OB15 + F-flag X71 | privacy regression |
| OF06 | Carbon-aware autoscaling default-on | OB12 + procurement | grid data unreliable |
| OF07 | Public eval transparency (model card + results) | brand readiness | comp-leak risk |
| OF08 | Auditor-grade automated evidence APIs (regulator-direct) | SS21 readiness | regulatory appetite |

Each OF## is an entry in `ops/forward/*.yaml` with F-flag, KS, reversal trigger, ADR.

---

## 13. Anti-Patterns (banned by CI)

- Quality critic without explicit threshold + escalation rule.
- Evidence pack missing any of: blueprint, transcripts, model hashes, seeds, critiques, licenses, C2PA manifest, cost ledger, safety verdicts.
- SLO without burn-rate alert + rollback link.
- Security control without owner_sub + evidence list.
- Safety pack lacking jurisdiction map.
- Runbook without postmortem template + KS link.
- Cost lever without margin target + breach action.
- Observability change shipping without dashboard + alert.
- Forward ops feature default-on without F-flag + reversal trigger.
- Compliance regime listed without evidence cadence.
- Incident closed without postmortem + action items + owners.
- ADR missing for any swap that touches Q##/SE##/SF##/SLO##/MN##/PH##.

---

## 14. Definition of "Production-Grade"

A piece of content is **production-grade** when ALL of:

1. Blind department-head reviewer accepts it against a top-tier human reference (BP##).
2. Every applicable QC## blocking critic passes.
3. Format-specific QM## thresholds met.
4. Provenance + rights clean (QC07 + SF06 + SF07).
5. Policy clean across all targeted surfaces (QC06 + SF03 + SF04).
6. Accessibility + localization gates met (QC08 + QC09).
7. Monetization disclosures present where required (QC11 + 05-MON CG##).
8. Cost-per-finished-unit ≤ target for the channel (CT01–CT05 in budget).
9. Evidence pack complete and verifiable (EVP##).
10. Post-publish telemetry hooks active (OB04 + OB10 + OB13).

A platform is **production-grade** when, additionally, all SLO##/SE##/SF##/CT##/CG-S## are green within their windows, KS drills pass quarterly, and the most recent transparency + sustainability + audit reports are published on cadence.

---

## 15. Ops Invariants (OX##) — CI-enforced

| ID | Invariant |
|---|---|
| OX01 | No publish without all blocking QC## passing + evidence pack complete. |
| OX02 | No GA without SLO## green for ≥ 30d (cross-ref RX06). |
| OX03 | Every SE## control has owner_sub, evidence, kill_switch where applicable. |
| OX04 | Every SF## layer has jurisdiction map and human-escalation SLA. |
| OX05 | Burn-rate alerts wired for every SLO## (fast + slow windows). |
| OX06 | Cost lever CT## tied to ≥1 MN## margin target; breach actions defined. |
| OX07 | Audit log SLO12 = 100% durable; outages are SEV1 by definition. |
| OX08 | Quarterly KS drill executed for KS01/KS02/KS04/KS05/KS07/KS13. |
| OX09 | Postmortems closed with owners+dates within 14d of incident. |
| OX10 | Vendor concentration ≤ 60% per modality (CT12). |
| OX11 | Tenant isolation tests run per release; failures block deploy. |
| OX12 | C2PA + watermark coverage = 100% on published assets. |
| OX13 | Likeness/voice match against consent registry runs on every output. |
| OX14 | Accessibility (QC08) blocking on user-facing GA milestones. |
| OX15 | Forward OF## off by default; F-flag + ADR + KS required to enable. |
| OX16 | Eval gates (EP09) pass before any model promote. |
| OX17 | DR drill executed quarterly; RTO/RPO measured + reported. |
| OX18 | Public transparency + sustainability reports published on cadence. |
| OX19 | No prod access without JIT + WebAuthn + audit; break-glass logged. |
| OX20 | Coverage matrix complete (Q##/SE##/SF##/SLO##/CT##/MN## ↔ SS##/CMP##/PH##). |

---

## 16. Coverage Matrix

Every Q##/QC##/SE##/SF##/SLO##/CT##/OB##/EP##/CG##/INC## must map to:
- 01-VISION: ≥1 P##/S##/U##/Q##/M##/X## (X## only if forward).
- 02-ARCH: ≥1 CMP## owner + ≥1 EV## emitted.
- 03-STACK: TS## + SC## (when swap-relevant) or VP## (anchor).
- 04-SUB: ≥1 SS## owner; SX## invariant if cross-cutting.
- 05-MON: MN##/PLN## linkage where economic.
- 06-ROADMAP: PH##/MS##/KS## linkage.

CI: `ops-coverage` blocks merge on missing rows.

---

## 17. Governance

- Source of truth: `ops/quality/*.yaml`, `ops/security/*.yaml`, `ops/safety/*.yaml`, `ops/slo/*.yaml`, `ops/runbooks/*.yaml`, `ops/cost/*.yaml`, `ops/observability/*.yaml`, `ops/compliance/*.yaml`, `ops/incidents/*.yaml`, `ops/forward/*.yaml`, `ops/sunset.yaml`.
- ADR required: new Q##/QC##/SE##/SF##/SLO##/CT## entries; threshold changes; safety pack changes; compliance regime addition; vendor concentration override; forward OF## activation/sunset.
- CI jobs: `ops-registry`, `ops-coverage`, `ops-evidence-lint`, `ops-killswitch-lint`, `ops-policy-lint`, `ops-slo-lint`, `ops-cost-lint`, `ops-accessibility-lint`, `ops-provenance-lint`, `ops-pqc-readiness-lint` (forward).
- Reviews: weekly SLO + cost + safety; monthly quality benchmark + bias eval; quarterly KS drills + DR + transparency report; annual compliance attestations + ISO 42001 surveillance.
- Dashboards: QC pass rate, QM thresholds, SLO burn, SE control coverage, SF incidents + escalations, CT margin, OB health, INC heatmap, OF flag state.

---

## 18. Cross-Reference Index

- 01-VISION: P03/P05/P09 (trust, autonomy, evidence), S05/S08 (multi-critic + provenance), U05/U08/U09 (transparency, accessibility, evidence), Q01–Q75 (full quality registry), M03/M05/M07/M09 (moats from trust + provenance + safety + evidence), X41/X51/X66 (forward trust + provenance + sustainability).
- 02-ARCHITECTURE: CMP41–CMP50 (monetization), CMP60–CMP70 (trust/safety/provenance), CMP70+ (audit), EV09/EV10/EV11/EV15 (M-REV/M-CST/audit/safety events), DT01–DT10 (data classes incl. PII, telemetry, audit).
- 03-TECH_STACK: VP01 (multi-vendor), VP06 (no payment lock), TS adapters across model/render/publish, SC criteria for swaps; eval gates per EP09.
- 04-SUBSYSTEMS: SS00 (platform), SS09 (audio quality), SS14 (rights/provenance), SS15 (safety), SS16 (distribution), SS17 (monetization), SS18 (brand), SS19 (localization+accessibility), SS20 (analytics/cost), SS21 (trust/compliance/incidents), SS22 (devX/API), SS24/SS25 forward; invariants SX01/SX02 referenced.
- 05-MONETIZATION: MX01–MX20 enforced via QC11 + SF06/SF07 + CG##; MTR## telemetry feeds OB10; KS12 (margin) is the cost-quality kill switch.
- 06-ROADMAP: Definition-of-Done references QC##/QM##/SLO##/SF##/SE##/CT##; KS01–KS14 wired here; RX06 (30d SLO before GA), RX14 (accessibility gate), RX15 (sustainability metering before MF05).

---

## Audit Closure Addendum (added 2026-01-08)

> Additive section closing audit findings G11, G12, G13, G22, G23, G24, G25, G27, G28, C3. No existing QC##, QM##, SLO##, SF##, SE##, CT##, OB##, IN##, KS## ID is renamed.

### Z.1 Evidence Pack split (per ADR-0002, closes G11/C3)

§2.3 EvidencePack schema is normatively split into two packs produced atomically on `EV09 → EV10`. See [ADR-0002](adrs/ADR-0002-evidence-pack-split.md) for full rationale.

**EVP-PUBLIC** (anyone-verifiable) — C2PA-signed via VND14 (truepic-c2pa) and Sigstore-attested. Contains: artifact hash, content type, creator handle, generation date, model *family* (not specific weights), provider attestation, safety verdicts (pass/fail booleans only), parent artifact hash chain. **No PII. No cost numbers. No prompts. No transcripts.** Hosted at `/trust/{artifact_id}/public`.

**EVP-PRIVATE** (creator-only) — encrypted at rest with per-tenant KMS key. Contains: full prompt, full agent transcripts, model hashes (specific weights), seeds, cost ledger entries, vendor invoice fragments, intermediate render previews, regeneration history, safety classifier scores, reviewer comments. Retention **7 years** (EU AI Act Art 50 + SOC 2). Access: creator + tenant admins + (subpoena/regulator with legal hold). Audit log of every read.

`SS00.SK04` becomes the sum type defined in ADR-0002 §2. `BC11` (`evidence-pack-completeness-lint`) updated to verify both packs exist for every published asset; missing either = SEV2.

### Z.2 Multi-Region Failover (closes G22, §5.1 addendum)

**Control plane** (Supabase + apps/web + apps/workers): active-active across `us-east-1` + `eu-west-1`. Tenant requests routed by `tenant.residency_region` (set per WK02). RTO 30 seconds (DNS failover via Vercel), RPO 0 (synchronous replication of metadata + audit log).

**GPU/inference pools**: regional with cross-region failover. Primary pool per region (`us-east-1`, `eu-west-1`, `ap-southeast-1`). On regional outage: requests rerouted to nearest healthy pool with explicit user notice "rendering in <region> due to <region> outage." RTO 5 minutes, RPO 0 for in-flight jobs (queue replicated).

**Data plane** (asset blobs): primary region per tenant residency, asynchronous cross-region replication for DR (RPO 1 hour). Replication is opt-out for residency-locked tenants (e.g. EU-only, no replication outside EU).

### Z.3 DR Drill Schedule (closes G23, §5 addendum)

| Scenario | Cadence | Target RTO | Target RPO | Owner |
|---|---|---|---|---|
| us-east-1 region outage | quarterly (Jan, Apr, Jul, Oct) | 30 minutes | 15 minutes | POD08 (Ops) |
| postgres corruption (logical) | quarterly | 2 hours | 1 hour | POD01 (Platform-Spine) |
| data center loss (full region) | annual | 8 hours | 4 hours | POD08 + Chief Trust Officer |
| ransomware on storage bucket | quarterly | 4 hours | 24 hours (last clean snapshot) | POD08 + Sec |
| KMS key compromise | annual | 6 hours | 0 (re-encrypt) | Sec lead |
| OpenRouter / sole-vendor outage | monthly (RX## drill) | 2 minutes (auto-failover) | 0 | POD03 (LLM Routing) |

Each drill produces a runbook diff (lessons → updated `delivery/runbooks/*.md`) and an entry in `delivery/dr-log.yaml` (date, RTO actual, RPO actual, gaps).

### Z.4 Compliance Evidence Automation (closes G24, §9.1 addendum)

**EU AI Act Art 50** (transparency for AI-generated content): daily automated scan of last 24h of `EV10 asset_published` events. For each, verify: EVP-PUBLIC C2PA signature valid, "machine-generated" attestation present, distribution channel disclosure set per `pathway_id`. Zero tolerance for false-negatives; 1 miss = SEV2 + GC notification within 4h. Evidence retained 7 years.

Equivalent automated evidence pipelines: SOC 2 (control evidence quarterly), ISO 27001 (annual), GDPR Art 22 (per-request automated decision disclosure), CCPA (deletion request SLA tracking).

### Z.5 Incident SLAs (closes G25, §10 addendum)

| SEV | Definition | Ack | Mitigate | Resolve | Post-Mortem |
|---|---|---|---|---|---|
| **SEV1** | Production outage, data loss, security breach, KS01-KS05 trip | 5 min | 30 min | 4 h | 24 h public |
| **SEV2** | Partial degradation, SLO miss > 1h, EVP completeness failure, single-region down | 15 min | 2 h | 24 h | 3 d internal |
| **SEV3** | Single-tenant impact, non-blocking quality regression | 1 h | 8 h | 1 w | 7 d internal |
| **SEV4** | Cosmetic, single-user, non-blocking | 24 h | 2 w | 14 d | trend-tracked, no PM |

Post-mortems are blameless, published in `delivery/postmortems/PM-YYYY-MM-DD-<id>.md`, include action items with owner + due date tracked in `delivery/backlog/`.

### Z.6 Data Retention Matrix (closes G27)

| Data class | Retention | Deletion mechanism |
|---|---|---|
| EVP-PUBLIC | 10 years (lifetime of asset) | tied to asset deletion |
| EVP-PRIVATE | 7 years | auto-purge job, daily |
| Audit log (EV01–EV32) | 7 years | append-only; archived to cold storage after 1 year |
| User PII (account, billing) | duration of account + 90 days post-close | GDPR/CCPA deletion API + `EV30 user.deleted` |
| Cost ledger | 7 years | tax/SOX requirement |
| Cached generation outputs (intermediate) | 30 days | TTL on storage tier |
| Voice consent records | 10 years | tied to voice asset lifecycle |
| Session traces (OTel) | 30 days hot, 90 days cold | Axiom retention policy |

### Z.7 Cross-references

- [ADR-0001](adrs/ADR-0001-quiet-mode-vs-provenance-visible.md), [ADR-0002](adrs/ADR-0002-evidence-pack-split.md)
- [10-BUILD_PLAN §9](10-BUILD_PLAN.md) audit-closure index


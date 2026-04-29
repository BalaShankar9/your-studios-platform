# 05 — Monetization Engine

> 🟢 **In plain English.** This doc is **how the company makes money**. Subscriptions, marketplace, licensing, affiliate, services — each one is a registered "pathway" (`MN##`) with its own unit economics, the rights/safety checks it must pass, and the team that owns it. Money is *designed in* alongside the creative work, not bolted on after. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

Monetization is a first-class output of every asset — co-designed with the creative blueprint, gated by SS14 (Rights/Provenance) + SS15 (Safety/Policy), measured by SS20 (Revenue Intelligence). Every revenue path is a registered, swappable, instrumented capability.

> Source of truth: `monetization/*.yaml` (pathways, plans, policy packs). Cross-ref linter enforces every MN##/PLN## resolves to a CMP## owner and an SS## producer. Swaps obey TS## RT##/LT## risk tiers.

---

## 1. Monetization Schema (YAML, normative)

```yaml
# monetization/pathways/<id>.yaml — registered revenue path
pathway:
  id: MN05                           # stable, never renamed
  name: Affiliate
  status: ga                         # concept|prototype|limited|ga|sunset
  owner_sub: SS17                    # Monetization Subsystem
  producer_subs: [SS01, SS09]        # who emits the asset variants
  policy_subs: [SS14, SS15]          # rights + safety gates (always)
  intel_sub: SS20                    # P&L + attribution
  capabilities: [SUB-SC17.a, SUB-SC17.b]
  unit_economics:
    revenue_unit: per_click | per_impression | per_conversion | per_subscriber | per_license | per_seat
    cost_drivers: [render_min, model_call, storage_gb, egress_gb, payout_fee]
    target_margin_min: 0.55
  surfaces: [video_long, video_short, podcast, newsletter, live, marketplace, api]
  disclosures: [FTC, ASA, CMA, EU_AI_Act_50, DSA_26]
  attribution:
    model: last_touch | linear | data_driven | mmm
    window_days: 30
  guardrails:
    brand_safety_min: T1
    coppa_block: true
    sanctioned_geos_block: true
  metering:
    ledger: per_asset
    cost_event: M-CST                  # ≡ 02-ARCH EV20 (cost.event)
    revenue_event: M-REV               # ≡ 02-ARCH EV19 (revenue.event)
  fallback: MN01                     # graceful degrade target
  cross_refs:
    vision: [P10, S07, U08, Q15, M12]
    arch: [CMP41, C11, EV19]
    stack: [TS11, SC04]
    sub: [SS17, SS20, SS14, SS15]
```

```yaml
# monetization/plans/<id>.yaml — platform-side packaging
plan:
  id: PLN03
  name: Studio
  audience: [media_co, agency, mid_market]
  pricing_unit: seat + committed_gpu_hours + storage_gb
  included: [creator_studio, brand_studio, evidence_pack, sso, scim, support_t2]
  metered_overage: [gpu_hour, render_min, model_token, egress_gb, marketplace_listing]
  contract_terms: [annual, monthly]
  compliance: [SOC2, ISO27001, GDPR, DPF, CCPA]
  upsell_path: PLN04                 # Enterprise
  downsell_path: PLN02               # Pro
```

Invariant: no monetization path ships without `pathway.yaml` + `policy_pack.yaml` + ADR. CI rejects orphan revenue events (M-REV / EV19 without registered MN##) and orphan cost events (M-CST / EV20 without registered MTR##).

---

## 2. Active Pathways Catalog (MN##)

| ID | Pathway | Owner Sub | Surfaces | Revenue Unit | Margin Floor | Forward |
|---|---|---|---|---|---|---|
| MN01 | Ad revenue (programmatic + platform RPM) | SS17 | long, short, live, podcast | per_impression | 0.40 | — |
| MN02 | Sponsorship / brand integration | SS17 | long, short, live, podcast | per_deal | 0.65 | — |
| MN03 | Branded content production (work-for-hire) | SS17 | all | per_project | 0.45 | — |
| MN04 | Product placement / shoppable | SS17 | long, short, live | per_conversion | 0.55 | — |
| MN05 | Affiliate (perf marketing) | SS17 | all | per_click + per_conversion | 0.70 | — |
| MN06 | Subscription / membership | SS17 | series, member-cuts, newsletter | per_subscriber | 0.55 | — |
| MN07 | Pay-per-view / rentals | SS17 | premiere, archive | per_transaction | 0.60 | — |
| MN08 | Tipping / super-chat / gifts | SS17 | live | per_event | 0.80 | — |
| MN09 | Crowdfunding / campaigns | SS17 | series, projects | per_pledge | 0.85 | — |
| MN10 | Music sync licensing | SS17 | stems, masters | per_license | 0.75 | — |
| MN11 | Stock footage / B-roll licensing | SS17 | masters | per_license | 0.75 | — |
| MN12 | White-label ad creative (agency) | SS17 | ad_units | per_project | 0.50 | — |
| MN13 | Syndication & geo-licensing | SS17 | long, short | per_license | 0.65 | — |
| MN14 | Direct sales / commerce (storefront) | SS17 | shoppable, links | per_transaction | 0.45 | — |
| MN15 | Ticketed live events / premieres | SS17 | live | per_ticket | 0.70 | — |
| MN16 | Marketplace revenue share (styles, voices, packs) | SS22 | marketplace | rev_share % | 0.85 | — |
| MN17 | API / platform metering (B2B) | SS22 | api | per_token + per_min | 0.55 | — |
| MN18 | Premium publisher distribution deals | SS17 | curated | per_deal | 0.60 | — |
| MN19 | Compliance / evidence pack add-on | SS21 | enterprise | per_seat + per_asset | 0.85 | — |
| MN20 | Education / cohort + course resale | SS17 | series, live | per_seat | 0.70 | — |
| MN21 | Membership tiers w/ perks (Discord, drops) | SS17 | community | per_subscriber | 0.65 | — |
| MN22 | Brand-IP licensing (characters, worlds) | SS17 | IP_license | per_license | 0.80 | — |
| MN23 | Data / insight reports (anon, aggregated) | SS20 | reports | per_report | 0.75 | F-flag X## (privacy) |
| MN24 | Federated tenant model rentals | SS25 | model_market | per_use | 0.70 | gated by X71 reversal |
| MN25 | On-device pack purchases (offline export) | SS24 | mobile, edge | per_pack | 0.70 | gated by D46/X70 |

Forward (not GA, ADR-tracked): MN23–MN25. Sunset candidates: marked in `monetization/sunset.yaml` with deprecation window ≥ 2 release trains.

---

## 3. Monetization Blueprint Contract (per asset)

Every blueprint emitted by SS01 includes a `monetization` block scored by SS20 against pathway `unit_economics` before SS17 provisions.

```yaml
monetization:
  primary: MN01
  secondary: [MN05, MN02]
  targets:
    rpm_usd: 18
    sponsor_fill_rate: 0.30
    affiliate_epc_usd: 0.45
    payback_days_max: 14
  brand_safety_tier: T1               # T1 ad-friendly, T2 standard, T3 mature
  disclosures:
    - type: paid_promotion             # FTC §255
      required: true
    - type: ai_generated               # EU AI Act Art. 50
      required: true
    - type: affiliate_link             # FTC + ASA
      required: true
  product_graph:
    - sku: "amzn-ASIN123"
      placement: mid                   # pre|mid|end|overlay|description
      treatment: demo_30s
      utm: {source: yt, medium: video, campaign: spring26}
  rights:                               # all must be SS14-cleared
    music_sync: cleared
    likeness: cleared
    stock: cleared
    training_optout_respected: true
  paywall:
    type: none|hard|soft|metered
    member_cut_minutes: 0
  ad_slots:
    pre_roll: true
    mid_roll: [05:30, 12:10]           # auto-detected via retention model
    end_card: true
  evidence_pack: required                # SS21 → MN19 upsell hook
```

Rejection rules (CI + runtime):
1. Any disclosure required but missing → block publish.
2. `rights.*` not cleared → block publish, SS14 escalation.
3. `targets.payback_days_max` exceeded by historical channel P&L → require ADR override.
4. Pathway `status != ga` without F-flag → block.

---

## 4. Sponsor Matching (SM##)

| ID | Signal | Source | Weight Default |
|---|---|---|---|
| SM01 | Audience interest cluster | SS20 audience graph | 0.25 |
| SM02 | Geo / lang fit | SS19 + SS20 | 0.10 |
| SM03 | Brand-safety tier match | SS15 classifier | 0.20 |
| SM04 | Historical sponsor lift | SS20 P&L ledger | 0.20 |
| SM05 | Creator-brand affinity (semantic) | embeddings | 0.10 |
| SM06 | Category exclusivity / conflict | brand_graph rules | gate |
| SM07 | Disclosure regime fit | SS14 jurisdiction map | gate |
| SM08 | Inventory / pacing | SS17 fill model | 0.05 |
| SM09 | Creator preference (allow/block) | creator policy | gate |
| SM10 | Sustainability / ESG signal | SS21 trust center | 0.10 |

Output: ranked match set + auto-generated integration treatment (SS01) + disclosure copy (SS14) + on-screen treatment spec (SS06).

---

## 5. Affiliate Engine (AF##)

| ID | Element | Notes |
|---|---|---|
| AF01 | Topic → product graph | per-vertical, refreshed nightly |
| AF02 | Network adapters | Amazon, ShareASale, Impact, CJ, Awin, Rakuten, direct merchants |
| AF03 | Link generation + UTM | deterministic, deduped per channel |
| AF04 | Click attribution | server-side + cookie-less fallback |
| AF05 | Conversion ingestion | webhook + S2S postback |
| AF06 | Disclosure injection | script + description + on-screen (SS14) |
| AF07 | Payout reconciliation | per-network ledger → finance |
| AF08 | Chargeback / clawback handling | reverses M-REV with audit trail |
| AF09 | Geo-aware link rewriting | localized merchant + currency |
| AF10 | Compliance scrubber | FTC §255, ASA CAP, CMA, EU CPC |

---

## 6. Subscription, Membership, Live (SUBM##)

| ID | Lever | Owner |
|---|---|---|
| SUBM01 | Series arcs + cliffhangers | SS01 |
| SUBM02 | Member-only cuts auto-derived | SS09 |
| SUBM03 | Cadence tuned to churn model | SS20 |
| SUBM04 | Bundles (video + podcast + newsletter) | SS17 |
| SUBM05 | Tiered perks (Discord, drops, AMA) | SS21+SS17 |
| SUBM06 | Paywall types: hard / soft / metered | SS17 |
| SUBM07 | Win-back + dunning flows | SS17 |
| SUBM08 | Live super-chat optimization | SS09 live |
| SUBM09 | Ticketed premieres + replays | SS17 |
| SUBM10 | Gift subs + community goals | SS17 |

---

## 7. Licensing & Sync (LIC##)

| ID | Asset Class | Output |
|---|---|---|
| LIC01 | Music sync pack | stems, BPM, key, mood, cleared rights |
| LIC02 | Stock footage master | 4K/8K HDR, ACES, rights metadata |
| LIC03 | B-roll library | indexed, tagged, geo-cleared |
| LIC04 | White-label ad creative | brief → cuts → evidence pack |
| LIC05 | IP license (character, world) | term, territory, exclusivity |
| LIC06 | Likeness license | per-talent, revocable, signed C2PA |
| LIC07 | Voice license | per-voice, revocable, signed |
| LIC08 | Style license | per-style asset, marketplace-tracked |
| LIC09 | Syndication deal | per-platform, per-geo, per-window |
| LIC10 | Educational license | per-seat or per-institution |

All LIC## outputs ship with SS14 evidence pack + C2PA manifest by default.

---

## 8. Pricing & Plans (PLN##)

| ID | Plan | Audience | Pricing Unit | Included | Metered Overage |
|---|---|---|---|---|---|
| PLN01 | Creator | indie | pay-as-you-go + rev share | core studios | gpu_hour, model_token, render_min |
| PLN02 | Pro | power creator | seat + credits | premium publishers, analytics | egress, storage |
| PLN03 | Studio | media co, agency | seat + committed_gpu | evidence pack, SSO, SCIM | overage all |
| PLN04 | Enterprise | regulated, large | VPC / private GPU + audit | DPA, EU AI Act pack, custom retention | overage all |
| PLN05 | API / Platform | dev, B2B | metered (token, min, call) | SLA tiers | quota burst |
| PLN06 | Edu / Non-profit | qualifying orgs | discounted seat | core studios | overage all |
| PLN07 | Marketplace Seller | creators, partners | rev share % | listings, payouts | featured slots |
| PLN08 | Compliance Add-on | any plan | flat + per-asset | MN19 evidence packs | per-asset overage |
| PLN09 | On-prem / Sovereign | gov, defense, regulated | annual contract | air-gap, BYOK, audit log | per-node |
| PLN10 | Forward: Federated Co-op | tenant consortia | rev share + dues | shared model rentals MN24 | gated by X71 |

Plan transitions: every PLN## has explicit upsell + downsell paths in YAML; CI rejects dead-end plans.

---

## 9. Metering & Attribution (MTR##)

| ID | Metric | Layer | Sink |
|---|---|---|---|
| MTR01 | gpu_hour | infra | usage ledger |
| MTR02 | model_token (in/out, per provider) | AI router | usage + cost ledger |
| MTR03 | render_min (CPU/GPU class) | media farm | usage ledger |
| MTR04 | storage_gb_month (tier) | data | usage ledger |
| MTR05 | egress_gb (region) | edge | usage ledger |
| MTR06 | model_call (per capability) | AI router | usage ledger |
| MTR07 | per-asset cost_total | rollup | P&L |
| MTR08 | per-asset revenue_total | rollup | P&L |
| MTR09 | channel P&L + payback | rollup | P&L |
| MTR10 | sponsor fill rate / RPM curve | analytics | dashboards |
| MTR11 | affiliate EPC / RPM / RPS | analytics | dashboards |
| MTR12 | sub LTV / churn / win-back | analytics | dashboards |
| MTR13 | marketplace GMV / take rate | analytics | dashboards |
| MTR14 | API ARPU + quota burn | analytics | dashboards |
| MTR15 | royalty distribution ledger | finance | royalty payouts |
| MTR16 | tax / VAT / withholding | finance | tax exports |
| MTR17 | FX / settlement rates | finance | finance |
| MTR18 | disputed / clawed back amount | finance | reconciliation |
| MTR19 | unit_margin per MN## | rollup | finance |
| MTR20 | LCO₂eq per asset (sustainability) | infra | trust center |

Attribution models supported: last_touch, linear, time_decay, position_based, data_driven (Shapley), MMM (marketing mix). Switchable per pathway via YAML; ADR required for pathway-default change.

---

## 10. Compliance Guardrails (CG##)

| ID | Rule | Source | Enforcement |
|---|---|---|---|
| CG01 | FTC §255 — paid endorsement disclosure | US | SS14 + SS01 script |
| CG02 | ASA CAP / BCAP — UK ad disclosure | UK | SS14 |
| CG03 | CMA hidden ads guidance | UK | SS14 |
| CG04 | EU CPC / UCPD | EU | SS14 |
| CG05 | EU AI Act Art. 50 — AI-generated labeling | EU | SS14 + SS15 |
| CG06 | EU DSA Art. 26 — ad transparency | EU | SS14 |
| CG07 | COPPA — child-directed gating | US | SS15 |
| CG08 | GDPR / CCPA / DPF — data | global | SS21 |
| CG09 | Platform monetization policies (YT, Meta, TikTok, X) | platforms | policy packs |
| CG10 | Music PRO / collection society reporting | global | SS17 + finance |
| CG11 | Sanctions / export (OFAC, EU, UK) | global | SS21 + SS17 |
| CG12 | Tax: VAT / GST / sales / withholding | global | finance |
| CG13 | KYC / AML for payouts | global | finance |
| CG14 | DSA risk reporting (VLOP partners) | EU | SS21 |
| CG15 | Industry codes (alcohol, gambling, finance, health) | global | policy packs |

Every MN## YAML must list applicable CG## IDs; CI rejects empty `disclosures` for ad/sponsor/affiliate/commerce paths.

---

## 11. Forward Monetization (years ahead)

Tracked in `monetization/forward/*.yaml` with feature flags + reversal triggers. Cross-ref X## in 01-VISION.

| ID | Direction | Activation Gate | Reversal Trigger |
|---|---|---|---|
| MF01 | Federated tenant co-ops (MN24, PLN10) | X71 reversal + SS25 GA | privacy regression |
| MF02 | On-device pack store (MN25) | X70 + D46 reached | hardware regression |
| MF03 | Programmatic IP licensing (real-time MN22) | rights graph density ≥ target | liability spike |
| MF04 | Outcome-based ad pricing (per conversion only) | attribution data_driven GA | fraud spike |
| MF05 | Sustainable-content premium (LCO₂eq cert) | MTR20 + buyer demand | greenwashing risk |
| MF06 | Provenance-priced licensing (C2PA tiers) | C2PA adoption ≥ target | adoption stall |
| MF07 | Synthetic-talent royalty pools | SAG/Equity-aligned terms | regulatory change |
| MF08 | Cross-tenant collab marketplace | SS22 + SS25 | misuse |
| MF09 | AI-native syndication windows (per-region per-AI-policy) | jurisdiction matrix stable | policy fragmentation |
| MF10 | Carbon-aware render pricing | MTR20 + grid signals | volatility |
| MF11 | Tokenized rights ledger (optional, off by default) | regulatory clarity | regulatory rollback |
| MF12 | API quality-tier pricing (latency, freshness, accuracy SLAs) | SLA telemetry stable | unmet SLA cost |

---

## 12. Anti-Patterns (banned by CI)

- Monetization bolted on after publish (must be in blueprint pre-render).
- Disclosure rendered only in description (must be in script + on-screen for ad/sponsor/affiliate).
- Hardcoded payment processor or affiliate network (must adapter via TS##).
- Per-asset P&L missing cost OR revenue side.
- Subscription paywall without churn model + win-back path.
- Sponsor match ignoring SM06 conflict gate.
- Marketplace listing without rights chain + revocation hook.
- API plan with no SLA or no quota (free unbounded).
- Forward MN## live without F-flag + reversal trigger.

---

## 13. Coverage Matrix

Every MN## must map to ≥1 entry in each:
- 01-VISION: P## (purpose) + S## (strategic) + U## (UX) + Q## (quality) + M## (moat) + X## if forward.
- 02-ARCH: CMP## owner + C## capability + EV## events emitted.
- 03-STACK: TS## adapter family + SC## swap criteria.
- 04-SUB: SS## producer + SS17 (Monetization) + SS14 (Rights) + SS15 (Safety) + SS20 (Intelligence) + SS21 if compliance add-on.

CI: `monetization-coverage` job blocks merge on missing rows.

---

## 14. Lifecycle of a Pathway

```
        propose ADR
            │
            ▼
        register MN## (concept)
            │
            ▼
        prototype  ──► limited GA (F-flag, single tenant cohort)
            │                │
            │                ▼
            │            measure unit_economics ≥ target_margin_min
            │                │
            ▼                ▼
        sunset ◄────── GA (registry promote)
        (≥2 trains,             │
         ADR-required)          ▼
                            standardized (depended-on by ≥3 SS##)
```

State machine enforced by `monetization-registry` CI; downgrades require ADR + reversal trigger doc.

---

## 15. Monetization Invariants (MX##) — CI-enforced

| ID | Invariant |
|---|---|
| MX01 | Every MN## has exactly one owner sub (SS17 unless forward). |
| MX02 | Every published asset has SS14 + SS15 verdict in evidence pack. |
| MX03 | No M-REV event without registered MN## + tenant + asset_id + tax_jurisdiction. |
| MX04 | No M-CST event without registered MTR## + cost_driver. |
| MX05 | Disclosures required by CG## must be present in script + on-screen + metadata. |
| MX06 | Rights chain (music, likeness, stock, training opt-out) cleared before publish. |
| MX07 | Sponsor match obeys SM06 conflict + SM09 creator policy gates. |
| MX08 | Plan transitions (PLN## up/down) defined in YAML; no dead-end plans. |
| MX09 | Forward MN## off by default; activation only via F-flag + ADR. |
| MX10 | Per-asset P&L closed within T+24h of publish; T+7d for sponsorships, T+30d for affiliate. |
| MX11 | Royalty distribution ledger reconciles 1:1 with M-REV minus platform take. |
| MX12 | Marketplace listings carry rights chain + revocation hook + provenance. |
| MX13 | API plans expose SLA + quota; no unbounded free tier. |
| MX14 | Sunset window ≥ 2 release trains with migration doc. |
| MX15 | Tax / VAT / withholding computed at pay-out time, not at sale time, per CG12. |
| MX16 | Sanctions screening before any payout to creator/partner. |
| MX17 | Brand-safety tier ≤ pathway's ceiling for ad-supported MN##. |
| MX18 | Attribution model change requires ADR + 7-day shadow window. |
| MX19 | LCO₂eq per asset emitted (MTR20) — gates MF05. |
| MX20 | No PII in pricing/attribution analytics outside SS21 governance. |

---

## 16. Governance

- Source of truth: `monetization/pathways/*.yaml`, `monetization/plans/*.yaml`, `monetization/policy_packs/*.yaml`, `monetization/forward/*.yaml`, `monetization/sunset.yaml`.
- ADR required: new MN##/PLN##, attribution-model change, pathway promotion or sunset, take-rate change, plan price change > 10%.
- CI jobs: `monetization-registry`, `monetization-coverage`, `monetization-disclosure-lint`, `monetization-rights-gate`, `monetization-sla-lint`.
- Dashboards (SS20): MN## P&L, PLN## ARPU/LTV/churn, MTR## telemetry, MX## violations, forward MF## flag state.
- Reviews: weekly P&L (per channel + per MN##); monthly pathway health; quarterly plan strategy; annual pricing reset (capped via CG/legal).

---

## 17. Cross-Reference Index

- 01-VISION: P10/P11/P12 (revenue + moat); S07 (monetization at design time); U08 (transparent earnings); Q15 (P&L closure); M12 (marketplace flywheel); X18/X20/X51/X66 (forward economics).
- 02-ARCHITECTURE: CMP41 (Monetization), CMP46 (Affiliate), CMP47 (Sponsor Match), CMP48 (Subscription), CMP49 (Marketplace), CMP50 (Billing/Metering); C11 (monetize_event); EV19 (revenue.event ≡ M-REV), EV20 (cost.event ≡ M-CST), EV21 (listing.event), EV22 (license.event), EV23 (payout.event).
- 03-TECH_STACK: TS11 (payments adapter family), TS12 (affiliate networks), SC04 (swap criteria), VP06 (no-vendor-lock pricing).
- 04-SUBSYSTEMS: SS17 (owner), SS20 (intelligence), SS14 (rights), SS15 (safety), SS21 (trust/compliance), SS22 (developer/API), SS24/SS25 (forward).

---

## Audit Closure Addendum (added 2026-01-08)

> Additive section closing audit findings G7, G31, G32, C2, OPP-003, OPP-004. No existing MN##, MX##, MTR##, PLN##, CG##, M-* ID is renamed.

### Y.1 Spine timing reword pointer (per ADR-0003, closes C2)

§3 Blueprint contract is operationally clarified: monetization is **designed into the asset record from creation** (every asset has a non-null `pathway_id` resolving to MN## from WK05) and **executed at PH04** when Stripe Connect / tax / payouts are live. See [ADR-0003](adrs/ADR-0003-monetization-spine-timing.md). The catalog gains `MN00 = none` for assets with no monetization pathway (still requires the explicit declaration; closes C2 by removing the "null pathway" loophole).

### Y.2 MN23–MN25 Pathway Expansions (closes G31)

| MN## | Name | Definition | Stripe product | Owner |
|---|---|---|---|---|
| **MN23** | **B2B agent-as-API** | Other companies invoke a creator's blueprint via API; per-call pricing. | metered usage product | POD07 |
| **MN24** | **Co-creation royalty split** | Multi-creator collaboration; revenue split via Stripe Connect transfers per declared share table at publish time. | Stripe Connect transfers | POD07 |
| **MN25** | **Creator marketplace listing** | Creator publishes a Blueprint as a template; other tenants license + customize; royalty per derived asset. | one-time + recurring | POD07 |

### Y.3 Billing Model (closes G32, new §8)

- **Pricing axis:** per-modality × per-artifact (text $/1k tokens, image $/render, video $/second, audio $/second, voice clone setup $/voice).
- **Invoicing:** monthly, in arrears; Stripe-automated tax (US sales tax, EU VAT, UK VAT, AU GST).
- **Refund policy:** **100% refund automatic on safety-pre-approval failure** (per `EV04 safety_verdict`); discretionary on quality dispute (reviewer adjudication within 7 days).
- **Free trial:** new tenant gets first 3 months at $100/month flat (closes G32 launch-pricing question).
- **Margin floor:** KS12 trips if margin < 30% on any cohort for 7 consecutive days.

### Y.4 OPP-003 Creator Reputation forward note

Future pathway under consideration: **MN26 Reputation-Weighted Marketplace Tier** — creators with sustained quality scores (Q01–Q03 ≥ 0.95 over 6 months) earn elevated marketplace placement + reduced platform fee. Tracked in `delivery/backlog/Q3-PH04-creator-reputation.md`.

### Y.5 OPP-004 Accessibility-as-Monetization forward note

Future pathway: **MN27 Accessibility Premium** — audio-described and captioned-by-default outputs (Q08 + voice/SS19) sold at premium tier to enterprise + education buyers. Aligns Q08 incentives with revenue. Tracked in `delivery/backlog/Q3-PH04-a11y-monetization.md`.

### Y.6 Cross-references

- [ADR-0003](adrs/ADR-0003-monetization-spine-timing.md)
- [10-BUILD_PLAN BC21 + WK05 + WK17](10-BUILD_PLAN.md)

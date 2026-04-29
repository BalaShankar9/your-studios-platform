# 00 — Read Me First (Plain English Tour)

> **This is the only doc you need to read to understand the whole system.**
> The other docs (01–09) are precise contracts written for engineers, AI agents, and CI lint jobs. This doc explains them in everyday words.

---

## The 60-second pitch

**Your Studios** is an AI-native creative company. It generates **production-grade** writing, video, audio, design, and interactive work — at scale, with provenance, with rights cleared, with a human in command.

The product is not "an AI tool." The product is **the operating system for a creative studio that happens to run on AI**.

The moat is not any single AI model. The moat is:

1. **The Orchestration Brain** — the conductor that picks which model, which approach, which checks to run for any creative task.
2. **The Performance Memory** — every decision, every critique, every result is stored so the system gets measurably better every week.
3. **The Trust Layer** — every generated artifact carries provenance, rights status, and an evidence pack.
4. **The Interface** — alive, futuristic, calm-by-default, governed by hard rules so it cannot drift into chaos.

---

## How the docs fit together (in plain words)

| Doc | One-sentence purpose |
|---|---|
| [01-VISION](01-VISION.md) | **What we're building, for whom, and why.** Mission, personas, principles, the 30 product surfaces, the user-visible behaviors. |
| [02-ARCHITECTURE](02-ARCHITECTURE.md) | **The system blueprint.** Planes, components, contracts, events, runtime patterns. The technical anatomy. |
| [03-TECH_STACK](03-TECH_STACK.md) | **The picks.** Which frameworks, runtimes, models, vendors — and the rules for swapping them when something better arrives. |
| [04-SUBSYSTEMS](04-SUBSYSTEMS.md) | **The 30+ teams of code.** Each subsystem is a unit one team owns end-to-end (Intent, Rendering, Rights, Safety, Monetization, etc.). |
| [05-MONETIZATION](05-MONETIZATION.md) | **How the company makes money.** Every revenue path (subscription, marketplace, licensing, services) as a registered, instrumented capability. |
| [06-ROADMAP](06-ROADMAP.md) | **The phases and bets.** Not a calendar — a sequence of provable milestones with entry/exit gates and kill switches. |
| [07-QUALITY_SECURITY_OPS](07-QUALITY_SECURITY_OPS.md) | **How we don't ship bad work.** Critics, SLOs, security baselines, runbooks, cost ceilings, incident process. |
| [08-DELIVERY](08-DELIVERY.md) | **How the team executes.** Pods, epics, stories, sprint cadence, RFC/ADR process, the first two quarters of backlog. |
| [09-FRONTEND_DESIGN](09-FRONTEND_DESIGN.md) | **What the product looks, moves, sounds, and feels like.** Visual language, motion, sound, haptics, agent presence, identity moments. |
| [10-BUILD_PLAN](10-BUILD_PLAN.md) | **The concrete buildable plan.** Locks the exact vendors (Supabase, Vercel, Railway, OpenRouter, Veo 3, etc.), decomposes the first 22 weeks into binary-DoD micro-phases, and gives the AI builder a strict scope-lock + stop-condition contract so the work cannot dilute. |

**Reading order if you're new:** 00 (this doc) → 01 → 09 → 06 → 10 → 08 → then dive into whichever specialist doc you need.

---

## Why every doc looks "schema-first" and full of IDs

Because **drift kills startups**. If "the publish flow" is described in five different documents, those five descriptions diverge after one quarter. Six months later, no one knows what the real publish flow is.

So in this repo, every meaningful concept has:

- **A stable ID** (e.g. `MT01`, `SS07`, `AB13`) that never gets renamed.
- **Exactly one source-of-truth document** that defines it.
- **A schema** (YAML or table row) that says exactly what fields it must have.
- **CI lint jobs** that fail the build if a doc references an ID that doesn't exist, or introduces a new ID without a spec.

The trade-off is the docs *look* dense. The payoff is they *stay* true.

---

## Glossary — what every namespace means in everyday words

> All IDs are **append-only** — once `MT01` is named, that ID will mean that thing forever. New IDs are added; old IDs are never reused or repurposed.

### Doc 01 — Vision

| ID | In plain words |
|---|---|
| `MT##` | **Mission Tenet** — a non-negotiable promise the whole company makes ("we ship production-grade work", etc.). |
| `PL-V##` | **Pillar** — a major area of the product (Creator Studio, Trust Layer, Marketplace, etc.). |
| `P##` | **Persona** — a person we build for (the creator, the reviewer, the auditor, etc.). |
| `PR##` | **Principle** — a rule of conduct ("calm by default", "user agency over automation"). |
| `S##` | **Surface** — a place in the product where users meet the system (mobile app, desktop app, web embed, voice, etc. — 30 surfaces total: `S01`–`S30`). |
| `U##` | **User Value** — a thing the user gets that they actually care about. |
| `Q##` | **Quality Tenet** — a non-negotiable quality bar. |
| `D##` | **Differentiator** — a thing competitors don't have. |
| `M##` | **Moat** — a thing competitors can't easily copy. |
| `X##` | **Forward Bet** — a future-leaning belief (e.g. "model-as-moat is dead"). |
| `N##` | **North-Star Metric** — the few numbers leadership tracks weekly. |
| `AB##` | **User-Visible Behavior** — what the system *does* from a user's perspective ("strawman generation", "publish-prep", "kill switch"). |
| `SU##` | **Suggestion type** — a kind of help the AI offers (taste, brand, reference, performance, peer, policy, cost). |
| `CT##` | **Cost Tenet** — a non-negotiable cost rule. |

### Doc 02 — Architecture

| ID | In plain words |
|---|---|
| `PL##` | **Plane** — a major horizontal layer of the system (edge, orchestration, generation, knowledge, media, distribution, monetization, control, data, observability, security). |
| `CMP##` | **Component** — a single piece of software with one job and one owner. |
| `C##` | **Contract** — a versioned API/interface between two components. Components only talk through these. |
| `B##` | **Boundary** — a trust or blast-radius wall (e.g. tenant isolation, network zone). |
| `RP##` | **Runtime Pattern** — a recurring "how things behave at runtime" rule (retry, idempotency, tier-1 availability, etc.). |
| `DS##` | **Data Store** — a registered place data lives. |
| `EV##` | **Event** — a registered message components publish/subscribe to. |
| `DT##` | **Deployment Topology** — how a component is laid out across regions/clusters. (Different namespace from design tokens — context disambiguates.) |
| `XC##` | **Cross-Cutting Concern** — observability, security, cost — things every component must do. |
| `AI##` | **Architectural Invariant** — a rule that must always hold (e.g. "no synchronous call across two planes"). |

### Doc 03 — Tech Stack

| ID | In plain words |
|---|---|
| `TS##` | **Tech Stack Component** — a specific pick (React, Postgres, Llama, Vercel, etc.). Always behind an interface so it can be swapped. |
| `VP##` | **Version Policy** — how aggressive we are about upgrading this pick. |
| `SC##` | **Swap Criteria** — the conditions that would make us replace this pick. |
| `LT##` | **License Tier** — license risk classification. |
| `RT##` | **Residency Posture** — where data lives geographically. |
| `SB##` | **Security Baseline** — minimum security requirements for this pick. |
| `SI##` | **Stack Invariant** — rules the stack as a whole must obey. |

### Doc 04 — Subsystems

| ID | In plain words |
|---|---|
| `SS##` | **Subsystem** — a unit of code one team owns end-to-end (Intent/Blueprint, Render Farm, Rights, Safety, Brand, Localization, Monetization, etc.). |
| `SUB-SC##` | **Subsystem Capability** — a single thing the subsystem can do. |
| `SS##.SK##` | **Subsystem-Internal Contract** — an API surface scoped inside one subsystem. |
| `SX##` | **Subsystem Invariant** — a rule that subsystem must always hold. |
| `ST##` | **Subsystem Maturity Tier** — provisioned → preview → GA → mature. |

### Doc 05 — Monetization

| ID | In plain words |
|---|---|
| `MN##` | **Monetization Pathway** — a registered way to make money (subscription, marketplace, affiliate, license, services, etc.). |
| `PLN##` | **Plan** — a specific pricing/packaging offering. |

### Doc 06 — Roadmap

| ID | In plain words |
|---|---|
| `PH##` | **Phase** — a major chunk of the journey (`PH01` first vertical, `PH02` long-form video, etc.). |
| `MS##` | **Milestone** — a checkpoint with provable entry/exit gates. |
| `BET##` | **Bet** — a thing we're betting will be true; if disproven, kill switch fires. |

### Doc 07 — Quality, Security, Ops

| ID | In plain words |
|---|---|
| `QC##` | **Critic** — an automated reviewer that grades work and can block publish (audio critic, brand critic, policy critic, etc.). |
| `Q##` | **Quality Threshold** — a numeric bar work must clear. |
| `SE##` | **Security Control** — a registered security mechanism. |
| `SF##` | **Safety Control** — content/policy safety mechanism. |
| `SLO##` | **Service Level Objective** — measurable reliability/performance promise. |
| `RB##` | **Runbook** — a documented procedure for an incident type. |
| `CG##` | **Compliance Gate** — a check tied to regulation (DSA, EU AI Act, etc.). |
| `CT##` | **Cost Tenet** — same as 01-VISION's cost tenets — not duplicated, referenced. |
| `MT##` | (Cross-ref to 01-VISION mission tenets.) |

### Doc 08 — Delivery

| ID | In plain words |
|---|---|
| `POD##` | **Pod** — a long-lived team that owns ≥1 subsystem. 9 pods at GA. |
| `DK###` | **Delivery Killshot** — a quarter-shaped commitment that proves a mission tenet. |
| `E###` | **Epic** — 6–12 weeks of work, one pod, one phase. |
| `S###-###` | **Story** — 1–2 weeks of work, one PR train, demoable. |
| `R###` | **Risk** — a tracked entry in the risk register. |
| `RFC-####` | **Request For Comments** — a proposal we discuss before committing to an Epic. |
| `ADR-####` | **Architecture Decision Record** — a recorded decision (and the reasoning) that affects ≥2 pods or breaks a contract. |

### Doc 09 — Front-End Design

| ID | In plain words |
|---|---|
| `VL##` | **Visual Language Tenet** — the 10 non-negotiable design laws. |
| `DT###` | **Design Token** — atomic visual value (a color, a duration, a glow, a sound, a haptic). All design code references these — never raw values. |
| `MO##` | **Motion Pattern** — a named animation. Every one has a "calm twin" for reduced-motion users. |
| `IX##` | **Interaction Pattern** — a named gesture/affordance (tap, swipe, voice summon, palm-out dismiss, etc.). |
| `LZ##` | **Depth/Layer Zone** — where something lives on the z-axis (stage, field, content, instruments, annotations, cursor, notifications, system modal). |
| `FB##` | **Feedback Pattern** — how the system replies (tap acknowledge, commit confirm, ghost preview, etc.). |
| `PB##` | **Performance Budget** — a hard limit (TTI, frame budget, particle cap, idle CPU, XR fps). |
| `UC###` | **UI Component** — a registered, owned, versioned UI component. |
| `WF##` | **Wireframe** — a named flow/screen tied to user-visible behaviors and surfaces. |
| `SD##` | **Sound Design** — a named sonic gesture (always with a silent twin). |
| `HC##` | **Haptic Choreography** — a named touch sequence (always with a silent twin). |
| `AP##` | **Agent Presence** — how AI shows up in the UI per autonomy mode (Director / Operator / Autopilot / Quiet). Quiet mode = always invisible. |
| `CN##` | **Cinematic Transition** — a multi-element animated transition between major states. |
| `IM##` | **Identity Moment** — a sparingly-used branded beat (first sign-in, first publish, milestones). Always skippable. |
| `GA##` | **Generative Aesthetic** — per-user workspace personalization, deterministically seeded from identity, accessibility-validated. |
| `SP##` | **Spatial / XR Posture** — rules for visionOS / XR volumetric layout. |
| `XD##` | **Cross-Device Continuity** — patterns for handing off work between phone / tablet / desktop / spatial. |
| `LX##` | **Light & Optics** — the 10 fixed rules for how light behaves in the interface. |

### Cross-doc

| ID | In plain words |
|---|---|
| `POD09` | The Design-System pod (lives in 08-DELIVERY, owns 09-FRONTEND_DESIGN). |
| `SS00` | The cross-cutting evidence/audit subsystem — every artifact's evidence pack lives here. |

---

## The hidden grammar — a few mental models that unlock everything

### 1. Spine before limbs
**The Orchestration Brain (CMP07–CMP12) is the spine.** Every subsystem talks to it. We build the spine first, then attach subsystems. We never build a subsystem that bypasses the spine.

### 2. Vertical slices, not horizontal layers
We ship **a thin end-to-end thing that works** (one creator, one surface, one publish target) before we ever ship "the database layer" or "the frontend." Every Epic is a vertical slice.

### 3. One owner per ID
If two pods think they own the same thing, **there will be a fight, and the fight will be settled wrong**. So the rule is: every ID has exactly one accountable pod, written in the spec, enforced in CI.

### 4. Append-only namespaces
We never rename `MT01` to `MT01b`. We never reuse `MT01` for a different thing. If the meaning changes substantively, we add `MT77` and deprecate `MT01`. This is the only way the docs stay coherent across years.

### 5. Identity > flourish > content (the degradation order)
When the system is under stress (slow device, low battery, poor network), it sheds **flourishes first** (motion → calm, glass → solid, sound → silent) and **never** sheds **identity** (the brand still feels like the brand) or **content** (the work still gets done).

### 6. Quiet mode is sacred
The user can always say "leave me alone." When they do, the AI goes invisible. CI lint jobs enforce this — agent presence patterns must declare a Quiet variant with `visible: false`.

### 7. Calm twin / silent twin / reduced-motion twin
Every visual flourish has a calm version. Every sound has a silent version. Every motion has a reduced-motion version. These aren't fallbacks — they're peers, shipped together, validated together.

### 8. Predictive ≠ presumptuous
The interface predicts what you'll do next (`VL08`). It shows that prediction as a **ghost** (`FB12`). The ghost never auto-commits — you still have to act.

---

## What the CI lint jobs actually do (in plain words)

The build fails if any of these are true:

- A doc references an ID (like `SS07`) that doesn't have a spec.
- A new ID is introduced without a corresponding RFC or ADR.
- A wireframe doesn't say which user-visible behaviors and surfaces it implements.
- A motion pattern doesn't have a reduced-motion twin.
- Any agent presence pattern is `visible: true` in Quiet mode.
- A cinematic or identity moment doesn't say what triggers it, or exceeds its time budget.
- A generative seed produces colors that fail WCAG contrast.
- An Epic isn't tied to a delivery killshot and a mission tenet.

Full list: see [README §CI Enforcement](../README.md).

---

## Three sentences that capture the whole company

1. **We build a creative operating system that produces production-grade work, with provenance, rights, and human command.**
2. **We are model-agnostic, surface-progressive, calm-by-default, and predictive without being presumptuous.**
3. **We govern the system from the spec down to the frame, so it stays true as it scales.**

Now go read [01-VISION](01-VISION.md).

---

## Active ADRs (added 2026-01-08)

| ADR | Title | Resolves | Path |
|---|---|---|---|
| ADR-0000 | SS00 Spine Contract & Schema Freeze | G1, G2, C4 | [adrs/ADR-0000-ss00-spine-contract.md](adrs/ADR-0000-ss00-spine-contract.md) |
| ADR-0001 | Quiet Mode vs Provenance Visible | G3, C1 | [adrs/ADR-0001-quiet-mode-vs-provenance-visible.md](adrs/ADR-0001-quiet-mode-vs-provenance-visible.md) |
| ADR-0002 | Evidence Pack Split (Public + Private) | G11, C3 | [adrs/ADR-0002-evidence-pack-split.md](adrs/ADR-0002-evidence-pack-split.md) |
| ADR-0003 | Monetization Spine Timing | C2 | [adrs/ADR-0003-monetization-spine-timing.md](adrs/ADR-0003-monetization-spine-timing.md) |

All ADRs follow the namespace `ADR-#### <slug>.md`, append-only. Audit closure cross-reference index lives in [10-BUILD_PLAN §9](10-BUILD_PLAN.md).

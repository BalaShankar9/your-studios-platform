# 09 — Front-End Design Vision

> 🟢 **In plain English.** This doc is **what the product looks, moves, sounds, and feels like** — and the strict rules that keep it from drifting into chaos. Visual language (the 10 design laws), tokens (every color/duration/glow has an ID), motion (every animation has a calm twin), sound (every cue has a silent twin), haptics, agent presence (how AI shows up — and how it disappears in Quiet mode), cinematic transitions, identity moments, generative aesthetics (per-user workspaces), spatial/XR, cross-device handoff, and light & optics. The interface is **alive but never noisy, futuristic but never opaque, predictive but never presumptuous**. New here? Read [00-READ_ME_FIRST](00-READ_ME_FIRST.md) first.

> **Purpose.** This document is the **single source of truth for what every Your Studios surface looks like, moves like, sounds like, and feels like.** It translates the maximalist "alive, futuristic, glassmorphic, motion-rich, predictive" creative direction into a schema-first canonical spec — visual language tenets, design tokens, motion patterns, interaction patterns, depth/layer rules, feedback patterns, performance budgets, a component registry, and wireframe stubs — every one of which is **bound to an existing `AB##`, `SU##`, `S##`, `SLO##`, or `Q##`** so the design vision cannot drift away from the product doctrine.

> **Operating principle.** *One language, progressively enhanced. Every flourish earns its frame budget. Every motion has a calm twin.* The interface is alive — but never noisy. Futuristic — but never opaque. Predictive — but never presumptuous.

> **Append-only.** Like every other namespace in this repo, the IDs introduced here (`VL##`, `DT###`, `MO##`, `IX##`, `LZ##`, `FB##`, `PB##`, `UC###`, `WF##`, `POD09`) are append-only, gap-allowed, never renamed.

> **Scope.** This document specifies **the design system and motion language**. The 30 product surfaces (`S01–S30`) and their feature contents continue to be specified in [01-VISION §6](01-VISION.md) and [04-SUBSYSTEMS](04-SUBSYSTEMS.md). The two abstract subsystems that *implement* this design system — **SS18 Brand Steward** (motion language, palette, type, voice, sonic logo) and **SS19 Localization & Cultural QA** (RTL, dub lip-sync, culturally appropriate motion) — are **co-owned** with the new pod **POD09 Design-System** introduced here (see [08-DELIVERY §2](08-DELIVERY.md#2-pod-registry-pod) and [04-SUBSYSTEMS §SS18 / §SS19](04-SUBSYSTEMS.md)).

---

## 0. Namespaces Introduced by This Document

| Namespace | Meaning | Form | Lives in |
|---|---|---|---|
| `VL##` | Visual Language Tenet (the 10 non-negotiable design laws) | `VL01`–`VL10` (10 fixed) | §1 |
| `DT###` | Design Token (atomic value: color, type, space, radius, elevation, motion, blur, glow, sound) | `DT001`–`DT999` | §2 + `design/tokens/*.yaml` |
| `MO##` | Motion Pattern (every named animation in the system) | `MO01`–`MO99` | §3 + `design/motion/*.yaml` |
| `IX##` | Interaction Pattern (named gesture/affordance bound to an `AB##`) | `IX01`–`IX99` | §4 + `design/interactions/*.yaml` |
| `LZ##` | Layer / Depth Zone (z-axis composition rule) | `LZ01`–`LZ08` (8 fixed) | §5 |
| `FB##` | Feedback Pattern (how the system replies to user action) | `FB01`–`FB99` | §6 + `design/feedback/*.yaml` |
| `PB##` | Performance Budget (per-surface, per-frame, per-effect) | `PB01`–`PB99` | §7 + `design/budgets/*.yaml` |
| `UC###` | UI Component (registered, versioned, owned) | `UC001`–`UC999` | §8 + `design/components/*.yaml` |
| `WF##` | Wireframe Stub (named flow/screen, binds to `AB##` + `S##`) | `WF01`–`WF99` | §9 + `design/wireframes/*.md` |
| `POD09` | Design-System pod (owns `SS18` + `SS19` co-ownership, owns `VL/DT/MO/IX/LZ/FB/PB/UC/WF`) | `POD09` | [08-DELIVERY §2](08-DELIVERY.md#2-pod-registry-pod) |
| `SD##` | Sound Design pattern (named sonic gesture composed from `DT-sound-*` tokens) | `SD01`–`SD99` | §15 + `design/sound/*.yaml` |
| `HC##` | Haptic Choreography pattern (named multi-pulse sequence) | `HC01`–`HC99` | §16 + `design/haptics/*.yaml` |
| `AP##` | Agent Presence pattern (how AI manifests visually per autonomy mode) | `AP01`–`AP99` | §17 + `design/agent-presence/*.yaml` |
| `CN##` | Cinematic Transition (named choreography between surfaces / modes / states) | `CN01`–`CN99` | §18 + `design/cinematics/*.yaml` |
| `IM##` | Identity Moment (high-stakes branded beat: sign-in, first-strawman, publish, milestone) | `IM01`–`IM99` | §19 + `design/identity-moments/*.yaml` |
| `GA##` | Generative Aesthetic seed (per-user workspace personalization) | `GA01`–`GA99` | §20 + `design/generative/*.yaml` |
| `SP##` | Spatial / XR Posture rule (volumetric surface behavior) | `SP01`–`SP08` (8 fixed in v0) | §21 |
| `XD##` | Cross-Device Continuity pattern (handoff visualization) | `XD01`–`XD99` | §22 + `design/continuity/*.yaml` |
| `LX##` | Light & Optics rule (how light propagates between `LZ##`; bloom, refraction, scatter) | `LX01`–`LX10` (10 fixed in v0) | §23 |

> CI lint jobs `design-token-only-lint`, `motion-has-reduced-motion-twin-lint`, and `wireframe-binds-to-ab-su-lint` (see [README CI section](../README.md)) enforce that no surface hardcodes raw values, every motion has a reduced-motion twin, and every wireframe traces to a behavior + surface.

---

## 1. Visual Language Tenets (`VL01`–`VL10`)

The ten laws every surface obeys. If a screen breaks one, the screen is wrong — not the law.

| `VL##` | Tenet | One-line | Inverse (what it forbids) |
|---|---|---|---|
| **VL01** | **Living Surface** | Every surface breathes — micro-ambient motion in idle state at ≤2% CPU (PB10) — so the product never feels dead. | Static screens that look "loaded once." |
| **VL02** | **Spatial Depth** | Every meaningful surface uses ≥3 depth layers (LZ##) — content, ambient, instrument — never a single-plane document. | Flat-page web feel. |
| **VL03** | **Intelligent Motion** | Motion is informational, not decorative — every `MO##` carries a reason (state change, causal link, anticipation, comfort). | Animation for animation's sake. |
| **VL04** | **Glass + Light** | Surfaces use translucent glassmorphic instruments over deep gradient stages, with light that responds to interaction and content type (LZ04, FB07). | Opaque cards floating on flat backgrounds. |
| **VL05** | **Provenance Visible** | Every flourish is interrogable — hover/long-press reveals *why this is here* (binds to SU05 provenance tags). | Magic without explanation. |
| **VL06** | **Calm Default** | The interface defaults to its quietest state — motion, glow, particle density auto-throttle to context (focused, idle, low-power, reduced-motion). | "Demo mode" everywhere. |
| **VL07** | **Tactile Feedback** | Every input lands with a haptic + visual + (optional) sonic confirmation within 80ms (PB02, FB01). | Silent inputs. |
| **VL08** | **Predictive Anticipation** | The UI pre-renders the next likely state (binds to SU03 ranker + SU07 candidate prefetch) — but never auto-commits without consent (binds to AB29 silent-consent ledger, N15 autonomy honor). | Auto-completing the user's intent. |
| **VL09** | **Performance is Identity** | Sub-1.5s TTI, 60fps min, 120fps where available — perf is a brand attribute, not a tax (binds to SLO## + Q23). | Beautiful, slow, expensive. |
| **VL10** | **Accessibility-Native** | Every motion ships with a reduced-motion twin; every glass surface ships with a high-contrast twin; every sonic flourish ships with a silent twin (WCAG 2.2 AA + EN 301 549, binds to QC08, SS19). | "Accessibility pass added later." |

**Invariant.** No `MO##`, `IX##`, `FB##`, or `UC###` may be registered without declaring which `VL##` it serves. CI lint `design-tenet-coverage-lint` (planned) enforces.

---

## 2. Design Token Registry (`DT###`)

> **Tokens, not values.** No surface, no component, no motion, no wireframe may hardcode a raw color, font size, spacing, radius, elevation, duration, easing, blur, or glow. Every value resolves to a `DT###`. CI lint `design-token-only-lint` blocks PRs containing raw hex, raw `px`, raw `ms`, or raw cubic-bezier outside of `design/tokens/`.

### 2.1 Schema (`design/tokens/DT###.yaml`)

```yaml
id: DT001
category: color | type | space | radius | elevation | motion-duration | motion-easing | blur | glow | sound | haptic
name: "stage.deep.gradient.start"
value: "#0A0E27"          # raw value, lives ONLY here
themes:                    # mode-specific overrides
  light: "#F4F6FF"
  dark: "#0A0E27"
  high_contrast_light: "#FFFFFF"
  high_contrast_dark: "#000000"
binds_to: [VL04]           # which tenet(s) this serves
owner: POD09
status: active | deprecated
introduced_in: 2026-Q2
deprecated_in: null
adr: null
```

### 2.2 Token Categories (Stub Counts for v0)

| Category | Purpose | v0 Count Target | Notes |
|---|---|---|---|
| **color** | Stage gradients, instrument tints, semantic (success/warn/error/info), provenance pill colors | ~80 | Light/dark/HC twins each |
| **type** | Display, headline, body, mono, numeric (tabular), captions; size + line-height + tracking + weight | ~40 | Variable-font axes registered |
| **space** | Base 4px scale, 0.5x to 16x | ~16 | Single ramp |
| **radius** | Sharp, soft, organic, pill | ~6 | Includes asymmetric instrument radii |
| **elevation** | Shadow + light bloom + ambient occlusion bundles, one per LZ## | 8 | One per depth zone |
| **motion-duration** | Instant (≤80ms), fast (120-180ms), standard (240-320ms), slow (480-640ms), atmospheric (1.2-2.4s) | ~10 | |
| **motion-easing** | Standard, decelerate, accelerate, anticipate, settle, organic | ~8 | Cubic-bezier strings live only here |
| **blur** | Glass instrument backdrop, ambient stage haze, focus dim | ~6 | px + saturation pair |
| **glow** | Semantic glow (success/warn/active), interaction glow, predictive glow (VL08) | ~8 | Color + spread + intensity bundle |
| **sound** | Sonic logo, confirmation chime, alert, ambient pad (SS18) | ~8 | All ship silent-twin variant |
| **haptic** | Light tick, medium tick, success pattern, error pattern (mobile S05/S06) | ~6 | iOS + Android maps |

> **Theme contract.** Every `DT###` of category `color`, `glow`, or `elevation` MUST declare 4 theme values: `light`, `dark`, `high_contrast_light`, `high_contrast_dark`. CI lint `theme-coverage-lint` enforces.

---

## 3. Motion Patterns (`MO01`–`MO99`)

Every animation in the product has a name, a budget, a reduced-motion twin, and a telemetry tag.

### 3.1 Schema (`design/motion/MO##.yaml`)

```yaml
id: MO01
name: "strawman.materialize"
binds_to: [VL01, VL03, VL08]
purpose: "Entry of a freshly generated strawman — communicates 'arrived from possibility space'"
storyboard:
  - "0ms: invisible, displaced -8px Z, blur 12px"
  - "120ms: opacity 0.4, depth catches ambient glow DT-glow-predictive"
  - "320ms: opacity 1, settled at LZ04, glow decays to rest"
duration_token: DT-motion-duration-standard
easing_token: DT-motion-easing-settle
frame_budget_ms: 5.5            # per frame, must hold 60fps on Tier-2 device class
calm_variant:                    # MANDATORY — every MO## ships a twin
  reduced_motion: "Cross-fade 120ms, no displacement, no blur"
  low_power: "Cross-fade 80ms"
  high_contrast: "Outline pulse, no glow"
  silence: "n/a (no sound)"
telemetry_tag: "ui.motion.strawman.materialize"
surfaces: [S05, S06, S07]
owner: POD09
status: active
```

### 3.2 v0 Catalog (24 patterns shipping in PH01–PH02)

| `MO##` | Name | Purpose | Binds VL | Where |
|---|---|---|---|---|
| **MO01** | `strawman.materialize` | Strawman card arrives from possibility space | VL01, VL03, VL08 | UC101 |
| **MO02** | `critique.unfurl` | Critique sheet unfurls revealing reasoning | VL03, VL05 | UC102 |
| **MO03** | `variant.shuffle` | Multi-option strawmans cycle on swipe | VL03, VL07 | UC103 |
| **MO04** | `accept.commit` | Accept gesture — light bloom + haptic + settle | VL07, VL09 | UC101 |
| **MO05** | `reshape.morph` | Reshape — current state morphs into next without flicker | VL03, VL08 | UC104 |
| **MO06** | `regenerate.dissolve` | Old artifact dissolves into particles, new resolves | VL01, VL03 | UC101 |
| **MO07** | `progress.stream` | Long-running generation — flowing-light progress (not a bar) | VL01, VL03 | UC110 |
| **MO08** | `provenance.pulse` | Hover/long-press on a flourish reveals SU05 tag | VL05 | All |
| **MO09** | `autonomy.shift` | Visual mode change Director ↔ Operator ↔ Autopilot ↔ Quiet | VL03, VL05 | UC401 |
| **MO10** | `idle.breathe` | Background ambient drift in idle (VL01, ≤2% CPU) | VL01, VL06 | All |
| **MO11** | `error.land` | Error feedback — never harsh; settles like a leaf | VL07, VL10 | All |
| **MO12** | `publish.release` | Publish moment — confident, unambiguous, single beat | VL03, VL07, VL09 | UC301 |
| **MO13** | `cursor.companion` | Predictive cursor leaves a soft trail showing intended target | VL08 | All desktop |
| **MO14** | `glass.refract` | Content beneath glass instrument refracts on cursor proximity (LX03) | VL04, VL07 | LZ04 surfaces |
| **MO15** | `light.lean` | Ambient light "leans toward" focused element (LX07) | VL01, VL07 | All Tier-1 |
| **MO16** | `agent.arrive` | AI agent appears in scene — presence orb materializes from possibility space | VL05, VL08 | All AP## |
| **MO17** | `agent.depart` | AI agent dissolves when user enters Quiet mode (composes with MO23) | VL06, N15 | All AP## |
| **MO18** | `surface.handoff` | Work "breathes" from one device to another (visual continuity gesture) | VL01, VL08 | XD## surfaces |
| **MO19** | `consent.bloom` | Consent confirmation — secondary-tap blooms outward, irreversible action commits | VL07, AB29 | IX10 surfaces |
| **MO20** | `provenance.expand` | Provenance pill expands into full evidence pack viewer | VL05 | UC202 |
| **MO21** | `kill.flash` | Kill-switch activated — system-wide flash + freeze, single beat | VL07, VL10 | LZ08 |
| **MO22** | `milestone.bloom` | Major user milestone (first publish, 100th project) — generative bloom | VL01, VL05 | IM## |
| **MO23** | `quiet.fade` | Transition into Quiet mode — every visible agent UI element gracefully recedes | VL06, N15 | All |
| **MO24** | `error.recover` | After error.land — gentle re-affordance pulse showing safe path forward | VL07, VL10 | All |

> **CI lint `motion-has-reduced-motion-twin-lint`.** Every `MO##.yaml` must contain `calm_variant.reduced_motion`. Missing twin blocks merge.

---

## 4. Interaction Patterns (`IX01`–`IX99`)

Every named gesture/affordance in the product binds to ≥1 `AB##` from [01-VISION §11](01-VISION.md).

### 4.1 v0 Catalog (20 patterns)

| `IX##` | Name | Gesture / Affordance | Binds AB | Surfaces |
|---|---|---|---|---|
| **IX01** | `strawman.accept` | Single-tap / Enter on focused strawman | AB01 | S05, S06, S07 |
| **IX02** | `strawman.reshape` | Drag-edge / `R` shortcut / voice "reshape" | AB02 | S05, S06, S07 |
| **IX03** | `critique.invoke` | Long-press / `?` shortcut / "what's wrong" | AB05 | All creator surfaces |
| **IX04** | `regenerate.invoke` | Two-finger swipe down / `⌘R` / "try again" | AB09 | S05, S06, S07 |
| **IX05** | `variant.cycle` | Horizontal swipe on strawman card | AB01 | S05, S06 |
| **IX06** | `provenance.peek` | Hover / long-press on any AI-authored element | AB16, SU05 | All |
| **IX07** | `autonomy.set` | Slider / palette command "set autonomy" | AB30, N15 | All |
| **IX08** | `publish.commit` | Pull-up gesture / `⌘P` from publish-prep sheet | AB13 | All publish surfaces |
| **IX09** | `voice.summon` | Hold spacebar / hardware key / wake word | AB12, S07 | S07 voice, all desktop |
| **IX10** | `consent.confirm` | Explicit second-touch on any agent-proposed irreversible | AB29 | All |
| **IX11** | `cinematic.skip` | Skip identity moment cinematic (always available; respects user's time) | AB30 | All IM## |
| **IX12** | `provenance.deep-dive` | Two-finger pinch on provenance pill → full evidence viewer (UC202) | AB16 | All AI elements |
| **IX13** | `mode.cycle` | Quick-cycle Director↔Operator↔Autopilot↔Quiet via shortcut | AB30 | All desktop |
| **IX14** | `surface.handoff.tap` | Continuity tap — begin work on phone, tap nearby tablet → resume | AB18 | XD-supported |
| **IX15** | `agent.summon-named` | Summon a specific named agent (e.g. "hey Lyra"); double-confirm in Quiet | AB12, N15 | All voice-capable |
| **IX16** | `agent.dismiss` | Wave-away gesture / `Esc` / "go quiet" → triggers MO17 agent.depart | N15 | All |
| **IX17** | `workspace.reseed` | User regenerates their personalized workspace aesthetic (GA##) | (settings) | S05/06/07 settings |
| **IX18** | `evidence.export` | Long-press evidence pack → export signed PDF/JSON | AB16 | UC202, UC204 |
| **IX19** | `kill.activate` | Kill-switch — gestural commitment (hold + confirm); cannot be one-tap | AB29 | LZ08 |
| **IX20** | `xr.summon-instrument` | In spatial mode, palm-out gesture summons LZ04 instrument plane | AB30 | SP## surfaces |

**Invariant.** Every `IX##` declares ≥1 `AB##`. Every `AB##` listed in 01-VISION §11 with `surfaces: ≥1` MUST resolve to ≥1 `IX##`. CI lint `ab-to-ix-coverage-lint` (planned) enforces.

---

## 5. Layer / Depth Zones (`LZ01`–`LZ08`)

The z-axis composition law. Every surface is composed by stacking from these eight zones in order — never skipping, never inverting.

| `LZ##` | Zone | Z-range | Contents | Motion allowance |
|---|---|---|---|---|
| **LZ01** | **Stage** | 0 (back) | Deep gradient, ambient haze, idle drift (MO10) | Slow atmospheric only |
| **LZ02** | **Field** | +1 | Background imagery, generated artifact preview at rest | Low motion |
| **LZ03** | **Content** | +2 | The artifact / canvas / primary work area | Content-driven |
| **LZ04** | **Instruments** | +3 | Glass cards, panels, sheets — the user's tools | Materialize / unfurl |
| **LZ05** | **Annotations** | +4 | Critique callouts, provenance pills, badges | Fade / pulse |
| **LZ06** | **Cursor / Indicator** | +5 | Predictive ghost, focus ring, selection | Fast, precise |
| **LZ07** | **Notifications** | +6 | Toasts, agent whispers, autonomy mode shifts | Settle (MO11), shift (MO09) |
| **LZ08** | **System Modal** | +7 (front) | Consent confirms (IX10), critical errors, kill-switch UI | Single beat, no decoration |

**Invariant.** No element may render at a layer above its registered zone. Glass blur (DT-blur-instrument) applies only at LZ04+. Stage gradient (DT-color stage.*) lives only at LZ01. CI runtime lint `depth-zone-conformance-lint` (planned) enforces.

---

## 6. Feedback Patterns (`FB01`–`FB99`)

How the system answers the user. Every input has an answer; every answer is named.

### 6.1 v0 Catalog (16 patterns)

| `FB##` | Name | Triggered by | Channels (V/H/A) | Latency budget |
|---|---|---|---|---|
| **FB01** | `tap.acknowledge` | Any primary tap | V (DT-glow-interaction) + H (HC01) | ≤80ms (PB02) |
| **FB02** | `commit.confirm` | Accept / publish / save | V (MO04) + H (HC03) + A (SD05) | ≤120ms |
| **FB03** | `predict.preview` | Predictive next-state (VL08) | V (DT-glow-predictive ghost, FB12) | ≤200ms |
| **FB04** | `reshape.morph` | Reshape mid-flight | V (MO05) + H (HC02 continuous) | ≤320ms |
| **FB05** | `progress.living` | Long-running generation | V (MO07) + H (HC07 heartbeat) + A (SD10 ambient) | continuous |
| **FB06** | `provenance.reveal` | Hover/long-press on AI element | V (MO08 pulse + tag) | ≤180ms |
| **FB07** | `light.respond` | Cursor / focus moves over instrument | V (MO15 light.lean, single frame) | ≤16ms |
| **FB08** | `autonomy.echo` | Mode change | V (MO09) + A (SD11 mode-shift) | ≤240ms |
| **FB09** | `error.land` | Validation / system error | V (MO11) + H (HC05) + A (SD07 soft tone) | ≤200ms |
| **FB10** | `silence.honor` | Quiet mode active — agent has nothing helpful to add | (no feedback — registered absence per SD16) | n/a |
| **FB11** | `agent.heartbeat` | Subtle ambient pulse showing AI is "thinking" (not frozen) | V (DT-glow-predictive faint) | continuous (4s pulse) |
| **FB12** | `prefetch.shimmer` | Predictively prefetched content has a faint shimmer until interacted with | V (DT-glow-predictive ghost, decays on first interaction) | ≤16ms |
| **FB13** | `consent.bloom` | Irreversible action confirmation moment | V (MO19) + H (HC04) + A (SD08) | ≤180ms |
| **FB14** | `xr.gaze-acknowledge` | In spatial mode, gaze on element → light-lean acknowledgement | V (MO15 spatial) | ≤16ms |
| **FB15** | `continuity.glimmer` | Other-device handoff available — distant glow on receiving device | V (MO18 ghost on receiver) + A (SD14, faint) | ≤500ms across devices (PB14) |
| **FB16** | `identity.crown` | Identity moment trigger — full IM## cinematic begins | V (IM##) + A (SD12 or IM-specific) + H (HC10) | per IM## |

**FB10 is not a no-op.** It is a *registered* commitment that the system will not interrupt in Quiet mode. Telemetry counts unsolicited feedback in Quiet mode as a violation (binds to N15 autonomy honor).

---

## 7. Performance Budgets (`PB01`–`PB99`)

Performance is a design property, not a separate audit. Every budget binds to ≥1 `SLO##` from [07-QUALITY_SECURITY_OPS](07-QUALITY_SECURITY_OPS.md).

### 7.1 v0 Catalog (14 budgets)

| `PB##` | Budget | Threshold | Tier-1 device | Tier-2 device | Binds SLO |
|---|---|---|---|---|---|
| **PB01** | **TTI (Time to Interactive)** | ≤1.5s p95 cold start | ≤1.0s | ≤1.5s | SLO03 |
| **PB02** | **Input → first feedback frame** | ≤80ms p95 | ≤32ms | ≤80ms | SLO03 |
| **PB03** | **Frame rate (active interaction)** | 60fps min, 120fps where available | 120fps | 60fps | SLO03 |
| **PB04** | **Frame budget per `MO##`** | ≤8ms total | ≤4ms | ≤8ms | SLO03 |
| **PB05** | **Glass instrument count per surface** | ≤6 simultaneous LZ04 surfaces | 12 | 6 | SLO03 |
| **PB06** | **Particle effect cap** | ≤200 active particles, GPU-only | 500 | 200 | SLO03 |
| **PB07** | **Predictive prefetch budget** | ≤150ms compute, ≤100KB payload, throttle on poor network | — | — | SLO03, CT01 |
| **PB08** | **Sound asset weight** | ≤120KB per `DT-sound-*`, lazy-load | — | — | SLO03 |
| **PB09** | **Bundle size per surface** | ≤400KB gzip critical path | — | — | SLO03 |
| **PB10** | **Idle CPU (VL01 living surface)** | ≤2% CPU, ≤5% GPU when idle | ≤2% | ≤2% | SLO03, CT01 |
| **PB11** | **XR frame rate (spatial)** | 90fps min in XR per Apple/Meta guidance; 72fps fallback only on degraded battery | 90fps | n/a | SLO03 |
| **PB12** | **Identity moment cap** | Any single `IM##` ≤4s active foreground; cumulative ≤8s ambient passive per session | — | — | SLO03 |
| **PB13** | **Predictive ghost ratio** | ≤20% of viewport pixels simultaneously in "ghost / FB12 shimmer" state | — | — | SLO03 |
| **PB14** | **Cross-device handoff latency** | Continuity glimmer (FB15) appears on receiving device ≤500ms of detection | — | — | SLO03 |

**Tier definitions** live in `design/budgets/device-tiers.yaml` (POD09 owns; aligned with [03-TECH_STACK §LT##](03-TECH_STACK.md)).

**Invariant.** When any `PB##` is breached on a surface, the surface MUST auto-degrade to its `calm_variant` set (motion → reduced, glass → solid, particles → off, sound → silent, agent presence → minimal) before degrading content. Identity > flourish > content; never the reverse.

---

## 8. Component Registry (`UC###`)

Every UI component is registered, owned, versioned, themed, and tested. No "one-off" components in production.

### 8.1 Schema (`design/components/UC###.yaml`)

```yaml
id: UC101
name: "StrawmanCard"
family: 100-creator | 200-trust | 300-publish | 400-system | 500-marketplace
binds_to:
  vl: [VL01, VL02, VL04, VL05, VL08]
  ab: [AB01]
  ix: [IX01, IX02, IX05]
  mo: [MO01, MO04, MO05, MO06]
  fb: [FB01, FB02, FB03, FB07]
  lz: LZ04
  surfaces: [S05, S06, S07]
themes_supported: [light, dark, high_contrast_light, high_contrast_dark]
reduced_motion_variant: required
owner: POD09
status: planned | active | deprecated
introduced_in: 2026-Q2
adr: null
test_coverage: { visual: required, a11y: WCAG 2.2 AA, perf: PB04 }
```

### 8.2 v0 Component Families & Stubs

| Family | Range | v0 Components |
|---|---|---|
| **100-creator** | UC101–UC199 | UC101 StrawmanCard · UC102 CritiqueSheet · UC103 VariantPicker · UC104 ReshapeHandle · UC105 SoundCue (silent-twin aware) · UC106 ProvenancePeek · UC107 PredictiveGhost (FB12 surface) · UC108 CursorCompanion (MO13) · UC110 ProgressStream |
| **200-trust** | UC201–UC299 | UC201 ProvenancePill · UC202 EvidencePackViewer · UC203 RightsWalkthrough · UC204 EvidenceExportSheet · UC205 ProvenanceTimeline |
| **300-publish** | UC301–UC399 | UC301 PublishPrepSheet · UC302 SurfaceTargetGrid · UC303 IdentityMomentScene · UC304 PublishCinematic (composes IM03) |
| **400-system** | UC401–UC499 | UC401 AutonomySlider (PH01) · UC402 KillSwitchModal · UC403 ToastWhisper · UC404 AgentPresenceOrb (renders AP##) · UC405 ContinuityGlimmer (FB15) · UC406 GenerativeWorkspaceSeeder (GA##) · UC407 ModeCyclePalette (IX13) · UC408 KillFlash (MO21) |
| **500-marketplace** | UC501–UC599 | (PH04+) UC501 MarketplaceCard · UC502 CuratorRail (AP10) |
| **600-spatial** | UC601–UC699 | (PH04+) UC601 XRInstrumentPlane (SP03) · UC602 GazeAcknowledgeRing (FB14) · UC603 SpatialEscapeHatch (XD06) |

**Component owner rule.** Every `UC###` lists ONE accountable owner from POD09; ≥1 implementing pod (typically POD06 Surface-Apps); ≥1 reviewer pod (varies by family: POD04 Quality-Trust for 200-trust, POD05 Trust-Publish for 300-publish, POD03 Agents-Runtime for 400-system).

---

## 9. Wireframe Stubs (`WF01`–`WF99`)

Wireframes are not yet pixel-perfect mocks; they are **bound flow stubs** that lock the surface ↔ behavior contract before high-fidelity work begins.

### 9.1 Schema (`design/wireframes/WF##-slug.md`)

```yaml
---
id: WF01
name: "Strawman → Critique → Reshape → Accept (Director loop, mobile)"
binds:
  ab: [AB01, AB02, AB05, AB09, AB13]
  su: [SU01, SU02, SU03, SU04, SU05, SU06, SU07, SU10]
  s: [S05]
  uc: [UC101, UC102, UC103, UC104, UC110, UC401]
persona_default_mode: Director  # binds to ab-to-persona-default-mode-lint
quality_gates: [Q01, Q11, Q19, Q23]
performance_anchor: N12         # text-to-first-output ≤30s p95
owner: POD09 (design) + POD06 (impl)
status: planned | drafted | locked
adr: null
---
```

### 9.2 v0 Catalog (16 wireframes)

| `WF##` | Name | `Binds: AB / SU / S` | Phase |
|---|---|---|---|
| **WF01** | Director loop on mobile | AB01/02/05/09/13 · SU01-07,10 · S05 | PH01 |
| **WF02** | Strawman card stack (multi-option) | AB01 · SU02/04/10 · S05, S06 | PH01 |
| **WF03** | Critique sheet with provenance | AB05 · SU05 · S05, S06, S07 | PH01 |
| **WF04** | Autonomy slider (Director/Operator/Autopilot/Quiet) | AB30 · — · all | PH01 |
| **WF05** | Long-running generation progress stream | AB01/09 · SU07 · all | PH01 |
| **WF06** | Voice summon and continue | AB12 · SU01 · S07 desktop, S05 mobile | PH02 |
| **WF07** | Publish-prep with rights walkthrough | AB13/16 · SU05 · all publish | PH02 |
| **WF08** | Trust Center evidence pack viewer | AB16 · SU05 · S08, S22 | PH02 |
| **WF09** | Cross-surface continuity handoff | AB18 · SU07 · S05↔S06↔S07 | PH05 |
| **WF10** | Quiet-mode honored screen (no agent presence) | AB30, N15 · — · all | PH01 |
| **WF11** | First-run onboarding identity moment (IM01 sign-in cinematic with skip) | AB30 · — · all | PH02 |
| **WF12** | Publish cinematic (IM03) with skip + caption variant | AB13 · SU05 · all | PH02 |
| **WF13** | Cross-device handoff phone→tablet→desktop (XD01–XD03) | AB18 · SU07 · S05↔S06↔S07 | PH02 |
| **WF14** | Spatial creator (visionOS prototype — SP01–SP08) | AB01/02/05 · SU01-07 · S07-spatial | PH04 |
| **WF15** | Workspace personalization re-seed (GA##, IX17) | — · — · S05/06/07 settings | PH02 |
| **WF16** | Agent.depart on quiet-mode entry (CN17, MO17) | AB30, N15 · — · all | PH01 |

> **CI lint `wireframe-binds-to-ab-su-lint`.** Every `WF##.md` MUST declare ≥1 `ab:` entry, ≥1 `s:` entry, and (where the bound `AB##` ships options per 01-VISION §11) ≥1 `su:` entry. Missing bindings block merge.

---

## 10. Surface Tier Posture

> **One language, progressively enhanced.** All 30 surfaces (`S01`–`S30`) speak the same visual language defined here — but tier capabilities scale.

| Tier | Surfaces | Posture |
|---|---|---|
| **Tier-1 (full)** | S05 (mobile creator), S06 (tablet creator), S07 (desktop creator), S08 (Trust Center), S15 (admin) | All `VL##` active. All `LZ01–LZ08` zones. All `MO##` patterns. Glassmorphism, particles, predictive prefetch all on. |
| **Tier-2 (calm)** | S01 (web marketing), S22 (transparency portal), S25 (status page) | `VL01–VL04, VL09, VL10`. Reduced motion default. Glass present but lighter. No particles. |
| **Tier-3 (utility)** | S30 (regulator-direct evidence API console), CLI surfaces | Tokens only. Type, color, spacing. No motion. No glass. Identity preserved through type and color, not depth. |
| **Tier-4 (embedded)** | Publisher-side widgets (S13–S17) | Single component (`UC###`) with all `calm_variant` defaults on. Host page is the stage. |

**Invariant.** No surface ships in Tier-1 posture without passing all `PB##` budgets on Tier-2 device class. Performance is identity (VL09).

---

## 11. Accessibility Twin Mandate

> **Every motion has a calm twin. Every glass has a high-contrast twin. Every sound has a silent twin. No exceptions, ever.**

| Trigger | Twin variant | Source of truth |
|---|---|---|
| User OS `prefers-reduced-motion: reduce` | `MO##.calm_variant.reduced_motion` (mandatory field) | §3.1 schema |
| User OS `prefers-contrast: more` | `DT###` `themes.high_contrast_light` / `_dark` | §2.1 schema |
| User OS `prefers-reduced-transparency` | Glass tokens (`DT-blur-*`) collapse to solid `DT-color-instrument-solid` | runtime rule |
| User OS device "low-power mode" | All surfaces drop to Tier-2 posture | §10 |
| User-set `Quiet` autonomy mode | All `FB##` audio + most visual feedback suppressed except FB09 (errors) and FB10 (registered silence) | §6 |
| Locale = RTL | All `IX##` directional gestures mirror; all `MO##` directional motion mirrors (handled by SS19) | SS19 |
| Locale = vertical script (e.g. ja-vert) | LZ## stack rotates 90°; `UC###` re-flow per SS19 spec | SS19 |
| Captions / dub variant | Sound tokens replaced with caption-driven visual cues; AB-aware (binds to QC08) | SS19 + QC08 |

This entire table is a **CI-enforceable contract**: every `MO##` schema requires the twin field; every `DT-color/glow/elevation` requires four theme values; every `FB##` with audio declares its silent variant; every wireframe with directional gesture declares its RTL mirror.

---

## 12. POD09 Charter & Cadence

| Field | Value |
|---|---|
| **Name** | POD09 — Design-System |
| **Owns (`SS##`)** | co-owner of SS18 Brand Steward, co-owner of SS19 Localization & Cultural QA (with POD08 Foundation-Research) |
| **Owns (`namespace`)** | `VL##` · `DT###` · `MO##` · `IX##` · `LZ##` · `FB##` · `PB##` · `UC###` · `WF##` |
| **Headcount** | 3 → 8 (start → year-end) — design lead, 2 product designers, 1 motion specialist, 1 design-system engineer (FE), 1 a11y specialist (yr-end), 1 sound designer (yr-end), 1 design ops (yr-end) |
| **Reports to** | CPO (dotted to CTrO for accessibility/provenance, CTO for performance budgets) |
| **Co-pods (consulted only)** | POD06 Surface-Apps (implements UC### in product surfaces), POD08 Foundation-Research (locale/cultural research feeds SS19), POD04 Quality-Trust (provenance pills, evidence pack viewer) |
| **Cadence** | Same sprint cadence as 08-DELIVERY §6 (2-week, all pods aligned). PR train per UC### family. |
| **Source-of-truth path** | `design/` (siblings: `tokens/`, `motion/`, `interactions/`, `feedback/`, `budgets/`, `components/`, `wireframes/`, `themes/`) |
| **Bus factor** | ≥2 named owners per family (UC100s, UC200s, UC300s, UC400s, UC500s) per [08-DELIVERY §2](08-DELIVERY.md#2-pod-registry-pod). |
| **Cold-start risk** | R006 (see [Q2 backlog](backlog/Q2-PH01-first-vertical.md)) — pod hires through Q2; mitigated by lean v0 scope (10 VL + ~15 DT category stubs + 12 MO + 5 UC + 4 WF). |

---

## 13. Anti-Patterns (banned by lint or by review)

| # | Anti-pattern | Why banned | Detected by |
|---|---|---|---|
| 1 | Raw color/`px`/`ms` in component code | Breaks token system, theming, accessibility | `design-token-only-lint` |
| 2 | Motion without reduced-motion twin | WCAG violation, user harm | `motion-has-reduced-motion-twin-lint` |
| 3 | Wireframe without `Binds:` line | Design drift from product doctrine | `wireframe-binds-to-ab-su-lint` |
| 4 | Glass surface at LZ01-LZ03 | Depth grammar broken; "everything glows" disease | runtime depth lint (planned) |
| 5 | Decorative motion (no `binds_to: VL##`) | Violates VL03 Intelligent Motion | review |
| 6 | Auto-commit predictive UI | Violates VL08 + AB29 silent-consent ledger | runtime telemetry |
| 7 | Surface that ships without all four themes | Violates VL10 + theme-coverage-lint | `theme-coverage-lint` |
| 8 | "One-off" component not in `UC###` registry | Drift, untestable, unowned | code review + future component-registry-lint |
| 9 | Sound flourish without silent twin | Violates VL10 | review (planned `sound-twin-lint`) |
| 10 | Particle/glow effect on Tier-3 surface | Violates §10 surface posture | review |
| 11 | Quiet-mode surface emitting unsolicited feedback | Violates N15 autonomy honor + FB10 contract | runtime telemetry, blocks GA |
| 12 | "Demo-mode" maximalism (all motion always on, regardless of context) | Violates VL06 Calm Default | review |
| 13 | Agent presence (`AP##`) visible in Quiet mode | Violates N15 + FB10 + AP##.quiet contract | `agent-presence-honors-autonomy-lint` |
| 14 | Identity moment (`IM##`) without skip affordance (IX11) | User's time disrespected; violates IM## mandate | `cinematic-bound-to-state-change-lint` |
| 15 | Skeumorphic glass (overdone refraction simulating real glass) | Violates VL09 (perf budget) and feels dated | review |
| 16 | Predictive ghost that auto-commits on hover/idle | Violates VL08 + AB29; ghost is preview, never commit | runtime telemetry |
| 17 | Generative seed (`GA##`) producing inaccessible color combos | Violates VL10; seed must pass WCAG twin contract | `generative-seed-a11y-lint` |
| 18 | Sound flourish that overlaps semantic confirmation tones (e.g. error tone over success chime) | Confuses semantic cues, fails affordance principle | `sound-tone-mutex-lint` (planned) |
| 19 | Cross-device handoff visible to other users on screen-shared session | Privacy violation; handoff is identity-bound | runtime guard |
| 20 | Spatial UI that places critical content outside ergonomic comfort zone (SP02) | Eye strain, accessibility regression | review |
| 21 | Identity moment (`IM##`) firing more than once per defined frequency | Violates IM## mandate; product becomes annoying | runtime telemetry |
| 22 | `LX##` violation — multiple semantic glows on a single element (rainbow) | Violates LX06; semantic clarity broken | review |
| 23 | Cinematic transition (`CN##`) without `triggered_by` | Floating brand cinematic with no context | `cinematic-bound-to-state-change-lint` |
| 24 | Workspace personalization (`GA##`) that cannot be reset by user | Violates user agency; IX17 must always work | review |

---

## 14. Governance & Lint Jobs

### 14.1 Source-of-truth paths (POD09 owns)

```
design/
├── tokens/           # DT###.yaml — one file per token
├── motion/           # MO##.yaml — one file per motion pattern
├── interactions/     # IX##.yaml
├── feedback/         # FB##.yaml
├── budgets/          # PB##.yaml + device-tiers.yaml
├── components/       # UC###.yaml — one per component, plus storybook fixtures
├── wireframes/       # WF##-slug.md — bound flow stubs, then high-fi
└── themes/           # composed theme bundles (light, dark, HC variants)
```

### 14.2 ADR triggers (POD09)

An ADR is mandatory when:

- adding/removing a `VL##` (changes the design constitution),
- changing any `PB##` threshold (changes the perf identity),
- removing a `MO##` from production (changes user expectation),
- changing a `DT-color-stage-*` or core type ramp (brand-level decision),
- adding a new theme (e.g. `dark-warm`),
- introducing a new `LZ##` (changes depth grammar — extreme),
- any change that requires SS18 brand-steward sign-off.

### 14.3 CI Lint Jobs introduced by this document (6 new)

| Lint | Enforces | Blocks merge on |
|---|---|---|
| **`design-token-only-lint`** | No raw color (`#xxxxxx`, `rgb(`, `hsl(`), no raw `px`/`rem`/`em` for spacing or radius, no raw `ms`/`s` for duration, no raw `cubic-bezier(...)` outside `design/tokens/` and `design/motion/` schema files. | Any raw value in `app/`, `components/`, `surfaces/` outside the registry. |
| **`motion-has-reduced-motion-twin-lint`** | Every `design/motion/MO##.yaml` declares `calm_variant.reduced_motion` (non-empty). Every `UC###` that references an `MO##` must support the reduced-motion twin path. | Missing `calm_variant.reduced_motion` field; any `UC###.yaml` whose `mo:` list contains an `MO##` without a twin. |
| **`wireframe-binds-to-ab-su-lint`** | Every `design/wireframes/WF##-*.md` declares `binds.ab` (≥1), `binds.s` (≥1), and where the referenced `AB##` ships options per [01-VISION §11](01-VISION.md), `binds.su` (≥1). | Missing or empty bindings; binding references unknown `AB##`/`SU##`/`S##`. |
| **`agent-presence-honors-autonomy-lint`** | Every `design/agent-presence/AP##.yaml` declares variants for all four autonomy modes (`director`, `operator`, `autopilot`, `quiet`). The `quiet` variant MUST have `visible: false` (no exceptions). | Missing variant; `quiet.visible: true`; AP## referenced by a `UC###` without a quiet-twin path. |
| **`cinematic-bound-to-state-change-lint`** | Every `design/cinematics/CN##.yaml` and every `design/identity-moments/IM##.yaml` declares a non-empty `triggered_by` (named state transition or user event), AND fits within the relevant performance budget (`PB12` for `IM##`; `PB04` per beat for `CN##`). | Missing `triggered_by`; computed total duration > budget; IM## firing condition not bound to a real event in 01-VISION/04-SUBSYSTEMS. |
| **`generative-seed-a11y-lint`** | Every `design/generative/GA##.yaml` ships a deterministic test (`tests/generative/GA##-a11y.spec.ts`) iterating the seed space and asserting all derived color/glow combinations pass WCAG 2.2 AA contrast against bound type tokens, for every theme (light/dark/HC-light/HC-dark). | Test missing; any seed in the registered space producing failing contrast; seed space exceeds 1024 without sampling justification. |

These join the lint registry in [README CI Enforcement](../README.md). Lint count after this document: **37**.

### 14.4 Coverage matrix obligations

| For every… | …there must exist… |
|---|---|
| `AB##` in [01-VISION §11](01-VISION.md) with `surfaces: ≥1` | ≥1 `IX##` (4.1) |
| `AB##` that ships options per 01-VISION §11 | ≥1 `WF##` whose `binds.ab` includes it AND that `WF##` declares `binds.su` |
| `S##` in [01-VISION §6](01-VISION.md) | a tier classification in §10 (Tier-1/2/3/4) |
| `MO##` | a `calm_variant.reduced_motion` (mandatory field) |
| `DT###` of category color/glow/elevation | 4 theme values |
| `UC###` | declared `binds_to` for `vl/ab/ix/mo/fb/lz/surfaces`; tests for visual + a11y + perf |
| `PB##` | a bound `SLO##` from 07-QUALITY_SECURITY_OPS |
| `VL##` | at least one `MO##` OR `IX##` OR `FB##` OR `UC###` declaring `binds_to: VL##` (proves the tenet is real, not aspirational) |

### 14.5 Cross-doc bindings established here

- POD09 added to [08-DELIVERY §2 pod registry](08-DELIVERY.md#2-pod-registry-pod) — count 8 → 9.
- POD09 co-owns SS18 (motion language) and SS19 (RTL/dub/cultural twin variants) — see [04-SUBSYSTEMS SS18, SS19](04-SUBSYSTEMS.md).
- E019 "Design System v0" added to [Q2 PH01 backlog](backlog/Q2-PH01-first-vertical.md) as gating prerequisite for E017 surface S05 work.
- R006 "POD09 cold-start risk" added to [Q2 PH01 risks](backlog/Q2-PH01-first-vertical.md).
- 6 new lint jobs (§14.3) added to [README CI Enforcement](../README.md) — lint count 31 → 37.

---

## 15. Voice & Sound Design (`SD##`)

> **Sound is identity.** A sonic logo system, not random pleasantness. Every `SD##` is a *named gesture* composed from `DT-sound-*` tokens, with a mandatory silent twin and a locale variant strategy.

### 15.1 Schema

```yaml
id: SD01
name: "agent.arrive.tone"
binds_to: [VL05, FB02, AP01]
sound_token: DT-sound-agent-arrive
duration_ms: 320
silent_twin: required           # visual/haptic-only fallback
locale_variants: [global, ja-JP-warm, ar-strong]   # SS19 collaboration
mood: "anticipation, openness, warmth"
key: "F major"                  # or "ambient drone, no key"
mix_db: -18 LUFS                # never overpowering speech / system audio
mutex_group: agent_lifecycle    # SD01 cannot overlap SD02; LX06-equivalent for sound
owner: POD09
```

### 15.2 v0 Catalog (16 patterns)

| `SD##` | Name | Duration | Mood / Use |
|---|---|---|---|
| **SD01** | `agent.arrive.tone` | 320ms | Soft warm rise; AP## arrives in scene |
| **SD02** | `agent.depart.tone` | 240ms | Gentle inhale-exhale; agent dissolves |
| **SD03** | `strawman.materialize.shimmer` | 180ms | High airy tinkle; AI option appears |
| **SD04** | `critique.unfurl.whisper` | 240ms | Low textured swoosh; SU05 critique opens |
| **SD05** | `accept.commit.chime` | 200ms | Confident single tone; AB13 / save |
| **SD06** | `publish.crown.cinematic` | 1.6s | Multi-layered identity beat; bound to IM03 |
| **SD07** | `error.land.tone` | 200ms | Soft falling tone; FB09 land |
| **SD08** | `consent.bloom.tone` | 180ms | Affirmative two-beat; FB13 |
| **SD09** | `ambient.stage.pad` | continuous | -28 LUFS bed; LZ01 stage; per-user keyed by GA04 |
| **SD10** | `progress.living.flow` | continuous | Generative tonal flow during MO07 |
| **SD11** | `mode.shift.tone` | 160ms | Autonomy mode change; FB08 |
| **SD12** | `milestone.bloom.cinematic` | 1.2s | User milestone; bound to IM05/IM06 |
| **SD13** | `kill.flash.tone` | 80ms | Single beat; system kill (LZ08, MO21) |
| **SD14** | `continuity.glimmer.tone` | 120ms | Faint; cross-device handoff available (FB15) |
| **SD15** | `voice.summon.acknowledge` | 100ms | Wake-word recognized (IX09/IX15) |
| **SD16** | `silence.honor` | n/a | Registered absence in Quiet mode; logged in telemetry |

### 15.3 Mandates

- **Sound-off-by-default** in inappropriate contexts: open-plan office (mic ambient analysis), calendar in-meeting state, headphones disconnected, OS silent-mode, accessibility "reduce non-essential audio" preference.
- **Mutex groups** prevent semantic confusion (e.g. `agent_lifecycle` cannot overlap `commit_state`; planned lint `sound-tone-mutex-lint`).
- **Locale variants** ship through SS19 cultural twin pipeline; default `global` variant tunes for cross-cultural neutrality.
- **No sound-only feedback** ever. Every `SD##` has a visual+haptic twin (VL10).

---

## 16. Haptic Choreography (`HC##`)

> **Touch is presence.** Mobile-first (S05, S06), haptic-capable trackpads where present. Every `HC##` is a *named multi-pulse sequence* with a silent twin.

### 16.1 Schema

```yaml
id: HC01
name: "tap.acknowledge"
binds_to: [VL07, FB01]
ios_pattern: UIImpactFeedbackGenerator(style: .light)
android_pattern: VibrationEffect.createOneShot(40, DEFAULT_AMPLITUDE)
trackpad_pattern: NSHapticFeedbackPattern.alignment
duration_ms: 40
silent_twin: required           # visual fallback if no haptics
intensity: light                # light | medium | strong | choreographed
context_throttle: "≤1 per 80ms; suppress in Quiet mode; suppress during typing"
locale_muted: [ja-JP, ko-KR]    # SS19; some locales prefer minimal haptic
owner: POD09
```

### 16.2 v0 Catalog (10 patterns)

| `HC##` | Name | Pattern | Use |
|---|---|---|---|
| **HC01** | `tap.acknowledge` | Light tick (40ms) | Any primary tap |
| **HC02** | `reshape.morph` | Medium continuous through gesture | MO05 reshape |
| **HC03** | `accept.commit` | light–light–medium (180ms total) | Save / publish / accept |
| **HC04** | `consent.bloom` | Double-tap with 60ms gap | FB13 irreversible-action confirmation |
| **HC05** | `error.land` | Medium two-beat with 100ms gap | FB09 |
| **HC06** | `mode.shift` | Light ramp 200ms | Autonomy mode change |
| **HC07** | `progress.heartbeat` | Faint pulse every 2s | Long-running generation |
| **HC08** | `publish.crown` | Ramp to strong final (cinematic, 800ms) | IM03 |
| **HC09** | `kill.flash` | Single strong | LZ08 kill-switch |
| **HC10** | `milestone.bloom` | Choreographed light–light–light–medium–strong | IM05/IM06 |

### 16.3 Mandates

- **Silent twin required** for haptic-less devices (most desktops, low-tier Android, accessibility settings).
- **Throttling**: `context_throttle` mandatory; haptic spam fatigues users and drains battery (PB10-equivalent).
- **Cultural muting via SS19**: certain locales receive reduced haptic intensity by default.
- **Quiet mode suppresses all `HC##` except HC09 kill.flash** (system-critical override).

---

## 17. Agent Presence System (`AP##`)

> **How AI shows up in the interface.** A visual ontology of presence — not avatars, not chatbots, but a calibrated calculus of visibility per autonomy mode. Every `AP##` declares variants for all four autonomy modes; the **Quiet** variant is *always* `visible: false`.

### 17.1 Schema

```yaml
id: AP01
name: "creator.companion"
agent_role: "primary creative co-pilot for active work"
manifestation:
  director:    # User in control; agent hidden, responsive on demand
    visible: false
    summoned_by: [IX09, IX15]
    indicator: "subtle DT-glow-predictive on cursor when ready"
  operator:    # Equal partnership
    visible: true
    form: "translucent presence orb in LZ06, 24px radius, ambient breathe"
    motion: MO16 arrive on session start; MO17 depart on session end
    sound: SD01 / SD02
  autopilot:   # Agent leading
    visible: true
    form: "named agent card in LZ04 instruments rail"
    motion: MO16 + persistent FB11 heartbeat
    sound: SD01 + SD09 ambient
  quiet:       # User wants silence
    visible: false       # MANDATORY
    summoned_by: [IX15]  # only with explicit double-confirm
    indicator: none      # FB10 registered silence
binds_to: [VL05, VL06, N15, AB30]
quiet_invariant: "When Quiet mode is active, AP##.quiet.visible MUST be false. Telemetry violation if AP## renders in Quiet."
owner: POD09
```

### 17.2 v0 Catalog (12 patterns)

| `AP##` | Name | Role |
|---|---|---|
| **AP01** | `creator.companion` | Primary creative co-pilot |
| **AP02** | `critic.voice` | Distinct visual persona for SU07 critic |
| **AP03** | `ranker.hand` | Subtle personification for SU03 candidate ranker; never named |
| **AP04** | `publisher.envoy` | Handles publish workflow (PH02+) |
| **AP05** | `trust.steward` | Surfaces provenance + rights (UC202) |
| **AP06** | `brand.steward` | Warns about brand drift; SS18-tied |
| **AP07** | `wellness.sentinel` | Flags overuse, prompts breaks (binds N15) |
| **AP08** | `voice.companion` | Voice-mode visual presence (S07) |
| **AP09** | `cohort.observer` | Shows other users' agents subtly in collaborative sessions |
| **AP10** | `marketplace.curator` | Discovery surface agent (PH04+) |
| **AP11** | `regulator.notary` | S30 formal evidence-export agent |
| **AP12** | `ambient.background` | Generic ambient AI (ranker, classifier) with no persona at all |

### 17.3 Mandates

- **No anthropomorphic avatars in v0** (PH01–PH03). Presence is *light, motion, glow* — not faces.
- **Quiet is sacred.** Every AP## MUST have a `quiet.visible: false` variant. Lint `agent-presence-honors-autonomy-lint` enforces.
- **Named agents (AP01, AP02, AP04, AP05, AP06, AP07, AP08, AP10, AP11)** earn names through user opt-in. Default is unnamed function.
- **`cohort.observer` (AP09)** subtly indicates other users' agent activity in shared workspaces — never reveals their *content*, only *presence*.

---

## 18. Cinematic Transitions (`CN##`)

> **Choreographed multi-element motion between major states.** A `CN##` composes multiple `MO##` with timing beats; binds to a state change; passes its budget; ships a `calm_variant`.

### 18.1 Schema

```yaml
id: CN01
name: "session.open"
triggered_by: "user signs in or returns to active session after >30min idle"
duration_ms: 1200
beats:
  - t=0:      LZ01 stage gradient resolves (MO10 starts)
  - t=200ms:  LZ04 instruments materialize (MO01-style stagger)
  - t=600ms:  AP01 creator.companion arrives (MO16) per autonomy mode
  - t=1000ms: ready-to-work state, focus lands on last-edited element
budget: PB01 (≤1.5s TTI), PB04 per beat
calm_variant:
  reduced_motion: "Cross-fade entire scene 320ms, no stagger, no agent arrival animation"
  low_power: "instant"
  quiet_mode: "identical visual but suppress AP01 arrival; suppress SD01"
binds_to: [VL01, VL02, VL09]
owner: POD09
```

### 18.2 v0 Catalog (20 transitions)

| `CN##` | Name | Composes | Phase |
|---|---|---|---|
| **CN01** | `session.open` | MO10 + MO01 + MO16 + SD01 | PH01 |
| **CN02** | `session.close` | MO17 + MO23 + SD02 | PH01 |
| **CN03** | `strawman.review.enter` | MO01 + MO08 + SD03 | PH01 |
| **CN04** | `strawman.review.exit` | MO04/06 + MO17-partial | PH01 |
| **CN05** | `surface.transition` | MO02 + MO15 (S05 → S06) | PH01 |
| **CN06** | `mode.shift` | MO09 + SD11 + HC06 | PH01 |
| **CN07** | `publish.commit` | MO12 + IM03 (composed) | PH02 |
| **CN08** | `voice.summon` | MO16 + SD15 + AP08 surface | PH02 |
| **CN09** | `voice.dismiss` | MO17 + AP08 depart | PH02 |
| **CN10** | `trust.center.enter` | MO02 + MO20 + SD04 (entering S08) | PH02 |
| **CN11** | `trust.center.exit` | MO04/06 reverse | PH02 |
| **CN12** | `evidence.expand` | MO20 + UC202 reveal | PH02 |
| **CN13** | `marketplace.discovery` | MO01 + MO15 + AP10 | PH04 |
| **CN14** | `onboarding.welcome` | composes IM01 | PH02 |
| **CN15** | `first.strawman` | composes IM02 | PH02 |
| **CN16** | `milestone.celebration` | MO22 + IM05/IM06 | PH02 |
| **CN17** | `quiet.enter` | MO17 + MO23 (all agent UI recedes) | PH01 |
| **CN18** | `quiet.exit` | reverse of CN17 (only on explicit user action) | PH01 |
| **CN19** | `spatial.transition` | 2D → XR mode (SP01–SP08 staged in) | PH04 |
| **CN20** | `kill.flash.system` | MO21 + SD13 + HC09 | PH02 |

### 18.3 Mandates

- **Every `CN##` declares `triggered_by`** (no floating brand cinematic). Lint `cinematic-bound-to-state-change-lint` enforces.
- **Every `CN##` declares `quiet_mode` variant** in `calm_variant`. Quiet must NEVER fire SD/HC/IM beats.
- **Per-beat frame budget (PB04)** applies to each beat; cumulative duration must respect surface TTI budget.

---

## 19. Identity Moments (`IM##`)

> **The high-stakes branded beats.** Sparingly used. The moments the product wants to be remembered for. Every `IM##` passes `PB12` (≤4s active), ships skip-affordance `IX11`, has a captioned variant, and NEVER fires in Quiet mode.

### 19.1 Schema

```yaml
id: IM01
name: "first.signin"
triggered_by: "user completes first sign-in"
once_per: user.lifetime
cinematic: CN14 onboarding.welcome
duration_ms: 3200
skip_affordance: required (IX11)
budget: PB12
binds_to: [VL01, VL05, VL09, AP01]
voiceover_optional: true
captioned: required (SS19, VL10)
personalized_by: [GA01, GA08]
quiet_mode: "DOES NOT FIRE; queue for next non-quiet session"
owner: POD09 + POD08 (brand)
```

### 19.2 v0 Catalog (12 moments)

| `IM##` | Name | Trigger | Duration | Frequency |
|---|---|---|---|---|
| **IM01** | `first.signin` | First sign-in | 3.2s | once / lifetime |
| **IM02** | `first.strawman` | First AI-generated strawman arrives | 2.4s | once / lifetime |
| **IM03** | `first.publish` | First published work | 3.6s | once / lifetime |
| **IM04** | `first.critique` | First SU05 critique | 2.8s | once / lifetime |
| **IM05** | `milestone.10` | 10th published work | 1.6s | once |
| **IM06** | `milestone.100` | 100th published work | 2.4s | once; generative bloom (GA08) |
| **IM07** | `first.collaboration` | Invited to shared workspace | 2.4s | once / lifetime |
| **IM08** | `first.evidence-export` | First S08 evidence export | 2.0s | once / lifetime |
| **IM09** | `yearly.review` | Annual recap | 4.0s (PB12 hard cap) | once / year; opt-in |
| **IM10** | `platform.update` | Major version arrival | 2.0s | once / version; dismissable |
| **IM11** | `trust.cert.renewed` | Annual transparency report ready | 1.6s | once / year |
| **IM12** | `farewell` | Graceful sign-off when user offboards | 3.2s | once / lifetime |

### 19.3 Mandates

- **`PB12` hard cap**: ≤4s active foreground, ≤8s cumulative ambient passive per session.
- **Skip is mandatory** (IX11). User's time > brand expression.
- **Quiet mode**: IM## NEVER fires; queues for next non-quiet session OR is silently logged + skipped per IM##-specific policy.
- **Captioned variant required** (SS19 + VL10). No audio-only narrative beat.
- **Personalization via GA##** where the IM## is repeated (e.g. `IM03.publish` uses `GA08 publish.crown.signature`).
- **Frequency invariant**: lint `cinematic-bound-to-state-change-lint` enforces `once_per` is bound to a real, observable event from 01-VISION/04-SUBSYSTEMS.

---

## 20. Generative Aesthetics (`GA##`)

> **Every user's workspace is uniquely seeded.** Stage gradient palette, ambient particle behavior, cursor-companion trail, sonic ambient pad key — all are deterministically derived from identity. The product *recognizes* its users visually. Never user-customizable for brand-coherence reasons; user can opt into universal-default mode.

### 20.1 Schema

```yaml
id: GA01
name: "stage.gradient.seeded"
seed_input: ["user.id", "account.created_at"]
seed_function: "hkdf-sha256(user.id || account.created_at, salt='ys-stage-v1')"
seeded_outputs:
  - DT-color-stage-deep.gradient.start   # in user's seeded palette
  - DT-color-stage-deep.gradient.end
  - DT-color-stage-ambient.haze
seed_space_size: 1024                    # finite, enumerable
constraints:
  - all generated colors must pass WCAG 2.2 AA against bound type tokens
  - all generated palettes must respect VL10 high-contrast twin
  - palette anchored to brand chromatic range (POD09 + SS18)
  - collision rate ≤0.5% in user base of 1M
  - deterministic test enumerates entire seed space and asserts a11y
universal_default: "opt-out path; user receives canonical palette"
re_seed: IX17 (user can request re-roll)
binds_to: [VL01, VL09, VL10, SS18]
owner: POD09
```

### 20.2 v0 Catalog (8 personalizations)

| `GA##` | Name | Personalizes |
|---|---|---|
| **GA01** | `stage.gradient.seeded` | LZ01 stage palette (within brand range) |
| **GA02** | `ambient.particle.behavior` | LZ02 particle drift speed/density |
| **GA03** | `cursor.companion.trail.shape` | MO13 cursor trail micro-variant |
| **GA04** | `sonic.ambient.pad.key` | SD09 key/mode of ambient pad |
| **GA05** | `instrument.glow.tint` | LZ04 glass instrument accent tint (within DT-glow-* range) |
| **GA06** | `motion.curve.signature` | Micro-variations on `DT-motion-easing-organic` |
| **GA07** | `idle.breathe.rhythm` | MO10 stage breathe rhythm signature |
| **GA08** | `publish.crown.signature` | IM03 publish-cinematic personalization |

### 20.3 Mandates

- **`generative-seed-a11y-lint` blocks merge** on any seed producing failing contrast.
- **Opt-out always works**: `IX17` re-seed AND universal-default toggle MUST be reachable in ≤2 taps.
- **Brand-anchored**: seed space cannot escape brand chromatic range (POD09 + SS18 owned).
- **Deterministic + reproducible**: same identity → same seed forever (until user re-rolls).
- **Cross-device consistency**: seed travels with user identity; XD03 state.mirror includes GA## state.

---

## 21. Spatial / XR Posture (`SP01`–`SP08`)

> **How LZ## maps to volumetric space.** For visionOS / Meta XR / future spatial OS. Tier-1 spatial surface in PH04+. **8 fixed rules.**

| `SP##` | Rule |
|---|---|
| **SP01** | LZ01 Stage → ambient room atmosphere (volumetric haze, generative skybox keyed by GA01); never a flat wall |
| **SP02** | LZ02–LZ03 (Field/Content) → primary work plane at ergonomic comfort distance: ~0.5m fine work, ~1.5m review; never closer than 0.4m (eye strain) |
| **SP03** | LZ04 Instruments → tangible floating panels with parallax depth, summoned by IX20 palm-out; dismissed by gaze-away >2s |
| **SP04** | LZ05 Annotations → world-anchored callouts that persist when user looks away and reappear on gaze-return |
| **SP05** | LZ06 Cursor → gaze + pinch (Apple) or controller pointer (Meta); MO15 light-lean responds to gaze |
| **SP06** | LZ07 Notifications → peripheral comfort zone (~25° off-axis), never center-of-attention without explicit consent |
| **SP07** | LZ08 System Modal → occludes everything; full-comfort presentation; spatial-audio cue (3D-positioned SD13) + HC09 mandatory |
| **SP08** | All AP## agents → subtle volumetric form (ambient orb with depth-shading, light-leans-toward-user); NO anthropomorphic avatars in v0; honors AP##.quiet (= absent in 3D space) |

**Spatial mandates:**

- Every Tier-1 spatial surface (PH04+) MUST pass **PB11** (90fps min XR; 72fps fallback only on degraded battery).
- All four autonomy modes including Quiet MUST be honored; Quiet in spatial = no agent volumetric form anywhere in scene.
- Spatial escape hatch (XD06) MUST be reachable within 1 gesture in case of eye strain / battery / panic.
- Critical content (LZ02–LZ03) MUST sit within ergonomic comfort zone per SP02; lint `spatial-comfort-zone-lint` (planned PH04).

---

## 22. Cross-Device Continuity (`XD##`)

> **Work breathes between devices.** Phone → tablet → desktop → spatial — same session, same state, same agent presence. The visual language for handoff.

### 22.1 Schema

```yaml
id: XD01
name: "proximity.glimmer"
trigger: "sending device within 1m of receiving device, both authenticated to same identity"
visual: FB15 continuity.glimmer + MO18 surface.handoff (ghost on receiver)
sound: SD14 (faint, opt-in)
haptic: HC01 (on tap to confirm)
budget: PB14 (≤500ms appearance)
privacy:
  - never visible during screen-share (binds AB29 silent-consent ledger)
  - never visible to other users in same physical space (identity-bound)
binds_to: [VL01, VL08, AB18]
owner: POD09 + POD06
```

### 22.2 v0 Catalog (8 patterns)

| `XD##` | Pattern | Surfaces |
|---|---|---|
| **XD01** | `proximity.glimmer` — receiving device shows faint distant glow when sending device is near | S05↔S06↔S07 |
| **XD02** | `handoff.tap` — IX14 confirms transfer; MO18 plays on both devices | All |
| **XD03** | `state.mirror` — content state synchronizes with visible "settling" motion on receiver; includes GA## personalization | All |
| **XD04** | `agent.travel` — AP## gracefully transitions across devices (not instantaneous teleport; MO16 arrival on receiver) | All |
| **XD05** | `cross.device.notification` — minor surface (S22 status, agent ping) shows on best-attention device per OS focus signals | All |
| **XD06** | `spatial.escape` — escape hatch from spatial → 2D (low battery, eye strain alert, panic) | SP##↔S07 |
| **XD07** | `presentation.handoff` — cast publish-cinematic / IM## to nearby display with explicit confirmation | S07↔smart display |
| **XD08** | `private.session.transfer` — explicit user gesture; never automatic for sensitive content; binds AB29 silent-consent ledger | All |

### 22.3 Mandates

- **Privacy-first**: XD01 + XD03 + XD08 never visible during screen-share or to other users in same physical space.
- **Identity-bound**: handoff requires both devices authenticated to same identity AND user-level handoff preference enabled.
- **PB14 budget**: ≤500ms from detection to glimmer.
- **AP## travel (XD04)** is not teleport — agent visibly arrives on receiver per AP##.operator/autopilot manifestation.

---

## 23. Light & Optics (`LX01`–`LX10`)

> **The interface has a light source, and obeys it.** 10 fixed rules governing how light propagates between depth zones. Light is a *brand attribute* (POD09 + SS18 owned); never user-customizable in v0.

| `LX##` | Rule |
|---|---|
| **LX01** | Primary light source is conceptually "above and slightly forward"; shadows fall down-back; all `DT-elevation-*` shadow direction tokens follow this single axis |
| **LX02** | LZ01 stage gradient is the secondary ambient bounce — instruments at LZ04 pick up faint stage tint (≤12% saturation transfer) |
| **LX03** | Glass at LZ04 refracts content beneath proportional to focus state: focused → stronger refraction (4–6px blur), idle → minimal (1px); never skeumorphic over-refraction (anti-pattern #15) |
| **LX04** | Bloom (`DT-glow-*`) decays over distance — adjacent zones receive 40% intensity, second-adjacent 12%, third-adjacent 0% |
| **LX05** | Predictive ghost glow is *exclusively* `DT-glow-predictive`; no other element may use this token (FB12 reserved) |
| **LX06** | Semantic glows (success / warn / error / active) are mutually exclusive on a single element — no rainbow; runtime-checked |
| **LX07** | Light leans toward focus (MO15) — single global focus shifts ambient warmth (≤5% hue rotation) toward focused element |
| **LX08** | Quiet mode dims globally: stage drops 12% luminance; all `DT-glow-*` attenuate 40%; bloom decay reduced one tier |
| **LX09** | Light sources are NEVER user-customizable in v0 — light is a brand attribute (POD09 + SS18); user can adjust *theme* (light/dark/HC) but not *direction* or *color* |
| **LX10** | High-contrast twin: light becomes outline, not bloom — every LX rule has an HC alternative encoded in token theme set |

**Optics mandates:**

- Every `DT-glow-*`, `DT-elevation-*`, and `DT-color-stage-*` token registration MUST cite which `LX##` it implements (or be flagged as decorative; decorative glows banned by VL03).
- Bloom-decay invariant (LX04) is runtime-checkable; surfaces that compose multiple LZ04 instruments must compute composite bloom and respect decay.
- LX08 (Quiet dimming) is the only mode that uniformly scales all light tokens; lint `quiet-mode-light-attenuation-lint` (planned PH02).

---

## 24. The Layering Stack (one diagram)

```
  ┌────────────────────────────────────────────────┐
  │  IM##  Identity Moments  (sparing branded cinematic beats)  │   ← once-per-trigger
  ├─────────────────────────────────────────────────┤
  │  CN##  Cinematic Transitions  (state → state choreography)  │   ← triggered_by
  ├─────────────────────────────────────────────────┤
  │  AP##  Agent Presence  (per-autonomy-mode visibility)        │   ← quiet = absent
  ├─────────────────────────────────────────────────┤
  │  WF##/UC###  Wireframes & Components  (composition layer)    │   ← binds AB/SU/S
  ├─────────────────────────────────────────────────┤
  │  IX## / FB##  Interaction & Feedback  (gesture → response)   │   ← silent twin required
  ├─────────────────────────────────────────────────┤
  │  MO## / SD## / HC##  Motion & Sound & Haptic  (atomic gestures)  │   ← reduced-motion twin
  ├─────────────────────────────────────────────────┤
  │  LZ## / SP## / LX##  Depth Grammar & Spatial & Light          │   ← one global axis
  ├─────────────────────────────────────────────────┤
  │  DT### / GA##  Tokens (canonical) + per-user seeded variants  │   ← 4 themes × N seeds
  ├─────────────────────────────────────────────────┤
  │  VL01–VL10  Tenets  (the 10 invariants every layer above respects) │   ← truth-tested in CI
  └─────────────────────────────────────────────────┘
```

Every layer must declare `binds_to:` against the layer below. CI lint walks this stack and rejects orphans.

---

> **The interface IS the moat.** Living, futuristic, predictive — but governed. Every flourish earns its frame budget. Every motion has a calm twin. Every cinematic has a skip. Every agent has a quiet variant. Every seed passes a11y. Every device hands off privately. One language, progressively enhanced.

---

## Audit Closure Addendum (added 2026-01-08)

> Additive section; no existing VL##, UC##, AP##, WF##, IX##, SP##, MO##, IM## ID is renamed or repurposed. Closes audit findings G3, G14, G19, G20, C1.

### A.1 VL05 reconciliation pointer

VL05 ("Provenance Visible") retains its tenet text in §1. Its **runtime implementation** is governed by [ADR-0001](adrs/ADR-0001-quiet-mode-vs-provenance-visible.md): the *Ambient Provenance* dot is always visible in every autonomy mode (including Quiet); the full provenance chain renders only in the *Audit Inspector* (`UC0xx AuditInspector`, registered below) which opens via long-press 600ms / Cmd+I / persistent toolbar affordance.

### A.2 Autonomy State Machine (§4 addendum, §4.2)

Four states bound to AB22 (01-VISION §11): **Director · Operator · Autopilot · Quiet**. The agent presence layer (`MO09`, `IX07`) reads the current state and renders accordingly:

```
                 user_command(set_mode)
       ┌──────────────────────────────────────────┐
       ↓                                          │
   ┌────────┐  request_assist   ┌─────────┐  done │
   │ Quiet  │ ────────────────→ │ Operator│ ─────┘
   └────────┘ ←──── re-quiet ── └─────────┘
       ▲                            │
       │                            │ user-promotes
       │                            ↓
   ┌──────────┐  checkpoint   ┌──────────┐
   │ Autopilot│ ←──────────── │ Director │
   └──────────┘  hand-off     └──────────┘
```

| Transition | Trigger | Side effect |
|---|---|---|
| any → Quiet | autonomy slider | suppress AP## per §A.3, emit `EV31 mode.changed` |
| Quiet → Operator | user invokes assist | resume AP## allowed in Operator subset |
| Operator → Director | user enables "lead me" | full AP## active, suggestion density max |
| Director → Autopilot | user delegates batch | agent runs to checkpoints; checkpoints render `AP12 CheckpointSummary` |
| any → Quiet | user toggle | immediate suppression; in-flight suggestions cancelled |

### A.3 AP## suppression list in Quiet mode (§17 addendum)

Quiet mode (per ADR-0001 §2) suppresses every agent-presence affordance **except** the static Ambient Provenance dot and the user-invokable Audit Inspector. The complete suppression list:

| Suppressed in Quiet | Why |
|---|---|
| AP01 SuggestionRibbon | proactive |
| AP02 NarrationPanel | proactive |
| AP03 NextBestActionChip | proactive |
| AP04 RankedOptionTray | proactive |
| AP05 CritiqueOverlay | proactive |
| AP06 PlanProposalCard | proactive |
| AP07 RationaleTooltip | proactive (hover-revealed) |
| AP08 LiveTypingPreview | proactive |
| AP09 PresenceCursor | presence |
| AP10 NarratedLoader | presence |
| AP11 AmbientCoach | proactive |
| AP12 CheckpointSummary | proactive (Autopilot only — N/A in Quiet) |
| AP13 InlineSuggestionPill | proactive |
| AP14 ToolbarLeadBadge | presence |

Allowed in Quiet: Ambient Provenance dot (per VL05), Audit Inspector trigger (toolbar icon, non-animated), explicit error toasts (`UC0xx ErrorToast`).

### A.4 SP01–SP08 Soundscape Catalog (§21 addendum)

§21 references "fixed seeds SP01..SP08" but never enumerates them. Catalog:

| SP## | Name | When |
|---|---|---|
| SP01 | Welcome chord | first sign-in moment |
| SP02 | Ambient studio bed | studio surfaces (S06/S07), looped, ducked under voice |
| SP03 | Approve tone | review decision = approved |
| SP04 | Reject tone | review decision = rejected |
| SP05 | Render-complete chime | long-running job done |
| SP06 | Error sting | recoverable failure surfaced |
| SP07 | Identity moment fanfare | first-publish (IM07) |
| SP08 | Quiet bed | Quiet mode toggle (single descending tone, then silence) |

All seeds source from `packages/design/audio/sp/*.wav`, mastered to -23 LUFS, < 800ms each, accessibility-muted by default in OS-reduced-motion mode.

### A.5 UC0xx AuditInspector — component registry entry (§8 addendum)

| Token | Purpose | Triggers |
|---|---|---|
| `UC0xx AuditInspector` | Drawer/overlay surfacing the full provenance chain (prompt, model, vendor, cost, agent decisions, C2PA manifest, signature, audit trail) for a selected artifact. Decrypts and renders EVP-PRIVATE per [ADR-0002](adrs/ADR-0002-evidence-pack-split.md) when caller is the artifact owner. | long-press 600ms on artifact, `Cmd+I`, toolbar "Inspect" icon |

### A.6 WF07 RightsWalkthrough wireframe stub (§9 addendum)

Closes audit G9 (consent UX missing). Adopts the Inspector pattern: user-initiated, never agent-pushed.

```
┌──────────────────────────────────────────────────┐
│  Rights & Consent — for: <asset_id>             │
│──────────────────────────────────────────────────│
│  Voice clone source ......... Jane (consent #c8)│
│  Brand assets ............... Acme kit v3       │
│  Reference inputs ........... 2 references      │
│  Music license .............. Suno PRO (MN10)   │
│  Distribution rights ........ YouTube, IG       │
│──────────────────────────────────────────────────│
│  ⓘ Tap any row to view consent record           │
│  [Revoke consent]    [Export rights ledger]     │
└──────────────────────────────────────────────────┘
```

Trigger: in studio toolbar (always available), and auto-prompted on first use of voice-clone / brand-asset / reference-input. Bound to SS14.


# RFC-#### — _Title here_

> **Status:** draft  
> **Owning pod:** POD##  
> **Author:** _name_  
> **Date opened:** YYYY-MM-DD  
> **Target Epic(s):** E###, E###  
> **Related:** ADR-#### (if any), prior RFC-#### (if supersedes)

---

## 1. Summary

One paragraph. What is being proposed and why now.

## 2. Motivation

- What `MT##` mission tenet does this serve?
- What `N##` north-star does it move?
- What `Q##` quality threshold does it satisfy or alter?
- What user / operator pain does it remove?

## 3. Proposal

The shape of the work. Include:

- Subsystems touched (`SS##`) and the intended ownership
- Contracts introduced or changed (`SS##.SK##` or `C##`)
- Events introduced or changed (`EV##`)
- Agent behaviors involved (`AB##`)
- Suggestion engine components involved (`SU##`)
- Surfaces affected (`S##`)
- Personas affected (`P##`)

## 4. Detailed Design

The bulk of the RFC. Diagrams welcome. Pseudocode welcome. Schemas required.

### 4.1 Data model

### 4.2 Contracts

### 4.3 Failure modes

Map each failure mode to one of `propose_strawman` / `offer_two_paths` / `hand_back_wheel` / `open_incident` per [01-VISION §11](../01-VISION.md).

### 4.4 Reversibility

- Feature flag name(s)
- Rollback steps
- Data migration reversal
- Cited `KS##` kill switch

## 5. Quality Gates

- Cited `Q##` thresholds and proof methodology
- New CI lint jobs introduced (if any)
- Telemetry plan: `M##` primitives → `N##` north-stars

## 6. Alternatives Considered

At least two. Each with a one-paragraph reason for rejection.

## 7. Risks

- Reference any `R###` opened or that will open
- Decision-date for each risk

## 8. Cost

- Engineering days estimate (per pod)
- Vendor cost delta (if any) → cite `CT##`
- Operational cost delta → cite `CT##`

## 9. Roll-out Plan

- Phase: PH##
- Killshot: DK###
- Stories: S###-### (link list)
- Demo plan: which sprint, what is shown

## 10. Open Questions

Bullet list. Each must be resolved before status moves from `in-review` to `accepted`.

## 11. Decision

_(Filled in at acceptance.)_

- **Decision:** accepted | rejected | superseded | withdrawn
- **Date:** YYYY-MM-DD
- **Approvers:** _names_
- **Rationale:** one paragraph

# ADRs — Architecture Decision Records

> **Purpose.** An ADR captures **a single decision** that crosses ≥2 pods, breaks an existing contract, moves a `Q##` threshold, activates a forward `X##/BET##/OF##`, or triggers a `KS##`.

> **Distinction from RFCs.** An RFC asks *should we build this?*; an ADR records *we have decided this*. RFC = proposal; ADR = decision. Both can exist for the same change; they serve different audiences.

## When an ADR is **required** (CI-enforced via `adr-required-lint`)

- Every TS##/SC## stack swap
- Every `Q##` threshold change
- Every forward `X##/BET##/OF##` activation
- Every vendor concentration override (per `VP##`)
- Every `KS##` kill-switch invocation or change
- Every change that breaks a contract `C##` or `SS##.SK##` versioning rule
- Every introduction of a new `SS##/AB##/SU##` (paired with the `id-introduction-requires-spec` lint)

## Lifecycle

```
draft → proposed → accepted | rejected | superseded | deprecated
```

- **draft** — author drafting
- **proposed** — review opens; SLA = **3 business days**
- **accepted** — frozen; file becomes append-only
- **superseded** — replaced; `superseded_by:` field set
- **deprecated** — no longer applicable but kept for history

## Numbering

`ADR-####` is **append-only, gap-allowed, never renamed**.

## File naming

`ADR-####-short-kebab-slug.md`

Example: `ADR-0001-choose-postgres-for-ss00-tenancy-store.md`

## Reviewers

- Chief Architect (mandatory)
- All affected pod leads (mandatory)
- Chief Trust Officer (mandatory if `SS06/SS14/SS15/SS21` touched, or if `Q##` safety/policy threshold moves)

## Template

See [`ADR-TEMPLATE.md`](ADR-TEMPLATE.md). Copy, rename, fill, open PR.

## Index

_(Append ADRs here in numerical order as they are accepted.)_

| ID | Title | Status | Affects | Supersedes |
|---|---|---|---|---|
| _none yet_ | | | | |

# RFCs — Request For Comments

> **Purpose.** An RFC is the document a pod writes **before starting an Epic** to align cross-pod consumers and the Chief Architect on *what* will be built and *why*.

> **Scope.** Required before any `E###` is moved to `ready` status (per [docs/08-DELIVERY.md §6](../08-DELIVERY.md)).

## Lifecycle

```
draft → in-review → accepted | rejected | superseded | withdrawn
```

- **draft** — author iterates, optionally shares early
- **in-review** — formal review opens; SLA = **5 business days** for accept/reject
- **accepted** — Epic may begin; ID frozen, file becomes append-only
- **rejected** — file remains, with `## Rejection Rationale` section appended
- **superseded** — replaced by a newer RFC; `superseded_by:` field links forward
- **withdrawn** — author retracted before review closed

## When to write an RFC

- Before any `E###` enters `ready`
- When introducing a new contract `SS##.SK##` that crosses ≥2 pods
- When adding a new `EV##` to the 02-ARCH backbone
- When changing a declared `Q##` threshold direction (looser = always RFC; tighter = optional)

## When **not** to write an RFC

- Pure refactors within one `SS##` owned by one pod → just merge with reviews
- Bug fixes that don't change a contract → just merge
- New `S###-###` inside an already-accepted Epic → SDR (inline in PR description) is enough

## Numbering

`RFC-####` is **append-only, gap-allowed, never renamed**. Pick the next free integer ≥ highest existing + 1. Do not back-fill gaps.

## File naming

`RFC-####-short-kebab-slug.md`

Example: `RFC-0001-evidence-pack-schema-v1.md`

## Reviewers

- Author's pod lead (mandatory)
- All other pod leads (mandatory)
- Chief Architect (mandatory)
- Chief Trust Officer (mandatory if `SS06/SS14/SS15/SS21` touched)

## Template

See [`RFC-TEMPLATE.md`](RFC-TEMPLATE.md). Copy, rename, fill, open PR.

## Index

_(Append RFCs here in numerical order as they are accepted.)_

| ID | Title | Status | Owning pod | Epics |
|---|---|---|---|---|
| _none yet_ | | | | |

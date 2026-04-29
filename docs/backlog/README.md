# Backlog

> **Purpose.** This folder holds the **fully decomposed backlog** for the next two quarters of work. Anything past two quarters is sketched in [docs/06-ROADMAP.md](../06-ROADMAP.md) and detailed only as the prior quarter's gate review approves the next phase.

> **Why only two quarters at full detail.** Per [docs/08-DELIVERY.md §10](../08-DELIVERY.md): "anything past PH01 exit is a guess until PH00 proves the spine." Q3 backlog is drafted *during* PH01 exit review, not before.

## Files

- [`Q1-PH00-spine.md`](Q1-PH00-spine.md) — DK001 + Epics E001–E008 (~24 stories). PH00 Spine quarter.
- [`Q2-PH01-first-vertical.md`](Q2-PH01-first-vertical.md) — DK002 + Epics E009–E018 (~28 stories). PH01 First Vertical quarter.

## Reading order

If you only have 5 minutes:

1. Read `Q1-PH00-spine.md` §1 (the killshot statement)
2. Read its E001 + E008 entries (start and end of the spine slice)
3. Read `Q2-PH01-first-vertical.md` §1 + E009

That tells you the first six months of the company in plain language.

## Schema

Every Epic and Story in this folder follows the schema declared in [docs/08-DELIVERY.md §3](../08-DELIVERY.md). CI lint `epic-traceability-lint` enforces:

- Every `E###` references ≥1 `DK###` and ≥1 `MT##`
- Every `S###-###` references exactly one `E###`
- No orphans, no circular references, no shared ownership

## Authoring rules

- **Append-only IDs.** Never renumber. Gaps are fine.
- **One owning pod per Epic.** Co-pods are *consulted*, not co-owners.
- **Demoable Stories only.** If a Story produces nothing the demo audience can see, it's a Task, not a Story.
- **DoR before sprint entry.** A Story without populated DoR fields cannot be pulled into a sprint.
- **DoD before "done."** Per [docs/08-DELIVERY.md §5.2](../08-DELIVERY.md). No exceptions, ever.

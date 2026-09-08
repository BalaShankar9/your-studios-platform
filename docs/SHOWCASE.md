# Your Studios · project guide

A planned creator platform with architecture specifications, shared contracts, initial tenant migrations and worker foundations.

**For:** Builders exploring a structured media production workflow.<br>
**Current stage:** Early foundation · web and edge apps are stubs<br>
**Reviewed:** 8 September 2026, from repository files and available GitHub workflow records. This is a source review, not a fresh application test or production certification.

## Start with the evidence

- [docs/00-READ_ME_FIRST.md](../docs/00-READ_ME_FIRST.md)
- [apps/web/index.ts](../apps/web/index.ts)
- [apps/workers](../apps/workers)
- [packages/contracts](../packages/contracts)
- [supabase/migrations](../supabase/migrations)

## A useful first demo

Demonstrate the implemented foundation checks first. The first product demo should complete one narrow brief-to-asset workflow with cost and provenance recorded.

## Next release checklist

These are proposed acceptance gates. An unchecked item does not imply its implementation is absent; it means fresh release evidence is still needed.

- [ ] Keep the README aligned with the actual foundation code: the repository is beyond documents-only but does not yet have a complete web product.
- [ ] Choose one asset type and one user journey, then implement a usable vertical slice before expanding the subsystem catalogue.
- [ ] Verify tenant isolation, failure recovery and cost accounting for that slice, and publish a sample output with rights/provenance information.

## What to measure

Accepted usable assets / started jobs for the chosen vertical, with cost per accepted asset and failure rate.

Publish the dataset or evaluation method, date range, sample size and limitations with each result. Code size, feature counts and agent counts do not measure product usefulness.

## What a finished showcase contains

One working vertical slice, source-linked output provenance and repeatable foundation checks.

Keep one dated release record containing the commit, setup steps, required services, checks run, known limitations and rollback instructions. Add screenshots from that version using fictional or consented data; identify demo fixtures clearly.

## Three ways to evaluate this project

| Visitor | Start here | Evidence to look for |
| --- | --- | --- |
| Potential client | The demo scenario above | A repeatable workflow and a measurable outcome |
| Engineering team | Linked source and tests | Design decisions, failure handling and reproducibility |
| Product user or collaborator | README setup and release notes | A supported journey, current limitations and feedback route |

[Repository overview](../README.md) · [Issues](https://github.com/BalaShankar9/your-studios-platform/issues) · [More projects](https://github.com/BalaShankar9)

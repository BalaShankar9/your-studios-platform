# Q3-PH04 — Creator Reputation pathway (MN26 forward)

**Owner:** POD07 · **Phase:** PH04 · **Closes:** OPP-003

## Goal
Forward pathway: `MN26 Reputation-Weighted Marketplace Tier`. Creators
with sustained quality scores (Q01–Q03 ≥ 0.95 over 6 months) earn
elevated marketplace placement + reduced platform fee.

## Spec (forward — not yet active)
- New pathway entry `MN26` in
  `packages/monetization-pathway-registry/index.ts` once activated.
- New SLO: `SLO-Q01-PCT-6mo-rolling`.
- New reviewer rubric clause for "sustained" definition.
- Stripe Connect transfer rate adjustment per tenant.

## Open questions
- How is reputation displayed publicly without leaking review
  comments?
- Reputation portability across tenants?
- Revocation on safety incident?

## KS dependencies
`KS06` (quality regression), `KS09` (consent), `KS13` (compliance).

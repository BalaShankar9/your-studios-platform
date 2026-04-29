# `delivery/governance/`

Governance artifacts for the spine.

## Files (planned)

- `quarterly-reviews/Q#-YYYY.md` — quarterly killshot + budget review minutes.
- `adr-bypass-log.md` — append-only log of any production change made without an
  ADR (target: zero entries through WK22; tracked by killshot DK001).
- `ownership.yaml` — generated index of every SS## \u2194 POD## \u2194 named owner pair
  (bus-factor invariant ≥2 named owners per SS##; lint `bus-factor-lint` planned).

## Rules

1. Changes that touch frozen spine artifacts require an ADR (per ADR-0000).
2. New VND## additions require an ADR + an entry in `delivery/vendors.yaml` +
   a typed adapter under the path declared there.
3. New MN## additions require an ADR + an entry in
   `packages/monetization-pathway-registry/index.ts` (ADR-0003).
4. New BC## or KS## additions require an ADR + an entry in this directory tree.

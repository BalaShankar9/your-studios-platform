# `@your-studios/contracts`

Frozen at **WK00.5** per [ADR-0000](../../docs/adrs/ADR-0000-ss00-spine-contract.md).

This package is the **only** source of truth for spine contracts and backbone events. Every app, worker, and subsystem imports from here. Doc files in `docs/` describe; this package decides.

## Contents

- `ss00/` — spine subsystem contracts (`SK01`..`SK05`)
- `events/` — backbone events `EV01`..`EV32` (Zod schemas + emitted types)
- `index.ts` — public re-exports

## Evolution rule

**Append-only.** Never rename or repurpose a field. New fields must be optional (`.optional()`) until a major-version bump of the package. Removals require an ADR + 2-release deprecation window.

## Validation

```bash
pnpm --filter @your-studios/contracts test    # contract round-trip tests
pnpm --filter @your-studios/contracts lint    # zod schema lint
```

CI gate: `delivery/lint/contracts-freeze-lint.md`.

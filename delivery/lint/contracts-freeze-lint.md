# `contracts-freeze-lint`

**Owner:** POD01 (Platform-Spine) · **Doc:** [ADR-0000](../../docs/adrs/ADR-0000-ss00-spine-contract.md)

## Intent
Enforce that the spine contracts and backbone events declared in
[`delivery/contracts/freeze.yaml`](../contracts/freeze.yaml) match the Zod
schemas exported from `packages/contracts/`. Append-only.

## Checks
1. Every `subsystem_skills[].schema_path` resolves to an exported Zod
   schema.
2. Every `events[].schema_path` resolves to an exported Zod schema, and
   the schema's literal `event_type` matches `events[].type`.
3. No exported schema in `packages/contracts/` has been **renamed** or
   **removed** vs. the previous git revision of `freeze.yaml`.
4. Any new optional field is allowed; any new required field on an
   existing schema is rejected unless the version bump is recorded in
   the ADR header of `freeze.yaml`.
5. Any emitted `event_type` at runtime that is not in `EventRegistry`
   triggers a SEV2 in production (separate runtime guard, not this
   lint).

## Failure mode
Non-zero exit; PR cannot merge. Bypass requires a new ADR.

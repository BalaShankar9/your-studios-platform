# `feature-flag-registry-lint` (BC22)

**Owner:** POD08 · **Doc:** [10-BUILD_PLAN §8](../../docs/10-BUILD_PLAN.md)

## Intent
Every feature flag referenced in code MUST appear in the registry file
`apps/workers/flags.yaml` with a `sunset_target` and a `rollout` policy.

## Checks
1. AST grep finds every `flag("…")` / `useFlag("…")` call site; every
   referenced key exists in `flags.yaml`.
2. Every entry in `flags.yaml` has:
   - `name` matching `^[a-z_]+\.[a-z_]+\.(dev|staging|prod)$`
   - `rollout` ∈ {`forward_0`, `non_breaking_auto_ramp_10`, `breaking_manual_staged`}
   - `sunset_target` (ISO date or `permanent` with ADR reference)
   - `owner_pod`
3. Any flag past `sunset_target` without a renewal RFC is flagged.

## Failure mode
Non-zero exit; PR cannot merge.

# `evidence-pack-completeness-lint` (BC11)

**Owner:** POD05 · **Doc:** [ADR-0002](../../docs/adrs/ADR-0002-evidence-pack-split.md)

## Intent
For every `EV10 asset.published` event in the last 24h, both
`EVP-PUBLIC` and `EVP-PRIVATE` packs MUST exist and validate.

## Checks (runtime, executed daily)
1. Every `EV10` joins to one `EvpPublic` row and one `EvpPrivate` row by
   `asset_id`.
2. `EvpPublic.c2pa_signature` validates against the C2PA trust store
   (VND14).
3. `EvpPrivate` is encrypted at rest (KMS key fingerprint matches the
   tenant's key).
4. `EvpPrivate.retention_until` ≥ `EV10.timestamp + 7 years`.

## Failure mode
Any miss = SEV2 incident, page on-call, GC notification within 4h.

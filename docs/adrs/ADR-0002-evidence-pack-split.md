# ADR-0002 — Evidence Pack: Public Manifest vs Private Pack

> **Status:** accepted
> **Date:** 2026-01-08
> **Deciders:** Chief Trust Officer, POD04 (Quality-Trust), POD01 (Platform-Spine), General Counsel
> **Affects:** SS00.SK04, SS21, QC07, BC11, MN19, MT07, EVP## namespace
> **Related:** [07-QUALITY_SECURITY_OPS §2.3](../07-QUALITY_SECURITY_OPS.md), [04-SUBSYSTEMS SS00/SS21](../04-SUBSYSTEMS.md), [05-MONETIZATION MN19](../05-MONETIZATION.md)

---

## 1. Context

Audit finding **G11 / C3** (design contradiction). The Evidence Pack appears in two incompatible postures:

- 07-OPS §2.3 calls it the artifact attached to *every published asset* — implying public, viewable by anyone with the artifact.
- MT07 (provenance by default) and the Trust Center pattern (`/trust/{artifact_id}`) imply public verifiability.
- However: the pack contains the prompt (creator IP), the agent transcripts (creator strategy), the cost ledger (margin signal), the model versions (vendor strategy). None of this can be public without leaking creator + company strategy.

Single-pack design forces a choice between **trust** (publish everything) and **commercial reality** (publish nothing). Both are unacceptable.

## 2. Decision

We split the Evidence Pack into two pack types, both produced atomically when an asset is published:

### EVP-PUBLIC (Public Manifest) — anyone-verifiable

- C2PA-signed (truepic-c2pa, VND14), Sigstore-attested.
- Contains: artifact hash, content type, creator handle, generation date, model *family* (not specific weights), provider attestation that "this was machine-generated," safety verdicts (pass/fail booleans only), parent artifact hash chain.
- Hosted at `/trust/{artifact_id}/public` and embedded in the asset's C2PA manifest.
- **No PII. No cost numbers. No prompts. No transcripts.**
- This is what verifies "real / not real" to platforms, journalists, and viewers.

### EVP-PRIVATE (Private Pack) — creator-only

- Encrypted at rest (per-tenant KMS key, VND08-equivalent).
- Contains: full prompt, full agent transcripts, model hashes (specific weights), seeds, cost ledger entries, vendor invoice fragments, intermediate render previews, regeneration history, safety classifier scores, reviewer comments.
- Retention: **7 years** (matches EU AI Act Art 50 + SOC 2 evidence requirements).
- Access: creator + tenant admins + (subpoena/regulator with legal hold). Audit log of every read.
- This is what enables reproducibility (QC12), cost attribution, regulator response, and creator-side debugging.

### Pack production invariant

Every `EV09` (publish_intent) → `EV10` (asset_published) transition produces *both* packs atomically. Failure to produce either rejects the publish. `BC11 (evidence-pack-completeness-lint)` is updated to verify both packs exist for every published asset.

`SS00.SK04 (EvidencePack)` becomes a sum type:

```ts
type EvidencePack =
  | { kind: 'public'; ... }
  | { kind: 'private'; encrypted_blob: ...; access_acl: ... };
```

## 3. Consequences

**Positive**
- Resolves G11/C3 cleanly. Public verification works without leaking creator strategy.
- Enables MN19 (Compliance / evidence pack add-on) to sell the *Private Pack as a service* to enterprises that need 7-year retention + audit-grade access logs.
- Aligns with how SOC 2 / ISO 27001 expect evidence to be partitioned (public attestation vs internal evidence locker).

**Negative**
- Doubles the storage footprint per published asset (~1KB public + 5–50KB encrypted private). Mitigated by tiered storage (cold for private packs > 30 days old).
- Adds operational complexity to the Trust Center page (must clearly distinguish "public verification" from "creator-only details").

## 4. Validation

- WK11 (Trust Center + reviewer evidence pack) DoD updated: must produce both pack types; `/trust/{artifact_id}` exposes only EVP-PUBLIC; the Inspector (UC0xx, ADR-0001) is the only surface that can decrypt EVP-PRIVATE for the authenticated owner.
- Annual external audit (PH06 SOC 2 readiness) verifies the split by sampling 100 published assets and confirming no PII leaks in EVP-PUBLIC.

## 5. Cross-References

- [07-QUALITY_SECURITY_OPS §2.3](../07-QUALITY_SECURITY_OPS.md) — split documented; `EVP##` namespace partitioned into `EVP-PUBLIC-##` and `EVP-PRIVATE-##`.
- [04-SUBSYSTEMS SS00.SK04](../04-SUBSYSTEMS.md) — schema becomes the sum type above.
- [05-MONETIZATION MN19](../05-MONETIZATION.md) — pricing model updated to monetize the private pack.
- ADR-0000 (SS00 contract) — `SK04` Zod schema in `packages/contracts/ss00/` reflects this split.

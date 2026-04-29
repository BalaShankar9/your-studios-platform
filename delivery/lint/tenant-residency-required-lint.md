# `tenant-residency-required-lint`

**Owner:** POD01 · **Doc:** [10-BUILD_PLAN WK02](../../docs/10-BUILD_PLAN.md)

## Intent
Every `Tenant` row created via the spine MUST set `residency_region`.

## Checks
1. `Tenant` Zod schema declares `residency_region` as required.
2. Every database migration that creates the `tenant` table includes
   `residency_region` NOT NULL with CHECK in
   (`us-east-1`,`eu-west-1`,`ap-southeast-1`).
3. Onboarding UI surfaces residency selector before tenant creation.

## Failure mode
Non-zero exit; PR cannot merge.

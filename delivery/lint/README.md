# `delivery/lint/`

CI lint rules referenced by the doc set. Each `*.md` file in this directory
documents the rule's intent, signal, and failure mode. Implementations live
under `tools/lint/<rule-id>/` (TypeScript + Vitest, executed by the root
`pnpm lint` task and gated in `.github/workflows/ci.yml`).

| Rule | Owner | Source of truth | Doc anchor |
|---|---|---|---|
| `contracts-freeze-lint` | POD01 | `delivery/contracts/freeze.yaml` | ADR-0000 |
| `tenant-residency-required-lint` | POD01 | `packages/contracts/ss00/index.ts#Tenant` | 10-BUILD_PLAN WK02 |
| `monetization-pathway-required-lint` | POD07 | `packages/contracts/ss00/index.ts#Asset` | 10-BUILD_PLAN BC21, ADR-0003 |
| `feature-flag-registry-lint` | POD08 | `apps/workers/flags.yaml` | 10-BUILD_PLAN §8 / BC22 |
| `evidence-pack-completeness-lint` | POD05 | EV09 → EV10 emission | 10-BUILD_PLAN BC11, ADR-0002 |
| `subsystem-tier-acceptance-lint` | POD08 | `delivery/subsystems/SS##.yaml` | 04-SUBSYSTEMS §W.1 |
| `quality-slo-coverage-lint` | POD08 | 01-VISION §13.3 matrix | 01-VISION §13.3 |
| `persona-surface-subsystem-coverage-lint` | POD08 | 01-VISION §13.4 matrix | 01-VISION §13.4 |
| `story-killswitch-dep-lint` | POD08 | `delivery/stories/*.yaml` | 08-DELIVERY §V.1 |
| `axe-a11y-per-merge` | POD09 | shipped UC## components | 08-DELIVERY §V.2, N21 |

All linters MUST exit non-zero on violation. There is no `--allow` flag and
no waiver path. Accessibility, contracts, and pathway lints are
non-overridable.

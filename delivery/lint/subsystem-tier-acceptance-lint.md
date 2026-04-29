# `subsystem-tier-acceptance-lint`

**Owner:** POD08 · **Doc:** [04-SUBSYSTEMS §W.1](../../docs/04-SUBSYSTEMS.md)

## Intent
A subsystem cannot be promoted in `delivery/subsystems/SS##.yaml` to a
higher `tier` (ST01..ST05) unless its acceptance criteria are met.

## Checks
For each `delivery/subsystems/SS##.yaml`, given `tier: ST0X`, assert:

- **ST02:** linked test report shows happy-path E2E pass + observability
  hooks present.
- **ST03:** coverage report ≥ 80% line; SLO doc exists; ≥ 7 days
  staging traffic without SEV2 in linked dashboard.
- **ST04:** coverage ≥ 95%; SLO honored 7 consecutive days in staging
  (linked Axiom query); runbook exists in `delivery/runbooks/`.
- **ST05:** coverage 100% on critical paths; 30 consecutive days in
  prod within SLO; multi-tenant isolation Playwright spec passing;
  quarterly DR drill scheduled in `delivery/dr-log.yaml`; KS## defined
  and tested.

## Failure mode
Non-zero exit; promotion blocked.

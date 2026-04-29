# `quality-slo-coverage-lint`

**Owner:** POD08 · **Doc:** [01-VISION §13.3](../../docs/01-VISION.md)

## Intent
Every `Q##` quality dimension MUST have at least one bound `SLO##` that
proves it in production.

## Checks
1. Parse `01-VISION §13.3` matrix; build `Q## → SLO##` map.
2. Every `Q##` referenced in any doc has at least one entry.
3. Every `SLO##` referenced exists in `07-QUALITY_SECURITY_OPS §4`.
4. Every Q##→SLO## binding has an Axiom dashboard URL recorded in
   `delivery/observability/dashboards.yaml`.

## Failure mode
Non-zero exit on doc-set lint; PR cannot merge.

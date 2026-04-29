# Q1-PH02 — Cost Meter UI (`UC0xx CostMeter`)

**Owner:** POD09 (Design-System) · **Phase:** PH02 · **Closes:** OPP-002

## Goal
Render a live cost meter in studio surfaces (S06, S07) showing
accumulated cost-to-current-state vs. blueprint ceiling. Reduces
bill-day surprise; honors MT04 transparency.

## Spec
- Always-visible, low-chrome (≤ 32px height in collapsed state).
- Two values: `accumulated_cents` and `ceiling_cents`. Color shifts
  green → amber → red as accumulated approaches ceiling.
- Click to expand: itemized breakdown by vendor / modality.
- Honors Reduced Motion: no animated number rolls.
- WCAG 2.2 AA: text contrast 4.5:1, ARIA live region for ceiling
  approach (`aria-live="polite"` at 80%, `assertive` at 95%).

## Acceptance
- [ ] `UC0xx CostMeter` registered in 09-FRONTEND_DESIGN §8 catalog.
- [ ] Component lives in `apps/web/components/cost-meter/`.
- [ ] Storybook story + axe-core a11y test green per BC07/BC08.
- [ ] Wired to `EV20 cost.event` stream via SSE.
- [ ] Feature flag `studio.cost_meter.prod` registered in
  `apps/workers/flags.yaml`.
- [ ] Bound to Q09 / SLO-Q09-USD via `delivery/observability/dashboards.yaml`.

## KS dependencies
`KS12` (margin floor), `KS01` (multi-tenant isolation).

# `axe-a11y-per-merge`

**Owner:** POD09 (Design-System) · **Doc:** [08-DELIVERY §V.2](../../docs/08-DELIVERY.md), N21, Q08

## Intent
Zero WCAG 2.2 AA violations on any UC## component touched in a PR.
Non-overridable (no waiver flag).

## Checks
1. Detect changed UC## components (path-based).
2. For each, run `@axe-core/playwright` against the storybook story
   and against the integration scenario.
3. Any violation at level `critical` or `serious` ⇒ fail.
4. Aggregate result feeds the N21 dashboard.

## Failure mode
Non-zero exit; PR cannot merge. No waiver mechanism. Accessibility
regressions are full-stop.

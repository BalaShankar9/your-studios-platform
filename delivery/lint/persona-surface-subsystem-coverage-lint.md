# `persona-surface-subsystem-coverage-lint`

**Owner:** POD08 · **Doc:** [01-VISION §13.4](../../docs/01-VISION.md)

## Intent
Every active `P##` × shipped `S##` cell in the matrix MUST have at least
one declared subsystem path, OR be marked `n/a` with rationale.

## Checks
1. Parse `01-VISION §13.4` matrix.
2. For every active P## (status: active in `delivery/personas/*.yaml`):
   for every shipped S## (status: shipped in
   `delivery/surfaces/*.yaml`): the cell is non-empty.
3. `n/a` cells carry a rationale comment within 5 lines.
4. Every cell's SS## path resolves to a subsystem ≥ ST03.

## Failure mode
Non-zero exit on doc-set lint; PR cannot merge.

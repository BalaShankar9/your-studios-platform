# `story-killswitch-dep-lint`

**Owner:** POD08 · **Doc:** [08-DELIVERY §V.1](../../docs/08-DELIVERY.md)

## Intent
Every `delivery/stories/<id>.yaml` MUST declare
`kill_switch_dependencies: [KS##, ...]` listing every KS## whose code
paths the story touches.

## Checks
1. The story YAML parses; `kill_switch_dependencies` is a non-empty
   array (use `[KS00]` if no KS## is touched, where KS00 = "none —
   greenfield-internal-only path").
2. Static analysis on the diff finds every `feature(...)` and
   `service(...)` reference; cross-references each to its owning KS##
   (per `delivery/killswitches/*.yaml`); asserts each owning KS## is
   listed.
3. Every listed KS## is currently green (status: armed) — a story
   blocked by a tripped KS## cannot ship.

## Failure mode
Non-zero exit; PR cannot merge.

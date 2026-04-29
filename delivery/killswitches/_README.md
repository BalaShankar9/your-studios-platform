# `delivery/killswitches/`

One file per kill switch (`KS01.yaml` … `KS14.yaml`). Source of truth
for armed/tripped status, consumed by `story-killswitch-dep-lint`.

Schema:

```yaml
id: KS##
name: <kill switch name>
owner_pod: POD##
status: armed   # armed | tripped | disarmed-by-rfc
trip_condition: <metric or assertion>
auto_action: <what happens automatically when tripped>
manual_action: <what humans do when tripped>
last_drilled: YYYY-MM-DD | null
related_risk: R###
```

KS00 is the implicit "no KS## touched" sentinel and does not have a
file (it is asserted by the story lint as a string literal).

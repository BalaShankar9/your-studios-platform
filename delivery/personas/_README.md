# `delivery/personas/`

One file per persona (`P01.yaml` … `P07.yaml`). Source of truth for
persona status (active / forward / retired) consumed by
`persona-surface-subsystem-coverage-lint` (per 01-VISION §13.4).

Schema:

```yaml
id: P##
name: <persona name>
status: active   # active | forward | retired
default_modes:
  S05: director|operator|autopilot|quiet
  S06: ...
  S07: ...
  S16: ...
notes: <short rationale>
```

The persona catalog itself lives in [01-VISION §3](../../docs/01-VISION.md);
this directory binds catalog entries to operational config.

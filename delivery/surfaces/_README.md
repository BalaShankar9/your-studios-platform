# `delivery/surfaces/`

One file per surface (`S05.yaml`, `S06.yaml`, `S07.yaml`, `S16.yaml`,
…). Source of truth for surface status (sketched / shipped / sunset)
consumed by `persona-surface-subsystem-coverage-lint`.

Schema:

```yaml
id: S##
name: <surface name>
status: shipped   # sketched | shipped | sunset
device_class: web | mobile | voice | longform
launched_at: YYYY-MM-DD | null
```

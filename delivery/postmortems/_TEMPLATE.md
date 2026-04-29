# Post-Mortem: PM-YYYY-MM-DD-<short-id>

**Severity:** SEV# · **Duration:** <minutes> · **Tenants impacted:** <count or all> · **Owner:** POD##

> Blameless. Written for engineers two years from now who have never met us.

## Summary
2-3 sentences. What happened, what was the impact, how was it resolved.

## Timeline (UTC)
- HH:MM — Trigger event
- HH:MM — Alert fired
- HH:MM — On-call paged
- HH:MM — Diagnosis started
- HH:MM — Mitigation applied
- HH:MM — Recovery verified
- HH:MM — Incident closed

## Impact
- Tenants affected: …
- Requests failed: …
- Revenue impact (estimated): …
- SLO budget burned: …

## Root cause
What actually caused this, mechanically. No "human error" — what part of the
system permitted human error?

## Detection
How did we find out? Was it the alert we expected? If not, why not?

## Resolution
What we did to mitigate. What restored full service.

## What went well
- …

## What went poorly
- …

## Action items
| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| AI-1 | … | POD## | YYYY-MM-DD | open |

## Cross-references
- Runbook(s) used: `delivery/runbooks/<file>.md`
- Related KS##: …
- Backlog stories created: …

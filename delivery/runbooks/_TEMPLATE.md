# Runbook: <SCENARIO>

**Owner:** POD## · **Last drilled:** YYYY-MM-DD · **Next drill due:** YYYY-MM-DD

## Trigger
Symptom(s) that mean this runbook applies. Be specific (alert ID, dashboard, KS##).

## Severity classification
- SEV1 if: …
- SEV2 if: …
- SEV3 if: …
- SEV4 if: …

## Immediate actions (first 5 minutes)
1. …
2. …
3. …

## Diagnose
- Check: <dashboard / query>
- Check: <log filter>
- Decision tree:
  - If A → go to "Mitigate path A"
  - If B → go to "Mitigate path B"

## Mitigate
### Path A
1. …

### Path B
1. …

## Verify recovery
- SLO returns within target for 15 consecutive minutes.
- Error rate < 0.1% for 30 minutes.
- No new alerts in same family.

## Communicate
- Update statuspage with template: …
- Notify #incidents with template: …
- If SEV1: GC + CEO within 30 minutes.

## Post-incident
- File post-mortem at `delivery/postmortems/PM-YYYY-MM-DD-<id>.md`.
- Action items into `delivery/backlog/` with owner + due date.
- Update this runbook with lessons learned (PR within 5 business days).

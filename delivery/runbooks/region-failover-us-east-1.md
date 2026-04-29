# Runbook: us-east-1 region outage

**Owner:** POD08 (Ops) · **Last drilled:** —pending first drill— · **Next drill due:** 2026-04-30

Per [07-OPS §Z.2 / §Z.3](../../docs/07-QUALITY_SECURITY_OPS.md). RTO 30 minutes, RPO 15 minutes.

## Trigger
- Vercel region health: us-east-1 status = `degraded` for > 5 min, OR
- Supabase us-east-1 primary failing health checks for > 3 min, OR
- Synthetic checks from 3 geographies failing on us-east-1 endpoints.

## Severity classification
- **SEV1**: > 25% of tenants impacted OR auth flow down.
- **SEV2**: < 25% impacted, all auth/control plane responsive from eu-west-1.

## Immediate actions
1. Page on-call (PagerDuty Ops rotation).
2. Open incident channel `#inc-us-east-1-<UTC-timestamp>`.
3. Open statuspage incident, severity per above.
4. Acknowledge alert, start the incident clock.

## Diagnose
- Vercel status page: https://www.vercel-status.com
- Supabase status page: https://status.supabase.com
- Internal dashboard: Axiom `region-health` board.

## Mitigate
1. Flip DNS at Vercel: route us-east-1 traffic to eu-west-1 (control plane is active-active).
2. Confirm tenant routing: `tenant.residency_region = us-east-1` requests fall through to eu-west-1 read replica; writes queued.
3. For US-residency-locked tenants: surface UI banner "service degraded — writes paused for compliance" rather than failing over data.
4. GPU pools: monitor regional pool health; if us-east-1 GPU pool down, route inference jobs to eu-west-1 with explicit user notice.

## Verify recovery
- All control-plane endpoints respond from eu-west-1 within 200ms p99.
- Queued writes drained within 15 minutes.
- Synthetic auth + asset-publish flows green for 15 consecutive minutes.

## Communicate
- Statuspage update every 30 min until resolved.
- For US-residency tenants: email at T+1h with status + restoration ETA.

## Post-incident
- Post-mortem within 24h (SEV1) or 3 days (SEV2).
- Update `delivery/dr-log.yaml` with actual RTO + RPO.

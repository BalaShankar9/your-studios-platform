-- WK01 / SS00.SK05 AuditEvent — minimal append-only audit log.
-- Per ADR-0000: every backbone event (EV##) that mutates a frozen-schema row
-- writes a row here. Service-role-only writes; tenant members can read their own.

create table if not exists public.audit_events (
  audit_id        uuid primary key default gen_random_uuid(),
  tenant_id       uuid not null references public.tenants(tenant_id) on delete cascade,
  event_id        uuid not null,                       -- FK to backbone event (event store added PH01)
  actor_id        text not null,
  action          text not null,
  resource_type   text not null,
  resource_id     text not null,
  recorded_at     timestamptz not null default now()
);

comment on table public.audit_events is 'SS00.SK05 — frozen per ADR-0000. Append-only.';

-- Append-only: prevent UPDATE / DELETE at the table level. Service role too.
create or replace function public.audit_events_no_mutate()
returns trigger language plpgsql as $$
begin
  raise exception 'audit_events is append-only (SS00.SK05 / ADR-0000)';
end$$;

drop trigger if exists audit_events_no_update on public.audit_events;
create trigger audit_events_no_update
  before update on public.audit_events
  for each row execute function public.audit_events_no_mutate();

drop trigger if exists audit_events_no_delete on public.audit_events;
create trigger audit_events_no_delete
  before delete on public.audit_events
  for each row execute function public.audit_events_no_mutate();

create index if not exists audit_events_tenant_recorded_idx
  on public.audit_events (tenant_id, recorded_at desc);
create index if not exists audit_events_resource_idx
  on public.audit_events (resource_type, resource_id);

alter table public.audit_events enable row level security;
alter table public.audit_events force row level security;

-- Tenant members can read their tenant's audit events. Writes via service role only.
create policy audit_events_select_same_tenant
  on public.audit_events
  for select
  using (tenant_id = public.current_tenant_id());

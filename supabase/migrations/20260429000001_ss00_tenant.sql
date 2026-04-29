-- WK01 / SS00.SK01 Tenant — frozen schema mirror of packages/contracts/ss00/index.ts#Tenant
-- Per ADR-0000: this table shape is append-only. Schema changes require an ADR.
-- Per ADR-0003 (monetization spine): tenant must exist before any Asset row.

-- Extensions ------------------------------------------------------------------
create extension if not exists "pgcrypto" with schema extensions;     -- gen_random_uuid()
create extension if not exists "pg_trgm"  with schema extensions;     -- text search later

-- Enum: residency region (mirrors Zod enum) -----------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'residency_region') then
    create type public.residency_region as enum (
      'us-east-1',
      'eu-west-1',
      'ap-southeast-1'
    );
  end if;
end$$;

-- Table -----------------------------------------------------------------------
create table if not exists public.tenants (
  tenant_id         uuid primary key default gen_random_uuid(),
  name              text not null check (length(name) > 0),
  residency_region  public.residency_region not null,
  plan              text not null,
  created_at        timestamptz not null default now(),

  -- PH00: only us-east-1 is provisioned. KS01 / WK01-DOD-03.
  constraint residency_ph00_us_east_only
    check (residency_region = 'us-east-1')
);

comment on table  public.tenants is 'SS00.SK01 — frozen per ADR-0000.';
comment on column public.tenants.residency_region is
  'KS13 (compliance) — PH00 enforces us-east-1 only via check constraint. PH02 lifts to all 3 regions per residency.eu_west_1.prod flag.';

-- Indexes ---------------------------------------------------------------------
create index if not exists tenants_residency_idx on public.tenants (residency_region);
create index if not exists tenants_created_at_idx on public.tenants (created_at desc);

-- Row Level Security ----------------------------------------------------------
-- Default-deny. Every read/write MUST go through a policy that scopes to the
-- caller's tenant_id. KS01 (multi-tenant isolation) depends on this being on.
alter table public.tenants enable row level security;
alter table public.tenants force row level security;

-- Helper: extract caller's tenant_id from the JWT.
-- Auth.users.app_metadata.tenant_id is set on signup by the worker.
create or replace function public.current_tenant_id()
returns uuid
language sql
stable
as $$
  select nullif(
    coalesce(
      current_setting('request.jwt.claims', true)::jsonb -> 'app_metadata' ->> 'tenant_id',
      current_setting('request.jwt.claims', true)::jsonb ->> 'tenant_id'
    ),
    ''
  )::uuid
$$;

comment on function public.current_tenant_id() is
  'Returns the caller-tenant from the JWT. NULL for unauthenticated. Used by every RLS policy.';

-- Service role bypass is automatic. Anon must never see tenants.
create policy tenants_select_self
  on public.tenants
  for select
  using (tenant_id = public.current_tenant_id());

-- INSERT/UPDATE/DELETE on tenants only via service role (Inngest worker).
-- No policy = no access for anon/authenticated. RLS-FORCE makes this absolute.

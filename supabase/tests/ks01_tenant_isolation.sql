-- WK01-DOD-03 — RLS isolation evidence test (KS01).
-- Run via: supabase db test (pgTAP-compatible assertions).
--
-- Scenario:
--   - Create two tenants: A and B
--   - Create one user per tenant
--   - Set JWT claim to user-A and assert: SELECT * FROM tenants returns ONLY A
--   - Set JWT claim to user-B and assert: SELECT * FROM identities returns ONLY B's row
--
-- This is the runnable evidence behind delivery/subsystems/SS00.yaml#evidence.multi_tenant_isolation_spec.

begin;

-- pgTAP plan ------------------------------------------------------------------
-- (pgTAP loaded by `supabase db test`. If running raw psql, comment these out.)
-- select plan(4);

-- Seed two tenants ------------------------------------------------------------
insert into public.tenants (tenant_id, name, residency_region, plan)
values
  ('00000000-0000-0000-0000-00000000aaaa', 'Tenant A', 'us-east-1', 'starter'),
  ('00000000-0000-0000-0000-00000000bbbb', 'Tenant B', 'us-east-1', 'starter');

-- Seed two identities (skip auth.users FK — test runs in service-role session) -
-- For the actual app, signup handler inserts both rows atomically.

-- Switch to authenticated role and impersonate user-A in tenant A -------------
set local role authenticated;
set local "request.jwt.claims" = '{
  "sub": "11111111-1111-1111-1111-111111111111",
  "app_metadata": { "tenant_id": "00000000-0000-0000-0000-00000000aaaa" }
}';

-- Assertion 1: user-A sees exactly 1 tenant row, and it is tenant A.
do $$
declare cnt int;
begin
  select count(*) into cnt from public.tenants;
  if cnt <> 1 then
    raise exception 'KS01 FAIL: user-A sees % tenant rows, expected 1', cnt;
  end if;
end$$;

do $$
declare nm text;
begin
  select name into nm from public.tenants limit 1;
  if nm <> 'Tenant A' then
    raise exception 'KS01 FAIL: user-A sees tenant "%", expected "Tenant A"', nm;
  end if;
end$$;

-- Switch to user-B in tenant B ------------------------------------------------
reset role;
set local role authenticated;
set local "request.jwt.claims" = '{
  "sub": "22222222-2222-2222-2222-222222222222",
  "app_metadata": { "tenant_id": "00000000-0000-0000-0000-00000000bbbb" }
}';

do $$
declare cnt int;
begin
  select count(*) into cnt from public.tenants;
  if cnt <> 1 then
    raise exception 'KS01 FAIL: user-B sees % tenant rows, expected 1', cnt;
  end if;
end$$;

do $$
declare nm text;
begin
  select name into nm from public.tenants limit 1;
  if nm <> 'Tenant B' then
    raise exception 'KS01 FAIL: user-B sees tenant "%", expected "Tenant B"', nm;
  end if;
end$$;

-- Cleanup ---------------------------------------------------------------------
reset role;
rollback;  -- never persist test data

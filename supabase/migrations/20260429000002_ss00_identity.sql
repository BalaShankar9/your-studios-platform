-- WK01 / SS00.SK02 Identity — mirrors packages/contracts/ss00/index.ts#Identity
-- Linked 1:1 to auth.users (Supabase-managed). identities.user_id == auth.users.id.

-- Enum: autonomy mode ---------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'autonomy_mode') then
    create type public.autonomy_mode as enum (
      'director',
      'operator',
      'autopilot',
      'quiet'
    );
  end if;
end$$;

-- Table -----------------------------------------------------------------------
create table if not exists public.identities (
  user_id                 uuid primary key references auth.users(id) on delete cascade,
  tenant_id               uuid not null references public.tenants(tenant_id) on delete restrict,
  email                   text not null,
  handle                  text not null unique,
  default_autonomy_mode   public.autonomy_mode not null default 'operator',
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now(),

  constraint email_format check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  constraint handle_format check (handle ~ '^[a-zA-Z0-9_]{2,32}$')
);

comment on table public.identities is 'SS00.SK02 — frozen per ADR-0000.';
comment on column public.identities.default_autonomy_mode is
  'Per docs/01-VISION.md persona trust matrix. Default = operator.';

create index if not exists identities_tenant_idx on public.identities (tenant_id);

-- updated_at trigger ----------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end$$;

drop trigger if exists identities_touch_updated_at on public.identities;
create trigger identities_touch_updated_at
  before update on public.identities
  for each row execute function public.touch_updated_at();

-- Row Level Security ----------------------------------------------------------
alter table public.identities enable row level security;
alter table public.identities force row level security;

-- Read: members of the tenant can see all members of their tenant.
create policy identities_select_same_tenant
  on public.identities
  for select
  using (tenant_id = public.current_tenant_id());

-- Update: a user may only update their own row, never another user's.
create policy identities_update_self
  on public.identities
  for update
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and tenant_id = public.current_tenant_id()  -- cannot move yourself between tenants
  );

-- INSERT + DELETE handled exclusively by service role (Inngest workers handling
-- EV30 user.deleted and the signup flow). No policy = no access.

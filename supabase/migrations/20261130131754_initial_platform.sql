-- Velora platform schema.
-- Tenant isolation is enforced with row level security.
-- Regulatory reviews are a separate table from commercial software licenses.
-- The service-role key bypasses RLS and must never be shipped to the browser.

create schema if not exists private;

grant usage on schema private to authenticated;

create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function private.touch_updated_at() from public, anon, authenticated;

create or replace function private.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and platform_role = 'super_admin'
  );
$$;

create or replace function private.is_org_member(target_org uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_members
    where organization_id = target_org
      and user_id = (select auth.uid())
      and membership_status = 'active'
  );
$$;

revoke all on function private.is_super_admin() from public, anon;
revoke all on function private.is_org_member(uuid) from public, anon;
grant execute on function private.is_super_admin() to authenticated;
grant execute on function private.is_org_member(uuid) to authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  platform_role text not null default 'partner_user' check (platform_role in ('super_admin', 'partner_user')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  account_status text not null default 'pending' check (account_status in ('pending', 'active', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  member_role text not null default 'member' check (member_role in ('owner', 'admin', 'member')),
  membership_status text not null default 'invited' check (membership_status in ('invited', 'active', 'revoked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null default '',
  catalog_status text not null default 'in_development' check (catalog_status in ('in_development', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.game_versions (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games (id) on delete cascade,
  version_label text not null,
  release_notes text not null default '',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (game_id, version_label)
);

create table public.game_assets (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games (id) on delete cascade,
  asset_kind text not null check (asset_kind in ('cover', 'screenshot', 'model', 'texture', 'audio', 'animation', 'environment')),
  storage_path text not null,
  alt_text text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organization_games (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete cascade,
  access_status text not null default 'assigned' check (access_status in ('assigned', 'revoked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, game_id)
);

create table public.software_licenses (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete restrict,
  license_status text not null default 'draft' check (license_status in ('draft', 'active', 'expired', 'terminated')),
  version_access text not null default '',
  starts_on date,
  ends_on date,
  monthly_fee numeric(12, 2) not null default 0 check (monthly_fee >= 0),
  currency char(3) not null default 'USD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Kept separate from software_licenses on purpose.
create table public.regulatory_reviews (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations (id) on delete cascade,
  game_id uuid references public.games (id) on delete set null,
  jurisdiction text not null,
  review_status text not null default 'not_started' check (review_status in ('not_started', 'in_review', 'approved', 'rejected', 'withdrawn')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.branding_configs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  display_name text not null default '',
  primary_color text not null default '#3ee0b2',
  logo_url text,
  is_approved boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.commercial_agreements (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  title text not null,
  document_url text,
  agreement_status text not null default 'draft' check (agreement_status in ('draft', 'sent', 'executed', 'expired')),
  executed_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  software_license_id uuid references public.software_licenses (id) on delete set null,
  amount numeric(12, 2) not null check (amount >= 0),
  currency char(3) not null default 'USD',
  invoice_status text not null default 'open' check (invoice_status in ('draft', 'open', 'paid', 'void')),
  issued_on date,
  due_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.partner_inquiries (
  id uuid primary key default gen_random_uuid(),
  contact_name text not null,
  company_name text not null,
  email text not null,
  website text,
  operating_region text not null,
  game_interest text,
  message text not null,
  inquiry_status text not null default 'new' check (inquiry_status in ('new', 'reviewing', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.demo_sessions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations (id) on delete set null,
  game_id uuid references public.games (id) on delete set null,
  user_id uuid references public.profiles (id) on delete set null,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  virtual_credits_used integer not null default 0 check (virtual_credits_used >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  opened_by uuid references public.profiles (id) on delete set null,
  subject text not null,
  body text not null,
  ticket_status text not null default 'open' check (ticket_status in ('open', 'pending', 'resolved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles (id) on delete set null,
  organization_id uuid references public.organizations (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_super_admin_idx on public.profiles (id) where platform_role = 'super_admin';
create index organization_members_organization_id_idx on public.organization_members (organization_id);
create index organization_members_user_id_idx on public.organization_members (user_id);
create index organization_members_active_user_idx on public.organization_members (user_id, organization_id) where membership_status = 'active';
create index games_catalog_status_idx on public.games (catalog_status);
create index game_versions_game_id_idx on public.game_versions (game_id);
create index game_assets_game_id_idx on public.game_assets (game_id);
create index organization_games_organization_id_idx on public.organization_games (organization_id);
create index organization_games_game_id_idx on public.organization_games (game_id);
create index software_licenses_organization_id_idx on public.software_licenses (organization_id);
create index software_licenses_game_id_idx on public.software_licenses (game_id);
create index regulatory_reviews_organization_id_idx on public.regulatory_reviews (organization_id);
create index regulatory_reviews_game_id_idx on public.regulatory_reviews (game_id);
create index branding_configs_organization_id_idx on public.branding_configs (organization_id);
create index commercial_agreements_organization_id_idx on public.commercial_agreements (organization_id);
create index invoices_organization_id_idx on public.invoices (organization_id);
create index invoices_software_license_id_idx on public.invoices (software_license_id);
create index invoices_open_idx on public.invoices (organization_id, due_on) where invoice_status = 'open';
create index partner_inquiries_status_idx on public.partner_inquiries (inquiry_status, created_at desc);
create index demo_sessions_organization_id_idx on public.demo_sessions (organization_id);
create index demo_sessions_game_id_idx on public.demo_sessions (game_id);
create index demo_sessions_user_id_idx on public.demo_sessions (user_id);
create index support_tickets_organization_id_idx on public.support_tickets (organization_id);
create index support_tickets_opened_by_idx on public.support_tickets (opened_by);
create index audit_logs_organization_id_idx on public.audit_logs (organization_id, created_at desc);
create index audit_logs_actor_id_idx on public.audit_logs (actor_id);

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'profiles',
    'organizations',
    'organization_members',
    'games',
    'game_versions',
    'game_assets',
    'organization_games',
    'software_licenses',
    'regulatory_reviews',
    'branding_configs',
    'commercial_agreements',
    'invoices',
    'partner_inquiries',
    'demo_sessions',
    'support_tickets',
    'audit_logs'
  ]
  loop
    execute format('drop trigger if exists touch_updated_at on public.%I', table_name);
    execute format(
      'create trigger touch_updated_at before update on public.%I for each row execute function private.touch_updated_at()',
      table_name
    );
    execute format('alter table public.%I enable row level security', table_name);
    execute format('alter table public.%I force row level security', table_name);
    execute format('revoke all on table public.%I from anon, authenticated', table_name);
  end loop;
end $$;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, nullif(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

create or replace function private.protect_platform_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.platform_role is distinct from old.platform_role and not (select private.is_super_admin()) then
    raise exception 'platform role is managed by Velora administrators';
  end if;
  return new;
end;
$$;

revoke all on function private.protect_platform_role() from public, anon, authenticated;

create trigger protect_platform_role
  before update on public.profiles
  for each row execute function private.protect_platform_role();

grant select, update on public.profiles to authenticated;
grant select on public.organizations to authenticated;
grant select on public.organization_members to authenticated;
grant select on public.games to anon, authenticated;
grant select on public.game_versions to anon, authenticated;
grant select on public.game_assets to anon, authenticated;
grant select on public.organization_games to authenticated;
grant select on public.software_licenses to authenticated;
grant select on public.regulatory_reviews to authenticated;
grant select on public.branding_configs to authenticated;
grant select on public.commercial_agreements to authenticated;
grant select on public.invoices to authenticated;
grant insert on public.partner_inquiries to anon, authenticated;
grant select on public.partner_inquiries to authenticated;
grant select, insert on public.demo_sessions to authenticated;
grant select, insert on public.support_tickets to authenticated;
grant select on public.audit_logs to authenticated;

grant insert, update, delete on public.organizations to authenticated;
grant insert, update, delete on public.organization_members to authenticated;
grant insert, update, delete on public.games to authenticated;
grant insert, update, delete on public.game_versions to authenticated;
grant insert, update, delete on public.game_assets to authenticated;
grant insert, update, delete on public.organization_games to authenticated;
grant insert, update, delete on public.software_licenses to authenticated;
grant insert, update, delete on public.regulatory_reviews to authenticated;
grant insert, update, delete on public.branding_configs to authenticated;
grant insert, update, delete on public.commercial_agreements to authenticated;
grant insert, update, delete on public.invoices to authenticated;
grant update on public.partner_inquiries to authenticated;
grant update on public.support_tickets to authenticated;

create policy profiles_select on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select private.is_super_admin()));

create policy profiles_update on public.profiles
  for update to authenticated
  using (id = (select auth.uid()) or (select private.is_super_admin()))
  with check (id = (select auth.uid()) or (select private.is_super_admin()));

create policy organizations_select on public.organizations
  for select to authenticated
  using ((select private.is_org_member(id)) or (select private.is_super_admin()));

create policy organizations_admin_write on public.organizations
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy organization_members_select on public.organization_members
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or (select private.is_org_member(organization_id))
    or (select private.is_super_admin())
  );

create policy organization_members_admin_write on public.organization_members
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy games_anon_read on public.games
  for select to anon
  using (catalog_status = 'published');

create policy games_member_read on public.games
  for select to authenticated
  using (
    catalog_status = 'published'
    or (select private.is_super_admin())
    or exists (
      select 1
      from public.organization_games as assignment
      where assignment.game_id = games.id
        and assignment.access_status = 'assigned'
        and (select private.is_org_member(assignment.organization_id))
    )
  );

create policy games_admin_write on public.games
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy game_versions_anon_read on public.game_versions
  for select to anon
  using (
    exists (
      select 1 from public.games
      where games.id = game_versions.game_id
        and games.catalog_status = 'published'
    )
  );

create policy game_versions_auth_read on public.game_versions
  for select to authenticated
  using (
    exists (
      select 1 from public.games
      where games.id = game_versions.game_id
        and games.catalog_status = 'published'
    )
    or (select private.is_super_admin())
  );

create policy game_versions_admin_write on public.game_versions
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy game_assets_anon_read on public.game_assets
  for select to anon
  using (
    exists (
      select 1 from public.games
      where games.id = game_assets.game_id
        and games.catalog_status = 'published'
    )
  );

create policy game_assets_auth_read on public.game_assets
  for select to authenticated
  using (
    exists (
      select 1 from public.games
      where games.id = game_assets.game_id
        and games.catalog_status = 'published'
    )
    or (select private.is_super_admin())
  );

create policy game_assets_admin_write on public.game_assets
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy organization_games_select on public.organization_games
  for select to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy organization_games_admin_write on public.organization_games
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy software_licenses_select on public.software_licenses
  for select to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy software_licenses_admin_write on public.software_licenses
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy regulatory_reviews_select on public.regulatory_reviews
  for select to authenticated
  using (
    (organization_id is not null and (select private.is_org_member(organization_id)))
    or (select private.is_super_admin())
  );

create policy regulatory_reviews_admin_write on public.regulatory_reviews
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy branding_configs_select on public.branding_configs
  for select to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy branding_configs_admin_write on public.branding_configs
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy commercial_agreements_select on public.commercial_agreements
  for select to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy commercial_agreements_admin_write on public.commercial_agreements
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy invoices_select on public.invoices
  for select to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy invoices_admin_write on public.invoices
  for all to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy partner_inquiries_insert on public.partner_inquiries
  for insert to anon, authenticated
  with check (inquiry_status = 'new');

create policy partner_inquiries_admin_read on public.partner_inquiries
  for select to authenticated
  using ((select private.is_super_admin()));

create policy partner_inquiries_admin_update on public.partner_inquiries
  for update to authenticated
  using ((select private.is_super_admin()))
  with check ((select private.is_super_admin()));

create policy demo_sessions_select on public.demo_sessions
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or (organization_id is not null and (select private.is_org_member(organization_id)))
    or (select private.is_super_admin())
  );

create policy demo_sessions_insert on public.demo_sessions
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      organization_id is null
      or (select private.is_org_member(organization_id))
      or (select private.is_super_admin())
    )
  );

create policy support_tickets_select on public.support_tickets
  for select to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy support_tickets_insert on public.support_tickets
  for insert to authenticated
  with check (
    opened_by = (select auth.uid())
    and (select private.is_org_member(organization_id))
  );

create policy support_tickets_update on public.support_tickets
  for update to authenticated
  using ((select private.is_org_member(organization_id)) or (select private.is_super_admin()))
  with check ((select private.is_org_member(organization_id)) or (select private.is_super_admin()));

create policy audit_logs_admin_read on public.audit_logs
  for select to authenticated
  using ((select private.is_super_admin()));

insert into public.games (slug, title, category, summary, catalog_status)
values
  ('rocket', 'Rocket', 'Flight', 'Ascent demonstration featuring the Lark spacecraft.', 'published'),
  ('mines', 'Mines', 'Survey', 'Crystal survey demonstration.', 'published'),
  ('nitro', 'Nitro', 'Race', 'Hover-racer timing demonstration.', 'published'),
  ('dice', 'Dice', 'Table', 'Gemstone dice demonstration.', 'published'),
  ('treasure', 'Treasure', 'Expedition', 'Three-relic expedition demonstration.', 'published'),
  ('wheel', 'Wheel', 'Wheel', 'Eight-arc celestial wheel demonstration.', 'published'),
  ('plinko', 'Plinko', 'Drop', 'Pin-field drop demonstration.', 'published'),
  ('tower', 'Tower', 'Ascent', 'Spire climb demonstration.', 'published'),
  ('jungle-run', 'Jungle Run', 'Runner', 'Lane runner featuring Kiri.', 'published'),
  ('gold-rush', 'Gold Rush', 'Expedition', 'Claim dig featuring Pell.', 'published');

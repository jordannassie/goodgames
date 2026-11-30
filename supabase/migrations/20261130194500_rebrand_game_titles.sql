-- Display titles for the Only Good Games catalog.
-- Slugs stay the same so existing routes and licenses keep working.

update public.games
set title = 'LIFTOFF',
    summary = 'Cinematic ascent demonstration.'
where slug = 'rocket';

update public.games
set title = 'GEM HUNTER',
    summary = 'Crystal survey demonstration.'
where slug = 'mines';

update public.games
set title = 'NITRO',
    summary = 'Night-race timing demonstration.'
where slug = 'nitro';

update public.games
set title = 'DICE',
    summary = 'Gemstone dice demonstration.'
where slug = 'dice';

update public.games
set title = 'TREASURE ISLAND',
    summary = 'Three-relic expedition demonstration.'
where slug = 'treasure';

update public.games
set title = 'FORTUNE WHEEL',
    summary = 'Eight-arc wheel demonstration.'
where slug = 'wheel';

update public.games
set title = 'PLINKO',
    summary = 'Pin-field drop demonstration.'
where slug = 'plinko';

update public.games
set title = 'SKY TOWER',
    summary = 'Spire climb demonstration.'
where slug = 'tower';

update public.games
set title = 'JUNGLE RUN',
    summary = 'Lane runner featuring Kiri.'
where slug = 'jungle-run';

update public.games
set title = 'GOLD RUSH',
    summary = 'Claim dig featuring Pell.'
where slug = 'gold-rush';

create or replace function private.protect_platform_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.platform_role is distinct from old.platform_role and not (select private.is_super_admin()) then
    raise exception 'platform role is managed by Only Good Games administrators';
  end if;
  return new;
end;
$$;

revoke all on function private.protect_platform_role() from public, anon, authenticated;

-- Counts players who aren't sharing their stats, without knowing who they are.
-- Run once: Supabase > SQL Editor > New query > paste all of this > Run. Safe to run again.
-- Keeps only a throwaway code and the open screen, deleted after about 10 minutes, plus one visit total per day.

create table if not exists public.mm_headcount (
  code text primary key,
  place text not null,
  seen timestamptz not null default now()
);
create table if not exists public.mm_headcount_days (
  day date primary key,
  visits integer not null default 0
);
alter table public.mm_headcount enable row level security;
alter table public.mm_headcount_days enable row level security;
revoke all on public.mm_headcount, public.mm_headcount_days from public, anon, authenticated;

-- The game calls this every 30 seconds while it is open.
create or replace function public.mm_ping(c text, w text) returns void
language plpgsql security definer set search_path = '' as $$
declare fresh boolean;
begin
  if c is null or c !~ '^[0-9a-f]{16}$' or w is null or w !~ '^[a-zA-Z0-9 _:-]{1,40}$' then return; end if;
  delete from public.mm_headcount where seen < now() - interval '10 minutes';
  if (select count(*) from public.mm_headcount) >= 5000 then return; end if;
  insert into public.mm_headcount as h (code, place) values (c, w)
    on conflict (code) do update set place = excluded.place, seen = now()
    returning (xmax = 0) into fresh;
  if fresh then
    insert into public.mm_headcount_days as d (day, visits)
      values ((now() at time zone 'America/New_York')::date, 1)
      on conflict (day) do update set visits = d.visits + 1;
  end if;
end $$;

-- The stats page calls this. mm_stats checks the passphrase and stops here if it is wrong.
create or replace function public.mm_live(phrase text) returns json
language plpgsql security definer set search_path = '' as $$
begin
  perform public.mm_stats(phrase => $1, span => 1);
  return json_build_object(
    'now', (select count(*) from public.mm_headcount where seen > now() - interval '75 seconds'),
    'today', coalesce((select visits from public.mm_headcount_days
                       where day = (now() at time zone 'America/New_York')::date), 0),
    'where', coalesce((select json_agg(x) from (
                select place as w, count(*) as n from public.mm_headcount
                where seen > now() - interval '75 seconds' group by place order by 2 desc, 1) x), '[]'::json));
end $$;

revoke all on function public.mm_ping(text, text), public.mm_live(text) from public;
grant execute on function public.mm_ping(text, text), public.mm_live(text) to anon, authenticated;
notify pgrst, 'reload schema';

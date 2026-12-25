-- Complaints from the website's /grievance form (POST /api/grievance).
--   reference_no  set by the database: NM-G-<year in India>-<number>, e.g. NM-G-2026-0001.
--                 The number restarts every year. The customer is shown it, so never change it.
--   type          service | fees_refunds | privacy | wrong_information | bank | other
--   message       Aadhaar, PAN and card numbers are masked by the API before the insert
--   status        open | in_progress | resolved | closed
--   response      the written reply given to the customer (filled in by staff)
-- Rows are inserted only by the website's server with the service role: RLS is on
-- with no policies, and anon / authenticated have no privileges at all.
-- The admin project must receive this migration too (docs/TECH.md §9).

create table public.grievances (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique,
  name text not null check (char_length(name) between 2 and 80),
  mobile text not null,
  email text check (char_length(email) <= 254),
  type text not null
    check (type in ('service', 'fees_refunds', 'privacy', 'wrong_information', 'bank', 'other')),
  reference text check (char_length(reference) <= 60),
  message text not null check (char_length(message) between 1 and 2000),
  status text not null default 'open'
    check (status in ('open', 'in_progress', 'resolved', 'closed')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  acknowledged_at timestamptz,
  resolved_at timestamptz,
  response text
);

create index grievances_status_idx on public.grievances (status, created_at);

-- One row per year with the last number given out. The upsert locks the row, so
-- two complaints sent at the same moment can't get the same number.
create table public.grievance_counters (
  year int primary key,
  last_number int not null
);

create function public.set_grievance_reference() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  y int := extract(year from (now() at time zone 'Asia/Kolkata'))::int;
  n int;
begin
  insert into public.grievance_counters as c (year, last_number)
  values (y, 1)
  on conflict (year) do update set last_number = c.last_number + 1
  returning c.last_number into n;

  -- At least 4 digits; lpad would cut 10000 down to 4, hence greatest().
  new.reference_no := 'NM-G-' || y || '-' || lpad(n::text, greatest(4, length(n::text)), '0');
  return new;
end;
$$;

create trigger grievances_set_reference
  before insert on public.grievances
  for each row execute function public.set_grievance_reference();

alter table public.grievances enable row level security;
alter table public.grievance_counters enable row level security;

revoke all on public.grievances from anon, authenticated;
revoke all on public.grievance_counters from anon, authenticated;
revoke all on function public.set_grievance_reference() from public, anon, authenticated;

grant select, insert, update on public.grievances to service_role;

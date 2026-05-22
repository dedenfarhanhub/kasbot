-- KasBot: waitlist + analytics

create extension if not exists "pgcrypto";

create table if not exists waitlists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  business_type text not null,
  source text not null check (source in ('hero', 'pricing', 'footer', 'direct')),
  created_at timestamptz not null default now()
);

create unique index if not exists waitlists_phone_idx on waitlists (phone);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  event_name text not null check (
    event_name in (
      'hero_cta_clicked',
      'waitlist_submitted',
      'pricing_viewed',
      'faq_opened'
    )
  ),
  page text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists events_session_idx on events (session_id);
create index if not exists events_name_idx on events (event_name);
create index if not exists events_created_idx on events (created_at desc);

alter table waitlists enable row level security;
alter table events enable row level security;

create policy "anon_insert_waitlists"
  on waitlists for insert
  to anon
  with check (true);

create policy "anon_insert_events"
  on events for insert
  to anon
  with check (true);

-- No public SELECT; admin uses service_role key

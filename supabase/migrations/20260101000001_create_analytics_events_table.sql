-- Lightweight analytics log. The client writes here via the anon key; nothing
-- reads from it except the dashboard / service-role queries.
-- Drop this migration (and src/lib/analytics.ts) if you use a third-party
-- analytics provider (GA4, PostHog, Plausible, etc.) instead.

create table analytics_events (
  id uuid default gen_random_uuid() primary key,
  event_name text not null,
  event_category text,
  event_data jsonb default '{}'::jsonb,
  user_email text,
  session_id text,
  user_agent text,
  referrer text,
  created_at timestamptz default now()
);

alter table analytics_events enable row level security;

create policy "Allow anonymous inserts"
on analytics_events for insert
to anon
with check (true);

create index analytics_events_created_at_idx on analytics_events (created_at desc);
create index analytics_events_event_name_idx on analytics_events (event_name);

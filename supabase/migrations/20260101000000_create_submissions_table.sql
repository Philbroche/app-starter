-- Template baseline table: every contact/booking form submission lands here.
-- Rename the table (and all references in src/) if your project calls it something else.

create table submissions (
  id uuid default gen_random_uuid() primary key,
  service text,
  project_description text,
  name text,
  email text,
  phone text,
  submitted_at timestamptz default now()
);

alter table submissions enable row level security;

-- Public sites rely on the anon key, so anonymous INSERTs must be allowed.
-- Nothing else is permitted — SELECT/UPDATE/DELETE require the service-role key
-- (e.g. from a server-side function or the Supabase dashboard).
create policy "Allow anonymous inserts"
on submissions for insert
to anon
with check (true);

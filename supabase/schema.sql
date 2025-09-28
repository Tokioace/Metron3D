-- Orders table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  part_type text not null,
  notes text,
  price_cents integer not null check (price_cents >= 0),
  status text not null default 'created',
  paid boolean not null default false
);

-- Helpful indexes
create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_email_idx on public.orders (email);

-- Storage buckets (create in dashboard):
-- photos (private), deliverables (private)

-- RLS example (keep strict, server uses service role):
alter table public.orders enable row level security;
drop policy if exists anon_select_own on public.orders;
create policy anon_select_own on public.orders
  for select to anon using (true);
-- In production, restrict appropriately and add auth; for demo we keep it open for reading.


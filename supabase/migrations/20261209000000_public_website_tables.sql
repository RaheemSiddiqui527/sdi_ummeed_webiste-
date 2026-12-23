-- Additive, non-destructive migration for SDI Ummeed public website features:
-- 1. public.events (CMS-ready upcoming & past events)
-- 2. public.contact_inquiries (Contact page inquiry submissions)
-- 3. public.newsletter_subscribers (Resources newsletter signups)
--
-- Does NOT modify existing tables: registrations, resources, ummeed_2027_responsibilities.
-- Review and apply in the Supabase SQL Editor when ready.

create table if not exists public.events (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  slug             text unique not null,
  title            text not null check (char_length(title) between 3 and 160),
  category         text not null check (category in ('Education', 'Career', 'Healthcare', 'Community')),
  event_date       date not null,
  time_label       text check (char_length(time_label) <= 80),
  location         text not null check (char_length(location) between 2 and 160),
  audience         text check (char_length(audience) <= 100),
  description      text not null check (char_length(description) between 10 and 2000),
  image_url        text,
  registration_url text,
  is_featured      boolean not null default false,
  is_published     boolean not null default false
);

create index if not exists events_published_date_idx
  on public.events (is_published, event_date desc);

alter table public.events enable row level security;

drop policy if exists "public can read published events" on public.events;
create policy "public can read published events"
  on public.events
  for select
  to anon, authenticated
  using (is_published = true);

grant select on public.events to anon, authenticated;

-- Contact form submissions (insert-only for public visitors)
create table if not exists public.contact_inquiries (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name  text not null check (char_length(full_name) between 2 and 100),
  email      text not null check (char_length(email) between 5 and 160),
  phone      text check (phone is null or char_length(phone) <= 20),
  city       text check (city is null or char_length(city) <= 80),
  topic      text not null check (char_length(topic) between 2 and 100),
  message    text not null check (char_length(message) between 10 and 2000),
  status     text not null default 'new' check (status in ('new', 'reviewed', 'resolved'))
);

create index if not exists contact_inquiries_created_idx
  on public.contact_inquiries (created_at desc);

alter table public.contact_inquiries enable row level security;

drop policy if exists "anon can submit contact inquiry" on public.contact_inquiries;
create policy "anon can submit contact inquiry"
  on public.contact_inquiries
  for insert
  to anon, authenticated
  with check (true);

grant insert on public.contact_inquiries to anon, authenticated;

-- Newsletter subscribers (insert-only for public visitors)
create table if not exists public.newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email      text unique not null check (char_length(email) between 5 and 160)
);

alter table public.newsletter_subscribers enable row level security;

drop policy if exists "anon can subscribe newsletter" on public.newsletter_subscribers;
create policy "anon can subscribe newsletter"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (true);

grant insert on public.newsletter_subscribers to anon, authenticated;

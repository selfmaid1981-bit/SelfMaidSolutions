create table public.selfmaid_cleaner_applications (
  id bigint generated always as identity primary key,
  request_id uuid not null unique,
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 1 and 250),
  email text not null check (char_length(email) between 3 and 250),
  phone text not null check (char_length(trim(phone)) between 1 and 250),
  city text not null check (char_length(trim(city)) between 1 and 250),
  experience text not null check (char_length(trim(experience)) between 1 and 2000),
  contact_allowed boolean not null check (contact_allowed),
  is_test boolean generated always as (right(lower(email), 16) = '@example.invalid') stored,
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'closed'))
);

comment on table public.selfmaid_cleaner_applications is
  'Private Self-Maid cleaner applications. Filter is_test = false for the owner review queue.';

create index selfmaid_cleaner_applications_review_idx
  on public.selfmaid_cleaner_applications (status, created_at desc)
  where not is_test;

alter table public.selfmaid_cleaner_applications enable row level security;
revoke all on table public.selfmaid_cleaner_applications from public, anon, authenticated, service_role;
grant select, insert on table public.selfmaid_cleaner_applications to service_role;

revoke all on sequence public.selfmaid_cleaner_applications_id_seq from public, anon, authenticated, service_role;
grant usage on sequence public.selfmaid_cleaner_applications_id_seq to service_role;

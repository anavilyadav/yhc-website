-- Copied from the live database (supabase_migrations.schema_migrations, version 20260915175801) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: 0028_create_assessment_submissions. 1 statement, copied byte-for-byte below this header.

create table assessment_submissions (
  id uuid primary key default gen_random_uuid(),
  concern text not null,
  duration text not null,
  prior_treatment text not null,
  impact text not null,
  preference text not null,
  name text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

alter table assessment_submissions enable row level security;

create policy "Anyone can submit the root cause assessment"
  on assessment_submissions for insert
  with check (true);

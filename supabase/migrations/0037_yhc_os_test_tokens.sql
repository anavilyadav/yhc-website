-- Single-use tokens for the yhc-os-sync test mode (25 Dec 2026).
-- An admin inserts a random token (valid a few minutes) with SQL, then calls
-- the function with {"test":"zztest","token":"…"}; the function deletes the
-- token when it uses it. Lets the contract §5 test run without anyone
-- handling the service-role key or the lead secret. Service role only.
create table if not exists public.yhc_os_test_tokens (
  token text primary key check (token ~ '^[A-Za-z0-9_-]{20,100}$'),
  expires_at timestamptz not null default (now() + interval '10 minutes')
);
alter table public.yhc_os_test_tokens enable row level security;
revoke all on public.yhc_os_test_tokens from anon, authenticated;
grant select, delete on public.yhc_os_test_tokens to service_role;

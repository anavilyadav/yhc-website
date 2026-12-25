-- Run the website → YHC-OS lead feed every minute (25 Dec 2026).
-- Apply AFTER migration 0034 and after deploying the Edge Function
-- `yhc-os-sync`. Needs the pg_cron and pg_net extensions (Supabase →
-- Database → Extensions).
--
-- <ANON_KEY> = this project's public anon (publishable) key — the same key
-- the website already ships to every browser. It only lets cron reach the
-- function; the function itself uses the service role for the outbox, and
-- sends nothing until the secret YHC_OS_SYNC_ENABLED is "true".
-- Use the LEGACY anon JWT (eyJ…), not a new-style sb_publishable_… key:
-- the function keeps Supabase's default JWT check. Fill it in at apply
-- time; do not commit the filled-in version.

create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.unschedule('yhc-os-sync') where exists (select 1 from cron.job where jobname = 'yhc-os-sync');

select cron.schedule(
  'yhc-os-sync',
  '* * * * *',
  $$
  select net.http_post(
    url := 'https://chxikjhljmxegpbanmyc.supabase.co/functions/v1/yhc-os-sync',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer <ANON_KEY>'),
    body := '{}'::jsonb,
    timeout_milliseconds := 55000
  );
  $$
);

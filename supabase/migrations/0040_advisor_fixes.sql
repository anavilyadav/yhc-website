-- Supabase security advisor fixes (25 Dec 2026), applied live.
-- set_updated_at: pin search_path. pg_net: was created in public by the
-- yhc-os-sync schedule; moved to the extensions schema (net.* functions are
-- unchanged, so the cron job keeps working — verified 200 after the move).
alter function public.set_updated_at() set search_path = '';
drop extension if exists pg_net;
create extension pg_net with schema extensions;

-- 0036 — Admin allow-list + soft delete for leads (plan §A2, MI-001,
-- SEC-001, SEC-010; owner Q2 and Q88).
--
-- Before: any signed-in Supabase user could SELECT and DELETE every lead
-- (whatsapp_leads, contact_submissions, assessment_submissions) and write
-- settings / videos / gallery_photos / gallery-photos storage files.
-- After: only users listed in public.admin_users can do any of that.
-- Public INSERT policies on the lead tables and public SELECT policies on
-- settings / videos / gallery_photos / page_videos / storage are NOT changed.
--
-- "Delete" in /admin/leads becomes "Archive": it sets deleted_at = now()
-- (owner Q88: archive, never erase). A DELETE policy stays, admin-only,
-- for a deliberate true erase later; the admin UI does not use it.
--
-- DEPLOY ORDER: apply this migration BEFORE deploying the code that calls
-- rpc('is_admin') — that code fails closed (no admin access) without it.
--
-- Re-runnable: every policy is dropped "if exists" before it is created,
-- the table/column use "if not exists", and the seed uses "on conflict".

begin;

-- ---------------------------------------------------------------------------
-- 1. Allow-list table. RLS on, no policies, no grants to anon/authenticated:
--    only the security-definer function below (and the service role) read it.
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from public, anon, authenticated;

-- Seed with every existing auth account. On 25 Dec 2026 there are exactly
-- 2 accounts and BOTH belong to the owner (owner Q2); public sign-up is OFF.
-- If a non-owner account ever exists before this runs, remove it from
-- admin_users by hand afterwards.
insert into public.admin_users (user_id)
select id from auth.users
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 2. is_admin(): single signature, pinned search_path, no anon/public execute
--    (memory rule: hardened RPCs — one signature, re-lock grants).
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users a where a.user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- 3. Soft-delete column on the 3 lead tables.
-- ---------------------------------------------------------------------------
alter table public.whatsapp_leads         add column if not exists deleted_at timestamptz;
alter table public.contact_submissions    add column if not exists deleted_at timestamptz;
alter table public.assessment_submissions add column if not exists deleted_at timestamptz;

-- UPDATE is allowed on deleted_at only. contact/assessment had Supabase's
-- default full-table grants (incl. UPDATE for anon); whatsapp_leads had
-- only select/delete for authenticated (0033). Table-level UPDATE is
-- revoked so the column grant is the only way to update.
revoke update on public.whatsapp_leads, public.contact_submissions, public.assessment_submissions
  from anon, authenticated;
grant update (deleted_at) on public.whatsapp_leads, public.contact_submissions, public.assessment_submissions
  to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Lead tables: authenticated "using (true)" → admin-only.
--    Live names checked in pg_policies on 25 Dec 2026.
--    Kept as-is (not touched here):
--      whatsapp_leads         "Anyone can submit a WhatsApp lead"            INSERT {anon,authenticated} with check (consent = true)
--      contact_submissions    "Anyone can submit the contact form"           INSERT {public} with check (true)
--      assessment_submissions "Anyone can submit the root cause assessment"  INSERT {public} with check (true)
-- ---------------------------------------------------------------------------

-- whatsapp_leads
drop policy if exists "Authenticated can read WhatsApp leads"   on public.whatsapp_leads;
drop policy if exists "Authenticated can delete WhatsApp leads" on public.whatsapp_leads;
drop policy if exists "Admins can read WhatsApp leads"          on public.whatsapp_leads;
drop policy if exists "Admins can archive WhatsApp leads"       on public.whatsapp_leads;
drop policy if exists "Admins can delete WhatsApp leads"        on public.whatsapp_leads;
create policy "Admins can read WhatsApp leads" on public.whatsapp_leads
  for select to authenticated using ((select public.is_admin()));
create policy "Admins can archive WhatsApp leads" on public.whatsapp_leads
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete WhatsApp leads" on public.whatsapp_leads
  for delete to authenticated using ((select public.is_admin()));

-- contact_submissions
drop policy if exists "Authenticated can read contact submissions"   on public.contact_submissions;
drop policy if exists "Authenticated can delete contact submissions" on public.contact_submissions;
drop policy if exists "Admins can read contact submissions"          on public.contact_submissions;
drop policy if exists "Admins can archive contact submissions"       on public.contact_submissions;
drop policy if exists "Admins can delete contact submissions"        on public.contact_submissions;
create policy "Admins can read contact submissions" on public.contact_submissions
  for select to authenticated using ((select public.is_admin()));
create policy "Admins can archive contact submissions" on public.contact_submissions
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete contact submissions" on public.contact_submissions
  for delete to authenticated using ((select public.is_admin()));

-- assessment_submissions
drop policy if exists "Authenticated can read assessment submissions"   on public.assessment_submissions;
drop policy if exists "Authenticated can delete assessment submissions" on public.assessment_submissions;
drop policy if exists "Admins can read assessment submissions"          on public.assessment_submissions;
drop policy if exists "Admins can archive assessment submissions"       on public.assessment_submissions;
drop policy if exists "Admins can delete assessment submissions"        on public.assessment_submissions;
create policy "Admins can read assessment submissions" on public.assessment_submissions
  for select to authenticated using ((select public.is_admin()));
create policy "Admins can archive assessment submissions" on public.assessment_submissions
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete assessment submissions" on public.assessment_submissions
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- 5. Content tables: authenticated writes → admin-only (0019).
--    Public SELECT policies stay: "Public can read settings",
--    "Public can read videos", "Public can read gallery photos",
--    "Public can read page videos" (page_videos has no write policy).
-- ---------------------------------------------------------------------------

-- settings
drop policy if exists "Authenticated can update settings" on public.settings;
drop policy if exists "Admins can update settings"        on public.settings;
create policy "Admins can update settings" on public.settings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- videos
drop policy if exists "Authenticated can insert videos" on public.videos;
drop policy if exists "Authenticated can update videos" on public.videos;
drop policy if exists "Authenticated can delete videos" on public.videos;
drop policy if exists "Admins can insert videos"        on public.videos;
drop policy if exists "Admins can update videos"        on public.videos;
drop policy if exists "Admins can delete videos"        on public.videos;
create policy "Admins can insert videos" on public.videos
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can update videos" on public.videos
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete videos" on public.videos
  for delete to authenticated using ((select public.is_admin()));

-- gallery_photos
drop policy if exists "Authenticated can insert gallery photos" on public.gallery_photos;
drop policy if exists "Authenticated can update gallery photos" on public.gallery_photos;
drop policy if exists "Authenticated can delete gallery photos" on public.gallery_photos;
drop policy if exists "Admins can insert gallery photos"        on public.gallery_photos;
drop policy if exists "Admins can update gallery photos"        on public.gallery_photos;
drop policy if exists "Admins can delete gallery photos"        on public.gallery_photos;
create policy "Admins can insert gallery photos" on public.gallery_photos
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can update gallery photos" on public.gallery_photos
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete gallery photos" on public.gallery_photos
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- 6. Storage bucket gallery-photos (0025): authenticated writes → admin-only.
--    "Public can read gallery photo files" stays.
-- ---------------------------------------------------------------------------
drop policy if exists "Authenticated can upload gallery photo files" on storage.objects;
drop policy if exists "Authenticated can update gallery photo files" on storage.objects;
drop policy if exists "Authenticated can delete gallery photo files" on storage.objects;
drop policy if exists "Admins can upload gallery photo files"        on storage.objects;
drop policy if exists "Admins can update gallery photo files"        on storage.objects;
drop policy if exists "Admins can delete gallery photo files"        on storage.objects;
create policy "Admins can upload gallery photo files" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery-photos' and (select public.is_admin()));
create policy "Admins can update gallery photo files" on storage.objects
  for update to authenticated using (bucket_id = 'gallery-photos' and (select public.is_admin()));
create policy "Admins can delete gallery photo files" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery-photos' and (select public.is_admin()));

commit;

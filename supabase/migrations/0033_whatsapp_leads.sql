-- Leads captured by the WhatsApp intake dialog (WhatsAppIntakeButton):
-- name / WhatsApp number / problem / city, saved before the patient is
-- sent on to WhatsApp, so the clinic still has the lead even if the
-- patient never presses send there. Same access model as
-- contact_submissions (public insert, logged-in admin read/delete), but
-- with grants tightened to exactly that instead of Supabase's default
-- full-table grants to anon.

create table if not exists public.whatsapp_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 8 and 20),
  problem text not null check (char_length(problem) between 1 and 500),
  location text not null check (char_length(location) between 1 and 100),
  kind text not null check (kind in ('health-check', 'online', 'international')),
  plan_label text check (plan_label is null or char_length(plan_label) <= 100),
  page_path text check (page_path is null or char_length(page_path) <= 200),
  consent boolean not null default false
);

alter table public.whatsapp_leads enable row level security;

revoke all on public.whatsapp_leads from anon, authenticated;
grant insert on public.whatsapp_leads to anon;
grant select, delete on public.whatsapp_leads to authenticated;

create policy "Anyone can submit a WhatsApp lead"
  on public.whatsapp_leads for insert to anon, authenticated
  with check (consent = true);

create policy "Authenticated can read WhatsApp leads"
  on public.whatsapp_leads for select to authenticated
  using (true);

create policy "Authenticated can delete WhatsApp leads"
  on public.whatsapp_leads for delete to authenticated
  using (true);

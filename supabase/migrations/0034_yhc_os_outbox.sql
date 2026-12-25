-- Website → YHC-OS (clinic app) lead feed: outbox (25 Dec 2026).
--
-- Contract: YHC_OS_WEBSITE_TO_APP_CONTRACT.md (owner-provided). Every
-- website enquiry is saved in this project FIRST (contact_submissions,
-- whatsapp_leads, assessment_submissions — unchanged), then a trigger puts
-- one row in yhc_os_outbox. The Edge Function `yhc-os-sync` (run every
-- minute by pg_cron, see supabase/sql/yhc_os_sync_schedule.sql) sends
-- pending rows to the app's external-lead-webhook with the retry/back-off
-- rule from the contract, and records the result here.
--
-- Nothing in this table is ever shown to a browser: RLS is on and anon /
-- authenticated have no grants; only the service role (Edge Function)
-- reads or writes it.
--
-- Decisions baked in (owner):
-- - No `appointment` object is ever built: on the website the patient does
--   not pick a slot; reception books (owner Q53).
-- - Non-Indian mobiles are kept but marked `skipped`, because the contract
--   says the app refuses other countries (open question for the owner, Q170).
-- - Old rows are NOT back-filled; only enquiries made after this migration.

create table if not exists public.yhc_os_outbox (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source_table text not null,
  source_id uuid not null,
  -- Same request_id on every retry of this submission (contract §4).
  request_id text not null unique,
  payload jsonb not null,
  status text not null default 'pending'
    check (status in ('pending', 'sending', 'sent', 'failed', 'skipped')),
  attempts integer not null default 0,
  next_attempt_at timestamptz not null default now(),
  claimed_at timestamptz,
  last_attempt_at timestamptz,
  last_http_status integer,
  last_error text,
  -- From the app's reply; kept here only (never sent to the browser).
  app_lead_id text,
  app_kind text,
  sent_at timestamptz,
  unique (source_table, source_id)
);

create index if not exists yhc_os_outbox_due
  on public.yhc_os_outbox (status, next_attempt_at);
create index if not exists yhc_os_outbox_last_attempt
  on public.yhc_os_outbox (last_attempt_at);

alter table public.yhc_os_outbox enable row level security;
revoke all on public.yhc_os_outbox from anon, authenticated;
grant select, update on public.yhc_os_outbox to service_role;

-- Indian mobile → 10 digits, or null (contract: 10 digits; +91 / 91 / 0
-- in front and spaces are fine; other countries are refused). A number
-- written with "+" or "00" counts as Indian only if the code is 91, so
-- e.g. +65 9123 4567 (Singapore) is not mistaken for an Indian mobile.
create or replace function public.yhc_os_indian_mobile(raw text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case
    when t ~ '^(\+|00)' then case when d ~ '^(00)?91[6-9][0-9]{9}$' then right(d, 10) end
    when d ~ '^[6-9][0-9]{9}$' then d
    when d ~ '^91[6-9][0-9]{9}$' then substr(d, 3)
    when d ~ '^0[6-9][0-9]{9}$' then substr(d, 2)
  end
  from (select btrim(coalesce(raw, '')) as t,
               regexp_replace(coalesce(raw, ''), '[^0-9]', '', 'g') as d) s;
$$;

revoke execute on function public.yhc_os_indian_mobile(text) from public, anon, authenticated;

create or replace function public.yhc_os_enqueue()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_phone text;
  v_message text;
  v_interest text;
  v_city text;
  v_page text;
  v_mobile text;
  v_payload jsonb;
begin
  if tg_table_name = 'whatsapp_leads' then
    v_name := new.name;
    v_phone := new.phone;
    -- Payment alerts (payment-issue / verify routes) share this table;
    -- label them so staff don't read them as a new enquiry form.
    v_message := case
      when new.location in ('Website checkout', 'Website courier payment')
        then concat('[Website payment alert] ', new.problem)
      else concat('[Website ', new.kind, ' form] ', new.problem)
    end;
    v_interest := null;
    -- Payment alerts use location "Website checkout" etc. — not a city.
    v_city := case when new.location ilike 'website%' then null else new.location end;
    v_page := case when new.page_path like '/%' then 'https://yadavhomeoclinic.com' || new.page_path end;
  elsif tg_table_name = 'contact_submissions' then
    v_name := new.full_name;
    v_phone := new.phone;
    v_message := concat_ws(' | ',
      '[Website contact form] ' || new.consultation_type,
      nullif(new.message, ''),
      case when new.heard_from is not null then 'Heard from: ' || new.heard_from end);
    v_interest := new.condition;
    v_city := new.city_country;
    v_page := 'https://yadavhomeoclinic.com/contact';
  elsif tg_table_name = 'assessment_submissions' then
    v_name := new.name;
    v_phone := new.phone;
    v_message := concat_ws(' | ',
      '[Website Root Cause Assessment]',
      'Since: ' || new.duration,
      'Tried: ' || new.prior_treatment,
      'Impact: ' || new.impact,
      'Prefers: ' || new.preference);
    v_interest := new.concern;
    v_city := null;
    v_page := 'https://yadavhomeoclinic.com/root-cause-assessment';
  else
    return new;
  end if;

  v_mobile := public.yhc_os_indian_mobile(v_phone);
  v_payload := jsonb_strip_nulls(jsonb_build_object(
    'request_id', 'web-' || tg_table_name || '-' || new.id,
    'source', 'WEBSITE',
    'name', left(v_name, 120),
    'mobile', coalesce(v_mobile, v_phone),
    'message', left(v_message, 1000),
    'disease_interest', v_interest,
    'city', v_city,
    'page_url', v_page
  ));

  insert into public.yhc_os_outbox (source_table, source_id, request_id, payload, status, last_error)
  values (
    tg_table_name,
    new.id,
    'web-' || tg_table_name || '-' || new.id,
    v_payload,
    case when v_mobile is null then 'skipped' else 'pending' end,
    case when v_mobile is null then 'Not an Indian mobile — app refuses other countries (owner Q170)' end
  )
  on conflict (source_table, source_id) do nothing;

  return new;
exception when others then
  -- Never block the patient's enquiry because the outbox failed.
  raise warning 'yhc_os_enqueue failed for % %: %', tg_table_name, new.id, sqlerrm;
  return new;
end;
$$;

revoke all on function public.yhc_os_enqueue() from public, anon, authenticated;

drop trigger if exists yhc_os_enqueue_whatsapp_leads on public.whatsapp_leads;
create trigger yhc_os_enqueue_whatsapp_leads
  after insert on public.whatsapp_leads
  for each row execute function public.yhc_os_enqueue();

drop trigger if exists yhc_os_enqueue_contact_submissions on public.contact_submissions;
create trigger yhc_os_enqueue_contact_submissions
  after insert on public.contact_submissions
  for each row execute function public.yhc_os_enqueue();

drop trigger if exists yhc_os_enqueue_assessment_submissions on public.assessment_submissions;
create trigger yhc_os_enqueue_assessment_submissions
  after insert on public.assessment_submissions
  for each row execute function public.yhc_os_enqueue();

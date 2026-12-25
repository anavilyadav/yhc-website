-- 0035 — consent column on the contact form and Root Cause Assessment rows
-- (owner Q18 / audit MI-031). The WhatsApp details form (whatsapp_leads)
-- already stores consent; the contact form and the assessment now ask for
-- the same tick and their APIs save consent = true with every row.
--
-- APPLY THIS BEFORE DEPLOYING THE CODE that writes the column: the new
-- /api/contact and /api/assessment/submit insert `consent`, which fails if
-- the column is missing. The old code keeps working after this migration,
-- because existing and new rows without the field get the default (false).

alter table public.contact_submissions
  add column if not exists consent boolean not null default false;

alter table public.assessment_submissions
  add column if not exists consent boolean not null default false;

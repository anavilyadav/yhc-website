-- Copied from the live database (supabase_migrations.schema_migrations, version 20260915180229) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: 0029_lead_tables_authenticated_read. 1 statement, copied byte-for-byte below this header.

-- Contact form and Root Cause Assessment submissions carry real patient
-- PII (name, phone, health concern) and previously had no SELECT policy
-- at all, meaning the data was write-only from the admin's own logged-in
-- session too — the /admin/leads page needs authenticated read (and
-- delete, to clear resolved/spam entries) access to both.

create policy "Authenticated can read contact submissions"
  on contact_submissions for select
  to authenticated
  using (true);

create policy "Authenticated can delete contact submissions"
  on contact_submissions for delete
  to authenticated
  using (true);

create policy "Authenticated can read assessment submissions"
  on assessment_submissions for select
  to authenticated
  using (true);

create policy "Authenticated can delete assessment submissions"
  on assessment_submissions for delete
  to authenticated
  using (true);

-- Copied from the live database (supabase_migrations.schema_migrations, version 20260921114638) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: 0030_registration_council_rajasthan_only. 1 statement, copied byte-for-byte below this header.

-- Dr Anavil confirmed (chat, 2026-09-21): no documentation for Central
-- Council of Homeopathy or National Commission for Homoeopathy — only
-- the Rajasthan-level registration is held. Removes the unconfirmed
-- national-body claim from both doctors' credential text.
update doctors set registration_council = 'Rajasthan Homeopathic Council';
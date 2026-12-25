-- Copied from the live database (supabase_migrations.schema_migrations, version 20260922092959) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: set_facebook_instagram_urls. 1 statement, copied byte-for-byte below this header.

UPDATE settings SET facebook_url = 'https://www.facebook.com/yhcresearchcentre/', instagram_url = 'https://www.instagram.com/yadavhomeoclinic/' WHERE id = 1;
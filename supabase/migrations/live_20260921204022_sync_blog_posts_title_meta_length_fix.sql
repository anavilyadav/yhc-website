-- Copied from the live database (supabase_migrations.schema_migrations, version 20260921204022) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: sync_blog_posts_title_meta_length_fix. 1 statement, copied byte-for-byte below this header.

UPDATE blog_posts SET title = 'Can Homeopathy Cure Vitiligo?', meta_description = 'Can vitiligo be cured by homeopathy? An honest, evidence-based answer from Dr Anavil Yadav of Yadav Homeo Clinic — based on 35 years treating vitiligo.' WHERE slug = 'can-homeopathy-cure-vitiligo';

UPDATE blog_posts SET title = 'Can Homeopathy Help With Autism?', meta_description = 'Can homeopathy help a child with autism? Dr Anavil Yadav of Yadav Homeo Clinic answers honestly, based on 35 years and 5000+ autism cases treated.' WHERE slug = 'homeopathy-for-autism';

UPDATE blog_posts SET title = 'High Creatinine & Kidney Disease', meta_description = 'Can homeopathy reduce high creatinine and help kidney disease? An honest clinical answer from Dr Anavil Yadav, based on treating hundreds of CKD patients.' WHERE slug = 'homeopathy-for-high-creatinine-kidney-disease';

UPDATE blog_posts SET title = 'What to Expect: First Consultation', meta_description = 'Wondering what a first homeopathy consultation is like at Yadav Homeo Clinic? Dr Anavil Yadav walks you through every step, from arrival to prescription.' WHERE slug = 'what-to-expect-first-homeopathy-consultation';

UPDATE blog_posts SET title = '5 Myths About Homeopathy, Answered', meta_description = 'Is homeopathy just a placebo? Only for minor conditions? Dr Anavil Yadav addresses the 5 biggest myths about homeopathy honestly, with clinical examples.' WHERE slug = 'myths-about-homeopathy-answered';
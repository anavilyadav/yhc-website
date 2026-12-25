# Live database vs repo migrations

Checked on 25 Dec 2026 against the live website database (Supabase project "YHC WEBSITE MUMBAI"),
table `supabase_migrations.schema_migrations`. The table has **53 rows**, and each row holds **1 statement**.

## Summary

- **25** live migrations already had a repo file with the same name. In all 25 the SQL is the same.
  Only comments and whitespace differ: the repo files carry extra comment headers.
- **28** live migrations had no repo file. They are now copied in as `live_<version>_<name>.sql`,
  byte for byte. Each file has a 2-line header, then the live statement exactly as stored. The md5 of
  each statement was checked against the live database.
- **2** repo files are not in the live history (see below).
- Nothing was changed in the live database. This check only ran SELECT queries.

## Every live migration → repo file

| # | Live version | Live name | Repo file | Note |
|---|---|---|---|---|
| 1 | 20260908133751 | `schema_structure_and_base_seed` | `live_20260908133751_schema_structure_and_base_seed.sql` | New copy from live. |
| 2 | 20260908133809 | `0001_create_doctors_table` | `0001_create_doctors_table.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 3 | 20260908164806 | `0002_appointment_contact` | `0002_appointment_contact.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 4 | 20260908165018 | `0003_blog_posts` | `0003_blog_posts.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 5 | 20260908165032 | `0004_flexible_pricing` | `0004_flexible_pricing.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 6 | 20260908165049 | `0005_page_videos` | `0005_page_videos.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 7 | 20260908165104 | `0006_disease_pages_geo_fields` | `0006_disease_pages_geo_fields.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 8 | 20260908165121 | `0007_real_pricing_tiers` | `0007_real_pricing_tiers.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 9 | 20260908165237 | `disease_01_skin_diseases` | `live_20260908165237_disease_01_skin_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 10 | 20260908165336 | `disease_02_autoimmune_diseases` | `live_20260908165336_disease_02_autoimmune_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 11 | 20260908165417 | `disease_03_cancer` | `live_20260908165417_disease_03_cancer.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 12 | 20260908165509 | `disease_04_renal_diseases` | `live_20260908165509_disease_04_renal_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 13 | 20260908165555 | `disease_05_genetic_diseases` | `live_20260908165555_disease_05_genetic_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 14 | 20260908165648 | `disease_06_autism` | `live_20260908165648_disease_06_autism.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 15 | 20260908165737 | `disease_07_nervous_system_disease` | `live_20260908165737_disease_07_nervous_system_disease.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 16 | 20260908165830 | `disease_08_childrens_health` | `live_20260908165830_disease_08_childrens_health.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 17 | 20260908165929 | `disease_09_womens_health` | `live_20260908165929_disease_09_womens_health.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 18 | 20260908170022 | `disease_10_mens_health` | `live_20260908170022_disease_10_mens_health.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 19 | 20260908170111 | `disease_11_respiratory_diseases` | `live_20260908170111_disease_11_respiratory_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 20 | 20260908170203 | `disease_12_digestive_diseases` | `live_20260908170203_disease_12_digestive_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 21 | 20260908170250 | `disease_13_hormonal_diseases` | `live_20260908170250_disease_13_hormonal_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 22 | 20260908170347 | `disease_14_mental_health` | `live_20260908170347_disease_14_mental_health.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 23 | 20260908170431 | `disease_15_joint_bone_diseases` | `live_20260908170431_disease_15_joint_bone_diseases.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 24 | 20260908170506 | `disease_16_heart_cardiac_support` | `live_20260908170506_disease_16_heart_cardiac_support.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 25 | 20260908170541 | `disease_17_sexual_health` | `live_20260908170541_disease_17_sexual_health.sql` | New copy from live. Also contained in `0008_disease_pages_refresh_seed.sql`. |
| 26 | 20260908173711 | `0009_clinic_locations_real_data` | `0009_clinic_locations_real_data.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 27 | 20260909112150 | `0010_doctors_seed` | `0010_doctors_seed.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 28 | 20260911074252 | `0011_disease_pages_section_ui_hints` | `0011_disease_pages_section_ui_hints.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 29 | 20260911085250 | `0012_testimonials_anonymize` | `live_20260911085250_0012_testimonials_anonymize.sql` | New copy from live. |
| 30 | 20260911085752 | `0013_disease_pages_testimonial_anonymize` | `0013_disease_pages_testimonial_anonymize.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 31 | 20260911090234 | `0014_remove_avoid_dialysis_claims` | `0014_remove_avoid_dialysis_claims.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 32 | 20260911090732 | `0015_anavil_specialist_wording` | `0015_anavil_specialist_wording.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 33 | 20260911092126 | `0016_related_videos` | `0016_related_videos.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 34 | 20260911093120 | `0017_settings` | `0017_settings.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 35 | 20260911094629 | `0018_gallery_photos` | `0018_gallery_photos.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 36 | 20260911095820 | `0019_admin_write_policies` | `0019_admin_write_policies.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 37 | 20260911112407 | `0020_blog_soften_dialysis_claim` | `0020_blog_soften_dialysis_claim.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 38 | 20260911120634 | `0021_blog_myths_soften_creatinine` | `0021_blog_myths_soften_creatinine.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 39 | 20260911121117 | `0022_renal_meta_soften` | `0022_renal_meta_soften.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 40 | 20260911121251 | `0023_hormonal_meta_soften` | `0023_hormonal_meta_soften.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 41 | 20260911121556 | `0024_autoimmune_testimonial_soften` | `0024_autoimmune_testimonial_soften.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 42 | 20260912103331 | `0025_gallery_photos_storage` | `0025_gallery_photos_storage.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 43 | 20260915050816 | `0026_domestic_pricing_plan_b` | `0026_domestic_pricing_plan_b.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |
| 44 | 20260915161522 | `0027_sync_expanded_faqs` | `live_20260915161522_0027_sync_expanded_faqs.sql` | New copy from live. |
| 45 | 20260915175801 | `0028_create_assessment_submissions` | `live_20260915175801_0028_create_assessment_submissions.sql` | New copy from live. |
| 46 | 20260915180229 | `0029_lead_tables_authenticated_read` | `live_20260915180229_0029_lead_tables_authenticated_read.sql` | New copy from live. |
| 47 | 20260921114638 | `0030_registration_council_rajasthan_only` | `live_20260921114638_0030_registration_council_rajasthan_only.sql` | New copy from live. |
| 48 | 20260921123930 | `0031_sync_35_years_consistency` | `live_20260921123930_0031_sync_35_years_consistency.sql` | New copy from live. |
| 49 | 20260921124749 | `0032_sync_blog_posts_35_years` | `live_20260921124749_0032_sync_blog_posts_35_years.sql` | New copy from live. |
| 50 | 20260921203955 | `sync_disease_page_titles_meta_length_fix` | `live_20260921203955_sync_disease_page_titles_meta_length_fix.sql` | New copy from live. |
| 51 | 20260921204022 | `sync_blog_posts_title_meta_length_fix` | `live_20260921204022_sync_blog_posts_title_meta_length_fix.sql` | New copy from live. |
| 52 | 20260922092959 | `set_facebook_instagram_urls` | `live_20260922092959_set_facebook_instagram_urls.sql` | New copy from live. |
| 53 | 20261004074324 | `0033_whatsapp_leads` | `0033_whatsapp_leads.sql` | Existing repo file. Same SQL as live (only comments/whitespace differ). |

## Repo files NOT in the live history

| Repo file | Status |
|---|---|
| `0008_disease_pages_refresh_seed.sql` | No migration has this name live. Its SQL is exactly `disease_01` … `disease_17` run one after another (checked, ignoring comments and whitespace). On the live database it was applied as those 17 separate migrations. |
| `0034_yhc_os_outbox.sql` | New (website → YHC-OS lead feed). Not applied yet. This is expected. |

There is also no repo file numbered `0012`. The live `0012_testimonials_anonymize` is now
`live_20260911085250_0012_testimonials_anonymize.sql`.

## Not in any migration

- **The 18 Dec text edits** were run on the live database as direct `UPDATE`s. They are not in any
  migration, live or repo. Rebuilding from these files alone will **not** reproduce them.
- `supabase/schema.sql` (outside this folder) is a separate snapshot. It is **not** identical to the
  live `schema_structure_and_base_seed` migration.

## Before rebuilding a database from these files

- **Apply in live version order** (the table above). Do not apply in file-name order: the `live_…` files
  sort after the `00xx_…` files, which would be wrong.
- Apply **either** `0008_disease_pages_refresh_seed.sql` **or** the 17 `live_…_disease_…` files. Never both,
  because they insert the same rows.
- The `live_…` files are a record of what already ran live. **Do not re-run them on the live database.**
- Some early seeds (the base seed, the disease seeds) contain named testimonials. Later migrations
  (0012, 0013, 0024) anonymise and soften them. The same text was already in the repo in `0008` and `schema.sql`.

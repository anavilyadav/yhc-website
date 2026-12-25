-- Copied from the live database (supabase_migrations.schema_migrations, version 20260921203955) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: sync_disease_page_titles_meta_length_fix. 1 statement, copied byte-for-byte below this header.

UPDATE disease_pages SET page_title = 'Homeopathy for Skin Diseases in Jaipur | Yadav Homeo', meta_description = 'Homeopathic treatment for vitiligo, psoriasis, eczema, urticaria and chronic skin diseases in Jaipur. 35+ years experience, 1000+ skin patients treated.' WHERE slug = 'skin-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Genetic Diseases in Jaipur | Yadav Homeo', meta_description = 'Homeopathic management of Down syndrome, thalassemia, haemophilia and genetic conditions in Jaipur — quality-of-life support, 35+ years of experience.' WHERE slug = 'genetic-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Children in Jaipur | Yadav Homeo Clinic', meta_description = 'Safe, gentle homeopathic treatment for children — recurrent infections, tonsillitis, bed-wetting, allergies. Yadav Homeo Clinic, Jaipur, 35+ years.' WHERE slug = 'childrens-health';

UPDATE disease_pages SET page_title = 'Homeopathy for Joint & Bone Diseases in Jaipur | Yadav Homeo', meta_description = 'Homeopathic treatment for Rheumatoid Arthritis, Ankylosing Spondylitis, Avascular Necrosis, Slipped Disc and Gout in Jaipur. 35+ years. No painkillers.' WHERE slug = 'joint-bone-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Men''s Health in Jaipur | Yadav Homeo Clinic', meta_description = 'Confidential homeopathic treatment for male infertility, prostate disease, sexual health and men''s health concerns in Jaipur. Complete privacy assured.' WHERE slug = 'mens-health';

UPDATE disease_pages SET page_title = 'Homeopathy for Autoimmune Diseases in Jaipur | Yadav Homeo', meta_description = 'Constitutional homeopathic treatment for rheumatoid arthritis, lupus, Hashimoto''s thyroiditis, scleroderma and autoimmune diseases in Jaipur. 35+ years.' WHERE slug = 'autoimmune-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Cancer Support in Jaipur | Yadav Homeo Clinic', meta_description = 'Homeopathy as supportive care during and after cancer treatment — reduce chemotherapy side effects, strengthen immunity. Yadav Homeo Clinic, Jaipur.' WHERE slug = 'cancer';

UPDATE disease_pages SET page_title = 'Homeopathy for Women''s Health in Jaipur | Yadav Homeo Clinic', meta_description = 'Homeopathic treatment for PCOD/PCOS, uterine fibroids, irregular periods, menopause and female infertility in Jaipur. Yadav Homeo Clinic, 35+ years.' WHERE slug = 'womens-health';

UPDATE disease_pages SET page_title = 'Homeopathy for Sexual Health in Jaipur | Yadav Homeo Clinic' WHERE slug = 'sexual-health';

UPDATE disease_pages SET page_title = 'Homeopathy for Mental Health in Jaipur | Yadav Homeo Clinic', meta_description = 'Safe, non-habit-forming homeopathic treatment for anxiety, depression, OCD and insomnia in Jaipur. No side effects, no dependency. 35+ years experience.' WHERE slug = 'mental-health';

UPDATE disease_pages SET page_title = 'Homeopathy for Heart Disease Support in Jaipur | Yadav Homeo', meta_description = 'Homeopathic supportive care for heart conditions — ASD, VSD, Eisenmenger''s Syndrome, high BP, cardiomyopathy in Jaipur, alongside your cardiologist.' WHERE slug = 'heart-cardiac-support';

UPDATE disease_pages SET page_title = 'Homeopathy for Kidney Disease in Jaipur | Yadav Homeo Clinic', meta_description = 'Homeopathic support for CKD, high creatinine and nephrotic syndrome in Jaipur, alongside your nephrologist''s care. 35+ years of clinical experience.' WHERE slug = 'renal-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Autism in Jaipur | Yadav Homeo Clinic', meta_description = '5000+ special children treated. Homeopathic care for autism, ADHD, speech delay and developmental disorders in Jaipur and online. 35 years experience.' WHERE slug = 'autism';

UPDATE disease_pages SET page_title = 'Homeopathy for Neurological Diseases in Jaipur | Yadav Homeo', meta_description = 'Constitutional homeopathic treatment for epilepsy, migraine, cerebral palsy and Parkinson''s disease in Jaipur. Yadav Homeo Clinic, 35+ years experience.' WHERE slug = 'nervous-system-disease';

UPDATE disease_pages SET page_title = 'Homeopathy for Respiratory Diseases in Jaipur | Yadav Homeo', meta_description = 'Effective homeopathic treatment for asthma, sinusitis, allergic rhinitis and chronic respiratory conditions in Jaipur. Reduce steroid dependence.' WHERE slug = 'respiratory-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Digestive Diseases in Jaipur | Yadav Homeo', meta_description = 'Homeopathic treatment for IBS, ulcerative colitis, Crohn''s disease, piles and acidity in Jaipur. Heal from the root. Yadav Homeo Clinic, 35+ years.' WHERE slug = 'digestive-diseases';

UPDATE disease_pages SET page_title = 'Homeopathy for Hormonal Disorders in Jaipur | Yadav Homeo', meta_description = 'Constitutional homeopathic treatment for thyroid disorders, PCOD and hormonal imbalances in Jaipur. Yadav Homeo Clinic, 35+ years of experience.' WHERE slug = 'hormonal-diseases';
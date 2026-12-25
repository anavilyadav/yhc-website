-- Copied from the live database (supabase_migrations.schema_migrations, version 20260911085250) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: 0012_testimonials_anonymize. 1 statement, copied byte-for-byte below this header.


update testimonials set
  patient_name = 'Patient',
  age = null,
  quote = 'I had vitiligo spreading on my face and hands for 6 years. Three dermatologists. Two other homeopaths. Nothing stopped the spread. Within 3 months of starting treatment with Dr Yadav, new patches stopped appearing. By the 7th month I could see pigment dots forming inside the old patches. It''s been 14 months and my face patches have shown meaningful repigmentation. I still cannot believe it. Individual results vary.'
where id = '390baef9-f0f6-41bf-b5f1-7059ab0d81e0';

update testimonials set
  patient_name = 'Family Member',
  age = null,
  quote = 'My father''s kidney health had declined significantly and his nephrologist recommended close monitoring. We were desperate for additional support. My cousin suggested Dr Yadav. We started homeopathic treatment alongside his ongoing nephrology care. Over the following months, his kidney function showed meaningful improvement, tracked through regular blood work with his nephrologist. We continue this integrated approach and are grateful for the support Dr Yadav has provided. Individual results vary.'
where id = '170de51d-6080-451a-9e1c-8cb8a33105ad';

update testimonials set
  patient_name = 'Parent',
  age = null,
  quote = 'Our son was diagnosed with severe autism at age 2. He was non-verbal, had frequent meltdowns, and struggled to sleep through the night. After 8 months of Dr Yadav''s treatment, he began sleeping through the night — that alone changed our family''s life. By 12 months he said his first word. He is now attending school with support. This clinic gave us our son back. Individual results vary.'
where id = '96833b29-5d89-4433-8783-9eba45f4e0ff';

update testimonials set
  patient_name = 'Patient',
  age = null,
  quote = 'Psoriasis covered my arms, legs and scalp for 11 years. I was on methotrexate and steroids for 4 years with constant side effects. I came to Yadav Homeo Clinic as a last option. After 10 months of constitutional treatment, most of my skin has cleared — without any steroids. The improvement has been steady and real. I only wish I had come here first. Individual results vary.'
where id = '16eb2a91-fc4a-473c-bbae-54d19b9e1362';

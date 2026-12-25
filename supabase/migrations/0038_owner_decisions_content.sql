-- Owner-approved content fixes in the live database (25 Dec 2026).
-- Each one mirrors a code seed change (lib/data/disease-page-content.ts,
-- lib/content/doctors-seed.ts, pricing fallback) so seeds and Supabase stay
-- in sync. Idempotent: every UPDATE only touches rows still holding the old text.

-- Q105: /skin-diseases is about all skin diseases, not only vitiligo
-- (breadcrumb, schema and WhatsApp text read "…for Vitiligo").
update public.disease_pages
set about_condition = jsonb_set(about_condition, '{name}', '"Skin Diseases"')
where slug = 'skin-diseases' and about_condition->>'name' = 'Vitiligo';

-- Q99: one helpline everywhere — Tele-MANAS 14416 (government, free, 24×7).
update public.disease_pages
set sections = replace(sections::text, 'call iCall: 9152987821', 'call Tele-MANAS on 14416 (free, 24×7)')::jsonb
where slug = 'mental-health' and sections::text like '%iCall: 9152987821%';

-- Q93 (approved Option A) + owner 25 Dec ("jaundice hata do"): children's
-- page infant answer without "safest / no known side effects / jaundice".
update public.disease_pages
set faqs = (
  select jsonb_agg(
    case when f->>'question' = 'Are homeopathic medicines safe for newborns and infants?'
      then jsonb_set(f, '{answer}', to_jsonb(
        'Homeopathic medicines are gentle and are given to children, including infants. We see infants from the newborn stage for conditions like colic, feeding difficulties and eczema. Please always tell us your child''s age and mention every medicine your child takes, so the doctor can prescribe with the right care.'::text))
      else f end
    order by ord)
  from jsonb_array_elements(faqs) with ordinality as x(f, ord)
)
where slug = 'childrens-health' and faqs::text like '%among the safest medicines that exist for infants%';

-- Q102: /digestive-diseases — shorten the piles section now that the
-- dedicated page exists (also removes "Treated Without Surgery" and the
-- outcome timelines). The surgery safety note stays.
update public.disease_pages
set sections = (
  select jsonb_agg(
    case when s->>'heading' = 'Piles, Fissures, Fistula — Treated Without Surgery in Many Cases'
      then jsonb_build_object(
        'heading', 'Piles, Fissure & Fistula',
        'navLabel', 'Piles & Fissures',
        'paragraphs', jsonb_build_array(
          'Piles (haemorrhoids), anal fissure and fistula are three different problems that are often confused. They are common, uncomfortable, and often put off for too long out of embarrassment.',
          'Our dedicated Piles, Fissure & Fistula page explains each one, the warning signs that need prompt attention, when a surgeon''s opinion is needed, and how classical homeopathic case-taking approaches them — see the link under "In-Depth Guides" on this page.'
        ),
        'note', s->>'note')
      else s end
    order by ord)
  from jsonb_array_elements(sections) with ordinality as x(s, ord)
)
where slug = 'digestive-diseases'
  and sections::text like '%Piles, Fissures, Fistula — Treated Without Surgery in Many Cases%';

-- Q148: Dr T P Yadav's degree is MD (Hom).
update public.doctors
set role_title = replace(role_title, 'BHMS, MD', 'BHMS, MD (Hom)'),
    credential_name = 'BHMS, MD (Hom)'
where slug = 'dr-tp-yadav' and credential_name = 'BHMS, MD';

-- Dr Anavil: "9+ years practice" is out of date — owner facts: at the
-- clinic since 2010 (as an intern), BHMS 2016.
update public.doctors
set short_bio = replace(short_bio, 'BHMS, 9+ years practice.', 'BHMS (2016); at the clinic since 2010.')
where slug = 'dr-anavil-yadav' and short_bio like '%BHMS, 9+ years practice.%';

-- Q58 / L-9: who spends the 45–60 minutes (same as the live appointment FAQ 2).
update public.pricing_plans
set inclusions = array_replace(inclusions, '45 to 60 minutes with the doctor',
  '45–60 minute case history by our clinical team; prescription by Dr T P Yadav or Dr Anavil Yadav')
where '45 to 60 minutes with the doctor' = any(inclusions);

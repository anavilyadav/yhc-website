-- Copied from the live database (supabase_migrations.schema_migrations, version 20260908170541) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: disease_17_sexual_health. 1 statement, copied byte-for-byte below this header.

insert into public.disease_pages (
  slug, page_title, meta_description, focus_keyword, secondary_keywords,
  hero, conditions_intro, conditions, sections, patient_story, faqs,
  final_cta, disclaimer, disclaimer_prominent, about_condition,
  is_published, display_order, comparison_table, common_triggers,
  common_symptoms, sound_familiar
) values
(
  $v$sexual-health$v$,
  $v$Homeopathy for Sexual Health in Jaipur | Confidential Consultation | Yadav Homeo Clinic$v$,
  $v$Confidential homeopathic consultation for sexual health concerns — loss of libido, genital infections, STIs in Jaipur. Complete privacy. Dr Anavil Yadav.$v$,
  $v$sexual health homeopathy Jaipur$v$,
  $v$["STI homeopathy treatment","genital herpes homeopathy","loss of libido treatment Jaipur"]$v$::jsonb,
  $v${"headline":"Some Health Problems Are the Hardest to Speak About. This Page Is for Those.","subheadline":"Sexual health concerns — infections, changes in desire, recurring genital conditions — carry a weight that most other health problems do not. They are private. They are sometimes embarrassing. And they are genuinely treatable. At Yadav Homeo Clinic, all sexual health consultations are completely confidential — between you and your doctor only."}$v$::jsonb,
  $v$We treat the following sexual health conditions with complete confidentiality:$v$,
  $v$["Loss of Libido — hormonal, psychological or constitutional causes addressed through individualised homeopathic case-taking","Genital Herpes (Herpes Simplex Virus) — recurrence reduction is the primary goal; constitutional treatment for the frequency and severity of outbreaks","Genital Warts (HPV) — constitutional homeopathy to support the immune response to HPV","Syphilis (managed/tertiary) — supportive constitutional care alongside conventional treatment","Gonorrhea — acute gonorrhea requires antibiotic treatment; homeopathy plays a role in recurrent cases and rebuilding post-infection health","Chlamydia Infection — similar to gonorrhea: acute cases need antibiotics, with constitutional care for recurrent susceptibility"]$v$::jsonb,
  $v$[{"heading":"Complete Confidentiality — Always","paragraphs":["All consultations for sexual health conditions are conducted with complete confidentiality. Online consultation is available — from your phone, private, with no in-person visit required. No records are shared with anyone without your explicit consent."],"note":"Important: Acute bacterial STIs (gonorrhea, chlamydia, syphilis) require antibiotic treatment. We never advise against this. Homeopathy plays a supportive role — for recurrence prevention, constitutional health, and recovery."},{"heading":"Loss of Libido — Treated as an Individual Case, Not a Generic Complaint","paragraphs":["Loss of libido can come from hormonal changes, psychological stress, relationship strain, or a constitutional pattern unique to the individual — often a combination of more than one. Rather than a single generic remedy for 'low libido,' we take a detailed individual case history to understand which of these is driving it for you specifically, and prescribe accordingly."]},{"heading":"Genital Herpes & HPV — Reducing Recurrence, Supporting Immunity","paragraphs":["For genital herpes, our primary goal is recurrence reduction — addressing the constitutional susceptibility that allows the virus to reactivate, rather than treating each outbreak as an isolated event. For genital warts (HPV), constitutional treatment aims to support the body's own immune response to the virus. Neither of these approaches replaces any antiviral treatment your doctor has prescribed."]}]$v$::jsonb,
  null,
  $v$[{"question":"Is online consultation available for sexual health?","answer":"Yes — online consultation is actually preferred by most patients for sexual health concerns. Complete privacy, from your own phone and home, with no one else present. Reports can be shared securely over WhatsApp."},{"question":"Is this completely confidential?","answer":"Yes. No records are shared with anyone. The consultation is strictly between you and your doctor."},{"question":"I get genital herpes outbreaks every few months. Can homeopathy reduce how often they happen?","answer":"Recurrence reduction is our primary goal for genital herpes — constitutional treatment addresses the pattern of susceptibility that allows the virus to reactivate, rather than treating each outbreak in isolation. We assess your specific outbreak frequency and triggers at the first consultation and give an honest sense of what's realistic."},{"question":"Will I be judged or asked uncomfortable questions?","answer":"No. We approach every sexual health consultation with the same clinical professionalism as any other medical condition — no judgment, no unnecessary questions. You share what's relevant to your case, at your own pace."}]$v$::jsonb,
  $v$Ready to Talk? Every Conversation Here Is Completely Confidential.$v$,
  $v$This page provides general information about how classical homeopathy may support sexual health concerns. Individual results vary and are not guaranteed. Acute bacterial infections require antibiotic treatment — this page is not a substitute for diagnosis and treatment from a qualified physician. All consultations remain strictly confidential.$v$,
  false,
  $v${"name":"Sexual Health Conditions","alternateNames":["Loss of Libido","Genital Herpes","STIs"],"description":"A range of sexual health concerns — including loss of libido, genital infections and recurrent STIs — supported here with constitutional homeopathic treatment under strict confidentiality."}$v$::jsonb,
  true,
  17,
  null,
  null,
  $v$["Recurring Outbreaks","Low Libido","Genital Warts"]$v$::jsonb,
  $v$["A concern you've found too embarrassing to bring up with anyone?","Herpes or genital wart outbreaks that keep recurring?","Loss of libido that's affected your confidence or relationship?","Wanting a private conversation, without an in-person visit?"]$v$::jsonb
)
on conflict (slug) do update set
  page_title = excluded.page_title,
  meta_description = excluded.meta_description,
  focus_keyword = excluded.focus_keyword,
  secondary_keywords = excluded.secondary_keywords,
  hero = excluded.hero,
  conditions_intro = excluded.conditions_intro,
  conditions = excluded.conditions,
  sections = excluded.sections,
  patient_story = excluded.patient_story,
  faqs = excluded.faqs,
  final_cta = excluded.final_cta,
  disclaimer = excluded.disclaimer,
  disclaimer_prominent = excluded.disclaimer_prominent,
  about_condition = excluded.about_condition,
  is_published = excluded.is_published,
  display_order = excluded.display_order,
  comparison_table = excluded.comparison_table,
  common_triggers = excluded.common_triggers,
  common_symptoms = excluded.common_symptoms,
  sound_familiar = excluded.sound_familiar,
  updated_at = now();

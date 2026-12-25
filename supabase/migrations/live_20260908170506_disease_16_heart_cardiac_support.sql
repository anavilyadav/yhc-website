-- Copied from the live database (supabase_migrations.schema_migrations, version 20260908170506) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: disease_16_heart_cardiac_support. 1 statement, copied byte-for-byte below this header.

insert into public.disease_pages (
  slug, page_title, meta_description, focus_keyword, secondary_keywords,
  hero, conditions_intro, conditions, sections, patient_story, faqs,
  final_cta, disclaimer, disclaimer_prominent, about_condition,
  is_published, display_order, comparison_table, common_triggers,
  common_symptoms, sound_familiar
) values
(
  $v$heart-cardiac-support$v$,
  $v$Homeopathy for Heart Disease in Jaipur | ASD, VSD, Hypertension, Cardiomyopathy | Yadav Homeo Clinic$v$,
  $v$Homeopathic supportive care for heart conditions — ASD, VSD, Eisenmenger's Syndrome, High BP, Cardiomyopathy in Jaipur. 30+ years. Alongside cardiology care.$v$,
  $v$homeopathy for heart disease Jaipur$v$,
  $v$["ASD VSD homeopathy","Eisenmenger syndrome homeopathy","high BP homeopathy","hypertension homeopathy Jaipur"]$v$::jsonb,
  $v${"headline":"When the Heart Condition Has No Easy Answer — Some Families Find One Here.","subheadline":"Congenital heart conditions like ASD, VSD, and Eisenmenger's Syndrome are among the most difficult diagnoses a family receives. Surgery is not always possible. Medications manage symptoms. Classical homeopathic treatment, used alongside your cardiologist's care, can offer meaningful supportive therapy — improving quality of life and, in some cases, supporting better cardiac function."}$v$::jsonb,
  $v$We offer supportive care alongside cardiology treatment for the following conditions:$v$,
  $v$["Hypertension (High Blood Pressure) — constitutional treatment supports BP management alongside prescribed antihypertensives","ASD (Atrial Septal Defect) — a hole in the upper chambers of the heart; supportive homeopathic care for families advised watchful waiting or where surgery risk is high","VSD (Ventricular Septal Defect) — a hole in the lower chambers of the heart; supportive constitutional treatment alongside cardiology follow-up","Coronary Artery Disease — constitutional treatment for angina frequency and cardiovascular support, always with cardiologist supervision","Valvular Heart Disease — supportive care for managed valve conditions","Cardiomyopathy — constitutional support for heart muscle function","Eisenmenger's Syndrome — palliative and quality-of-life supportive homeopathic care for families managing this complex condition"]$v$::jsonb,
  $v$[{"heading":"An Honest Word About Homeopathy and Heart Disease","paragraphs":["We do not claim to cure cardiac conditions. Our role is to improve quality of life, manage symptoms, and support overall constitutional health — always alongside your cardiologist's care.","Most ASD/VSD families who come to us have already had surgery but still have symptoms, missed the surgical window, or have multiple conditions that make surgery complex. In these situations, constitutional homeopathic care can become a meaningful additional support."]},{"heading":"Hypertension & Coronary Support — Working Alongside Your Cardiologist","paragraphs":["For hypertension, constitutional treatment supports blood pressure management as an addition to your prescribed antihypertensive medication — never a replacement for it. For patients with Coronary Artery Disease, our focus is on supporting overall cardiovascular health and, where relevant, angina frequency — always with your cardiologist's supervision and full knowledge of your current treatment plan.","Cardiomyopathy and valvular heart disease that are already being medically managed can also receive constitutional support aimed at overall heart muscle function and quality of life, alongside — never instead of — your prescribed cardiac care."]},{"heading":"How We Work With Cardiac Patients and Their Cardiologists","paragraphs":["We ask for the specific diagnosis, current medications and your cardiologist's latest assessment before beginning any supportive treatment. This lets us understand exactly what we're supporting and coordinate honestly around it, rather than working in isolation from your cardiac care team.","We encourage families to keep their cardiologist informed that they are also pursuing constitutional homeopathic support — full transparency between all your healthcare providers is essential, especially for a condition as serious as heart disease."]}]$v$::jsonb,
  null,
  $v$[{"question":"Can homeopathy close an ASD or VSD?","answer":"No — we do not make this claim. Small ASDs/VSDs sometimes close spontaneously in childhood; this is natural history, not a result of homeopathy. Our role is to support overall cardiac health and immunity while your cardiologist continues monitoring."},{"question":"Will I need to stop my heart medicines?","answer":"Never. This is not safe under any circumstances. Homeopathic treatment can be safely taken alongside any heart medicine."},{"question":"How long does homeopathy take to help with hypertension?","answer":"Constitutional treatment typically shows improvement in BP variability and readings within 2 to 3 months. The long-term goal — reducing antihypertensive dosage — is pursued strictly under your doctor's supervision. Continued monitoring is essential."},{"question":"My family member has Eisenmenger's Syndrome. What can homeopathy realistically offer?","answer":"For Eisenmenger's Syndrome, our role is palliative and quality-of-life focused — supporting comfort, energy and overall wellbeing alongside your cardiology team's management. We do not claim any impact on the underlying condition itself, and we will always be honest about what supportive care can and cannot change for your family member's specific situation."},{"question":"Can cardiac support consultations be done online?","answer":"Yes, for ongoing supportive care and follow-up — online consultation works the same way as in-clinic, at the same price. Share your latest cardiology reports over WhatsApp so we can coordinate our supportive prescribing with your treatment plan."}]$v$::jsonb,
  $v$Book a Cardiac Support Consultation at Yadav Homeo Clinic →$v$,
  $v$Homeopathic treatment for cardiac conditions is supportive and adjunctive only. It does not replace cardiology care, cardiac medications, or surgical intervention where indicated.$v$,
  true,
  $v${"name":"Cardiac & Heart Conditions","alternateNames":["ASD","VSD","Eisenmenger's Syndrome"],"description":"A range of heart conditions — including congenital defects such as ASD and VSD, hypertension and cardiomyopathy — supported here with constitutional homeopathic treatment as an adjunct to cardiology care."}$v$::jsonb,
  true,
  16,
  null,
  null,
  $v$["Chest Discomfort (Angina)","High Blood Pressure","Persistent Symptoms After Surgery"]$v$::jsonb,
  $v$["Already had heart surgery, but still living with symptoms?","Blood pressure that's hard to manage even with medication?","Angina or chest discomfort that limits your daily activity?","A congenital heart condition where surgery isn't possible or wasn't fully successful?"]$v$::jsonb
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

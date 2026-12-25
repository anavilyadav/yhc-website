-- Copied from the live database (supabase_migrations.schema_migrations, version 20260908165417) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: disease_03_cancer. 1 statement, copied byte-for-byte below this header.

insert into public.disease_pages (
  slug, page_title, meta_description, focus_keyword, secondary_keywords,
  hero, conditions_intro, conditions, sections, patient_story, faqs,
  final_cta, disclaimer, disclaimer_prominent, about_condition,
  is_published, display_order, comparison_table, common_triggers,
  common_symptoms, sound_familiar
) values
(
  $v$cancer$v$,
  $v$Homeopathy for Cancer Support in Jaipur | Reduce Side Effects & Improve Immunity | Yadav Homeo Clinic$v$,
  $v$Homeopathy as supportive care during and after cancer treatment. Reduce chemotherapy side effects, strengthen immunity and improve quality of life. Yadav Homeo Clinic, Jaipur.$v$,
  $v$homeopathy cancer support Jaipur$v$,
  $v$["homeopathy during chemotherapy","cancer supportive therapy homeopathy India","integrative cancer care Jaipur","reduce chemo side effects naturally"]$v$::jsonb,
  $v${"headline":"Cancer Is the Battle. Homeopathy Is the Strength to Fight It.","subheadline":"Homeopathy does not claim to cure cancer. What it offers is something equally important during one of life's hardest journeys: stronger immunity, fewer side effects, better energy, and a body that is more capable of responding to the treatment it is receiving."}$v$::jsonb,
  $v$Homeopathic supportive care is offered alongside conventional oncology treatment for patients undergoing or recovering from:$v$,
  $v$["All solid tumour cancers — undergoing surgery, chemotherapy or radiation","Blood cancers (leukaemia, lymphoma) — supportive care alongside oncology treatment","Post-treatment survivorship — recovery and long-term quality of life support","Prostate Cancer — supportive care alongside oncology treatment","Breast Cancer — supportive care alongside oncology treatment","Lung Cancer — supportive care alongside oncology treatment","Oral / Mouth Cancer — supportive care alongside oncology treatment","Cervical Cancer — supportive care alongside oncology treatment","Colorectal Cancer — supportive care alongside oncology treatment","Multiple Myeloma — supportive care alongside oncology treatment","Leukemia — supportive care alongside oncology treatment","Vocal Cord Cancer — supportive care alongside oncology treatment","Astrocytoma / Brain Tumour — supportive care alongside oncology treatment"]$v$::jsonb,
  $v$[{"heading":"An Honest Word About Homeopathy and Cancer","paragraphs":["We must be completely clear about this: homeopathy is not a standalone treatment for cancer. Cancer is a serious, life-threatening condition that requires expert oncological care — surgery, chemotherapy, radiation therapy, targeted therapy or immunotherapy — prescribed and supervised by qualified oncologists.","Any practitioner who claims to cure cancer with homeopathy alone is not being honest with you. Please never delay or substitute proven oncological treatment with any alternative therapy — including homeopathy.","What homeopathy does offer — and what is increasingly recognised in the field of integrative oncology — is a genuinely valuable role as a supportive therapy, used alongside conventional cancer treatment. This is the role we play at Yadav Homeo Clinic. And within this role, the benefits to cancer patients can be significant and deeply meaningful."]},{"heading":"What Homeopathy Can Do For Cancer Patients — Evidence From Our Practice","subsections":[{"label":"During Chemotherapy and Radiation","list":["Significantly reduces nausea, vomiting and appetite loss — some of the most debilitating chemotherapy side effects","Reduces treatment-related fatigue — patients report better energy and ability to function during treatment cycles","Manages mouth ulcers (mucositis) — a painful complication of chemotherapy and head-and-neck radiation","Reduces skin reaction from radiation — dryness, redness, burning of irradiated skin","Supports the immune system during a period of severe immunosuppression from chemotherapy","Improves sleep quality and reduces treatment-related anxiety and depression","Helps maintain appetite and body weight — critical for treatment tolerance and recovery"]},{"label":"After Cancer Treatment — Survivorship","list":["Strengthens immunity during the vulnerable post-treatment recovery period","Addresses post-chemotherapy peripheral neuropathy — numbness and tingling in hands and feet","Manages post-treatment joint and muscle pain — common with hormone therapy for breast cancer","Reduces cancer recurrence anxiety and improves mental resilience","Improves energy levels and quality of life in the months and years after treatment","Constitutional treatment to address the deeper systemic susceptibility — supporting long-term health"]}]},{"heading":"How We Work With Cancer Patients at Yadav Homeo Clinic","paragraphs":["We work in complete coordination with the patient's oncology team. We request details of the cancer type, stage, current treatment protocol and any ongoing medications. Our homeopathic prescribing is tailored to the specific treatment the patient is receiving — because the side effect profile differs significantly between, for example, taxane-based chemotherapy and platinum-based protocols.","The constitutional remedy selected is based on the whole person — their vital force, their constitutional strength, their psychological response to the diagnosis and treatment, and their specific side effect burden. As treatment cycles change, the prescription is reviewed and adjusted.","We never interfere with oncological treatment. We support it. Our role is to make the patient stronger, more resilient, and more capable of tolerating and completing their cancer treatment — and to support their recovery afterward."]}]$v$::jsonb,
  $v${"quote":"My mother was diagnosed with breast cancer in 2022 and underwent 6 cycles of chemotherapy. She had severe nausea, could not eat, and was losing weight rapidly. We started homeopathic treatment alongside her chemotherapy from cycle 3. By cycle 4, the nausea had reduced significantly and she was able to eat normal meals. She completed all 6 cycles without the hospitalisation her doctors had warned might be needed. Her oncologist noted that she tolerated the final cycles far better than the first two.","attribution":"Daughter of patient, Jaipur — Breast cancer, supportive homeopathic treatment during chemotherapy"}$v$::jsonb,
  $v$[{"question":"Will homeopathic medicines interfere with my chemotherapy?","answer":"Homeopathic medicines are extremely dilute — they do not contain pharmacologically active molecules that could interact with chemotherapy drugs. They are considered safe to take alongside all standard oncological treatments. However, always inform your oncologist that you are using homeopathy. Transparency between all your healthcare providers is essential."},{"question":"Can homeopathy prevent cancer from coming back?","answer":"This cannot be guaranteed. What constitutional homeopathic treatment can do in the post-cancer period is strengthen immune function, improve overall systemic health, and address the constitutional factors that may have contributed to susceptibility — supporting the body's own cancer surveillance mechanisms over the long term. Many cancer survivors continue constitutional homeopathic treatment for years after completing cancer treatment for exactly this reason."},{"question":"My relative with cancer does not want chemotherapy. Can homeopathy be used instead?","answer":"We strongly advise against using any alternative therapy, including homeopathy, as a substitute for proven cancer treatment. This is a deeply difficult situation — and we understand the fear and hope that drives it. But delaying or refusing conventional oncological treatment in favour of homeopathy alone can be life-threatening. Our role is to support conventional treatment, not replace it."},{"question":"What information do you need from us to start supportive treatment?","answer":"We ask for the cancer type, stage, current treatment protocol (chemotherapy regimen or radiation schedule), and any ongoing medications. This lets us tailor supportive prescribing to the specific side effect profile of your particular treatment — taxane-based chemotherapy and platinum-based protocols, for example, produce quite different symptom patterns."},{"question":"Can this be managed online if we are travelling for treatment at a cancer centre outside Jaipur?","answer":"Yes. Many of our cancer-support patients are actually travelling between home and a treatment centre, and online consultation lets us stay involved throughout — sharing reports and treatment updates over WhatsApp between cycles, with prescriptions adjusted as your protocol changes."}]$v$::jsonb,
  $v$Speak to Us About Homeopathic Cancer Support →$v$,
  $v$Homeopathy is not a cure for cancer and must never replace or delay conventional oncological treatment. It is offered here strictly as supportive care alongside — never instead of — surgery, chemotherapy, radiation or any treatment prescribed by your oncologist. Always keep your full care team informed of every treatment you are using.$v$,
  true,
  $v${"name":"Cancer (Supportive Care)","alternateNames":["Oncology Supportive Therapy"],"description":"Homeopathy offered as a supportive therapy alongside conventional oncological treatment, aimed at reducing treatment side effects and supporting immunity and quality of life — not a treatment for cancer itself."}$v$::jsonb,
  true,
  3,
  null,
  null,
  $v$["Nausea & Vomiting","Fatigue","Mouth Ulcers","Numbness & Tingling"]$v$::jsonb,
  $v$["Struggling with nausea, vomiting or appetite loss during chemotherapy?","Constant fatigue making it hard to get through each treatment cycle?","Painful mouth ulcers or skin reactions from radiation?","Numbness, tingling, or anxiety that's stayed with you since treatment began?"]$v$::jsonb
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

-- Copied from the live database (supabase_migrations.schema_migrations, version 20260908170431) on 25 Dec 2026 — already applied live; do not re-run blindly.
-- Live migration name: disease_15_joint_bone_diseases. 1 statement, copied byte-for-byte below this header.

insert into public.disease_pages (
  slug, page_title, meta_description, focus_keyword, secondary_keywords,
  hero, conditions_intro, conditions, sections, patient_story, faqs,
  final_cta, disclaimer, disclaimer_prominent, about_condition,
  is_published, display_order, comparison_table, common_triggers,
  common_symptoms, sound_familiar
) values
(
  $v$joint-bone-diseases$v$,
  $v$Homeopathy for Joint & Bone Diseases in Jaipur | RA, Ankylosing Spondylitis, Slipped Disc | Yadav Homeo Clinic$v$,
  $v$Homeopathic treatment for Rheumatoid Arthritis, Ankylosing Spondylitis, Avascular Necrosis, Slipped Disc, Gout in Jaipur. 30+ years. No painkillers. Book consultation.$v$,
  $v$homeopathy for joint pain Jaipur$v$,
  $v$["rheumatoid arthritis homeopathy","ankylosing spondylitis treatment Jaipur","slipped disc homeopathy","gout treatment homeopathy"]$v$::jsonb,
  $v${"headline":"Your Joints Have Been Hurting for Years. Your Painkillers Know It Too.","subheadline":"Joint pain, arthritis, and spine problems are usually met with one of two conventional options — painkillers or surgery. Both carry real risks and real limitations. Classical homeopathy offers a third option — one that aims to address the inflammation at its cause, without lifetime dependency on medication.","trustLine":"30+ Years Joint & Spine Cases | RA, Ankylosing Spondylitis, AVN Specialist | No NSAIDs, No Steroids | Online Consultation Available"}$v$::jsonb,
  $v$We treat the full range of joint, spine and bone conditions — with particular depth in cases conventional medicine finds most difficult:$v$,
  $v$["Rheumatoid Arthritis (RA) — autoimmune joint inflammation; constitutional treatment targets the immune dysregulation, not just the inflammation","Gout — uric acid deposits in the joints; homeopathy supports metabolic regulation alongside dietary guidance","Slipped Disc / Disc Prolapse — nerve compression causing back and leg pain; constitutional treatment for pain and nerve inflammation","Cervical Spondylosis — neck stiffness, pain and arm tingling from degeneration of the cervical spine","Lumbar Spondylosis — lower back degeneration causing radiating pain; classical treatment addresses the constitutional susceptibility","Frozen Shoulder — restricted shoulder movement from adhesive capsulitis, addressed constitutionally","Osteoarthritis — degenerative joint changes; pain and mobility are addressed, with slowing disease progression as the goal","Ankylosing Spondylitis — a spine-fusing inflammatory condition; constitutional treatment can help reduce inflammation and slow progression","Avascular Necrosis — loss of blood supply causing bone tissue death; supportive homeopathic care alongside orthopaedic monitoring","Osteoporosis — weakening of bones, especially in post-menopausal women; constitutional treatment alongside nutritional support"]$v$::jsonb,
  $v$[{"heading":"Ankylosing Spondylitis & Avascular Necrosis — Where Conventional Medicine Has Limited Options","paragraphs":["Ankylosing Spondylitis (AS) — a condition in which the spine gradually stiffens and fuses — is one where conventional medicine offers primarily painkillers and biological injections. These biological injections are expensive — ₹40,000 to ₹80,000 per injection — and typically need to be taken for life.","In our clinical experience, constitutional homeopathic treatment can support improvement in stiffness and morning pain in AS cases. Slowing disease progression is our primary goal. This is a difficult condition to treat — but a worthwhile one to pursue.","Avascular Necrosis (AVN) — bone tissue damage from reduced blood supply — is typically met with a recommendation for hip replacement surgery. In our clinic, we have experience managing early to moderate AVN cases conservatively, as a supportive approach alongside orthopaedic care."]},{"heading":"Rheumatoid Arthritis & Gout — Addressing the Cause, Not Just the Inflammation","paragraphs":["Rheumatoid Arthritis is an autoimmune condition — the immune system attacking the joints, causing swelling, stiffness and progressive deformity if untreated. Conventional treatment (DMARDs, biologics) controls the inflammation but doesn't correct the immune dysregulation driving it. Constitutional homeopathic treatment targets that underlying dysregulation directly — our clinical experience with RA has been particularly positive, both in reducing joint symptoms and in supporting the immune system more broadly.","Gout is a different mechanism entirely — uric acid crystals depositing in the joints, most commonly the big toe, causing sudden, severe attacks. Dietary changes remain the single biggest lever for uric acid levels, but constitutional homeopathy supports the body's own metabolic regulation alongside those changes, and together the two can significantly reduce how often attacks occur."]},{"heading":"Slipped Disc, Spondylosis & Osteoarthritis — A Non-Surgical First Option Worth Trying","paragraphs":["Slipped disc (disc prolapse) causes pain through nerve compression — the disc material pressing on a spinal nerve, radiating pain down the back or leg. For Grade 1-2 prolapse, conservative treatment (constitutional homeopathy alongside physiotherapy) is a genuinely valid first option before surgery is considered; Grade 3-4 cases typically do need surgical intervention, and we will tell you honestly which category your MRI suggests.","Cervical and lumbar spondylosis — degeneration of the spine causing neck or lower back stiffness, pain and sometimes tingling into the arms or legs — and frozen shoulder respond to the same constitutional approach: addressing the susceptibility behind the degeneration, not just numbing the pain at the site.","For Osteoarthritis, we set realistic expectations from the start: homeopathy tends to offer meaningfully better pain relief and improved mobility than it does full reversal of the joint changes already present. For many patients, that pain relief alone — without the long-term risks of continuous painkiller use — is a significant improvement in daily life."]}]$v$::jsonb,
  null,
  $v$[{"question":"Does homeopathy actually work for joint pain?","answer":"Yes — our clinical experience has been particularly positive for RA, gout, and cervical spondylosis. We have also seen meaningful improvement in ankylosing spondylitis. For osteoarthritis, homeopathy tends to offer better pain relief than disease reversal. At your first consultation, we will give you an honest prognosis for your specific case."},{"question":"Will I need to stop my painkillers?","answer":"Not at all. Never stop any prescribed medicine abruptly. Homeopathic treatment works alongside your existing medication. As you respond, you and your doctor can gradually taper it together."},{"question":"Can homeopathy help me avoid slipped disc surgery?","answer":"In some cases, yes — particularly for early to moderate disc prolapse. Surgery is typically necessary for Grade 3-4 cases. For Grade 1-2, conservative treatment (homeopathy plus physiotherapy) is a valid approach. We will give you an honest assessment after reviewing your MRI report."},{"question":"How does homeopathy reduce uric acid in gout?","answer":"Constitutional homeopathy supports metabolic regulation. Dietary changes make the biggest difference to uric acid levels. Together — homeopathy and diet — can significantly reduce the frequency of gout attacks."},{"question":"I have osteoporosis. Can homeopathy strengthen my bones?","answer":"Constitutional treatment can support bone health alongside proper nutrition (calcium, vitamin D) and any prescribed bone medication, but it does not replace medical management of osteoporosis, particularly in post-menopausal women at fracture risk. Continue your prescribed treatment; we will discuss what a supportive role realistically looks like for your case."},{"question":"Can joint and spine conditions be managed through online consultation?","answer":"Yes. Online consultation works the same way as in-clinic, at the same price. Share your X-ray or MRI reports over WhatsApp along with your symptom history, and follow-ups continue the same way."}]$v$::jsonb,
  $v$Book a Joint & Spine Consultation at Yadav Homeo Clinic →$v$,
  $v$This page provides general information about how classical homeopathy may support joint, spine and bone conditions. Individual results vary and are not guaranteed. It is not a substitute for orthopaedic or rheumatological diagnosis and ongoing specialist care — always continue prescribed medication and consult your treating specialist before making any changes.$v$,
  false,
  $v${"name":"Joint, Spine & Bone Conditions","alternateNames":["Rheumatoid Arthritis","Ankylosing Spondylitis","Osteoarthritis"],"description":"A range of joint, spine and bone conditions — including rheumatoid arthritis, ankylosing spondylitis and avascular necrosis — supported here with constitutional homeopathic treatment."}$v$::jsonb,
  true,
  15,
  null,
  null,
  $v$["Joint Stiffness","Morning Pain","Radiating Back Pain","Restricted Movement"]$v$::jsonb,
  $v$["Joint pain that's lasted years, managed only with painkillers?","Morning stiffness that takes a while to loosen up?","Being told a joint replacement or expensive biological injection is your only option?","Back or neck pain that radiates and just won't fully go away?"]$v$::jsonb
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

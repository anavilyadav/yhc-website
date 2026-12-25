import type { DiseaseSubPageContent } from "@/lib/types";

/**
 * Sub-page under Digestive Diseases — Phase 2 Draft 5 (owner-approved URL,
 * one combined page, Q100). No patientStory (Q57 open) and no review date
 * until the doctors sign the page off (lib/page-reviews.ts).
 *
 * Owner fact (Q104): the clinic does NOT physically examine; patients
 * usually arrive already diagnosed by a surgeon or proctologist. The copy
 * says that plainly instead of the draft's "we will ask you to see a
 * surgeon for an examination".
 *
 * Deliberately left out: "without surgery", "cure", "permanent", outcome
 * numbers or timelines, remedy names. The surgeon-referral section keeps
 * the honest, bold identity without making a claim.
 */
export const PILES_PAGE: DiseaseSubPageContent = {
  slug: "piles-fissure-fistula-treatment-jaipur",
  parentSlug: "digestive-diseases",
  parentLabel: "Digestive Diseases",
  pageTitle: "Piles, Fissure & Fistula Treatment in Jaipur | Yadav Homeo Clinic",
  metaDescription:
    "Piles, fissure or fistula? Dr T P Yadav & Dr Anavil Yadav, Yadav Homeo Clinic, Jaipur: honest homeopathic care, with a surgeon's advice where it is needed.",
  focusKeyword: "piles treatment in Jaipur",
  secondaryKeywords: [
    "homeopathy for piles Jaipur",
    "fissure treatment Jaipur",
    "fistula homeopathy Jaipur",
    "bleeding piles",
    "anal fissure pain",
    "bawaseer ka ilaaj",
  ],
  hero: {
    headline: "Piles, Fissure & Fistula Treatment in Jaipur — Honest Advice on What Each Problem Needs",
    subheadline:
      "Pain while passing stool, bleeding, a lump that comes out, or a discharge that keeps coming back — these problems are common, embarrassing to talk about, and often put off for too long. At Yadav Homeo Clinic, Dr T P Yadav and Dr Anavil Yadav take a careful, private history, offer individual classical homeopathic treatment, and tell you plainly when a surgeon's opinion is needed.",
    trustLine:
      "Classical Homeopathy Since 1991 | Dr T P Yadav & Dr Anavil Yadav | Private, Strictly by Appointment · Online Consultation Available",
  },
  sections: [
    {
      heading: "Piles, Fissure and Fistula Are Three Different Problems",
      navLabel: "The Difference",
      listStyle: "cards",
      paragraphs: [
        "People often call every problem in this area \"piles\", but the three conditions are different, and the right advice depends on which one you have — sometimes more than one is present.",
      ],
      list: [
        "Piles (haemorrhoids, bawaseer) — swollen blood vessels inside or around the anus. Internal piles usually cause painless bright-red bleeding and may come out during stool; external piles can form a painful lump, especially if a clot forms.",
        "Anal fissure — a small tear in the lining of the anus. It causes sharp, cutting pain during and after passing stool, sometimes lasting for hours, often with a streak of bright-red blood. A fissure lasting more than about six to eight weeks is called chronic.",
        "Anal fistula (bhagandar) — a small tunnel between the inside of the anus and the skin nearby, usually after an abscess. It causes repeated discharge of pus or blood, swelling and irritation around the anus.",
        "Anal abscess — a painful, swollen collection of pus near the anus, often with fever. It needs prompt drainage by a surgeon.",
      ],
    },
    {
      heading: "Common Causes",
      navLabel: "Causes",
      list: [
        "Constipation, hard stools and straining",
        "Sitting on the toilet for long periods, including scrolling the phone",
        "Too little fibre and water in the diet",
        "Repeated diarrhoea",
        "Pregnancy and the period after childbirth",
        "Long hours of sitting, heavy lifting and little physical activity",
        "For fistula: a previous abscess; sometimes a bowel condition such as Crohn's disease",
      ],
    },
    {
      heading: "Warning Signs: Don't Assume It Is Just Piles",
      navLabel: "Red Flags",
      paragraphs: [
        "Bleeding from the back passage should always be checked by a doctor at least once, even if you are sure it is piles. See a doctor promptly if you have:",
      ],
      list: [
        "Bleeding with a change in bowel habit that lasts more than a few weeks",
        "Dark, maroon or clotted blood, or blood mixed into the stool",
        "Weight loss, tiredness or anaemia",
        "New bleeding after the age of about 40–50, or a family history of bowel cancer",
        "Heavy bleeding, or bleeding with dizziness or fainting",
        "Fever with a painful swelling near the anus (possible abscess)",
        "A very painful, hard, bluish lump, or a pile that comes out and will not go back",
      ],
      note: "Some of these need a colonoscopy or an urgent surgical review. Homeopathy is not emergency care.",
    },
    {
      heading: "Daily Habits That Help Every Patient",
      navLabel: "Daily Habits",
      list: [
        "Fibre at every meal — vegetables, fruit, whole grains, pulses — and plenty of water",
        "Go when you feel the urge; don't hold it in",
        "Don't strain, and don't sit on the toilet for more than a few minutes — leave the phone outside",
        "A warm-water sitz bath for 10–15 minutes can ease pain and spasm",
        "Gentle cleaning with water; avoid harsh soaps and rough wiping",
        "Daily walking or other activity",
      ],
    },
    {
      heading: "How Classical Homeopathy Approaches These Problems",
      navLabel: "Our Approach",
      paragraphs: [
        "Many patients reach us after these problems have kept coming back for years. In classical homeopathy, the local complaint is looked at together with the whole person. Case-taking covers the type of pain — cutting, burning, throbbing — and when it comes; the colour and amount of bleeding; whether anything protrudes; bowel habits, digestion, appetite and thirst; the effect of diet, heat, sitting and stress; and general health and temperament.",
        "The individual remedy is chosen from this picture, together with the daily habits above. The aim is to ease pain and bleeding and to address the tendency to constipation and recurrence.",
        "We do not do a physical examination at the clinic. Most patients come to us already diagnosed by a surgeon or proctologist; if you have not been examined yet, please see one first, and we plan treatment around their findings.",
      ],
    },
    {
      heading: "When a Surgeon Is Needed — We Tell You Plainly",
      navLabel: "When Surgery Helps",
      paragraphs: [
        "Some situations need a surgeon's care, and delaying it can make things worse. We advise a surgical opinion for an anal abscess, a fistula (fistulas rarely close on their own, and surgery is the standard treatment), piles that stay outside or bleed heavily, a very painful clotted pile, and a chronic fissure that is not settling. If surgery is needed, homeopathic care can continue alongside for general health and recovery, with your surgeon's agreement.",
      ],
    },
    {
      heading: "What to Expect at Yadav Homeo Clinic",
      navLabel: "What to Expect",
      paragraphs: [
        "We understand these are private problems. Consultations are strictly by appointment at Bajaj Nagar, Jaipur (Monday–Saturday, 11 AM–8 PM), Jagatpura (Sunday, 11 AM–2 PM), or online. The steps are the same online and in the clinic: share your details, register by paying the consultation fee, give your full case history on a call, and then consult the doctor. Medicines for the consultation period are included in the fee and dispatched within India (delivery usually takes 7–10 working days); patients outside India receive a prescription.",
        "Bring any surgeon's or proctologist's notes, colonoscopy or MRI reports, and a list of the medicines and creams you use.",
      ],
      note: "Response varies from person to person and depends on which condition is present, its stage and how long it has been there. We give an honest, case-specific assessment at the first consultation rather than a general promise.",
    },
  ],
  faqs: [
    {
      question: "Can homeopathy help with piles?",
      answer:
        "Many people come to us with piles that keep returning. Individual classical homeopathic treatment, together with fibre, water and better toilet habits, aims to ease pain and bleeding and reduce the tendency to recurrence. Results vary, and some cases need a surgeon — we will tell you if yours does.",
    },
    {
      question: "Will I need surgery?",
      answer:
        "It depends on the condition and its stage. An abscess, most fistulas, piles that stay outside or bleed heavily, and fissures that do not settle usually need a surgeon's opinion. Many early piles and recent fissures are managed without an operation by doctors of all systems. We give an honest assessment at the first consultation.",
    },
    {
      question: "Can homeopathy close a fistula?",
      answer:
        "We do not make that promise. Fistulas rarely close on their own and surgery is the standard treatment. We advise a surgical opinion for every fistula; homeopathic care can continue alongside for general health, with your surgeon's agreement.",
    },
    {
      question: "I had piles surgery and they came back. What now?",
      answer:
        "Recurrence is often linked to constipation and straining habits. A surgeon should check what has recurred. Classical case-taking looks at digestion, bowel habits and general health, and individual treatment is planned alongside the daily habits on this page.",
    },
    {
      question: "Is bleeding always from piles?",
      answer:
        "No. Fissures also bleed, and less often bleeding comes from higher in the bowel. Bleeding should be checked by a doctor at least once, and urgently if any warning sign on this page applies.",
    },
    {
      question: "Can I continue my cream or the surgeon's medicines?",
      answer:
        "Yes. Do not stop anything prescribed. Tell us what you use, and tell your surgeon you are taking homeopathic medicine.",
    },
    {
      question: "I am pregnant and have piles. Can I consult?",
      answer:
        "Piles are common in pregnancy and after delivery. Tell your gynaecologist first. You can consult us; we will need to know you are pregnant before any medicine is prescribed.",
    },
    {
      question: "Do you examine the area?",
      answer:
        "No. We do not do a physical examination at the clinic. Most patients come to us already diagnosed by a surgeon or proctologist — if you have not been examined, please see one first and share their findings with us. Homeopathic case-taking is a detailed history, which can be done privately in the clinic or online.",
    },
    {
      question: "Can I consult online?",
      answer: "Yes. Many patients prefer it for privacy. The process and fee are the same as in the clinic.",
    },
  ],
  finalCta:
    "Don't Keep Putting It Off — Get Honest Advice on What Your Case Needs. Book a Private Consultation.",
  ctaLabel: "Book a Private Consultation",
  whatsappMessage: "Hello, I would like a private consultation for piles / fissure / fistula.",
  disclaimer:
    "This page gives general information about piles, fissure and fistula and how classical homeopathy approaches them. It is not a diagnosis. Individual results vary and are not guaranteed. Rectal bleeding should always be checked by a doctor. Some conditions need surgical treatment; please follow your surgeon's advice.",
  aboutCondition: {
    name: "Piles, Fissure & Fistula",
    alternateNames: ["Haemorrhoids", "Hemorrhoids", "Anal Fissure", "Anal Fistula", "Bawaseer", "Bhagandar"],
    description:
      "Common anorectal conditions — swollen anal blood vessels (piles), a tear in the anal lining (fissure) and an abnormal tract to the skin (fistula); seen at this clinic for classical homeopathic treatment, with referral for a surgeon's opinion where surgery is needed.",
  },
};

// Source: dr-anavil-step9-faq-page-schema-2026-07-12.docx.
// Originally written in Hinglish. Translated to English on 25 Dec 2026
// (owner decision Q31), with the approved fact fixes from the Phase 2
// text-corrections draft (timings, Dr Anavil's 2010/2016 dates, Jagatpura
// address, what to bring, emergency, photos, courier charge). Answers that
// carry medical claims still under lawyer review (kidney, migraine,
// psoriasis, PCOS, thyroid, infertility, stones, genetic) are translated
// with the same meaning, not reworded; their final wording comes from the
// claims draft after the lawyer replies.

export interface FaqQuestion {
  question: string;
  answer: string;
  /**
   * Disease-page slug this question belongs to — only set on
   * homeopathyFaqCategories' "Specific Conditions" entries, used to
   * generate the /homeopathy-faq/[slug] per-condition sub-pages (UW
   * report ch.5/6: splitting one FAQ page that competes with itself
   * across many keywords into pages that can each rank for their own).
   */
  conditionSlug?: string;
}

export interface FaqCategory {
  category: string;
  questions: FaqQuestion[];
}

export const faqSeo = {
  pageTitle: "Frequently Asked Questions | Yadav Homeo Clinic",
  metaDescription:
    "Answers to common questions about treatment at Yadav Homeo Clinic — fees, vitiligo, online consultation, autism, kidney disease, PCOS, and more.",
  focusKeyword: "homeopathy FAQ Jaipur",
  secondaryKeywords: [
    "Yadav Homeo Clinic questions",
    "online homeopathy consultation FAQ",
    "vitiligo treatment FAQ Jaipur",
  ],
};

export const faqHero = {
  headline: "Every Question You Were Too Busy to Ask — Answered.",
  subheadline:
    "Whether you are deciding whether to start treatment, wondering if online consultation works, or trying to understand what classical homeopathy actually does differently — this page has honest answers. No marketing. Just clarity.",
};

export const faqCategories: FaqCategory[] = [
  {
    category: "Fees & Booking",
    questions: [
      {
        question: "What is the consultation fee at Yadav Homeo Clinic?",
        answer:
          "The fee is the same in-clinic or online. Medicines for the whole plan period are included free in this fee, with no separate medicine bill. New patients: from ₹3,500 (1 month); follow-up patients: from ₹2,500 (1 month). Longer plans carry an advance-payment discount. For online patients in India, a courier charge is added when we post the medicine (1–2 months ₹200, 3–4 months ₹400, 5–6 months ₹600). International patients currently receive a prescription only. The latest fees are on the appointment page.",
      },
      {
        question: "Is online consultation as effective as an in-clinic visit?",
        answer:
          "Yes. A classical homeopathic diagnosis is based not on a physical examination but on the complete picture of your symptoms, which can be gathered just as accurately online. Our case records show no meaningful difference in treatment outcomes between in-clinic and online patients. Online consultation is equally suitable for vitiligo, PCOS, thyroid, kidney disease, migraine and autism.",
      },
      {
        question: "Does Yadav Homeo Clinic treat vitiligo?",
        answer:
          "Yes. Vitiligo is our most established area of work. Dr T P Yadav has been treating vitiligo cases since 1991. Many patients have seen colour return in their patches; how much depends on the age, location and spread of the vitiligo. The first result, the spread stopping, is typically seen in 2–3 months.",
      },
      {
        question: "How experienced is Dr Anavil Yadav?",
        answer:
          "Dr Anavil Yadav (BHMS, Reg. 8181) joined Yadav Homeo Clinic in 2010 as an intern, in his first year of BHMS, working alongside Dr T P Yadav. He received his BHMS degree in 2016 and has practised at the clinic full-time since then. His focus is chronic, genetic and autoimmune conditions, and he leads the clinic's online consultations.",
      },
      {
        question: "Can I take homeopathy and allopathy together?",
        answer:
          "Yes. We never ask you to stop a prescribed medicine; homeopathic treatment can be taken alongside your current medicines. If your condition improves, any dose reduction is decided by your treating doctor, gradually and under supervision. Never stop a prescribed medicine suddenly.",
      },
      {
        question: "What are the timings of Yadav Homeo Clinic?",
        answer:
          "Bajaj Nagar (main clinic): Monday to Saturday, 11 AM to 8 PM; closed on Sunday. Jagatpura clinic: Sundays only, 11 AM to 2 PM. Both clinics are strictly by appointment, with no walk-ins. Online consultations: Monday to Saturday, 11 AM to 8 PM. To book, call or WhatsApp +91-8949427254.",
      },
    ],
  },
  {
    category: "Specific Conditions",
    questions: [
      {
        question: "Is there homeopathic treatment for autism?",
        answer:
          "Yes. More than 5,000 special children have been treated in our practice, and autism is a significant share of them. Constitutional homeopathy can support improvement in communication, sleep, meltdown frequency and sensory sensitivity in autism. It is not an add-on therapy; it is a fundamental constitutional treatment that addresses the child's overall constitutional state. Results vary, and they are assessed honestly at the first consultation.",
      },
      {
        question: "When does homeopathy work for high creatinine?",
        answer:
          "Homeopathy gives its best results in the early to moderate stages of CKD, while significant kidney function is still present. In our clinical experience we see consistent improvement in patients with creatinine in the 3 to 8 range, with regular monitoring. For patients already on dialysis, its role is supportive. Lab reports are checked every 6 weeks and the prescription is adjusted to the results.",
      },
      {
        question: "How long does psoriasis treatment take?",
        answer:
          "Psoriasis treatment is typically a process of 8 to 14 months. Itching and inflammation usually start to improve in the first 2–3 months. A reduction in plaque size becomes visible in 4–6 months. Complete clearance, when it happens, typically follows 12 months or more of treatment. Scalp psoriasis typically responds faster than psoriasis on the body. We track progress every month.",
      },
      {
        question: "How long does homeopathy take to work for PCOS?",
        answer:
          "In PCOS we typically see the first regularisation of cycles in 3–4 months. Full hormonal balance and symptom control (weight, facial hair, mood) is a 6–9 month process. The timeline for fertility outcomes depends on the case and is assessed honestly at the first consultation. Homeopathic treatment can be started alongside, or after, allopathic hormonal medicines.",
      },
      {
        question: "Can migraine be cured permanently?",
        answer:
          "In our clinical experience, a significant share of migraine patients see attack frequency reduce dramatically, from 3–4 a month to 1 a month or less. Complete cessation is possible in early chronic cases. In migraines of 15 years or more, control is more likely than complete elimination. Triggers are identified and the constitutional treatment is customised. Individual results vary significantly. This improvement is not guaranteed; every patient responds differently, depending on treatment duration, constitution and trigger management.",
      },
      {
        question: "Can homeopathy lower my thyroid dose?",
        answer:
          "In some patients, yes, under an endocrinologist's supervision. Constitutional treatment supports thyroid function, and some patients find their thyroxine requirement naturally reduces. Never reduce your dose without your endocrinologist's guidance. We recommend regular TSH monitoring, and the clinic keeps clear communication about any dose change.",
      },
      {
        question: "Does Yadav Homeo Clinic have a clinic in Jagatpura?",
        answer:
          "Yes. We have two clinics in Jaipur: the main clinic at A-21, Anita Colony, Bajaj Nagar (Monday to Saturday, 11 AM to 8 PM) and the Jagatpura clinic at A-7, Ashish Vihar, Mahal Road, Jagatpura (Sundays only, 11 AM to 2 PM). Both are strictly by appointment. To book at either clinic, call or WhatsApp +91-8949427254.",
      },
      {
        question: "What should I bring to my first consultation?",
        answer:
          "If you are coming to the clinic, bring these; if you consult online, send them on WhatsApp: all blood and scan reports and previous prescriptions; a list of your current medicines; a short timeline of the illness; your family medical history. Skin conditions: photos in natural light, taken before applying any cream. Kidney patients: creatinine, urea, eGFR and urine routine reports. Children: developmental history and any therapist reports. The case history takes about 45–60 minutes; the more you share, the more accurate the prescription.",
      },
      {
        question: "Is homeopathy safe for children?",
        answer:
          "We see children from birth. The medicines are gentle and generally well tolerated. A few children show a brief, temporary flare at the start; we monitor this at every follow-up and work alongside your paediatrician.",
      },
    ],
  },
  {
    category: "Treatment Process",
    questions: [
      {
        question: "How do I pay online?",
        answer:
          "Pay online on the appointment page through Razorpay: UPI, card or net banking. If the online payment does not go through, pay by UPI and WhatsApp the details with your name to +91-8949427254. International patients should call or WhatsApp our staff to confirm how to pay from their country. After payment, your case history is taken on a call, and then the doctor consults with you.",
      },
      {
        question: "Is classical homeopathy different from combination medicines?",
        answer:
          "Yes, it is a completely different approach. In classical homeopathy only one carefully selected constitutional remedy is given at a time, matched to the whole individual patient. Combination medicines (several remedies for one condition) are a different approach, and they are not used at Yadav Homeo Clinic. The classical approach is considered more individualised, for deeper and more lasting results. This difference is worth asking about before you choose a doctor.",
      },
      {
        question: "How can NRI patients book an online consultation?",
        answer:
          "WhatsApp or call +91-8949427254. Our staff will explain the process and confirm how you can pay from your country. After registration (full payment), your case history is taken on a call, you send your medical reports on WhatsApp, and the doctor consults with you by phone or video call. International patients currently receive a prescription; medicine courier is not possible to every country, and our staff will explain the details on a call.",
      },
      {
        question: "How many patients has Yadav Homeo Clinic treated?",
        answer:
          "More than 1 lakh patients over 35+ years, including more than 5,000 special children. Dr T P Yadav started the clinic in 1991. Today we have two clinics in Jaipur for in-clinic patients, and online consultations across India and abroad.",
      },
      {
        question: "Can I see before/after photos of skin cases?",
        answer:
          "There are no before/after photos on the website yet; we only show a patient's photos with their written permission. At your consultation, the doctor will explain our experience with similar cases and what is realistic for you.",
      },
      {
        question: "How do I get help in an emergency?",
        answer:
          "In a medical emergency, go to the nearest hospital emergency department or call an ambulance (108/112) straight away; homeopathy is not emergency care. If your chronic condition is suddenly getting worse, WhatsApp us on +91-8949427254 during clinic hours (Monday to Saturday, 11 AM to 8 PM). Please also inform your treating doctor.",
      },
    ],
  },
  {
    category: "More on Specific Conditions",
    questions: [
      {
        question: "Is there homeopathic treatment for male infertility?",
        answer:
          "Yes. Low sperm count, poor motility and teratozoospermia can all respond to constitutional homeopathic treatment. The treatment works on sperm parameters by improving hormonal balance and reducing oxidative stress. Results are typically measurable in 3–6 months on regular semen analysis. Your privacy is fully protected, and online consultation is available.",
      },
      {
        question: "When does homeopathy work for kidney stones?",
        answer:
          "Homeopathy is effective in reducing recurrent kidney stone formation. Dissolving stones that have already formed gives limited results and depends on the stone's size and composition. Prevention and reducing recurrence are our main focus in kidney stone cases, along with pain management during acute episodes using homeopathic acute prescribing.",
      },
      {
        question: "Does homeopathy help in genetic diseases?",
        answer:
          "For genetic conditions such as Down syndrome, thalassemia and cerebral palsy, homeopathy plays an honest, nuanced role. The genetic condition itself does not change, but constitutional treatment can support functional improvement: better immunity, improved sleep, more energy and fewer secondary complications. We tell families honestly what expectations are realistic and what are not.",
      },
      {
        question: "Where can I read about vitiligo in detail?",
        answer:
          "For the detailed vitiligo page, visit /skin-diseases/vitiligo-treatment-jaipur/. It covers the treatment timeline, honest numbers and FAQs. The general skin diseases page gives an overview of all conditions: /skin-diseases/",
      },
    ],
  },
];

export const faqFinalCta = "Still Have a Question?";

export const faqDisclaimer =
  "This page provides general information about homeopathic treatment at Yadav Homeo Clinic. Individual results vary and are not guaranteed. It is not a substitute for professional medical advice — always consult your treating doctor before making any changes to prescribed treatment.";

import type { DiseasePageFAQ, DiseasePageSection } from "@/lib/types";

// Source: dr-anavil-step7-missing-pages-2026-07-12.docx, Page 1.

export const onlineConsultationSeo = {
  pageTitle: "Online Homeopathy Consultation | Yadav Homeo Clinic",
  metaDescription:
    "Book an online homeopathy consultation with Dr Anavil Yadav (BHMS) — patients across India, UAE, UK, USA & Canada treated with in-clinic precision.",
  focusKeyword: "online homeopathy consultation",
  secondaryKeywords: [
    "online homeopathy doctor India",
    "homeopathy consultation online Jaipur",
    "Dr Anavil Yadav online consultation",
    "homeopathy online NRI",
  ],
};

export const onlineConsultationHero = {
  headline: "The Same Consultation. Without the Distance.",
  subheadline:
    "For over 35 years, patients have travelled from across India to sit with Dr T P Yadav and Dr Anavil Yadav at Yadav Homeo Clinic, Jaipur. Today, patients from Delhi, Mumbai, London and Dubai receive the same depth of care — the same 45–60 minute case-taking, the same constitutional prescription — without leaving their city.",
  trustLine:
    "15+ Countries Served | Same Prescription Process as In-Clinic | All Reports Reviewed Personally | WhatsApp Support Throughout Treatment",
};

export const honestAnswerSection: DiseasePageSection = {
  heading: "Honest Answer: Yes — Because Homeopathy Is Based on What You Tell Us, Not What We Can Touch",
  paragraphs: [
    "This is the question every online patient asks — and it deserves a real answer.",
    "Classical homeopathic diagnosis does not depend on physical examination the way allopathy does. It depends on a detailed conversation — about your symptoms, their character, what makes them better or worse, your emotional state, your sleep patterns, your food preferences, your family history. All of this can be gathered with equal accuracy on a detailed call, with your reports and photographs shared on WhatsApp.",
    "We have been treating online patients for several years. Our case records show no meaningful difference in treatment outcomes between online and in-clinic patients when the case-taking is thorough. The prescription is based on your totality of symptoms — not on whether we shook your hand.",
    "That said, online consultation works best for chronic conditions — vitiligo, PCOS, thyroid, kidney disease, psoriasis, autism, migraines, arthritis. For acute emergencies, please visit us in person or your nearest emergency facility.",
  ],
};

export const processSteps: { title: string; body: string }[] = [
  {
    title: "Share Your Details",
    body: "Send us your name, problem and city — on WhatsApp, by phone, or with the details button on this site. Our team calls you back, explains the process and the fee, and answers your questions.",
  },
  {
    title: "Register by Paying Online",
    body: "Pay securely online on our Appointment page — by UPI, card or net banking. If the online payment doesn't go through, pay by UPI and WhatsApp us the details. International patients: please call or WhatsApp our staff to confirm how to pay from your country. After payment, reception gives you a consultation slot within 7 days.",
  },
  {
    title: "Your Case History and Reports",
    body: "A doctor from our clinical team takes your full case history on a call — main complaint, past treatments, family history, current medicines, sleep, diet and emotional patterns. It is the foundation of your prescription; the more you share, the more precisely we can prescribe. WhatsApp all relevant documents to +91-8949427254 — blood reports, scan reports, photographs (for skin conditions), specialist letters, previous homeopathic prescriptions. For kidney patients: creatinine, urea, eGFR, urine routine. For thyroid: TSH, T3, T4. For skin: clear photos in natural light, before any cream application.",
  },
  {
    title: "The Doctor's Consultation",
    body: "Once your case history and reports are in, Dr Anavil Yadav or Dr T P Yadav studies your case and consults with you — then gives full instructions on dosage, frequency and diet/lifestyle guidance specific to your condition.",
  },
  {
    title: "Medicine Delivery",
    body: "Within India, medicines for the full consultation period are couriered to your address, usually arriving within 7–10 working days of your consultation — there is no separate medicine bill; a courier charge applies. Outside India, we send a prescription; medicine courier isn't possible to every country, and our staff will explain the options on a call.",
  },
  {
    title: "Follow-up and Support",
    body: "You are not alone after the prescription. WhatsApp us any time with questions. Follow-ups are usually every 4 to 6 weeks — at each one we assess your response and adjust the prescription if needed. We continue monitoring your progress throughout treatment.",
  },
];

export const suitabilitySection: DiseasePageSection = {
  heading: "Online Works Particularly Well For",
  list: [
    "Chronic skin conditions — Vitiligo, Psoriasis, Eczema, Urticaria. Photos + reports give us everything we need.",
    "Women's health — PCOS, Uterine Fibroids, Hormonal Imbalance, Menopause. Detailed case-taking covers the full picture.",
    "Thyroid and hormonal disorders — TSH, T3, T4 reports reviewed. Response tracked monthly through lab values.",
    "Kidney disease — Creatinine, urea, eGFR monitored. Progress is measurable in numbers.",
    "Autism and child development — We guide parents through the intake process. Children do not need to be present.",
    "Neurological conditions — Migraine, Epilepsy, Anxiety, Depression, Insomnia. Detailed symptom profiling by form and call.",
    "NRI patients — We serve patients in UAE, UK, USA, Canada, Australia, New Zealand, Singapore and across Europe.",
  ],
  note: "Online is not suitable for medical emergencies or conditions requiring urgent physical examination or investigations. If you are unsure, WhatsApp us — we will honestly tell you whether online is appropriate for your case.",
};

export const onlinePatientTestimonials: {
  quote: string;
  attribution: string;
}[] = [
  {
    quote:
      "I was sceptical about online consultation. How can a doctor prescribe without seeing me? But the intake form was so detailed that Dr Anavil understood my case better than any doctor who had examined me in person. My patches stopped spreading in 2 months. After 10 months, I am seeing genuine repigmentation. All of this happened entirely online.",
    attribution: "Patient, Delhi — Vitiligo, 4 years — 10 months of treatment",
  },
  {
    quote:
      "My father in India has chronic kidney disease. We were managing it from the UK and were terrified of the trajectory. Dr Anavil's online process was professional and thorough. The intake form asked questions no other doctor had asked. His kidney function has shown meaningful improvement over 8 months. We send reports every 6 weeks and adjustments are made promptly. Individual results vary.",
    attribution: "Family, UK — CKD, High Creatinine — 8 months of treatment",
  },
  {
    quote:
      "I had seen three gynaecologists and two other homeopaths. Nobody had spent as much time understanding my full history as this intake form forced me to articulate. Within 4 months my cycles became regular for the first time in 6 years. The WhatsApp support throughout has been exceptional.",
    attribution: "Patient, Mumbai — PCOS, 6 years — 4 months of treatment",
  },
];

export const telemedicineComplianceStatement =
  "Online consultations at Yadav Homeo Clinic follow the Telemedicine Practice Guidelines for Registered Homoeopathic Practitioners (Appendix 3, notified in the Gazette of India on 23 November 2020) and regulation 28 of the National Commission for Homoeopathy (Professional Conduct, Etiquette and Code of Ethics for Practitioners of Homoeopathy) Regulations, 2022. Every prescription is made by a registered homoeopathic physician, Dr T P Yadav (Reg. No. 3692) or Dr Anavil Yadav (Reg. No. 8181), who joins your consultation personally. A written prescription is available on request.";

/** Short form of the line above, for cards, footers and legal pages. */
export const telemedicineShortStatement =
  "Online consultations follow the Telemedicine Practice Guidelines for Homoeopathy (2020) and the NCH Code of Ethics Regulations, 2022.";

export const onlineConsultationFaqs: DiseasePageFAQ[] = [
  {
    question: "Is the online consultation fee the same as in-clinic?",
    answer:
      "Yes. The consultation fee is exactly the same online and in-clinic — see the plans on our Appointment page. Medicines for your whole plan period are included, with no separate medicine bill. For online patients in India, a courier charge is added when we post your medicine (1–2 months ₹200, 3–4 months ₹400, 5–6 months ₹600).",
  },
  {
    question: "How do I know my prescription will be correct without a physical examination?",
    answer:
      "Classical homeopathy is based on your symptom totality — which we gather through a detailed case-history call and follow-up questions. Physical examination is important in allopathy where treatment depends on clinical signs. In homeopathy, the most important diagnostic information is what you experience and feel — which you can describe perfectly well at a distance. Our online outcomes confirm this.",
  },
  {
    question: "How long does it take to receive my prescription?",
    answer:
      "After payment, reception gives you a consultation slot within 7 days. Once your case history and reports are in, the doctor consults with you and prescribes, and your medicines usually reach you within 7–10 working days after the consultation. Missing reports or photographs delay this, so please send them as soon as you can.",
  },
  {
    question: "Can I consult for my child online?",
    answer:
      "Yes. Parents give the case history on behalf of the child. We ask specific questions about the child's development, symptoms, and behaviour. Children do not need to be present for the consultation.",
  },
  {
    question: "I am an NRI. How do I pay?",
    answer:
      "International payment options are available — please WhatsApp us at +91-8949427254 and we will share the appropriate payment method for your country.",
  },
  {
    question: "What if my condition worsens after the prescription?",
    answer:
      "WhatsApp us immediately. A brief healing aggravation is sometimes expected in homeopathy — and is different from a true worsening. We will assess your situation and advise appropriately. Patient safety is always the priority.",
  },
];

export const onlineConsultationFinalCta = "Ready to Begin Your Online Consultation?";

export const onlineConsultationDisclaimer =
  "This page provides general information about online homeopathic consultation at Yadav Homeo Clinic. Individual results vary and are not guaranteed. Online consultation is not a substitute for emergency medical care — for medical emergencies, visit your nearest emergency facility. Online consultations follow the Telemedicine Practice Guidelines for Homoeopathy (2020) and the NCH Code of Ethics Regulations, 2022.";

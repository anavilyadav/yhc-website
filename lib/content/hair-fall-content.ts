import type { DiseaseSubPageContent } from "@/lib/types";

/**
 * Sub-page under Skin Diseases — Phase 2 Draft 1 (owner-approved URL, Q100).
 * Written in English from the V22 video-script idea, not translated line by
 * line. No patientStory (Q57 open) and no review date until the doctors sign
 * the page off (lib/page-reviews.ts).
 *
 * Owner facts used: "3–6 months, monthly photos" (Q106, "almost right");
 * medicines for the consultation period included and dispatched in India
 * (7–10 working days); international = prescription only.
 *
 * Deliberately left out: "cure", "permanent", "regrow" promises, outcome
 * numbers, before/after photos, remedy names. The figures that do appear
 * (50–100 hairs a day, ~1 cm a month, 2–3 months after a trigger) are
 * general hair physiology, not clinic results.
 */
export const HAIR_FALL_PAGE: DiseaseSubPageContent = {
  slug: "hair-fall-treatment-jaipur",
  parentSlug: "skin-diseases",
  parentLabel: "Skin Diseases",
  pageTitle: "Hair Fall & Alopecia Treatment in Jaipur | Yadav Homeo Clinic",
  metaDescription:
    "Hair fall, thinning or round bald patches? Dr T P Yadav & Dr Anavil Yadav at Yadav Homeo Clinic, Jaipur find the cause first. Online consultation too.",
  focusKeyword: "hair fall treatment in Jaipur",
  secondaryKeywords: [
    "homeopathy for hair fall Jaipur",
    "alopecia areata treatment Jaipur",
    "hair loss after delivery",
    "hair fall after dengue or fever",
    "female hair thinning treatment",
    "baal jhadna ka ilaaj",
  ],
  hero: {
    headline: "Hair Fall & Alopecia Treatment in Jaipur — Find the Cause Before You Change Another Oil",
    subheadline:
      "Hair on the pillow, clumps in the drain, a parting that looks a little wider every month. Most people have tried several oils, shampoos and serums by the time they reach us. At Yadav Homeo Clinic, Dr T P Yadav and Dr Anavil Yadav begin where those products cannot: finding out why your hair is falling, then planning individual classical homeopathic treatment around that cause.",
    trustLine:
      "Classical Homeopathy Since 1991 | Dr T P Yadav & Dr Anavil Yadav | Strictly by Appointment · Online Consultation Available",
  },
  sections: [
    {
      heading: "How Much Hair Fall Is Normal?",
      navLabel: "What's Normal",
      paragraphs: [
        "Losing roughly 50 to 100 hairs a day is normal. Long hair makes it look like more, and wash days look worse if you wash only a few times a week.",
        "Every hair grows for a few years, rests, and then falls so that a new hair can grow from the same root. Shedding alone is not a disease. It becomes a concern when the fall stays heavy for months, the hair gets visibly thinner, the parting or hairline changes, or bald patches appear.",
        "Hair grows about one centimetre a month, so any treatment needs a few months before it can be judged fairly. Be wary of anyone who promises new hair in two weeks.",
      ],
    },
    {
      heading: "Common Causes of Hair Fall",
      navLabel: "Causes",
      listStyle: "cards",
      paragraphs: ["The same hair fall can have very different causes — and more than one can be present."],
      list: [
        "Shedding after illness, childbirth or a shock — heavy fall starting two to three months after fever, dengue, typhoid, COVID, surgery, delivery, crash dieting or severe stress. It usually settles once the trigger has passed.",
        "Pattern hair loss (androgenetic alopecia) — runs in families; a receding hairline or thin crown in men, a widening parting in women.",
        "Low iron, vitamin B12, vitamin D or protein — more common in women with heavy periods, in vegetarians and after restrictive diets.",
        "Thyroid problems and PCOS — hormonal causes that often show in the hair.",
        "Alopecia areata — smooth, round patches of complete hair loss on the scalp, beard or eyebrows.",
        "Hair damage and pulling — tight hairstyles, daily heat, harsh chemicals, or a habit of pulling hair.",
        "Scalp conditions — dandruff (seborrhoeic dermatitis), scalp psoriasis and fungal infection.",
        "Medicines — some can cause shedding. Never stop a prescribed medicine yourself; ask your doctor.",
      ],
    },
    {
      heading: "Alopecia Areata: Round Patches of Hair Loss",
      navLabel: "Alopecia Areata",
      paragraphs: [
        "Alopecia areata causes sudden, smooth, coin-shaped bald patches on normal-looking skin — no scaling, no redness. It is autoimmune: the immune system disturbs the hair root, which usually goes into a resting state rather than being destroyed. That is why hair can grow back, sometimes white at first.",
        "The course is hard to predict; patches may regrow and new ones may appear. It often follows a stressful period, and some people also have thyroid disease or vitiligo, so a thyroid test is sensible.",
      ],
      note: "A scaly, itchy or pus-filled patch on a child's scalp may be a fungal infection (tinea capitis). It needs antifungal treatment from a doctor — oils and shampoos will not clear it.",
    },
    {
      heading: "Tests That Help Find the Cause",
      navLabel: "Tests",
      paragraphs: [
        "One set of the right tests is worth more than a new oil every month. Depending on your history, these may be suggested:",
      ],
      list: [
        "Haemoglobin and a complete blood count",
        "Ferritin (your iron stores)",
        "Vitamin B12 and vitamin D",
        "Thyroid test (TSH, and others if needed)",
        "Blood sugar, where relevant",
        "Hormone tests, if there are signs of PCOS (irregular periods, acne, excess facial or body hair)",
      ],
      note: "Think back to about three months before the fall began — a fever, delivery, diet, shock or new medicine is very often the answer. A scarred, painful or burning scalp may need a dermatologist's examination or biopsy.",
    },
    {
      heading: "How Classical Homeopathy Approaches Hair Fall",
      navLabel: "Our Approach",
      paragraphs: [
        "In classical homeopathy, hair fall is a symptom — a sign of what is happening in the whole person. Case-taking goes beyond the scalp: when it started and what was happening then; all-over fall or patches; scalp itching, scaling or sweating; energy, periods, thyroid, digestion and sleep; how you handle stress; and family history of baldness, thyroid disease or vitiligo.",
        "Two people with the same hair fall may need different medicines: one tired, low and chilly since a delivery; another with a round patch after exam stress, who keeps everything inside and cannot bear heat.",
        "The aim is to reduce the fall and support regrowth where the root is still alive, while any deficiency or hormonal cause is corrected with your doctor. Where long-standing pattern baldness has already lost the roots, no medicine of any system can promise regrowth — and we say so at the first consultation. Dermatologists also offer approved medicines and procedures for pattern hair loss; the choice is yours, and we discuss the options honestly.",
      ],
    },
    {
      heading: "When to See a Doctor Promptly",
      navLabel: "Red Flags",
      list: [
        "A scaly, itchy or pus-filled patch on a child's scalp",
        "Loss of eyebrows or eyelashes",
        "Very fast hair loss from the whole scalp over a few weeks",
        "Hair loss with fever, weight loss, joint pain, rashes or mouth ulcers",
        "A shiny, scarred, painful or burning scalp where hair has gone",
      ],
    },
    {
      heading: "What to Expect at Yadav Homeo Clinic",
      navLabel: "What to Expect",
      paragraphs: [
        "Long-standing cases where many products and treatments have already been tried have been the core of our practice since 1991. Consultations are strictly by appointment at Bajaj Nagar, Jaipur (Monday–Saturday, 11 AM–8 PM), Jagatpura (Sunday, 11 AM–2 PM), or online.",
        "The steps are the same online and in the clinic: share your details, register by paying the consultation fee, give your full case history on a call, and then consult the doctor. Medicines for the consultation period are included in the fee and dispatched within India (delivery usually takes 7–10 working days); patients outside India receive a prescription.",
        "Bring your reports and clear scalp photos, then take photos monthly in the same light and angles. That is how progress is judged, usually over three to six months — not by counting hairs on the comb.",
      ],
      note: "Response varies with the cause, how long the hair loss has lasted and whether the roots are still active. We give an honest, case-specific assessment at the first consultation, not a general promise.",
    },
  ],
  faqs: [
    {
      question: "Can homeopathy regrow my hair?",
      answer:
        "It depends on the cause. When the hair root is still alive — after a fever or delivery, with a deficiency, a hormonal cause or alopecia areata — the aim of treatment is to reduce the fall and support regrowth. In long-standing pattern baldness where the roots have gone, no medicine can promise regrowth, and we will tell you that at the first consultation.",
    },
    {
      question: "How long before I see a difference?",
      answer:
        "Hair grows about one centimetre a month, so changes are judged over months, not weeks. We usually compare monthly photos over three to six months. Less shedding is often noticed before new growth becomes visible.",
    },
    {
      question: "My hair started falling after dengue (or after my delivery). Will it come back?",
      answer:
        "Heavy shedding two to three months after a fever, surgery or childbirth is common and usually temporary. Once the trigger has passed, it normally settles and the hair gradually returns. If it continues beyond about six months, or the hair is getting thinner rather than just shedding, look for another cause such as low iron or thyroid.",
    },
    {
      question: "Does oiling, onion juice or rosemary stop hair fall?",
      answer:
        "Oil keeps hair and scalp soft and reduces breakage, but it does not grow new hair from the root. Heavy oil left on the scalp can worsen itching when there is dandruff. Evidence for onion juice and rosemary is weak; if you try them, keep your expectations realistic.",
    },
    {
      question: "Does shaving the head, wearing a cap or daily shampooing cause or stop hair fall?",
      answer:
        "No. Shaving does not make hair grow back thicker, a cap does not cause baldness unless it is very tight, and a mild shampoo can be used daily. The hair you see falling during a wash was already due to fall.",
    },
    {
      question: "Can I continue my dermatologist's treatment while taking homeopathy?",
      answer:
        "Yes. Do not stop any prescribed treatment on your own. Tell us everything you use, and tell your dermatologist that you are taking homeopathic medicine.",
    },
    {
      question: "Is alopecia areata contagious? Is it caused by stress?",
      answer:
        "It is not contagious. It is an autoimmune condition; stress often comes before a flare, but it is not the only factor. Because it can occur with thyroid disease or vitiligo, a thyroid test is sensible.",
    },
    {
      question: "Do I need tests before my first consultation?",
      answer:
        "Not to book, but recent reports make the first consultation more useful. Bring whatever you have — haemoglobin, ferritin, B12, vitamin D, thyroid and any hormone reports — and we will suggest what else may be needed.",
    },
    {
      question: "Can I consult online for hair fall?",
      answer:
        "Yes. Send clear photos of your scalp in daylight — front hairline, crown, parting and any patches — along with your reports. The process and the fee are the same as in the clinic.",
    },
  ],
  finalCta: "Stop Guessing With a New Oil Every Month — Let's Find the Cause. Book Your Hair Fall Consultation.",
  ctaLabel: "Book a Hair Fall Consultation",
  whatsappMessage:
    "Hello, I would like a consultation for hair fall / alopecia. I can share scalp photos and my blood reports.",
  relatedLinks: [
    { href: "/skin-diseases/psoriasis-treatment-jaipur", label: "Psoriasis" },
    { href: "/skin-diseases/vitiligo-treatment-jaipur", label: "Vitiligo" },
    { href: "/hormonal-diseases", label: "Hormonal & Thyroid Conditions" },
    { href: "/womens-health", label: "Women's Health & PCOS" },
    { href: "/online-consultation", label: "Online Consultation" },
  ],
  disclaimer:
    "This page gives general information about hair fall and how classical homeopathy approaches it. It is not a diagnosis. Individual results vary and are not guaranteed. Please continue any treatment prescribed by your dermatologist or physician and consult them before making changes.",
  aboutCondition: {
    name: "Hair Fall & Alopecia",
    alternateNames: ["Hair Loss", "Alopecia Areata", "Androgenetic Alopecia", "Telogen Effluvium"],
    description:
      "Excess hair shedding, thinning or patchy hair loss, with causes ranging from illness, childbirth and nutritional deficiency to hormonal and autoimmune conditions; assessed at this clinic through classical homeopathic case-taking alongside the patient's own investigations.",
  },
};

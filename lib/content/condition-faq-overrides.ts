import type { DiseasePageFAQ } from "@/lib/types";

/**
 * Hand-written condition FAQ pages that replace the auto-generated
 * /homeopathy-faq/[slug] view for one slug. Without an override, that
 * route shows the questions tagged with the slug inside the 50-question
 * hub (homeopathyFaqCategories) and takes its title from the category
 * page's aboutCondition.name.
 *
 * These questions are deliberately NOT added to homeopathyFaqCategories:
 * that would change the hub's "50 Questions" count and its FAQPage schema.
 * The hub's own questions stay exactly as they are.
 */
export interface ConditionFaqOverride {
  pageTitle: string;
  metaDescription: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  /** Short name for the breadcrumb, the hub's "Browse FAQs by Condition" chip and the accordion heading. */
  name: string;
  h1: string;
  intro: string;
  faqs: DiseasePageFAQ[];
  /** Chip strip under the FAQs. Only pages that actually exist. */
  relatedLinks: { href: string; label: string }[];
  primaryButton: { href: string; label: string };
  bookButtonLabel: string;
  /** Added after the shared homeopathy-FAQ disclaimer. */
  extraDisclaimer?: string;
}

/**
 * Phase 2 Draft 6 — Skin Diseases FAQ (owner-approved URL, Q100). Replaces
 * the thin two-question "Vitiligo FAQ" view, whose name came from
 * /skin-diseases' aboutCondition.name = "Vitiligo" (owner Q105 approved
 * renaming that to "Skin Diseases"; that rename is a separate DB + seed
 * change and is not done here).
 *
 * Vitiligo (DMR Schedule entry 33) is information only: no treatment
 * claim, no timeline. No remedy or drug names anywhere.
 */
const SKIN_DISEASES_FAQ: ConditionFaqOverride = {
  pageTitle: "Skin Diseases FAQ: Homeopathy in Jaipur | Yadav Homeo Clinic",
  metaDescription:
    "Answers on psoriasis, eczema, urticaria, acne, lichen planus, warts, fungal infection, hair fall and vitiligo from Yadav Homeo Clinic, Jaipur, since 1991.",
  focusKeyword: "skin disease homeopathy FAQ",
  secondaryKeywords: [
    "is psoriasis contagious",
    "chronic urticaria homeopathy",
    "fungal infection keeps coming back",
    "lichen planus homeopathy Jaipur",
    "warts homeopathy",
    "acne homeopathy Jaipur",
    "vitiligo facts",
  ],
  name: "Skin Diseases",
  h1: "Skin Disease Questions Answered — Homeopathy in Jaipur",
  intro:
    "Chronic and recurring skin problems have been at the centre of our practice at Yadav Homeo Clinic since 1991 — especially cases that keep returning after creams and tablets. Dr T P Yadav and Dr Anavil Yadav answer the questions patients ask most often about psoriasis, eczema, urticaria, acne, lichen planus, warts, fungal infection, hair fall and vitiligo. The answers are general information, not a diagnosis. Skin conditions often look alike, so the right first step is a proper assessment — in the clinic in Jaipur, strictly by appointment, or online with clear photographs.",
  faqs: [
    {
      question: "How does classical homeopathy approach chronic skin disease?",
      answer:
        "In classical homeopathy, a skin condition is seen as part of the whole person. Case-taking covers what the skin looks like and where; what triggers or relieves it — weather, food, stress, sweat, washing; how it began; your digestion, sleep, temperament and family history. The individual remedy is chosen from that complete picture, and treatment is started alongside your current skincare. Results vary from person to person, and we give an honest assessment at the first consultation.",
    },
    {
      question: "Do I need to stop my creams or tablets before starting homeopathy?",
      answer:
        "No. Do not stop anything prescribed on your own. Stopping steroid creams or tablets suddenly can cause a flare. Any reduction should be gradual and agreed with the doctor who prescribed it.",
    },
    {
      question: "Can skin problems be assessed in an online consultation?",
      answer:
        "Yes, for most conditions. Send clear photos in natural daylight — close-up and from a distance — of every affected area, along with any reports. The process and fee are the same as in the clinic. If a condition needs an in-person examination or a test such as a biopsy, we will tell you.",
    },
    {
      question: "Is psoriasis contagious? Can it affect the joints?",
      answer:
        "Psoriasis is not contagious. It is a long-term immune-related condition that causes thick, scaly, red plaques, often on the elbows, knees, scalp and lower back, and it tends to flare and settle. Some people develop psoriatic arthritis — painful, swollen or stiff joints — which should be assessed by a rheumatologist early. Read more on our psoriasis page.",
    },
    {
      question: "Why does eczema keep coming back?",
      answer:
        "Eczema (atopic dermatitis) is a long-term tendency to dry, itchy, inflamed skin, often linked with asthma or allergies in the family. Flares are set off by triggers such as weather change, soaps, certain fabrics, sweat and stress. Daily moisturising and avoiding your triggers help every patient. Read more on our eczema page.",
    },
    {
      question: "What is chronic urticaria, and when is it an emergency?",
      answer:
        "Urticaria (hives) causes raised, itchy welts that come and go, each usually fading within a day. When it keeps recurring for more than six weeks it is called chronic urticaria, and often no single trigger is found. Seek emergency care immediately if hives come with swelling of the lips, tongue or throat, difficulty breathing, dizziness or fainting.",
    },
    {
      question: "When should acne be seen by a doctor?",
      answer:
        "See a doctor early if acne is painful and deep (nodules or cysts), is leaving marks or scars, started suddenly in adulthood, or comes with irregular periods or excess facial hair — which can point to PCOS. Don't squeeze or pick spots; it increases scarring. Avoid using steroid creams on the face.",
    },
    {
      question: "What is lichen planus?",
      answer:
        "Lichen planus causes itchy, flat, purplish bumps, often on the wrists, ankles and lower back. It can also cause white, lace-like patches inside the mouth, and sometimes affects the nails or scalp. Some medicines can trigger a similar rash. Mouth lichen planus that is sore or ulcerated should be checked regularly by a doctor or dentist.",
    },
    {
      question: "Are warts contagious? Should I remove them myself?",
      answer:
        "Warts are caused by a virus and can spread by touch and to other parts of your own body, especially if picked. Many warts in children fade on their own over time. Don't cut or burn them at home. Warts on the face or genitals, a growth that bleeds or changes, or warts in someone with low immunity should be seen by a doctor.",
    },
    {
      question: "Why does my fungal infection (ringworm / daad) keep coming back?",
      answer:
        "Fungal infection spreads easily in heat and sweat, and through shared towels and clothes. It often returns when treatment is stopped too early, when family members are also infected, or when creams that contain a steroid are used — these can hide the rash while the fungus spreads. Keep skin dry, wear loose cotton, wash clothes and towels separately, and treat everyone at home who is affected.",
    },
    {
      question: "Is a scaly patch on my child's scalp a fungal infection?",
      answer:
        "It can be. A scaly, itchy patch with hair loss on a child's scalp, especially with pus-filled bumps, may be tinea capitis. It needs antifungal treatment prescribed by a doctor; oils and shampoos alone will not clear it.",
    },
    {
      question: "How much hair fall is normal, and what causes more?",
      answer:
        "Losing roughly 50 to 100 hairs a day is normal. Heavier fall often starts two to three months after fever, childbirth, a crash diet or severe stress, and is also linked with low iron or vitamins, thyroid problems, PCOS, pattern hair loss and alopecia areata. Because hair grows slowly, any treatment is judged over months. See our hair fall page.",
    },
    {
      question: "What is vitiligo? Is it contagious?",
      answer:
        "Vitiligo (leucoderma, safed daag) is a condition in which the skin loses its pigment-making cells, causing white patches. It is not contagious, it does not spread by touch or by sharing food, and it is not caused by eating fish with milk. It is often linked to the immune system, and some people also have thyroid disease, so a thyroid test is commonly advised.",
    },
    {
      question: "Is every white patch vitiligo?",
      answer:
        "No. Several conditions cause light or white patches — fungal infection, a mild form of eczema in children, patches left after inflammation, and others. A doctor should examine any new white patch before it is labelled vitiligo. For vitiligo itself, outcomes differ widely from person to person, and they are discussed individually at consultation.",
    },
    {
      question: "When should a skin problem be seen urgently?",
      answer:
        "Seek urgent care for a rash with fever and feeling unwell; blistering or peeling skin, especially after starting a new medicine; swelling of the face, lips or throat; a rapidly spreading painful red area; or a mole or spot that is changing, bleeding or not healing.",
    },
    {
      question: "What should I bring to my first skin consultation?",
      answer:
        "Photos of how the skin looked at its worst, a list of every cream, tablet and home remedy used (with how long), any reports or biopsy results, and notes on what triggers your flares. Consultations are strictly by appointment at Bajaj Nagar (Monday–Saturday, 11 AM–8 PM), Jagatpura (Sunday, 11 AM–2 PM), or online.",
    },
  ],
  relatedLinks: [
    { href: "/skin-diseases/psoriasis-treatment-jaipur", label: "Psoriasis" },
    { href: "/skin-diseases/eczema-treatment-jaipur", label: "Eczema" },
    { href: "/skin-diseases/hair-fall-treatment-jaipur", label: "Hair Fall & Alopecia" },
    { href: "/skin-diseases/vitiligo-treatment-jaipur", label: "Vitiligo" },
    { href: "/skin-diseases", label: "All Skin Diseases" },
    { href: "/online-consultation", label: "Online Consultation" },
  ],
  primaryButton: { href: "/skin-diseases", label: "Explore Skin Diseases" },
  bookButtonLabel: "Book a Skin Consultation",
  extraDisclaimer: "Vitiligo information on this page is general and educational; it is not a treatment claim.",
};

export const CONDITION_FAQ_OVERRIDES: Record<string, ConditionFaqOverride> = {
  "skin-diseases": SKIN_DISEASES_FAQ,
};

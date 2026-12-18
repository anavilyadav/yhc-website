const features = [
  {
    title: "35 Years. Zero Compromise.",
    text: "Dr T P Yadav has practised classical homeopathy since the early 1990s. Three decades of continuous clinical experience means he has seen — and treated — cases that most homeopaths never encounter.",
  },
  {
    title: "Two Generations of Doctors — Personally Involved in Your Case",
    text: "Dr T P Yadav founded Yadav Homeo Clinic in 1991. Dr Anavil Yadav joined the clinic in 2010 and today leads it alongside him. Every case is overseen by one of them, supported by our own team of trained homeopaths — not an anonymous panel you never meet.",
  },
  {
    title: "We Treat What Others Call Incurable",
    text: "Vitiligo. High creatinine. Autism. Down syndrome. Psoriasis. These are our everyday cases — not our exceptions. Our entire practice is built around the conditions that mainstream medicine says cannot be fixed.",
  },
  {
    title: "Classical, Not Commercial",
    text: "No combination medicines. No shortcut remedies. No patent formulas. We follow the original, authentic principles of Hahnemannian homeopathy — the same system that has produced results for 200 years.",
  },
  {
    title: "Devoted to Special Children",
    text: "Over 5,000 children with autism, Down syndrome, cerebral palsy and developmental conditions have been treated at our clinic. This is our deepest commitment and our proudest achievement.",
  },
  {
    title: "Gentle Medicines — Minimal Side Effects",
    text: "Classical homeopathic medicines are gentle and generally well tolerated at every age, with minimal side effects. A few patients notice a brief, temporary flare-up at the start of treatment — we monitor this closely at every follow-up.",
  },
  {
    title: "Online Consultations — Worldwide",
    text: "We treat patients from every corner of India and from over 15 countries. Our online consultation is as thorough and effective as a personal visit — from the comfort of your home.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-choose-us bg-cream px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-2xl text-center font-serif text-2xl text-navy md:text-3xl">
          Why Thousands of Patients Choose Us Over Every Other Option
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-lg border border-border-amber bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg"
            >
              <h3 className="mb-2 font-serif text-base font-bold text-navy">{f.title}</h3>
              <p className="text-[14px] leading-relaxed text-text-mid">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

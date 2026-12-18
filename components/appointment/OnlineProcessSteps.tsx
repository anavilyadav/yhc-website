import { siteConfig } from "@/lib/site-config";
import styles from "@/app/appointment/appointment.module.css";

// Audit P0-04 / P0-01 (Dr Anavil, 2026-12-18): there is no online intake
// form, and medicine is not bought from a pharmacy. The online process is
// the same as in-clinic: register with full payment -> case history on a
// call -> the doctor's consultation -> medicine dispatched.
const STEPS = [
  {
    title: "Share Your Details",
    body: "Tell us your name, phone number, the problem and your city — through the details button on this page, or by calling or WhatsApping us. Our team calls you back to explain the process and answer your questions.",
  },
  {
    title: "Register by Paying the Consultation Fee",
    body: "Pay securely online in the pricing section below — by UPI, card or net banking. If the online payment doesn't go through, pay by UPI and WhatsApp us the payment details; for a bank transfer, WhatsApp us and we'll share our current bank details.",
  },
  {
    title: "Detailed Case History on a Call",
    body: `Our team takes your full case history on a call — current complaints, medical history, past treatments, family history, diet, sleep and emotional health. Then WhatsApp or email your blood reports, scans, photographs (for skin conditions) and previous prescriptions to ${siteConfig.phone.display}.`,
  },
  {
    title: "Dr Anavil / Dr T P Yadav Consults With You",
    body: "The doctor studies your complete case and consults with you. If anything needs clarifying, we ask you before prescribing. Every case receives the same attention and depth — regardless of how simple or complex it appears.",
  },
  {
    title: "Your Medicines Are Dispatched",
    body: "Within India, medicines for the full consultation period are dispatched to your address — there is no separate medicine bill. You also get clear instructions on dosage, diet and what to expect. For patients outside India, we send a prescription.",
  },
];

export function OnlineProcessSteps() {
  return (
    <section className={styles.section} id="online-process">
      <div className="container">
        <div className={styles.sectionHeading}>
          <h2>How Online Consultation Works — Step by Step</h2>
          <p>
            Our online process is simple, private, and designed to give you
            the same depth of care as a personal visit. Here is exactly what
            happens from start to finish.
          </p>
        </div>
        <div className={styles.stepsList}>
          {STEPS.map((step, index) => (
            <div className={styles.step} key={step.title}>
              <div className={styles.stepNum}>{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <div className={styles.followUpNote}>
          <p>
            <strong>Follow-up process:</strong> Follow-up consultations
            happen every 4 to 6 weeks. Send us your progress update — how
            you are feeling, any changes in symptoms, and updated reports if
            available. We review and adjust your prescription based on your
            response. You are never left without guidance between
            consultations.
          </p>
        </div>
      </div>
    </section>
  );
}

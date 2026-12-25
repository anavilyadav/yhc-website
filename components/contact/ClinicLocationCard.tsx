import type { ClinicLocation } from "@/lib/types";
import { whatsappLinkTo } from "@/lib/site-config";
import styles from "@/app/contact/contact.module.css";
import { ConsentMap } from "@/components/shared/ConsentEmbeds";

export function ClinicLocationCard({ clinic }: { clinic: ClinicLocation }) {
  const fullAddress = clinic.addressLine
    ? `${clinic.addressLine}, ${clinic.city}, ${clinic.state}${
        clinic.pinCode ? ` — ${clinic.pinCode}` : ""
      }`
    : null;

  const whatsappHref = whatsappLinkTo(
    clinic.whatsapp,
    `Hello, I would like to enquire about a consultation at ${clinic.name}.`
  );

  return (
    <div className={styles.clinicCard}>
      {clinic.mapEmbedUrl && (
        <div className={styles.mapWrap}>
          {/* Google Maps iframe only after cookie consent or a "Load map" click (Q42). */}
          <ConsentMap
            src={clinic.mapEmbedUrl}
            title={`Map to ${clinic.name}`}
            openUrl={
              clinic.directionsUrl ??
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                [clinic.name, fullAddress].filter(Boolean).join(", ")
              )}`
            }
          />
        </div>
      )}
      <div className={styles.clinicBody}>
        <h3>{clinic.name}</h3>
        {fullAddress && (
          <div className={styles.clinicRow}>
            <strong>Address:</strong>
            <address className={styles.clinicAddress}>{fullAddress}</address>
          </div>
        )}
        {clinic.landmark && (
          <div className={styles.clinicRow}>
            <strong>Landmark:</strong> <span>{clinic.landmark}</span>
          </div>
        )}
        <div className={`${styles.clinicRow} ${styles.clinicLinkRow}`}>
          <strong>Phone:</strong>{" "}
          <a href={`tel:${clinic.phone}`} className={styles.clinicLink}>
            {clinic.phone}
          </a>
        </div>
        <div className={`${styles.clinicRow} ${styles.clinicLinkRow}`}>
          <strong>WhatsApp:</strong>{" "}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.clinicLink}>
            {clinic.phone}
          </a>
        </div>
        {clinic.timingsWeekday && (
          <>
            <div className={styles.clinicRow}>
              <strong>Timings:</strong> <span>{clinic.timingsWeekday}</span>
            </div>
            {clinic.timingsSunday && (
              <div className={styles.clinicRow}>
                <span />
                <span>{clinic.timingsSunday}</span>
              </div>
            )}
          </>
        )}
        {clinic.directionsUrl && (
          <div className={`${styles.clinicRow} ${styles.clinicLinkRow}`}>
            <a href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer" className={styles.clinicLink}>
              Get Directions →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

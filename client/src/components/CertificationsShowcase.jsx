import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

export default function CertificationsShowcase({ certificates }) {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const closeButtonRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCertificate) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleModalKeyDown = (event) => {
      if (event.key === "Escape") setActiveCertificate(null);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleModalKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleModalKeyDown);
      previousFocus?.focus?.();
    };
  }, [activeCertificate]);

  return (
    <section className="credentials-section" id="certifications" aria-labelledby="certifications-title">
      <div className="showcase-heading credentials-heading">
        <div>
          <p className="eyebrow">LEARNING &amp; RECOGNITION</p>
          <h3 id="certifications-title">Proof of practice.</h3>
        </div>
        <p>Courses, milestones, and the work behind the certificates. Select a card to take a closer look.</p>
      </div>

      <div className="credentials-grid">
        {certificates.map((certificate, index) => (
          <motion.button
            className="credential-card"
            key={certificate.title}
            type="button"
            aria-label={`View certificate: ${certificate.title}`}
            onClick={() => setActiveCertificate(certificate)}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.45, delay: reducedMotion ? 0 : (index % 3) * 0.07 }}
            whileHover={reducedMotion ? undefined : { y: -6 }}
            whileTap={reducedMotion ? undefined : { scale: 0.985 }}
          >
            <span className="credential-image-wrap">
              <img src={certificate.image} alt="" loading="lazy" />
              <span className="credential-year">{certificate.year}</span>
              <span className="credential-open-indicator" aria-hidden="true"><ArrowUpRight /></span>
            </span>
            <span className="credential-copy">
              <span className="credential-issuer">{certificate.issuedBy}</span>
              <span className="credential-title">{certificate.title}</span>
              <span className="credential-action">VIEW CERTIFICATE <ArrowUpRight aria-hidden="true" /></span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeCertificate ? (
          <motion.div
            className="certificate-backdrop"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveCertificate(null);
            }}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="certificate-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.25 }}
            >
              <div className="certificate-modal-header">
                <div>
                  <p className="mono-label">{activeCertificate.issuedBy} · {activeCertificate.year}</p>
                  <h4 id="certificate-modal-title">{activeCertificate.title}</h4>
                </div>
                <button
                  className="certificate-modal-close"
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setActiveCertificate(null)}
                  ref={closeButtonRef}
                >
                  <X aria-hidden="true" />
                </button>
              </div>
              <div className="certificate-modal-image">
                <img src={activeCertificate.image} alt={`${activeCertificate.title}, issued by ${activeCertificate.issuedBy} in ${activeCertificate.year}`} />
              </div>
              <p className="certificate-modal-description">{activeCertificate.description}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

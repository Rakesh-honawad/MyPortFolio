import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Mail, MoveUpRight, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

function TimelineEntry({ number, title, meta, children }) {
  return (
    <li className="timeline-entry">
      <span className="timeline-index mono-label">{number}</span>
      <span className="timeline-marker" aria-hidden="true" />
      <div className="timeline-entry-content">
        <div className="mono-label timeline-meta">{meta}</div>
        <h3>{title}</h3>
        {children}
      </div>
    </li>
  );
}

export default function ResponseSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [formResult, setFormResult] = useState("");
  const [formError, setFormError] = useState(false);
  const reducedMotion = useReducedMotion();
  const { profile } = portfolio;
  const { contact } = portfolio;

  const handleFieldChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleMessageSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setFormError(false);
    setFormResult("");

    try {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Message could not be sent.");
      setFormResult(result.message || "Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setFormError(true);
      setFormResult(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <motion.section
      id="response"
      className="response-section stage-section section-pad"
      aria-labelledby="response-title"
      initial={reducedMotion ? false : { clipPath: "inset(8% 0 8% 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0% 0)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="content-width">
        <SectionHeading
          index="05"
          stage="RESPONSE"
          title="A useful next step."
          description="Experience, education, then an open line."
          id="response-title"
        />
        <div className="response-grid">
          <section className="timeline-section" id="experience" aria-labelledby="timeline-title">
            <span id="achievements" className="legacy-anchor" />
            <h3 className="mono-label timeline-section-title" id="timeline-title">SYSTEM HISTORY</h3>
            <ol className="timeline-list">
              {portfolio.experience.map((item, index) => (
                <TimelineEntry
                  key={item.title}
                  number={String(index + 1).padStart(2, "0")}
                  title={item.title}
                  meta={`${item.company} · ${item.duration}`}
                >
                  <ul className="timeline-points">
                    {item.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </TimelineEntry>
              ))}
              {portfolio.education.map((item, index) => (
                <TimelineEntry
                  key={item.title}
                  number={String(portfolio.experience.length + index + 1).padStart(2, "0")}
                  title={item.title}
                  meta={`${item.institution} · ${item.duration}`}
                />
              ))}
              {portfolio.certifications.map((item, index) => (
                <TimelineEntry
                  key={item.title}
                  number={String(portfolio.experience.length + portfolio.education.length + index + 1).padStart(2, "0")}
                  title={item.title}
                  meta={`${item.issuedBy} · ${item.year}`}
                >
                  <p className="timeline-points">{item.description}</p>
                  <a className="certificate-link mono-label" href={item.image} target="_blank" rel="noreferrer">
                    VIEW CERTIFICATE <MoveUpRight aria-hidden="true" />
                  </a>
                </TimelineEntry>
              ))}
            </ol>
          </section>

          <section className="contact-section" id="contact" aria-labelledby="contact-title">
            <div className="mono-label contact-kicker">HTTP / 200 · WHAT&apos;S NEXT?</div>
            <h3 id="contact-title">Get in touch.</h3>
            <p className="contact-intro">{contact.intro}</p>
            <div className="response-block" aria-label="Contact response details">
              <div className="response-block-bar mono-label"><span>RESPONSE.JSON</span><span>200 OK</span></div>
              <pre><code>{`{\n  "status": 200,\n  "email": "${profile.email}",\n  "github": "${profile.links.github}"\n}`}</code></pre>
              <button className="copy-email-button mono-label" type="button" onClick={copyEmail}>
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "COPIED TO CLIPBOARD" : "COPY EMAIL"}
              </button>
            </div>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" /> SEND AN EMAIL</a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><MoveUpRight aria-hidden="true" /> LINKEDIN</a>
              <a href={profile.links.instagram} target="_blank" rel="noreferrer"><MoveUpRight aria-hidden="true" /> INSTAGRAM</a>
            </div>
            <form className="contact-form" onSubmit={handleMessageSubmit}>
              <h4 className="contact-form-title mono-label">SEND A MESSAGE / POST</h4>
              {contact.fields.map((field) => (
                <label className="contact-field" htmlFor={`contact-${field.name}`} key={field.name}>
                  <span>{field.label}</span>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`contact-${field.name}`}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleFieldChange}
                      placeholder={field.placeholder}
                      rows={4}
                      required
                    />
                  ) : (
                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      value={form[field.name]}
                      onChange={handleFieldChange}
                      placeholder={field.placeholder}
                      autoComplete={field.name}
                      required
                    />
                  )}
                </label>
              ))}
              <button className="contact-submit mono-label" type="submit" disabled={isSending}>
                <Send aria-hidden="true" /> {isSending ? "SENDING..." : contact.submitLabel}
              </button>
              {formResult ? (
                <p
                  className={`contact-form-status ${formError ? "is-error" : ""}`}
                  role={formError ? "alert" : "status"}
                  aria-live={formError ? "assertive" : "polite"}
                >
                  {formResult}
                </p>
              ) : null}
            </form>
          </section>
        </div>
        <footer className="page-footer mono-label">
          <span>R. HONAWAD / BENGALURU</span>
          <span>MADE WITH INTENTION · {new Date().getFullYear()}</span>
        </footer>
      </div>
    </motion.section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

function SignalToCode() {
  return (
    <div className="signal-code-diagram" role="img" aria-label="A signal resolves into structured code">
      <div className="diagram-label mono-label">
        <span>INPUT / TRANSFORM / OUTPUT</span>
        <span>FIG. 01</span>
      </div>
      <svg viewBox="0 0 560 164" aria-hidden="true">
        <path className="diagram-grid" d="M0 40H560M0 82H560M0 124H560M70 0V164M140 0V164M210 0V164M280 0V164M350 0V164M420 0V164M490 0V164" />
        <motion.path
          className="diagram-signal"
          d="M0 84 C20 30 28 140 48 78 S74 38 94 91 S114 132 140 78"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: "easeInOut" }}
        />
        <path className="diagram-connector" d="M156 82H250" />
        <path className="diagram-bracket" d="M266 52V112M266 52H278M266 112H278" />
        <motion.path
          className="diagram-code"
          d="M310 58L294 82L310 106M346 58L362 82L346 106M392 104L414 60"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.45, ease: "easeInOut" }}
        />
        <path className="diagram-output" d="M437 82H560" />
      </svg>
      <div className="diagram-label diagram-footer mono-label">
        <span>ANALOG SIGNAL</span>
        <span>STRUCTURED SYSTEM</span>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const reducedMotion = useReducedMotion();
  const { profile } = portfolio;

  return (
    <motion.section
      id="api"
      className="about-section stage-section section-pad"
      aria-labelledby="about-title"
      initial={reducedMotion ? false : { clipPath: "inset(8% 0 8% 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0% 0)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <span id="about-me" className="legacy-anchor" />
      <div className="content-width">
        <SectionHeading
          index="02"
          stage="API"
          title="From signal to software."
          description="A systems mindset, carried from electronics into software."
          id="about-title"
        />
        <div className="about-grid">
          <div className="about-story">
            <p className="about-lead">{profile.about}</p>
            <p className="about-original">{profile.originalAboutBlocks[1].content}</p>
            <SignalToCode />
          </div>
          <dl className="spec-sheet">
            <div className="spec-header mono-label">
              <dt>RUN CONFIGURATION</dt>
              <dd>READ ONLY</dd>
            </div>
            {profile.facts.map((fact) => (
              <div className="spec-row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            <div className="spec-note mono-label">
              <span>MODE</span>
              <span>OBSERVABLE · ITERATIVE · HUMAN</span>
            </div>
          </dl>
        </div>
      </div>
    </motion.section>
  );
}

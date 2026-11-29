import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

export default function SystemSection() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="database"
      className="system-section stage-section section-pad"
      aria-labelledby="database-title"
      initial={reducedMotion ? false : { clipPath: "inset(8% 0 8% 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0% 0)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span id="skills" className="legacy-anchor" />
      <div className="content-width">
        <SectionHeading
          index="04"
          stage="DATABASE"
          title="Layers that hold."
          description="A working stack, organized from language to infrastructure."
          id="database-title"
        />
        <div className="stack-diagram" aria-label="Technical skills arranged in five stack layers">
          {portfolio.skillLayers.map((layer, index) => (
            <motion.div
              className="stack-layer"
              key={layer.name}
              initial={reducedMotion ? false : { x: -18, clipPath: "inset(0 0 0 100%)" }}
              whileInView={{ x: 0, clipPath: "inset(0 0 0 0%)" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.08 }}
            >
              <span className="stack-index mono-label">{layer.index}</span>
              <h3>{layer.name}</h3>
              <ul className="stack-tags mono-label">
                {layer.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <span className="stack-node" aria-hidden="true" />
            </motion.div>
          ))}
        </div>

        <section className="open-source-log" aria-labelledby="opensource-title">
          <div className="opensource-heading">
            <div>
              <div className="mono-label section-sub-kicker">CHANGELOG / EXTERNAL</div>
              <h3 id="opensource-title">Open source, in public.</h3>
            </div>
            <span className="log-counter mono-label">01 ENTRY</span>
          </div>
          <ol className="commit-log">
            {portfolio.openSource.map((item, index) => (
              <li className="commit-row" key={item.project}>
                <span className="commit-index mono-label">{String(index + 1).padStart(2, "0")}</span>
                <span className="commit-dot" aria-hidden="true" />
                <div className="commit-body">
                  <div className="mono-label commit-meta">{item.label}</div>
                  <h4>{item.project}</h4>
                  <p>{item.description}</p>
                </div>
                <a href={item.href} target="_blank" rel="noreferrer" aria-label={`Open ${item.project} on GitHub`}>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
          <p className="commit-note mono-label">OPEN SOURCE / PUBLIC CONTRIBUTION</p>
        </section>
      </div>
    </motion.section>
  );
}

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";
import { portfolio } from "../data/portfolio";

function ProjectTrace({ project, index }) {
  const points = ["08", "23", "17", "42", "31", "53", "38", "68", "50", "77", "61", "88"];
  return (
    <div className="trace-panel" aria-label={`Schematic project trace for ${project.name}`}>
      <div className="trace-panel-top mono-label">
        <span>TRACE / {String(index + 1).padStart(2, "0")}</span>
        <span>{project.tags[0] ?? "SERVICE"}</span>
      </div>
      <div className="trace-panel-body">
        <div className="trace-window">
          <div className="trace-window-bar"><span /><span /><span /></div>
          <div className="trace-window-content">
            <span className="trace-index mono-label">0{index + 1} / REQUEST</span>
            <strong>{project.name}</strong>
            <span className="trace-rule" />
            <span className="trace-caption mono-label">{project.summary}</span>
            <div className="trace-bars" aria-hidden="true">
              {points.slice(index % 4, index % 4 + 8).map((height, pointIndex) => (
                <i key={`${height}-${pointIndex}`} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="trace-side mono-label">
          <span>INPUT</span><span className="trace-side-line" /><span>OUTPUT</span>
        </div>
      </div>
      <div className="trace-panel-foot mono-label">
        <span>SCHEMATIC / SYSTEM TRACE</span>
        <span>CH1</span>
      </div>
    </div>
  );
}

export default function ProjectServices() {
  const [openProject, setOpenProject] = useState(null);
  const reducedMotion = useReducedMotion();
  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.075 } },
  };
  const rowVariants = {
    hidden: reducedMotion ? {} : { clipPath: "inset(0 0 100% 0)" },
    visible: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.55 } },
  };

  return (
    <motion.section
      id="service"
      className="projects-section stage-section section-pad"
      aria-labelledby="projects-title"
      initial={reducedMotion ? false : { clipPath: "inset(8% 0 8% 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0% 0)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="content-width" id="projects">
        <SectionHeading
          index="03"
          stage="SERVICE"
          title="Work in the field."
          description="Seven selected service concepts. Open a row to inspect the trace."
          id="projects-title"
        />
        <motion.ol
          className="service-list"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {portfolio.featuredProjects.map((project, index) => {
            const isOpen = openProject === project.name;
            return (
              <motion.li
                className={`service-row ${isOpen ? "is-open" : ""}`}
                key={project.name}
                variants={rowVariants}
                onMouseEnter={() => setOpenProject(project.name)}
                onMouseLeave={(event) => {
                  if (!event.currentTarget.contains(document.activeElement)) setOpenProject(null);
                }}
              >
                <button
                  className="service-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`project-panel-${index}`}
                  onFocus={() => setOpenProject(project.name)}
                  onClick={() => setOpenProject(project.name)}
                >
                  <span className="service-number mono-label">{String(index + 1).padStart(2, "0")}</span>
                  <span className="service-name-wrap">
                    <span className="service-name">{project.name}</span>
                    <span className="service-summary">{project.summary}</span>
                  </span>
                  <span className="service-tags mono-label">
                    {project.tags.map((tag) => <i key={tag}>{tag}</i>)}
                  </span>
                  <span className="service-status mono-label">{project.status}</span>
                  <ArrowDownRight className="service-arrow" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      className="service-detail"
                      id={`project-panel-${index}`}
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reducedMotion ? {} : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: "easeOut" }}
                    >
                      <p>{project.details}</p>
                      <ProjectTrace project={project} index={index} />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ol>
        <div className="archive-link-wrap">
          <Link className="archive-link mono-label" to="/project">
            OPEN PROJECT ARCHIVE <ArrowUpRight aria-hidden="true" />
          </Link>
          <span className="archive-caption mono-label">7 PREVIOUS BUILDS · REPOSITORIES & DETAILS</span>
        </div>
      </div>
    </motion.section>
  );
}

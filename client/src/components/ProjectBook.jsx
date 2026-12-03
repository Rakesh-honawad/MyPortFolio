import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Github, Play } from "lucide-react";

export default function ProjectBook({ projects }) {
  const [activeProject, setActiveProject] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(1);
  const [moreOpen, setMoreOpen] = useState(false);
  const touchStartX = useRef(null);
  // "image" when the swipe started on the picture of a multi-image project, otherwise "project".
  const swipeMode = useRef("project");
  const reducedMotion = useReducedMotion();
  const project = projects[activeProject];
  const images = project.images?.length ? project.images : project.image ? [project.image] : [];
  const hasManyImages = images.length > 1;
  const liveUrl = typeof project.liveUrl === "string" ? project.liveUrl.trim() : "";
  const showLiveButton = project.showLiveButton !== false;
  const loomUrl = project.loomUrl || project.loom;
  const featureList = project.features?.length ? project.features : project.technologies ?? [];
  const extraLinks = (project.links ?? []).filter((link) => link.url || link.href);
  const currentImage = images[activeImage];

  const changeProject = (index, direction = 1) => {
    setSwipeDirection(direction);
    setActiveProject((index + projects.length) % projects.length);
    setActiveImage(0);
    setMoreOpen(false);
  };

  const changeImage = (direction) => {
    if (!images.length) return;
    setActiveImage((index) => (index + direction + images.length) % images.length);
  };

  const finishSwipe = (clientX) => {
    if (touchStartX.current === null) return;
    const distance = clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 55) return;
    const direction = distance < 0 ? 1 : -1;
    if (swipeMode.current === "image") {
      changeImage(direction);
    } else {
      changeProject(activeProject + direction, direction);
    }
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0 || event.target.closest("button, a, input, select, textarea")) return;
    touchStartX.current = event.clientX;
    swipeMode.current = hasManyImages && event.target.closest(".project-page-frame") ? "image" : "project";
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (touchStartX.current === null || Math.abs(event.clientX - touchStartX.current) < 55) return;
    finishSwipe(event.clientX);
  };

  const handlePointerUp = (event) => finishSwipe(event.clientX);

  // On the picture: arrows change the image when the project has several, otherwise the project.
  const turnPrevious = () => (hasManyImages ? changeImage(-1) : changeProject(activeProject - 1, -1));
  const turnNext = () => (hasManyImages ? changeImage(1) : changeProject(activeProject + 1, 1));

  return (
    <div className="project-book" aria-label="Project showcase">
      <div className="project-book-index" role="group" aria-label="Choose a project">
        {projects.map((item, index) => (
          <button
            key={item.name}
            className={`project-index-tab ${index === activeProject ? "is-active" : ""}`}
            type="button"
            aria-pressed={index === activeProject}
            onClick={() => changeProject(index, index >= activeProject ? 1 : -1)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>{item.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          className="project-spread"
          key={project.name}
          style={{ touchAction: "pan-y" }}
          initial={reducedMotion ? false : { opacity: 0, rotateY: swipeDirection > 0 ? 12 : -12, x: swipeDirection > 0 ? 26 : -26 }}
          animate={{ opacity: 1, rotateY: 0, x: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: swipeDirection > 0 ? -15 : 15, x: swipeDirection > 0 ? -20 : 20 }}
          transition={{ duration: reducedMotion ? 0.16 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { touchStartX.current = null; }}
          onLostPointerCapture={() => { touchStartX.current = null; }}
        >
          <div className="project-spread-copy">
            <p className="project-kicker">SELECTED PROJECT / {String(activeProject + 1).padStart(2, "0")}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="project-technologies" aria-label={`${project.name} technologies`}>
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <div className="project-actions" aria-label={`${project.name} links`}>
              {showLiveButton ? (
                liveUrl ? (
                  <a className="project-action project-action-primary" href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live site`}>
                    Live site <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  <button className="project-action project-action-primary project-action-placeholder" type="button" disabled title="Add a liveUrl in portfolio.ts to enable this link" aria-label={`${project.name} live site URL not set`}>
                    Live site <ArrowUpRight aria-hidden="true" />
                  </button>
                )
              ) : null}
              {project.github ? (
                <a className="project-action" href={project.github} target="_blank" rel="noreferrer">
                  <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
                </a>
              ) : null}
              {loomUrl ? (
                <a className="project-action" href={loomUrl} target="_blank" rel="noreferrer">
                  <Play aria-hidden="true" /> Loom video <ArrowUpRight aria-hidden="true" />
                </a>
              ) : null}
              <button
                className="project-action project-more-toggle"
                type="button"
                aria-expanded={moreOpen}
                aria-controls={`project-details-${activeProject}`}
                onClick={() => setMoreOpen((open) => !open)}
              >
                {moreOpen ? "Less" : "More"}<ChevronDown aria-hidden="true" />
              </button>
            </div>
            <AnimatePresence initial={false}>
              {moreOpen ? (
                <motion.div
                  className="project-more-panel"
                  id={`project-details-${activeProject}`}
                  initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: reducedMotion ? 0.12 : 0.24 }}
                >
                  <div>
                    <p className="project-more-label">FEATURES &amp; STACK</p>
                    <ul className="project-feature-list">
                      {featureList.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </div>
                  {extraLinks.length ? (
                    <div>
                      <p className="project-more-label">MORE PROJECT LINKS</p>
                      <div className="project-extra-links">
                        {extraLinks.map((link) => (
                          <a key={`${link.label}-${link.url || link.href}`} className="project-action" href={link.url || link.href} target="_blank" rel="noreferrer">
                            {link.label || link.name || "Open link"}<ArrowUpRight aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="project-book-visual">
            <div className="project-page-frame" aria-label={`${project.name} image ${activeImage + 1} of ${images.length || 1}`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className={`project-page-art ${currentImage ? "has-art" : "no-art"}`}
                  key={`${project.name}-${activeImage}`}
                  initial={reducedMotion ? false : { opacity: 0.7, rotateY: -8, scale: 0.985 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0.65, rotateY: 8, scale: 0.985 }}
                  transition={{ duration: reducedMotion ? 0.12 : 0.3, ease: "easeOut" }}
                >
                  {currentImage ? (
                    <img src={currentImage} alt={`${project.name} preview ${activeImage + 1}`} draggable={false} />
                  ) : (
                    <div className="project-art-placeholder" aria-hidden="true"><span>{project.name.slice(0, 1)}</span><small>PROJECT PREVIEW</small></div>
                  )}
                  <span className="project-image-count mono-label">{String(activeImage + 1).padStart(2, "0")} / {String(Math.max(images.length, 1)).padStart(2, "0")}</span>
                </motion.div>
              </AnimatePresence>
              {hasManyImages || projects.length > 1 ? (
                <>
                  <button
                    className="project-page-turn project-page-turn-previous"
                    type="button"
                    onClick={turnPrevious}
                    aria-label={hasManyImages ? "Previous image" : "Previous project"}
                    title={hasManyImages ? "Previous image" : "Previous project"}
                  >
                    <ArrowLeft aria-hidden="true" />
                  </button>
                  <button
                    className="project-page-turn project-page-turn-next"
                    type="button"
                    onClick={turnNext}
                    aria-label={hasManyImages ? "Next image" : "Next project"}
                    title={hasManyImages ? "Next image" : "Next project"}
                  >
                    <ArrowRight aria-hidden="true" />
                  </button>
                </>
              ) : null}
              {hasManyImages ? (
                <div className="project-image-controls" aria-label="Project images">
                  <button type="button" onClick={() => changeImage(-1)} aria-label="Previous project image"><ArrowLeft aria-hidden="true" /></button>
                  <span className="mono-label">IMAGE {activeImage + 1} OF {images.length}</span>
                  <button type="button" onClick={() => changeImage(1)} aria-label="Next project image"><ArrowRight aria-hidden="true" /></button>
                </div>
              ) : null}
            </div>
            <div className="project-book-footer mono-label">
              <span>{hasManyImages ? "SWIPE OR USE ARROWS FOR MORE IMAGES" : "PROJECT NOTES"}</span>
              <span>{String(activeProject + 1).padStart(2, "0")} — {String(projects.length).padStart(2, "0")}</span>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      <div className="project-book-controls">
        <p><span>{String(activeProject + 1).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")} PROJECTS</p>
        <div>
          <button type="button" onClick={() => changeProject(activeProject - 1, -1)} aria-label="Previous project"><ArrowLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => changeProject(activeProject + 1, 1)} aria-label="Next project"><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
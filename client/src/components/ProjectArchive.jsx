import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import DarkModeWire from "./DarkModeWire";

export default function ProjectArchive() {
  return (
    <main className="archive-page">
      <div className="archive-topbar content-width">
        <Link className="archive-back mono-label" to="/">
          <ArrowLeft aria-hidden="true" /> BACK TO SIGNAL
        </Link>
        <span className="mono-label archive-count">ARCHIVE / 07 ENTRIES</span>
        <DarkModeWire />
      </div>
      <header className="archive-heading content-width">
        <p className="mono-label">LEGACY SERVICES · COMPLETE PROJECT NOTES</p>
        <h1>Built, learned, repeated.</h1>
        <p>Earlier projects, descriptions, technologies, and repository links from the original portfolio.</p>
      </header>
      <ol className="archive-projects content-width">
        {portfolio.archiveProjects.map((project, index) => (
          <li className={`archive-project ${project.image ? "" : "without-image"}`} key={project.name}>
            <div className="archive-project-meta mono-label">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>ARCHIVED BUILD</span>
            </div>
            <div className="archive-project-copy">
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <ul className="archive-tags mono-label">
                {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <div className="archive-project-actions">
                {project.showLiveButton === false ? null : project.liveUrl?.trim() ? (
                  <a href={project.liveUrl.trim()} target="_blank" rel="noopener noreferrer" className="archive-repo archive-live-link mono-label">
                    OPEN LIVE SITE <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  <button type="button" disabled title="Add a liveUrl in portfolio.ts to enable this link" className="archive-repo archive-live-link archive-live-link-placeholder mono-label">
                    LIVE SITE <ArrowUpRight aria-hidden="true" />
                  </button>
                )}
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="archive-repo mono-label">
                    OPEN REPOSITORY <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
            {project.image ? (
              <figure className="archive-image-frame">
                <img src={project.image} alt={`${project.name} project artwork`} loading="lazy" />
                <figcaption className="mono-label">PROJECT IMAGE / {String(index + 1).padStart(2, "0")}</figcaption>
              </figure>
            ) : null}
          </li>
        ))}
      </ol>
      <footer className="archive-footer content-width mono-label">
        <span>END OF ARCHIVE</span>
        <Link to="/">RETURN TO HOME ↗</Link>
      </footer>
    </main>
  );
}

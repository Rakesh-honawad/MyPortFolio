import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import DarkModeWire from "./DarkModeWire";

function ProjectCard({ project, index, reducedMotion }) {
  return (
    <motion.article
      className={`work-card ${project.image ? "has-image" : "no-image"}`}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: reducedMotion ? 0 : (index % 2) * 0.08, ease: "easeOut" }}
    >
      <a className="work-card-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
        <div className="work-image-wrap">
          {project.image ? (
            <img className="work-image" src={project.image} alt={`${project.name} project preview`} loading="lazy" />
          ) : (
            <div className="work-image-fallback" aria-hidden="true">
              <span>{project.name.slice(0, 1)}</span>
              <small>PROJECT NOTES</small>
            </div>
          )}
          <span className="work-image-arrow" aria-hidden="true"><ArrowUpRight /></span>
        </div>
        <div className="work-copy">
          <div className="work-title-line">
            <h3>{project.name}</h3>
            <ArrowUpRight className="work-title-arrow" aria-hidden="true" />
          </div>
          <p>{project.description}</p>
          <ul className="work-tags" aria-label={`${project.name} technologies`}>
            {project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
      </a>
    </motion.article>
  );
}

export default function PortfolioHome() {
  const reducedMotion = useReducedMotion();
  const { profile } = portfolio;
  const projects = portfolio.archiveProjects;

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Rakesh Honawad, home">Rakesh <span>Honawad</span></a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" /></a>
        </nav>
        <DarkModeWire reducedMotion={reducedMotion} />
      </header>

      <main id="main-content">
        <section className="intro-section" id="home" aria-labelledby="intro-title">
          <motion.div
            className="intro-content page-width"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="intro-copy">
              <p className="eyebrow"><span className="eyebrow-mark" /> SOFTWARE DEVELOPER · BENGALURU, INDIA</p>
              <h1 id="intro-title">Building useful things,<br /><em>with care.</em></h1>
              <p className="intro-description">I&apos;m Rakesh, a software developer based in Bengaluru. I enjoy making things that solve real problems and feel good to use.</p>
              <div className="intro-actions">
                <a className="button-primary" href="#work">Explore my work <ArrowDown aria-hidden="true" /></a>
                <a className="button-secondary" href={profile.resume} target="_blank" rel="noreferrer">My résumé <FileText aria-hidden="true" /></a>
              </div>
              <p className="location-note"><MapPin aria-hidden="true" /> Based in Bengaluru · Open to opportunities</p>
            </div>
            <a className="intro-image-link" href="#work" aria-label="Scroll to selected projects">
              <div className="intro-image intro-image-large"><img src={projects[6].image} alt="A bookshelf from the Bookstore Management project" /></div>
              <div className="intro-image intro-image-small"><img src={projects[0].image} alt="Preview of the portfolio project" /></div>
              <span className="image-note">A FEW THINGS I&apos;VE MADE <ArrowDown aria-hidden="true" /></span>
            </a>
          </motion.div>
        </section>

        <section className="work-section page-width" id="work" aria-labelledby="work-title">
          <div className="section-intro-row">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2 id="work-title">A little of what I&apos;ve been building.</h2>
            </div>
            <p className="section-aside">Personal projects, experiments, and lessons along the way.</p>
          </div>
          <div className="work-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} reducedMotion={reducedMotion} />
            ))}
          </div>
          <div className="archive-cta">
            <span>Want to see more details?</span>
            <Link to="/project">Visit the project archive <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-inner page-width">
            <div className="about-heading">
              <p className="eyebrow">A BIT ABOUT ME</p>
              <h2 id="about-title">Curious by nature.<br /><em>Thoughtful by practice.</em></h2>
            </div>
            <div className="about-copy">
              <p>I like starting with the people behind a problem. From small tools that save time to larger systems that need to stay dependable, I aim to make software that feels clear, thoughtful, and genuinely useful. My background in Electronics &amp; Communication taught me to stay curious and look at how the whole thing fits together.</p>
              <dl className="about-facts">
                {profile.facts.map((fact) => (
                  <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                ))}
              </dl>
              <a className="text-link" href={profile.links.github} target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <footer className="site-footer page-width" id="contact">
          <div className="footer-message">
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
            <h2>Let&apos;s make something<br /><em>worth using.</em></h2>
          </div>
          <div className="footer-contact">
            <a className="footer-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight aria-hidden="true" /></a>
            <div className="footer-socials">
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
              <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>
              <a href={profile.links.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Rakesh Honawad</span><span><MapPin aria-hidden="true" /> Made in Bengaluru, India</span></div>
        </footer>
      </main>
    </div>
  );
}

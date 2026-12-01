import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

function StartupCard({ idea, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className={`startup-card ${isOpen ? "is-open" : ""}`}>
      <div className="startup-card-top">
        <span className="startup-number mono-label">BUILD / {String(index + 1).padStart(2, "0")}</span>
        <span className="startup-status">{idea.status || "IN PROGRESS"}</span>
      </div>
      <div className="startup-card-main">
        <h4>{idea.name}</h4>
        <p className="startup-idea-summary">{idea.summary}</p>
        <ul className="startup-tags" aria-label={`${idea.name} categories`}>
          {idea.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      {idea.details ? (
        <>
          <button
            className="startup-idea-toggle"
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "Hide notes" : "Read the note"}
            <ChevronDown aria-hidden="true" />
          </button>
          {isOpen ? <p className="startup-idea-details">{idea.details}</p> : null}
        </>
      ) : null}
    </article>
  );
}

export default function StartupShowcase({ ideas }) {
  return (
    <section className="startup-section" aria-labelledby="startup-title">
      <div className="showcase-heading startup-heading">
        <div>
          <p className="eyebrow">STARTUP · IN DEVELOPMENT</p>
          <h3 id="startup-title">Things we&apos;re building.</h3>
        </div>
        <p>MiniAI and MiniChat are works in progress, not live products yet. These demo notes are placeholders and will evolve as development continues.</p>
      </div>
      <div className="startup-grid">
        {ideas.map((idea, index) => <StartupCard key={idea.name} idea={idea} index={index} />)}
      </div>
      <p className="showcase-footnote"><span /> Early demos only · No live product links yet.</p>
    </section>
  );
}

import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";

export default function StageRail() {
  const [activeStage, setActiveStage] = useState("client");
  const currentStage = portfolio.stages.find((stage) => stage.id === activeStage) ?? portfolio.stages[0];

  useEffect(() => {
    const sections = portfolio.stages
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (visibleSection) setActiveStage(visibleSection.target.id);
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: [0, 0.12, 0.28, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="stage-rail" aria-label="Portfolio stages">
      <ol className="stage-rail-list">
        {portfolio.stages.map((stage) => (
          <li key={stage.id}>
            <a
              href={`#${stage.id}`}
              className={`stage-link ${activeStage === stage.id ? "is-active" : ""}`}
              aria-current={activeStage === stage.id ? "location" : undefined}
              onClick={() => setActiveStage(stage.id)}
            >
              <span className="stage-number">{stage.number}</span>
              <span className="stage-name">{stage.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="latency-readout" aria-live="polite">
        <span className="live-dot" />
        <span>LATENCY</span>
        <strong>{currentStage.latency}</strong>
      </div>
    </nav>
  );
}

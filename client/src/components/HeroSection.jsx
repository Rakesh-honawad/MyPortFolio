import { lazy, Suspense } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { portfolio } from "../data/portfolio";

const SignalWaveform = lazy(() => import("./SignalWaveform"));

export default function HeroSection() {
  const reducedMotion = useReducedMotion();
  const { profile } = portfolio;

  return (
    <motion.section
      id="client"
      className="hero-section stage-section"
      aria-labelledby="hero-title"
      initial={reducedMotion ? false : { clipPath: "inset(0 0 16% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <span id="hero" className="legacy-anchor" />
      <div className="hero-wave-wrap" aria-hidden="true">
        <Suspense
          fallback={(
            <span className="wave-fallback" aria-hidden="true">
              <svg viewBox="0 0 1200 300" preserveAspectRatio="none">
                <path d="M0 150 C35 150 35 102 75 102 S115 198 155 198 195 150 235 150 275 92 315 92 355 208 395 208 435 150 475 150 515 104 555 104 595 196 635 196 675 150 715 150 755 112 795 112 835 188 875 188 915 150 955 150 995 122 1035 122 1075 178 1115 178 1155 150 1200 150" />
              </svg>
            </span>
          )}
        >
          <SignalWaveform />
        </Suspense>
      </div>
      <div className="hero-layout content-width">
        <div className="hero-copy">
          <div className="mono-label hero-eyebrow">
            <span className="live-dot" />
            <span>CLIENT REQUEST · 2026</span>
          </div>
          <h1 id="hero-title">
            Rakesh
            <br />
            <span>Honawad</span>
          </h1>
          <p className="hero-statement">{profile.title}</p>
          <p className="hero-support">{profile.previousTagline}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#service">
              View work <ArrowDown aria-hidden="true" />
            </a>
            <a className="button-text" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="button-text" href={profile.resume} target="_blank" rel="noreferrer">
              Resume <FileText aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-instrument" aria-hidden="true">
          <div className="instrument-top mono-label">
            <span>OSC / 01</span>
            <span>CH1 · 5ms/div</span>
          </div>
          <div className="instrument-grid">
            <span className="instrument-crosshair">+</span>
            <span className="instrument-axis axis-x">t →</span>
            <span className="instrument-axis axis-y">V</span>
          </div>
          <div className="instrument-bottom mono-label">
            <span>RAW INPUT</span>
            <span>STABLE OUTPUT</span>
          </div>
        </div>
      </div>
      <div className="hero-footer content-width mono-label">
        <span>ECE → BACKEND / AI</span>
        <span>BUILT IN BENGALURU, IN</span>
      </div>
    </motion.section>
  );
}

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

function SectionCounter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reducedMotion = useReducedMotion();
  const rawValue = useMotionValue(0);
  const springValue = useSpring(rawValue, { stiffness: 170, damping: 25 });
  const displayValue = useTransform(springValue, (current) =>
    String(Math.min(Number(value), Math.max(0, Math.round(current)))).padStart(2, "0"),
  );

  useEffect(() => {
    if (inView) rawValue.set(Number(value));
  }, [inView, rawValue, value]);

  return reducedMotion ? (
    <span aria-label={`Section ${Number(value)}`}>{value}</span>
  ) : (
    <motion.span ref={ref} aria-label={`Section ${Number(value)}`}>
      {displayValue}
    </motion.span>
  );
}

export default function SectionHeading({ index, stage, title, description, id }) {
  return (
    <header className="section-heading">
      <div className="section-kicker mono-label">
        <SectionCounter value={index} />
        <span className="kicker-line" />
        <span>{stage}</span>
        <span className="section-caption">CH1 · 5ms/div</span>
      </div>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-intro">{description}</p> : null}
    </header>
  );
}

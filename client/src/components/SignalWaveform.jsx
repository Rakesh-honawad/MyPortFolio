import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const WIDTH = 1200;
const HEIGHT = 300;
const POINTS = 96;

function createWaveform(progress, phase, cursor) {
  const settling = Math.min(progress / 1800, 1);
  const scrollDamping = 1 - Math.min(progress / 10000, 0.5);
  const amplitude = 54 * scrollDamping;
  const noiseAmount = (1 - settling) * 16;
  const points = Array.from({ length: POINTS + 1 }, (_, index) => {
    const x = (index / POINTS) * WIDTH;
    const signal = Math.sin((index / POINTS) * Math.PI * 8 + phase + cursor * 1.4);
    const noise =
      Math.sin(index * 4.7 + phase * 1.6) * noiseAmount +
      Math.cos(index * 9.2 - phase) * noiseAmount * 0.38;
    const y = HEIGHT / 2 + signal * amplitude + noise;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return points.join(" ");
}

export default function SignalWaveform() {
  const pathRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;

    let frameId;
    let startTime = performance.now();
    let pointerOffset = 0;
    let scrollProgress = window.scrollY;
    const canTrackPointer = window.matchMedia("(min-width: 761px) and (pointer: fine)").matches;

    const handlePointerMove = (event) => {
      pointerOffset = (event.clientX / window.innerWidth - 0.5) * 1.5;
    };
    const handleScroll = () => {
      scrollProgress = window.scrollY;
    };

    const draw = (time) => {
      const elapsed = time - startTime;
      const motionTime = reducedMotion ? 0 : elapsed / 850;
      path.setAttribute("d", createWaveform(elapsed + scrollProgress, motionTime, pointerOffset));
      if (!reducedMotion) frameId = window.requestAnimationFrame(draw);
    };

    path.setAttribute("d", createWaveform(0, 0, 0));
    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(draw);
      if (canTrackPointer) window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [reducedMotion]);

  return (
    <svg
      className="signal-waveform"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className="wave-baseline" d={`M0 ${HEIGHT / 2} H${WIDTH}`} />
      <path ref={pathRef} className="wave-line" d={createWaveform(0, 0, 0)} />
    </svg>
  );
}

import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function DarkModeWire({ reducedMotion = false }) {
  const [isDarkMode, setIsDarkMode] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [pullDistance, setPullDistance] = useState(0);
  const startY = useRef(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode ? "dark" : "light";
  }, [isDarkMode]);

  const handlePointerDown = (event) => {
    startY.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (startY.current === null) return;
    setPullDistance(Math.max(0, Math.min(event.clientY - startY.current, 72)));
  };

  const handlePointerUp = () => {
    if (startY.current !== null && pullDistance > 14) {
      setIsDarkMode((current) => !current);
      suppressClick.current = true;
    }
    startY.current = null;
    setPullDistance(0);
  };

  const handleClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    setIsDarkMode((current) => !current);
  };

  const ThemeIcon = isDarkMode ? Sun : Moon;

  return (
    <div className={`lamp-control${reducedMotion ? " reduced-motion" : ""}`}>
      <span className="lamp-cord" style={{ height: `${98 + pullDistance}px` }} aria-hidden="true" />
      <button
        className="lamp-pull"
        type="button"
        style={{ transform: `translateY(${pullDistance}px)` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={handleClick}
        aria-label={`Pull the lamp to switch to ${isDarkMode ? "light" : "dark"} mode`}
        aria-pressed={isDarkMode}
        title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      >
        <ThemeIcon aria-hidden="true" />
      </button>
      <span className="lamp-hint" aria-hidden="true">pull for {isDarkMode ? "day" : "night"}</span>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";

/**
 * Animated count-up number that starts when scrolled into view.
 *
 * Pass `animate={false}` for values that must never show intermediate
 * states (e.g. the ordinal academic-year stat, which would otherwise
 * flash incorrect text like "2th yr."). The final value is also shown
 * immediately when the user prefers reduced motion.
 */
export default function Counter({ value, suffix = "", animate = true }) {
  const ref = useRef(null);
  const staticOnly =
    !animate ||
    (typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [display, setDisplay] = useState(staticOnly ? value : 0);

  useEffect(() => {
    // Initial state already holds the final value when `staticOnly`,
    // so there is nothing to animate or sync here.
    if (staticOnly) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1200;
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, staticOnly]);

  return (
    <span ref={ref} className="stat-num">
      {display}
      {suffix}
    </span>
  );
}

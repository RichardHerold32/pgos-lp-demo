"use client";

import { useEffect, useRef } from "react";

type CountUpProps = {
  value: number;
  /** Text shown before the number and not animated, e.g. "1:". */
  prefix?: string;
  /** Text shown after the number and not animated, e.g. "+" or "%". */
  suffix?: string;
  /** Milliseconds the count takes. */
  duration?: number;
};

/**
 * Counts from 0 to `value` the first time it scrolls into view.
 * The final value is what the server renders, so it is there without JavaScript and for screen readers;
 * the count writes to the DOM directly and is skipped when the visitor prefers reduced motion.
 */
export default function CountUp({ value, prefix = "", suffix = "", duration = 1600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    // Hold at 0 while the section is still below the screen, so the count starts from 0 when it appears.
    if (el.getBoundingClientRect().top > window.innerHeight) el.textContent = "0";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          // Ease out: fast at first, settling on the final number.
          el.textContent = String(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value, duration]);

  return (
    <>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        <span ref={ref}>{value}</span>
        {suffix}
      </span>
    </>
  );
}

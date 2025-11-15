"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props = {
  fullName: string;
  className?: string;
  expandDurationMs?: number;
};

export default function AnimatedName({
  fullName,
  className,
  expandDurationMs = 450,
}: Props) {
  const firstName = useMemo(() => (fullName || "").split(" ")[0] ?? "", [fullName]);
  const [active, setActive] = useState(false);
  const [maxWidth, setMaxWidth] = useState(0);
  const firstRef = useRef<HTMLSpanElement | null>(null);
  const fullRef = useRef<HTMLSpanElement | null>(null);
  const bufferPx = 12;

  const recalc = useCallback(() => {
    const firstW = firstRef.current?.offsetWidth ?? 0;
    const fullW = fullRef.current?.offsetWidth ?? 0;
    setMaxWidth((active ? fullW : firstW) + bufferPx);
  }, [active, fullName]);

  useEffect(() => {
    const r = requestAnimationFrame(recalc);
    return () => cancelAnimationFrame(r);
  }, [recalc]);

  return (
    <span
      tabIndex={0}
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onBlur={() => setActive(false)}
      aria-label={fullName}
      className={`${className ?? ""} inline-flex items-baseline cursor-text`}
    >
      <span
        className="inline-block overflow-hidden whitespace-nowrap pr-1"
        style={{ maxWidth, transition: `max-width ${expandDurationMs}ms ease` }}
      >
        {fullName}
      </span>
      {/* hidden measurers */}
      <span ref={firstRef} className="absolute -z-10 opacity-0 whitespace-nowrap" aria-hidden>
        {firstName}
      </span>
      <span ref={fullRef} className="absolute -z-10 opacity-0 whitespace-nowrap" aria-hidden>
        {fullName}
      </span>
    </span>
  );
}

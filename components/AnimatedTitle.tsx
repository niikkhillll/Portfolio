"use client";

import { useEffect, useState } from "react";

type Props = {
  items: string[];
  intervalMs?: number;
  className?: string;
};

export default function AnimatedTitle({
  items,
  intervalMs = 2500,
  className,
}: Props) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!items || items.length === 0) return;
    const cycle = setInterval(() => {
      setVisible(false);
      const t = setTimeout(() => {
        setIndex((i) => (i + 1) % items.length);
        setVisible(true);
      }, 250);
      return () => clearTimeout(t);
    }, intervalMs);
    return () => clearInterval(cycle);
  }, [items, intervalMs]);

  return (
    <span
      aria-live="polite"
      className={`${className ?? ""} inline-block transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {items && items.length ? items[index] : ""}
    </span>
  );
}

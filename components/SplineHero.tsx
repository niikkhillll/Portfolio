"use client";

import Image from "next/image";
import { useState } from "react";

export default function SplineHero() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="relative mx-auto flex h-[390px] w-[390px] items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_0%,rgba(251,191,36,0.35),transparent_55%),radial-gradient(circle_at_90%_100%,rgba(59,130,246,0.35),transparent_55%)]" />

      <div className="flex h-full w-full items-center justify-center">
        <div
          className="relative h-72 w-72 origin-center transform-gpu rounded-2xl bg-slate-900/40 p-[3px] shadow-[0_24px_80px_rgba(15,23,42,0.9)] transition-transform duration-500 ease-out"
          onMouseEnter={() => setZoomed(true)}
          onClick={() => setZoomed(false)}
        >
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-t from-slate-900/90 via-slate-900/60 to-transparent">
            <Image
              src="/profile.png"
              alt="Profile photo"
              fill
              priority
              sizes="288px"
              className={`object-cover object-center transition-transform duration-700 ease-out ${
                zoomed ? "scale-100 translate-y-0" : "scale-110 translate-y-2"
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

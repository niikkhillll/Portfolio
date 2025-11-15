"use client";

import React from "react";
import Image from "next/image";

type Props = {
  base: string; // e.g., "coding" or "travel"
  alt: string;
  className?: string;
  height?: number;
};

export default function HobbyMedia({ base, alt, className, height = 160 }: Props) {
  const isTravel = base === "travel";

  return (
    <div className={className}>
      <div
        className={`relative h-40 w-full overflow-hidden rounded-md ${
          "bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-700"
        }`}
      >
        {/* Shared animated glow background */}
        <div
          className="pointer-events-none absolute -inset-16 animate-[spin_18s_linear_infinite] rounded-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.26),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.16),transparent_55%)] opacity-70"
        />

        {/* Foreground media */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isTravel ? (
            <>
              <Image
                src="/hobbies/travel.png"
                alt={alt}
                width={960}
                height={540}
                className="h-52 max-w-[380px] w-auto object-contain drop-shadow-lg translate-y-2"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
            </>
          ) : (
            <Image
              src="/hobbies/coding.svg"
              alt={alt}
              width={960}
              height={height * 3.5}
              className="h-28 w-auto opacity-85 drop-shadow-md"
            />
          )}
        </div>
      </div>
    </div>
  );
}

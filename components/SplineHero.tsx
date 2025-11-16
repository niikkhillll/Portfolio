"use client";

import Image from "next/image";

export default function SplineHero() {
  return (
    <div className="relative mx-auto flex items-center justify-center">
      <div className="relative h-[320px] w-[260px] sm:h-[360px] sm:w-[290px]">
        <div className="relative h-full w-full origin-center transform-gpu rounded-[2rem] border border-black/5 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.12)] transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02]">
          <div className="relative flex h-full w-full overflow-hidden rounded-[1.9rem] bg-white">
            <Image
              src="/profile.png"
              alt="Profile photo"
              fill
              priority
              sizes="320px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

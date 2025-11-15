"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

// Avoid SSR/WebGL issues and only load on client
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm opacity-70">
      Loading 3D scene...
    </div>
  ),
});

export default function SplineHero() {
  // Provide your scene URL via env for safety: NEXT_PUBLIC_SPLINE_SCENE_URL
  const envUrl = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL;

  const sceneUrl = useMemo(() => {
    const url = (envUrl || "").trim();
    const looksValid = url.startsWith("http") && url.endsWith(".splinecode");
    return looksValid ? url : null;
  }, [envUrl]);

  return (
    <div className="relative h-[60vh] w-full overflow-hidden rounded-2xl border border-black/10 transition-transform transition-shadow duration-200 hover:shadow-lg motion-safe:hover:-translate-y-0.5">
      {sceneUrl ? (
        <Spline scene={sceneUrl} />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center text-sm text-[var(--secondary)]">
          <p>Set NEXT_PUBLIC_SPLINE_SCENE_URL to your exported Spline .splinecode URL.</p>
          <p className="opacity-80">Example: https://prod.spline.design/your-id/scene.splinecode</p>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-transparent" />
    </div>
  );
}

"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assets";
import { TileScrollRig } from "@/three/TileScrollRig";

export function TileScrollShowcase({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [hoveredFinish, setHoveredFinish] = useState<string | null>(null);
  const heroVideoSrc =
    process.env.NEXT_PUBLIC_HERO_VIDEO_URL ||
    "https://media-ramahlo.njmtech.co.za/hero/hero-background.mp4";

  useEffect(() => {
    if (!sectionRef.current || !canvasHostRef.current) return;
    const rig = new TileScrollRig({ onHover: setHoveredFinish });
    rig.mount(canvasHostRef.current, sectionRef.current);
    return () => rig.destroy();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[300vh] bg-[#111] text-white">
      <div className="sticky top-[var(--header-h)] h-[calc(100dvh-var(--header-h))] overflow-hidden">
        <video
          className="absolute inset-0 z-0 size-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={assetPath("/hero-portrait.png")}
          aria-hidden="true"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-0 bg-black/40" aria-hidden="true" />
        <div ref={canvasHostRef} className="absolute inset-0 z-10" />
        <div className="relative z-20 h-full">{children}</div>
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-start justify-between gap-6 text-xs uppercase tracking-[0.18em] text-white/70">
            <p>Material / Process</p>
            <p>Scroll to explore</p>
          </div>
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-xs">
              <p className="text-xs uppercase tracking-[0.18em] text-[#bdf059]">01 — 03</p>
              <h2 className="mt-2 text-3xl font-bold uppercase sm:text-5xl">From tile to waterjet</h2>
            </div>
            <p className="max-w-48 text-right text-xs uppercase tracking-[0.12em] text-white/60">
              {hoveredFinish ?? "Hover a piece to inspect its finish"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

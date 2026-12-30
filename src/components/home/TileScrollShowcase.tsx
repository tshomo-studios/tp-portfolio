"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { assetPath } from "@/lib/assets";
import { TileScrollRig } from "@/three/TileScrollRig";

export function TileScrollShowcase({ children, after }: { children: ReactNode; after: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const heroVideoSrc =
    process.env.NEXT_PUBLIC_HERO_VIDEO_URL ||
    "https://media-ramahlo.njmtech.co.za/hero/hero-background.mp4";

  useEffect(() => {
    if (!sectionRef.current || !canvasHostRef.current || !sequenceRef.current) return;
    const rig = new TileScrollRig({
      onProgress: (progress) => {
        const settle = Math.min(1, Math.max(0, (progress - 0.72) / 0.28));
        const width = 100 - settle * 66;
        const height = 100 - settle * 63;
        canvasHostRef.current?.style.setProperty("width", `${width}%`);
        canvasHostRef.current?.style.setProperty("height", `${height}%`);
        canvasHostRef.current?.style.setProperty("left", `${100 - width}%`);
        canvasHostRef.current?.style.setProperty("top", `${settle * 4}%`);
        canvasHostRef.current?.style.setProperty("right", "auto");
        canvasHostRef.current?.style.setProperty("bottom", "auto");
        canvasHostRef.current?.style.setProperty("border-radius", `${settle * 1.5}rem`);
        canvasHostRef.current?.style.setProperty("overflow", "hidden");
      },
    });
    rig.mount(canvasHostRef.current, sequenceRef.current);
    return () => rig.destroy();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#111] text-white">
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
        <div ref={canvasHostRef} className="absolute inset-0 z-30" />
      </div>
      <div ref={sequenceRef} className="relative z-10 -mt-[calc(100dvh-var(--header-h))] h-[300vh]">
        <div className="h-[calc(100dvh-var(--header-h))]">{children}</div>
      </div>
      <div className="relative z-20 bg-background text-foreground">{after}</div>
    </section>
  );
}

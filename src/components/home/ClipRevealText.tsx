"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Text-reveal from Animmaster/Scroll-Animation-WonJyou: a dim copy of the text
 * with a bright copy on top, unmasked from top to bottom as the block passes
 * the middle of the screen. Fully bright without JS or with reduced motion.
 */
export function ClipRevealText({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          root.current,
          { "--clip": "100%" },
          {
            "--clip": "0%",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 50%", end: "bottom 50%", scrub: 1 },
          },
        );
      });
    },
    { scope: root },
  );

  const copy = paragraphs.map((text) => <p key={text}>{text}</p>);

  return (
    <div ref={root} className="relative" style={{ "--clip": "0%" } as React.CSSProperties}>
      <div className={`${className ?? ""} text-foreground/30`}>{copy}</div>
      <div
        aria-hidden="true"
        className={`${className ?? ""} absolute inset-0 text-foreground [clip-path:inset(0_0_var(--clip)_0)]`}
      >
        {copy}
      </div>
    </div>
  );
}

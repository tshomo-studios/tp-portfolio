"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TITLE = "About me";

/**
 * Port of the "WHAT I DO" sequence from Animmaster/Scroll-Animation-WonJyou:
 * three full-width copies of the title slide in from alternating sides, the
 * section pins, the outer copies close onto the middle one, then the title
 * shrinks to a small label that scrolls away above the About section.
 */
export function AboutHeadline() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current!;
      const headers = gsap.utils.toArray<HTMLElement>("[data-headline]", el);

      // Size the title so one line spans the section's full inner width.
      const fit = () => {
        const sample = headers[1].firstElementChild as HTMLElement;
        const available = headers[1].clientWidth - parseFloat(getComputedStyle(headers[1]).paddingLeft) * 2;
        const current = parseFloat(getComputedStyle(sample).fontSize);
        el.style.setProperty("--title-size", `${(current * available) / sample.scrollWidth}px`);
      };
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(headers[0], { x: "100%" });
        gsap.set(headers[1], { x: "-100%" });
        gsap.set(headers[2], { x: "100%" });

        // Slide in while the section scrolls into view.
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(headers[0], { x: `${100 - self.progress * 100}%` });
            gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` });
            gsap.set(headers[2], { x: `${100 - self.progress * 100}%` });
          },
        });

        // Pin for two screens: close the copies together, then shrink.
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: () => `+=${window.innerHeight * 2}`,
          pin: true,
          pinSpacing: false,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress <= 0.5) {
              const yProgress = self.progress / 0.5;
              gsap.set(headers[0], { y: `${yProgress * 100}%` });
              gsap.set(headers[2], { y: `${yProgress * -100}%` });
              gsap.set(headers, { scale: 1 });
            } else {
              gsap.set(headers[0], { y: "100%" });
              gsap.set(headers[2], { y: "-100%" });
              const scaleProgress = (self.progress - 0.5) / 0.5;
              const minScale = window.innerWidth <= 1000 ? 0.3 : 0.1;
              gsap.set(headers, { scale: 1 - scaleProgress * (1 - minScale) });
            }
          },
        });
      });

      return () => ScrollTrigger.removeEventListener("refreshInit", fit);
    },
    { scope: section },
  );

  return (
    <>
      <section
        ref={section}
        aria-hidden="true"
        className="relative flex h-svh w-full flex-col items-center justify-center overflow-hidden motion-reduce:h-auto motion-reduce:pt-24"
        style={{ "--title-size": "17vw" } as React.CSSProperties}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            data-headline
            // The background lets the middle copy hide the others as they overlap.
            className={`relative w-full bg-background px-8 text-center will-change-transform ${
              i === 1 ? "z-2" : "motion-reduce:hidden"
            }`}
          >
            <span className="inline-block font-sans text-[length:var(--title-size)] leading-[0.82] font-black tracking-tighter whitespace-nowrap uppercase">
              {TITLE}
            </span>
          </div>
        ))}
      </section>
      {/* Matches the reference's 155svh margin: with pinSpacing off, this keeps
          the About content arriving just below the shrunken title. */}
      <div aria-hidden="true" className="h-[150svh] motion-reduce:hidden" />
    </>
  );
}

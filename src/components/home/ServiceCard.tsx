"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Service } from "@/types";

gsap.registerPlugin(useGSAP);

const PARALLAX_STRENGTH = 40;

// Card size, as in the reference (Animmaster/3D-CARDS).
const W = 300;
const H = 400;
const D = 340;

// Opaque blends of the theme colours for the cube's sides.
const side = "bg-[color-mix(in_srgb,var(--foreground)_70%,var(--background))]";
const topBottom = "bg-[color-mix(in_srgb,var(--foreground)_55%,var(--background))]";

function FaceContent({ service }: { service: Service }) {
  return (
    <>
      <div className="mb-auto flex h-[155px] w-[125px] items-center justify-center self-end bg-background/10 text-6xl">
        {service.icon}
      </div>
      <h3 className="mb-2 text-[2rem] leading-tight font-medium tracking-[-0.02em]">{service.name}</h3>
      <div className="flex items-end justify-between gap-1">
        <p className="text-[0.9rem] leading-snug">{service.blurb}</p>
        <svg className="size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="4" y1="12" x2="20" y2="12" />
          <polyline points="14 6 20 12 14 18" />
        </svg>
      </div>
    </>
  );
}

/**
 * Port of the 3D card from Animmaster/3D-CARDS: a box-shaped card that flips
 * on hover to its back face, then tilts to follow the cursor. Only runs for
 * mouse-style pointers without reduced motion; otherwise it's a flat card.
 */
export function ServiceCard({ service }: { service: Service }) {
  const cube = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const el = cube.current!;
    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const rotation = { flip: 0, tiltX: 0, tiltY: 0 };
      let isFlipped = false;

      const render = () =>
        gsap.set(el, { rotationX: rotation.flip + rotation.tiltX, rotationY: rotation.tiltY, z: -D / 2 });
      render();

      const onEnter = () => {
        isFlipped = false;
        gsap.to(rotation, {
          flip: 180,
          duration: 0.5,
          ease: "power2.inOut",
          overwrite: "auto",
          onUpdate: render,
          onComplete: () => {
            isFlipped = true;
          },
        });
      };

      const onLeave = () => {
        isFlipped = false;
        gsap.to(rotation, { flip: 0, tiltX: 0, tiltY: 0, duration: 0.6, ease: "power3.out", overwrite: true, onUpdate: render });
      };

      const onMove = (event: MouseEvent) => {
        if (!isFlipped) return;
        const bounds = el.getBoundingClientRect();
        const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
        const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
        gsap.to(rotation, {
          tiltY: offsetX * PARALLAX_STRENGTH,
          tiltX: -offsetY * PARALLAX_STRENGTH,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
          onUpdate: render,
        });
      };

      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
      el.addEventListener("mousemove", onMove);
      return () => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        el.removeEventListener("mousemove", onMove);
        gsap.set(el, { rotationX: 0, rotationY: 0, z: -D / 2 });
      };
    });
  });

  const face = "absolute [backface-visibility:hidden]";
  const cardFace = `${face} flex flex-col bg-foreground p-6 text-background`;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="shrink-0 [perspective:2000px]" style={{ width: W, height: H }}>
        <Link
          ref={cube}
          href={`/projects?tab=${service.id}`}
          aria-label={`${service.name}: ${service.blurb} See work`}
          className="relative block size-full [transform-style:preserve-3d]"
          // Pushed back by half its depth so the front face sits at the card's real size.
          style={{ transform: `translateZ(${-D / 2}px)` }}
        >
          <div className={cardFace} style={{ width: W, height: H, transform: `translateZ(${D / 2}px)` }}>
            <FaceContent service={service} />
          </div>
          <div aria-hidden="true" className={cardFace} style={{ width: W, height: H, transform: `rotateX(180deg) translateZ(${D / 2}px)` }}>
            <FaceContent service={service} />
          </div>
          <div className={`${face} ${side}`} style={{ width: D, height: H, left: (W - D) / 2, transform: `rotateY(90deg) translateZ(${W / 2}px)` }} />
          <div className={`${face} ${side}`} style={{ width: D, height: H, left: (W - D) / 2, transform: `rotateY(-90deg) translateZ(${W / 2}px)` }} />
          <div className={`${face} ${topBottom}`} style={{ width: W, height: D, top: (H - D) / 2, transform: `rotateX(90deg) translateZ(${H / 2}px)` }} />
          <div className={`${face} ${topBottom}`} style={{ width: W, height: D, top: (H - D) / 2, transform: `rotateX(-90deg) translateZ(${H / 2}px)` }} />
        </Link>
      </div>
      <Link href={`/quote?service=${service.id}`} className="text-sm font-medium underline-offset-4 hover:underline">
        Get a quote →
      </Link>
    </div>
  );
}

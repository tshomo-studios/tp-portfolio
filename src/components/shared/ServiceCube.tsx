"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { CardColors, Service } from "@/types";

gsap.registerPlugin(useGSAP);

const TILT_X_STRENGTH = 12;
const TILT_Y_STRENGTH = 24;

// Card size, as in the reference (Animmaster/3D-CARDS).
const W = 300;
const H = 400;
const D = 340;

// The cube's sides are darker shades of the card colour.
const side = "bg-[color-mix(in_srgb,var(--card-bg)_75%,black)]";
const topBottom = "bg-[color-mix(in_srgb,var(--card-bg)_60%,black)]";

// Spans only, so the faces are valid inside a <button> as well as a link.
function FaceContent({ service }: { service: Service }) {
  return (
    <>
      <span className="mb-auto flex h-[155px] w-[125px] items-center justify-center self-end bg-current/10 text-6xl">
        {service.icon}
      </span>
      <span className="mb-2 block text-[2rem] leading-tight font-medium tracking-[-0.02em]">{service.name}</span>
      <span className="flex items-end justify-between gap-1 text-left">
        <span className="text-[0.9rem] leading-snug">{service.blurb}</span>
        <svg className="size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="4" y1="12" x2="20" y2="12" />
          <polyline points="14 6 20 12 14 18" />
        </svg>
      </span>
    </>
  );
}

type Props = {
  service: Service;
  colors: CardColors;
  /** Accessible name for the card. */
  label: string;
} & (
  | { href: string; onSelect?: never }
  /** Receives the card's 300×400 box, e.g. to animate from it. */
  | { onSelect: (card: HTMLElement) => void; href?: never }
);

/**
 * Port of the 3D card from Animmaster/3D-CARDS: a box-shaped card that flips
 * on hover to its back face, then tilts to follow the cursor. Only animates
 * for mouse-style pointers without reduced motion; otherwise it's a flat card.
 * Renders as a link with `href`, or a button with `onSelect`.
 */
export function ServiceCube({ service, colors, label, href, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const cube = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = cube.current!;
    const hitArea = box.current!;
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
        const bounds = hitArea.getBoundingClientRect();
        const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
        const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
        gsap.to(rotation, {
          tiltY: offsetX * TILT_Y_STRENGTH,
          tiltX: -offsetY * TILT_X_STRENGTH,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
          onUpdate: render,
        });
      };

      hitArea.addEventListener("mouseenter", onEnter);
      hitArea.addEventListener("mouseleave", onLeave);
      hitArea.addEventListener("mousemove", onMove);
      return () => {
        hitArea.removeEventListener("mouseenter", onEnter);
        hitArea.removeEventListener("mouseleave", onLeave);
        hitArea.removeEventListener("mousemove", onMove);
        gsap.set(el, { rotationX: 0, rotationY: 0, z: -D / 2 });
      };
    });
  });

  const face = "absolute [backface-visibility:hidden]";
  const cardFace = `${face} flex flex-col bg-(--card-bg) p-6 text-left text-(--card-fg)`;

  const faces = (
    <>
      <span className={cardFace} style={{ width: W, height: H, transform: `translateZ(${D / 2}px)` }}>
        <FaceContent service={service} />
      </span>
      <span aria-hidden="true" className={cardFace} style={{ width: W, height: H, transform: `rotateX(180deg) translateZ(${D / 2}px)` }}>
        <FaceContent service={service} />
      </span>
      <span className={`${face} ${side}`} style={{ width: D, height: H, left: (W - D) / 2, transform: `rotateY(90deg) translateZ(${W / 2}px)` }} />
      <span className={`${face} ${side}`} style={{ width: D, height: H, left: (W - D) / 2, transform: `rotateY(-90deg) translateZ(${W / 2}px)` }} />
      <span className={`${face} ${topBottom}`} style={{ width: W, height: D, top: (H - D) / 2, transform: `rotateX(90deg) translateZ(${H / 2}px)` }} />
      <span className={`${face} ${topBottom}`} style={{ width: W, height: D, top: (H - D) / 2, transform: `rotateX(-90deg) translateZ(${H / 2}px)` }} />
    </>
  );

  // Keep the 3D box as a plain div inside the interactive wrapper so the
  // wrapper never becomes part of the preserve-3d transform context.
  const card = (
    <div
      ref={box}
      className="[perspective:2000px]"
      style={{ width: W, height: H, "--card-bg": colors.bg, "--card-fg": colors.fg } as React.CSSProperties}
    >
      {/* Pushed back by half its depth so the front face sits at the card's real size. */}
      <div ref={cube} className="relative size-full [transform-style:preserve-3d]" style={{ transform: `translateZ(${-D / 2}px)` }}>
        {faces}
      </div>
    </div>
  );

  const wrapper = "block shrink-0 cursor-pointer";

  return href ? (
    <Link href={href} aria-label={label} className={wrapper}>
      {card}
    </Link>
  ) : (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => onSelect?.(box.current!)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect?.(box.current!);
        }
      }}
      className={wrapper}
    >
      {card}
    </div>
  );
}

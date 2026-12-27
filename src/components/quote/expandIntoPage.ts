import gsap from "gsap";
import type { CardColors } from "@/types";

const THEME_VARS = ["--background", "--foreground", "--logo-invert"] as const;

/** Rough perceived brightness of a #rrggbb colour, 0 (black) to 1 (white). */
function brightness(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

/** Recolours the whole page (navbar included) by overriding the theme variables. */
export function applyPageColors(colors: CardColors | null) {
  const root = document.documentElement.style;
  if (!colors) {
    THEME_VARS.forEach((v) => root.removeProperty(v));
    return;
  }
  root.setProperty("--background", colors.bg);
  root.setProperty("--foreground", colors.fg);
  root.setProperty("--logo-invert", brightness(colors.bg) < 0.5 ? "1" : "0");
}

/**
 * Grows a panel in the card's colour from the card's box to cover the screen,
 * recolours the page underneath, calls `onCovered`, then fades the panel out.
 * With reduced motion it recolours and continues straight away.
 */
export function expandIntoPage(card: HTMLElement, colors: CardColors, onCovered: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyPageColors(colors);
    onCovered();
    return;
  }

  const r = card.getBoundingClientRect();
  const panel = document.createElement("div");
  panel.setAttribute("aria-hidden", "true");
  Object.assign(panel.style, { position: "fixed", zIndex: "60", background: colors.bg, pointerEvents: "none" });
  document.body.appendChild(panel);

  gsap
    .timeline({ onComplete: () => panel.remove() })
    .fromTo(
      panel,
      { top: r.top, left: r.left, width: r.width, height: r.height },
      { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, duration: 0.8, ease: "power3.inOut" },
    )
    .add(() => {
      applyPageColors(colors);
      window.scrollTo(0, 0);
      onCovered();
    })
    .to(panel, { opacity: 0, duration: 0.35, ease: "power1.out" }, "+=0.05");
}

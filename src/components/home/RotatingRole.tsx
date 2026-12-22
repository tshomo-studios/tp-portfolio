"use client";

import { useEffect, useState } from "react";

const roles = ["Interior", "Product", "Graphic"];

export function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    // key remounts the span so the fade-in replays on every change.
    <span key={index} aria-live="polite" className="inline-block animate-role-in motion-reduce:animate-none">
      {roles[index]}
    </span>
  );
}

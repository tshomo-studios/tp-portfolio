"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { assetPath } from "@/lib/assets";
import { Marquee } from "./Marquee";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/quote", label: "Quote" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Home" className="flex items-center">
          {/* Logo artwork is black-on-transparent: inverted on dark backgrounds (see --logo-invert). */}
          <Image src={assetPath("/logo.png")} alt="Logo" width={36} height={36} priority className="invert-(--logo-invert)" />
        </Link>
        <ul className="flex gap-8 text-base font-bold tracking-tight uppercase">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={active ? "underline underline-offset-4" : "hover:opacity-70"}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Marquee />
    </header>
  );
}

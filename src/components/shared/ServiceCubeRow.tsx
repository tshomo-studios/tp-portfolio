"use client";

import Link from "next/link";
import { serviceColors, services } from "@/data/services";
import type { Discipline } from "@/types";
import { ServiceCube } from "./ServiceCube";

/**
 * The row of 3D service cards, shared by the home Services section and the
 * Quote page so both always look the same.
 *
 * - Without `onSelect`: each card links to its projects, with a quote link below.
 * - With `onSelect`: each card is a button that reports the chosen service and
 *   the card's box (used by the quote page's expand animation).
 */
export function ServiceCubeRow({ onSelect }: { onSelect?: (id: Discipline, card: HTMLElement) => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-16 lg:flex-row lg:gap-20">
      {services.map((service) => (
        <div key={service.id} className="flex flex-col items-center gap-4">
          {onSelect ? (
            <ServiceCube
              service={service}
              colors={serviceColors[service.id]}
              label={`Get a ${service.name.toLowerCase()} quote: ${service.blurb}`}
              onSelect={(card) => onSelect(service.id, card)}
            />
          ) : (
            <>
              <ServiceCube
                service={service}
                colors={serviceColors[service.id]}
                href={`/projects?tab=${service.id}`}
                label={`${service.name}: ${service.blurb} See work`}
              />
              <Link href={`/quote?service=${service.id}`} className="text-sm font-medium underline-offset-4 hover:underline">
                Get a quote →
              </Link>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

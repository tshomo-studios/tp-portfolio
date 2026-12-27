"use client";

import { ServiceCubeRow } from "@/components/shared/ServiceCubeRow";
import type { Discipline } from "@/types";

export function QuoteSelector({ onSelect }: { onSelect: (id: Discipline, card: HTMLElement) => void }) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <h1 className="text-4xl font-semibold tracking-tight">Get a quote</h1>
      <p className="mt-3 opacity-70">Which service are you interested in?</p>
      <div className="mt-12">
        <ServiceCubeRow onSelect={onSelect} />
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import type { Discipline } from "@/types";
import { ProjectGrid } from "./ProjectGrid";

export function ProjectTabs({ initialTab }: { initialTab: Discipline }) {
  const [active, setActive] = useState<Discipline>(initialTab);

  function select(id: Discipline) {
    setActive(id);
    // Keep the tab in the URL (shareable, back-button friendly) without a server round trip.
    window.history.replaceState(null, "", `?tab=${id}`);
  }

  return (
    <div className="mt-8 flex flex-1 flex-col">
      <div role="tablist" aria-label="Project disciplines" className="flex gap-2 border-b border-foreground/10">
        {services.map((service) => {
          const selected = service.id === active;
          return (
            <button
              key={service.id}
              role="tab"
              id={`tab-${service.id}`}
              aria-selected={selected}
              aria-controls={`panel-${service.id}`}
              onClick={() => select(service.id)}
              className={`-mb-px border-b-2 px-4 py-3 text-sm transition ${
                selected ? "border-foreground font-medium" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {service.name}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="flex-1 py-8">
        <ProjectGrid projects={projects.filter((p) => p.discipline === active)} />
      </div>
    </div>
  );
}

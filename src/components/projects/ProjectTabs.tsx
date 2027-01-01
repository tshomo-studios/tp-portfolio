"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { getService, isDiscipline } from "@/data/services";
import { projectCategories, projectTabOrder, projects } from "@/data/projects";
import type { Discipline } from "@/types";
import { ProjectInterior } from "./ProjectInterior";
import { ProjectProduct } from "./ProjectProduct";
import { ProjectGraphics } from "./ProjectGraphics";

type PanelTheme = { bg: string; fg: string; accent: string };

const themes: Record<Discipline, PanelTheme> = {
  interior: { bg: "#ebebea", fg: "#131314", accent: "#024bb9" },
  product: { bg: "#024bb9", fg: "#ffffff", accent: "#bdf059" },
  graphic: { bg: "#131314", fg: "#ffffff", accent: "#bdf059" },
};

export function ProjectTabs({ initialTab }: { initialTab: Discipline }) {
  const searchParams = useSearchParams();
  const queryTab = searchParams.get("tab");
  const [active, setActive] = useState<Discipline>(isDiscipline(queryTab) ? queryTab : initialTab);

  function select(id: Discipline) {
    setActive(id);
    // Keep the tab in the URL (shareable, back-button friendly) without a server round trip.
    window.history.replaceState(null, "", `?tab=${id}`);
  }

  const theme = themes[active];
  const category = projectCategories[active];
  const list = projects.filter((p) => p.discipline === active);

  return (
    <div
      className="flex min-h-[calc(100dvh-var(--header-h))] flex-col bg-(--panel-bg) px-6 pt-6 pb-10 text-(--panel-fg) transition-colors duration-500 motion-reduce:transition-none sm:px-10"
      style={{ "--panel-bg": theme.bg, "--panel-fg": theme.fg, "--panel-accent": theme.accent } as React.CSSProperties}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm text-xs leading-snug">
          <h1 className="font-display text-3xl leading-none font-bold uppercase sm:text-4xl">Projects</h1>
          <p className="mt-1 opacity-75">{category.intro}</p>
        </div>

        <div role="tablist" aria-label="Project disciplines" className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-semibold uppercase">
          {projectTabOrder.map((id) => {
            const selected = id === active;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                onClick={() => select(id)}
                className={`cursor-pointer border-b-2 pb-1 uppercase transition ${
                  selected
                    ? "border-(--panel-accent) text-(--panel-accent)"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                {getService(id).name}
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="flex flex-1 flex-col">
        {active === "interior" && <ProjectInterior projects={list} category={category} />}
        {active === "product" && <ProjectProduct projects={list} category={category} />}
        {active === "graphic" && <ProjectGraphics projects={list} />}
      </div>
    </div>
  );
}

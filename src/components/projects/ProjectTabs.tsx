"use client";

import Image from "next/image";
import { useState } from "react";
import { getService, isDiscipline } from "@/data/services";
import { useSearchParams } from "next/navigation";
import { assetPath } from "@/lib/assets";
import { projectCategories, projectTabOrder, projects } from "@/data/projects";
import type { Discipline } from "@/types";

type PanelTheme = { bg: string; fg: string; accent: string };

// Panel colours per category. Graphic uses the lime/black set from the Services cards.
const themes: Record<Discipline, PanelTheme> = {
  interior: { bg: "#ebebea", fg: "#131314", accent: "#024bb9" },
  product: { bg: "#024bb9", fg: "#ffffff", accent: "#bdf059" },
  graphic: { bg: "#bdf059", fg: "#131314", accent: "#131314" },
};

export function ProjectTabs({ initialTab }: { initialTab: Discipline }) {
  const searchParams = useSearchParams();
  const queryTab = searchParams.get("tab");
  const [active, setActive] = useState<Discipline>(isDiscipline(queryTab) ? queryTab : initialTab);
  const [openId, setOpenId] = useState<string | null>(null);

  function select(id: Discipline) {
    setActive(id);
    setOpenId(null);
    // Keep the tab in the URL (shareable, back-button friendly) without a server round trip.
    window.history.replaceState(null, "", `?tab=${id}`);
  }

  const theme = themes[active];
  const category = projectCategories[active];
  const list = projects.filter((p) => p.discipline === active);

  return (
    <div
      className="flex min-h-[calc(100dvh-var(--header-h))] flex-col bg-(--panel-bg) px-6 pt-6 pb-10 text-(--panel-fg) transition-colors duration-500 sm:px-10"
      style={{ "--panel-bg": theme.bg, "--panel-fg": theme.fg, "--panel-accent": theme.accent } as React.CSSProperties}
    >
      <div role="tablist" aria-label="Project disciplines" className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-medium uppercase">
        {projectTabOrder.map((id) => {
          const selected = id === active;
          return (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={selected}
              aria-controls={`panel-${id}`}
              onClick={() => select(id)}
              className={`border-b-2 pb-1 uppercase transition ${
                selected ? "border-(--panel-accent)" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {getService(id).name}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="flex flex-1 flex-col">
        <div className="mt-10 max-w-sm text-xs leading-snug">
          <p className="font-semibold uppercase">Projects:</p>
          <p className="opacity-80">{category.intro}</p>
        </div>

        <div className="mt-6 flex-1">
          <ul className="w-full">
            {list.map((project) => {
              const isOpen = project.id === openId;
              return (
                <li key={project.id}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`accordion-${project.id}`}
                    onClick={() => setOpenId(isOpen ? null : project.id)}
                    className={`group flex items-center gap-6 text-left font-display text-5xl leading-[1.05] font-bold uppercase transition sm:text-6xl lg:text-7xl ${
                      isOpen ? "text-(--panel-accent)" : openId ? "opacity-40 hover:text-(--panel-accent) hover:opacity-100" : "hover:text-(--panel-accent)"
                    }`}
                  >
                    {project.title}
                    <span
                      aria-hidden="true"
                      className={`font-sans text-4xl font-extralight transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={`accordion-${project.id}`}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pt-4 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
                        <div className="flex min-h-56 flex-col justify-between gap-6 font-sans normal-case md:min-h-72">
                          <div className="space-y-3">
                            <h3 className="font-display text-2xl leading-none font-bold uppercase sm:text-3xl">
                              {project.title}
                            </h3>
                            <p className="text-sm leading-relaxed opacity-80">
                              {project.summary ?? "Project details coming soon."}
                            </p>
                          </div>

                          <button
                            type="button"
                            disabled
                            className="w-full cursor-not-allowed bg-[#131314] px-4 py-2.5 text-center text-xs font-semibold tracking-wider text-[#bdf059] uppercase"
                          >
                            View Project
                          </button>
                        </div>

                        <div className="relative min-h-56 w-full md:min-h-72">
                          {project.image && (
                            <Image
                              src={assetPath(project.image)}
                              alt={project.title}
                              fill
                              sizes="(min-width: 768px) 66vw, 100vw"
                              className="object-contain"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 border-t-2 border-current pt-3 text-xs leading-snug">
          <p className="font-semibold uppercase">Projects:</p>
          <div className="max-w-xs space-y-3 opacity-80">
            {category.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

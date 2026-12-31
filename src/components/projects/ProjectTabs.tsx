"use client";

import { useState } from "react";
import { getService, isDiscipline } from "@/data/services";
import { useSearchParams } from "next/navigation";
import { projectCategories, projectTabOrder, projects } from "@/data/projects";
import type { Discipline } from "@/types";
import { ProjectTemplate } from "./ProjectTemplate";

type PanelTheme = { bg: string; fg: string; accent: string };

// Panel colours per category. Graphic uses the lime/black set from the Services cards.
const themes: Record<Discipline, PanelTheme> = {
  interior: { bg: "#ebebea", fg: "#131314", accent: "#131314" },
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
  const open = list.find((p) => p.id === openId);
  // When the highlight colour is the text colour, dim the other items instead.
  const dimOthers = theme.accent === theme.fg;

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

        <div className="mt-6 grid flex-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start">
          <ul className="font-display text-5xl leading-[1.05] font-bold uppercase sm:text-6xl lg:text-[4.25rem]">
            {list.map((project) => {
              const isOpen = project.id === openId;
              return (
                <li key={project.id}>
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : project.id)}
                    className={`group flex items-center gap-4 text-left uppercase transition ${
                      isOpen ? "text-(--panel-accent)" : dimOthers && openId ? "opacity-40 hover:opacity-100" : "hover:text-(--panel-accent)"
                    }`}
                  >
                    {project.title}
                    {project.year && <span className="text-base font-medium opacity-70 sm:text-lg">({project.year})</span>}
                    <span
                      aria-hidden="true"
                      className={`font-sans text-4xl font-extralight transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && project.summary && <p className="mt-2 mb-4 max-w-md font-sans text-sm font-normal normal-case opacity-85">{project.summary}</p>}
                </li>
              );
            })}
          </ul>

          <div className="rounded-2xl border border-current/20 p-5 sm:p-6 lg:sticky lg:top-5">
            {open ? (
              <ProjectTemplate project={open} />
            ) : (
              <div className="flex min-h-[26rem] items-center justify-center rounded-xl border border-dashed border-current/25 p-8 text-center">
                <p className="max-w-xs text-sm uppercase opacity-70">Select a project to preview its template content and images.</p>
              </div>
            )}
          </div>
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

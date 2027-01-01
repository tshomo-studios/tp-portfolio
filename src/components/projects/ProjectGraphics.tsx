"use client";

import { useState } from "react";
import type { Project } from "@/types";
import { graphicLogos } from "./graphicLogos";

interface ProjectGraphicsProps {
  projects: Project[];
}

const DEFAULT_SELECTED_ID = "tshomo-studios";
const FOOTNOTE_ORDER = ["tshomo-studios", "rada", "umpheko"];

export function ProjectGraphics({ projects }: ProjectGraphicsProps) {
  const initialId = projects.find((p) => p.id === DEFAULT_SELECTED_ID)?.id ?? projects[0]?.id ?? null;
  const [selectedId, setSelectedId] = useState<string | null>(initialId);

  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];
  if (!selected) return null;

  const SelectedLogo = selected.logoKey ? graphicLogos[selected.logoKey] : null;

  const footnotes = [
    ...FOOTNOTE_ORDER.map((id) => projects.find((p) => p.id === id && p.category)).filter((p): p is Project => Boolean(p)),
    ...projects.filter((p) => p.category && !FOOTNOTE_ORDER.includes(p.id)),
  ];

  return (
    <div className="grid flex-1 gap-10 pt-8 md:grid-cols-2 md:gap-0">
      {/* Left column: active project preview */}
      <div className="flex flex-col justify-between md:border-r md:border-white/25 md:pr-10">
        <h2 className="font-display text-2xl leading-none font-bold uppercase sm:text-3xl">
          {selected.title}
        </h2>

        <div className="my-12 flex flex-1 items-center justify-center px-4">
          {SelectedLogo && (
            <div className="w-full max-w-sm text-white sm:max-w-md">
              <SelectedLogo className="mx-auto max-h-64 w-full" />
            </div>
          )}
        </div>

        {footnotes.length > 0 && (
          <ol className="space-y-0.5 text-xs leading-snug text-white/60">
            {footnotes.map((item, index) => (
              <li key={item.id}>
                {index + 1}. {item.title}/{item.category}
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Right column: clickable 3x2 grid of brand marks */}
      <div className="grid grid-cols-2 content-start items-center justify-items-center gap-x-8 gap-y-12 sm:grid-cols-3 md:content-center md:pl-10">
        {projects.map((project) => {
          const isActive = project.id === selected.id;
          const Logo = project.logoKey ? graphicLogos[project.logoKey] : null;
          return (
            <button
              key={project.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`Preview ${project.title}`}
              onClick={() => setSelectedId(project.id)}
              className={`group flex aspect-square w-full max-w-44 cursor-pointer items-center justify-center p-4 transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--panel-accent) motion-reduce:transition-none ${
                isActive
                  ? "text-(--panel-accent)"
                  : "text-[#d9d9d9] hover:scale-105 hover:text-(--panel-accent) motion-reduce:hover:scale-100"
              }`}
            >
              {Logo ? (
                <Logo className="max-h-full w-full" />
              ) : (
                <span className="font-display text-xl font-bold uppercase">{project.title}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

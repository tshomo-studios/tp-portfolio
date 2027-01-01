"use client";

import Image from "next/image";
import { useState } from "react";
import { assetPath } from "@/lib/assets";
import type { Project, ProjectCategory } from "@/types";

interface ProjectInteriorProps {
  projects: Project[];
  category: ProjectCategory;
}

export function ProjectInterior({ projects, category }: ProjectInteriorProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="flex flex-1 flex-col">
      <div className="mt-6 flex-1">
        <ul className="w-full">
          {projects.map((project) => {
            const isOpen = project.id === openId;
            return (
              <li key={project.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`accordion-${project.id}`}
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                  className={`group flex items-center gap-6 text-left font-display text-5xl leading-[1.05] font-bold uppercase transition sm:text-6xl lg:text-7xl ${
                    isOpen
                      ? "text-(--panel-accent)"
                      : openId
                        ? "opacity-40 hover:text-(--panel-accent) hover:opacity-100"
                        : "hover:text-(--panel-accent)"
                  }`}
                >
                  {project.title}
                  <span
                    aria-hidden="true"
                    className={`font-sans text-4xl font-extralight transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={`accordion-${project.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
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

      {category.notes.length > 0 && (
        <div className="mt-12 border-t-2 border-current pt-3 text-xs leading-snug">
          <p className="font-semibold uppercase">Projects:</p>
          <div className="max-w-xs space-y-3 opacity-80">
            {category.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

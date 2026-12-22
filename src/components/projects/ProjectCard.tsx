import Image from "next/image";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-foreground/10">
      <div className="relative aspect-[4/3] bg-foreground/5">
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-semibold">{project.title}</h3>
          <span className="text-xs opacity-50">{project.year}</span>
        </div>
        <p className="mt-2 text-sm opacity-70">{project.summary}</p>
      </div>
    </article>
  );
}

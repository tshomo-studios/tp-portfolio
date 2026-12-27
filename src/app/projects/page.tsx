import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectTabs } from "@/components/projects/ProjectTabs";
import { projectTabOrder } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="sr-only">Projects</h1>
      <Suspense fallback={<div className="min-h-[calc(100dvh-var(--header-h))]" />}>
        <ProjectTabs initialTab={projectTabOrder[0]} />
      </Suspense>
    </section>
  );
}

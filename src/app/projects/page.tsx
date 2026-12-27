import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectTabs } from "@/components/projects/ProjectTabs";
import { isDiscipline } from "@/data/services";
import { projectTabOrder } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

// Reads ?tab= at request time; the rest of the page is prerendered.
async function TabsFromParams({ searchParams }: { searchParams: PageProps<"/projects">["searchParams"] }) {
  const { tab } = await searchParams;
  return <ProjectTabs initialTab={isDiscipline(tab) ? tab : projectTabOrder[0]} />;
}

export default function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  return (
    <section>
      <h1 className="sr-only">Projects</h1>
      <Suspense fallback={<ProjectTabs initialTab={projectTabOrder[0]} />}>
        <TabsFromParams searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

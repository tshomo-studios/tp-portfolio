import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectTabs } from "@/components/projects/ProjectTabs";
import { isDiscipline, services } from "@/data/services";

export const metadata: Metadata = { title: "Projects" };

// Reads ?tab= at request time; the rest of the page is prerendered.
async function TabsFromParams({ searchParams }: { searchParams: PageProps<"/projects">["searchParams"] }) {
  const { tab } = await searchParams;
  return <ProjectTabs initialTab={isDiscipline(tab) ? tab : services[0].id} />;
}

export default function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  return (
    <section className="flex min-h-[calc(100dvh-var(--header-h))] flex-col">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-12">
        <h1 className="text-4xl font-semibold tracking-tight">Projects</h1>
        <Suspense fallback={<ProjectTabs initialTab={services[0].id} />}>
          <TabsFromParams searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

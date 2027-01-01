import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectTemplate } from "@/components/projects/ProjectTemplate";
import { getProjectById } from "@/data/projects";

export const metadata: Metadata = {
  title: "Project Template Example",
};

const panelTheme = {
  bg: "#ebebea",
  fg: "#131314",
};

export default function ProjectTemplateExamplePage() {
  const example = getProjectById("spatial-store");
  if (!example) notFound();

  return (
    <section
      className="min-h-[calc(100dvh-var(--header-h))] bg-(--panel-bg) px-6 py-6 text-(--panel-fg) sm:px-10"
      style={{ "--panel-bg": panelTheme.bg, "--panel-fg": panelTheme.fg } as React.CSSProperties}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <aside className="space-y-6 lg:pt-4">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] uppercase opacity-70">Example page</p>
          <h1 className="font-display text-5xl leading-[1.02] font-bold uppercase sm:text-6xl lg:text-7xl">Project Template</h1>
          <p className="max-w-md text-sm leading-relaxed opacity-80 sm:text-base">
            This page uses the existing project example as-is and follows the current design-system tokens for font, colors and spacing. Use it as the baseline for new project pages.
          </p>

          <div className="space-y-2 border-t border-current/25 pt-4 text-xs uppercase opacity-75">
            <p>Font: Bueno (display + body)</p>
            <p>Foreground: #131314</p>
            <p>Background: #ebebea</p>
          </div>
        </aside>

        <div className="rounded-2xl border border-current/20 p-5 sm:p-6 lg:p-7">
          <ProjectTemplate project={example} />
        </div>
      </div>
    </section>
  );
}

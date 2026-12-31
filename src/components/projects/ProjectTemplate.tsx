import Image from "next/image";
import { assetPath } from "@/lib/assets";
import type { Project } from "@/types";

type Props = {
  project: Project;
};

export function ProjectTemplate({ project }: Props) {
  const gallery = project.gallery ?? (project.image ? [{ src: project.image, alt: project.title }] : []);
  const hero = gallery[0];
  const supporting = gallery.slice(1, 3);

  return (
    <article className="space-y-6 lg:space-y-8">
      <header className="space-y-3">
        <p className="text-[0.7rem] font-semibold tracking-[0.2em] uppercase opacity-70">Selected project</p>
        <h3 className="font-display text-3xl leading-tight font-bold uppercase sm:text-4xl">{project.title}</h3>
        {project.summary && <p className="max-w-xl text-sm leading-relaxed opacity-85 sm:text-base">{project.summary}</p>}
      </header>

      <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 sm:text-sm">
        <div className="rounded-lg border border-current/20 p-3">
          <dt className="opacity-60">Year</dt>
          <dd className="mt-1 font-semibold">{project.year ?? "TBD"}</dd>
        </div>
        <div className="rounded-lg border border-current/20 p-3">
          <dt className="opacity-60">Location</dt>
          <dd className="mt-1 font-semibold">{project.location ?? "TBD"}</dd>
        </div>
        <div className="col-span-2 rounded-lg border border-current/20 p-3">
          <dt className="opacity-60">Services</dt>
          <dd className="mt-1 font-semibold">{project.services?.join(" · ") || "TBD"}</dd>
        </div>
      </dl>

      {hero && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-current/15 bg-black/10">
          <Image
            src={assetPath(hero.src)}
            alt={hero.alt}
            fill
            sizes="(min-width: 1280px) 36vw, (min-width: 1024px) 44vw, 100vw"
            className="object-cover"
          />
        </div>
      )}

      {supporting.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {supporting.map((media) => (
            <div key={`${project.id}-${media.src}-${media.alt}`} className="relative aspect-square overflow-hidden rounded-xl border border-current/15 bg-black/10">
              <Image src={assetPath(media.src)} alt={media.alt} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {project.body && project.body.length > 0 && (
        <div className="space-y-3 border-t border-current/20 pt-5 text-sm leading-relaxed opacity-85">
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
    </article>
  );
}

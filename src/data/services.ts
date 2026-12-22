import type { Discipline, Service } from "@/types";

/** Single source of truth for the three disciplines. Used by Home, Projects and Quote. */
export const services: Service[] = [
  {
    id: "product",
    name: "Product Design",
    blurb: "From early concept to manufacturable product: research, form, CAD and prototyping.",
    icon: "◆",
  },
  {
    id: "graphic",
    name: "Graphic Design",
    blurb: "Brand identities, packaging, print and digital assets that communicate clearly.",
    icon: "●",
  },
  {
    id: "interior",
    name: "Interior Design",
    blurb: "Residential and commercial spaces planned, styled and sourced end to end.",
    icon: "■",
  },
];

export const disciplineIds = services.map((s) => s.id);

export function isDiscipline(value: unknown): value is Discipline {
  return typeof value === "string" && (disciplineIds as string[]).includes(value);
}

export function getService(id: Discipline): Service {
  return services.find((s) => s.id === id)!;
}

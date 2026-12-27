import type { Discipline, Project, ProjectCategory } from "@/types";

/** Order of the tabs on the Projects page. */
export const projectTabOrder: Discipline[] = ["interior", "product", "graphic"];

// Project names from the design mock-up. Add `summary`, `year` and `image` (under /public/projects) per project.
export const projects: Project[] = [
  { id: "spatial-store", discipline: "interior", title: "Spatial/Store Design" },
  { id: "residential", discipline: "interior", title: "Residential Design" },
  { id: "hospitality", discipline: "interior", title: "Hospitality Design" },
  { id: "furniture", discipline: "product", title: "Furniture Design" },
  { id: "art-toy", discipline: "product", title: "Art Toy Design" },
  { id: "tile-product", discipline: "product", title: "Tile Design" },
  { id: "car-parts", discipline: "product", title: "Car Parts" },
  { id: "logohub-tshomo", discipline: "graphic", title: "Logohub: Tshomo" },
  { id: "logohub-rada", discipline: "graphic", title: "Logohub: Rada" },
  { id: "tile-graphic", discipline: "graphic", title: "Tile Design" },
  { id: "brand-development", discipline: "graphic", title: "Brand Development" },
];

// Intro text adapted from the mock-up. TODO: replace with final copy.
export const projectCategories: Record<Discipline, ProjectCategory> = {
  interior: {
    discipline: "interior",
    intro: "Interior design work showing the skills I developed working with the companies and clients who approached me for my services.",
    notes: [
      "Interior design work showing the skills I developed working with the companies and clients who approached me for my services.",
    ],
  },
  product: {
    discipline: "product",
    intro: "Creating the objects and ornaments that inhabit a space and bring it to life.",
    notes: [
      "Product design work showing the skills I developed working with the companies and clients who approached me for my services.",
    ],
  },
  graphic: {
    discipline: "graphic",
    intro: "Graphic design work showing the skills I developed working with the companies and clients who approached me for my services.",
    notes: [
      "Graphic design work showing the skills I developed working with the companies and clients who approached me for my services.",
    ],
  },
};

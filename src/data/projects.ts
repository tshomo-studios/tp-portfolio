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
  {
    id: "rada",
    discipline: "graphic",
    title: "Rada",
    category: "Sportswear",
    logoKey: "rada",
  },
  {
    id: "tshomo-studios",
    discipline: "graphic",
    title: "Tshomo Studios",
    category: "Animation and video games",
    logoKey: "tshomo",
  },
  {
    id: "mark-03",
    discipline: "graphic",
    title: "Logo Mark",
    logoKey: "mark",
  },
  {
    id: "maxhosa-lifestyle",
    discipline: "graphic",
    title: "Maxhosa Lifestyle",
    logoKey: "maxhosa",
  },
  {
    id: "umpheko",
    discipline: "graphic",
    title: "Umpheko",
    category: "Food and culinary",
    logoKey: "umpheko",
  },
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
    intro: "Ideas in many design industries makes me a master of none. However, I believe they all tread into something meaningful.",
    notes: [],
  },
};

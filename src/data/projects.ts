import type { Discipline, Project, ProjectCategory } from "@/types";

/** Order of the tabs on the Projects page. */
export const projectTabOrder: Discipline[] = ["interior", "product", "graphic"];

const placeholderGallery = {
  portrait: [
    { src: "/hero-portrait.png", alt: "Process image" },
    { src: "/about-portrait.jpeg", alt: "Project context image" },
  ],
  landscape: [
    { src: "/about-portrait.jpeg", alt: "Final result overview" },
    { src: "/hero-portrait.png", alt: "Material or detail close-up" },
  ],
};

// Project names from the design mock-up, now in a reusable template shape.
// Replace placeholder media paths with final CDN-backed project imagery.
export const projects: Project[] = [
  {
    id: "spatial-store",
    discipline: "interior",
    title: "Spatial/Store Design",
    year: 2026,
    location: "Johannesburg",
    summary: "Retail space concept balancing movement, product display and brand storytelling.",
    services: ["Concept", "3D visualisation", "Material selection"],
    image: "/about-portrait.jpeg",
    gallery: placeholderGallery.landscape,
    body: [
      "This concept explored clear customer flow, modular fixtures and high-contrast merchandising zones.",
      "The final direction focused on adaptable display systems that can evolve with seasonal campaigns.",
    ],
  },
  {
    id: "residential",
    discipline: "interior",
    title: "Residential Design",
    year: 2025,
    location: "Pretoria",
    summary: "Warm contemporary residential interiors tailored for day-to-day comfort and longevity.",
    services: ["Space planning", "FF&E", "Styling"],
    image: "/hero-portrait.png",
    gallery: placeholderGallery.portrait,
    body: [
      "Layouts were refined around natural light and family circulation patterns.",
      "Material palettes prioritized durability and tactile warmth across living and private zones.",
    ],
  },
  {
    id: "hospitality",
    discipline: "interior",
    title: "Hospitality Design",
    year: 2024,
    location: "Cape Town",
    summary: "Guest-forward interiors designed to feel premium while staying operationally practical.",
    services: ["Brand interpretation", "Interior concept", "Supplier coordination"],
    image: "/about-portrait.jpeg",
    gallery: placeholderGallery.landscape,
    body: [
      "The project balances atmosphere and throughput in service-focused spaces.",
      "Lighting and finish decisions were aligned to both mood and maintenance realities.",
    ],
  },
  {
    id: "furniture",
    discipline: "product",
    title: "Furniture Design",
    year: 2026,
    location: "Johannesburg",
    summary: "Functional furniture concepts developed from sketch to production-ready CAD.",
    services: ["Ideation", "CAD", "Prototype support"],
    image: "/hero-portrait.png",
    gallery: placeholderGallery.portrait,
    body: [
      "Each piece aimed to strike a balance between sculptural expression and everyday usability.",
      "Joinery, material cost and manufacturability informed decisions from early stages.",
    ],
  },
  {
    id: "art-toy",
    discipline: "product",
    title: "Art Toy Design",
    year: 2025,
    location: "Remote collaboration",
    summary: "Collectible toy exploration rooted in character, form language and production constraints.",
    services: ["Character concept", "3D form development", "Production packaging"],
    image: "/about-portrait.jpeg",
    gallery: placeholderGallery.landscape,
    body: [
      "Silhouettes were iterated rapidly to preserve personality at different scales.",
      "Part splits and tolerance checks were built into the modelling workflow for cleaner manufacturing handoff.",
    ],
  },
  {
    id: "tile-product",
    discipline: "product",
    title: "Tile Design",
    year: 2024,
    location: "Johannesburg",
    summary: "A modular tile range with repeatable geometry and manufacturing-aware detailing.",
    services: ["Surface concept", "Pattern systems", "Fabrication guidance"],
    image: "/hero-portrait.png",
    gallery: placeholderGallery.portrait,
    body: [
      "Design intent centered on combinable modules that create variety across installations.",
      "Prototype feedback informed edge treatment and visual rhythm across the set.",
    ],
  },
  {
    id: "car-parts",
    discipline: "product",
    title: "Car Parts",
    year: 2023,
    location: "Gauteng",
    summary: "Automotive component concepts focused on fit, robustness and manufacturing feasibility.",
    services: ["Engineering handoff", "CAD detailing", "Fitment review"],
    image: "/about-portrait.jpeg",
    gallery: placeholderGallery.landscape,
    body: [
      "The workflow emphasized dimensional precision and compatibility with existing assemblies.",
      "Iterative testing reduced friction between concept intent and fabrication outcomes.",
    ],
  },
  {
    id: "logohub-tshomo",
    discipline: "graphic",
    title: "Logohub: Tshomo",
    year: 2026,
    location: "Johannesburg",
    summary: "Identity direction exploring geometric forms and confident typographic hierarchy.",
    services: ["Logo design", "Identity system", "Application mockups"],
    image: "/hero-portrait.png",
    gallery: placeholderGallery.portrait,
    body: [
      "The symbol system was built for strong recognition in both print and digital contexts.",
      "Variants were tested across small-scale social applications and large-format collateral.",
    ],
  },
  {
    id: "logohub-rada",
    discipline: "graphic",
    title: "Logohub: Rada",
    year: 2025,
    location: "Remote collaboration",
    summary: "A flexible brand identity built around contrast, legibility and repeatable layout rules.",
    services: ["Brand strategy", "Visual identity", "Guideline starter kit"],
    image: "/about-portrait.jpeg",
    gallery: placeholderGallery.landscape,
    body: [
      "Direction focused on clarity and consistency across multi-platform touchpoints.",
      "A compact style-guide enabled easier handoff to social, web and print teams.",
    ],
  },
  {
    id: "tile-graphic",
    discipline: "graphic",
    title: "Tile Design",
    year: 2024,
    location: "Johannesburg",
    summary: "Graphic pattern development for tile surfaces and supporting promotional media.",
    services: ["Pattern design", "Color systems", "Marketing visuals"],
    image: "/hero-portrait.png",
    gallery: placeholderGallery.portrait,
    body: [
      "Pattern families were generated to scale from single product views to full environment displays.",
      "Colorways were tuned for both digital previews and print-production constraints.",
    ],
  },
  {
    id: "brand-development",
    discipline: "graphic",
    title: "Brand Development",
    year: 2023,
    location: "Johannesburg",
    summary: "End-to-end brand development covering voice, visuals and rollout-ready core assets.",
    services: ["Brand narrative", "Identity direction", "Digital templates"],
    image: "/about-portrait.jpeg",
    gallery: placeholderGallery.landscape,
    body: [
      "The process aligned business intent with visual language and communication priorities.",
      "Final outputs included modular assets designed for rapid content production.",
    ],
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
    intro: "Graphic design work showing the skills I developed working with the companies and clients who approached me for my services.",
    notes: [
      "Graphic design work showing the skills I developed working with the companies and clients who approached me for my services.",
    ],
  },
};

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

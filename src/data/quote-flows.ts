import type { Discipline, Question, QuoteFlowDefinition } from "@/types";

// Edit questions here. Components render whatever is defined, no JSX changes needed.
const timeline: Question = {
  id: "timeline",
  label: "When would you like the project completed?",
  type: "single",
  options: ["As soon as possible", "1–3 months", "3–6 months", "6+ months", "Flexible"],
  required: true,
};

const budget: Question = {
  id: "budget",
  label: "What is your approximate budget?",
  type: "single",
  options: ["Under R25k", "R25k–R75k", "R75k–R200k", "R200k+", "Not sure yet"],
  required: true,
};

const notes: Question = {
  id: "notes",
  label: "Anything else we should know?",
  type: "text",
  help: "Links, references, constraints: whatever helps us understand the project.",
};

export const quoteFlows: Record<Discipline, QuoteFlowDefinition> = {
  product: {
    discipline: "product",
    intro: "A few questions about your product so we can scope the work.",
    questions: [
      {
        id: "stage",
        label: "What stage is your product at?",
        type: "single",
        options: ["Just an idea", "Sketches / early concept", "Working prototype", "Existing product to redesign"],
        required: true,
      },
      {
        id: "category",
        label: "What kind of product is it?",
        type: "single",
        options: ["Consumer electronics", "Furniture / homeware", "Tools / hardware", "Packaging", "Other"],
        required: true,
      },
      {
        id: "deliverables",
        label: "Which services do you need?",
        type: "multi",
        options: ["User research", "Concept design", "3D CAD", "Prototyping", "Manufacturing support"],
        required: true,
      },
      { ...timeline },
      { ...budget },
      { ...notes },
    ],
  },
  graphic: {
    discipline: "graphic",
    intro: "Tell us about the design work you need.",
    questions: [
      {
        id: "projectType",
        label: "What type of project is this?",
        type: "multi",
        options: ["Branding / logo", "Packaging", "Print", "Digital / social", "Signage"],
        required: true,
      },
      {
        id: "existingAssets",
        label: "Do you have existing brand assets?",
        type: "single",
        options: ["Yes, full guidelines", "Some (logo, colours)", "No, starting fresh"],
        required: true,
      },
      {
        id: "deliverableCount",
        label: "Roughly how many deliverables?",
        type: "range",
        min: 1,
        max: 30,
        step: 1,
        unit: "items",
        required: true,
      },
      { ...timeline },
      { ...budget },
      { ...notes },
    ],
  },
  interior: {
    discipline: "interior",
    intro: "Help us understand your space and what you'd like done.",
    questions: [
      {
        id: "spaceType",
        label: "What type of space is it?",
        type: "single",
        options: ["Residential", "Commercial / office", "Hospitality / retail"],
        required: true,
      },
      {
        id: "area",
        label: "Approximate size of the area?",
        type: "range",
        min: 10,
        max: 1000,
        step: 10,
        unit: "m²",
        required: true,
      },
      {
        id: "scope",
        label: "What scope do you need?",
        type: "single",
        options: ["Concept only", "Full design", "Design + sourcing", "Design + project management"],
        required: true,
      },
      {
        id: "style",
        label: "Which styles do you like?",
        type: "multi",
        options: ["Minimal", "Scandinavian", "Industrial", "Contemporary", "Classic", "Eclectic"],
      },
      {
        id: "location",
        label: "Where is the space located?",
        type: "text",
        required: true,
      },
      {
        id: "startDate",
        label: "Preferred start date",
        type: "date",
      },
      { ...budget },
      { ...notes },
    ],
  },
};

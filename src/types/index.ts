export type Discipline = "product" | "graphic" | "interior";

export interface Service {
  id: Discipline;
  name: string;
  blurb: string;
  icon: string;
}

/** Background and text colour of a service card (and of its quote flow). */
export interface CardColors {
  bg: string;
  fg: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  discipline: Discipline;
  /** Shown under the title when the project is opened. */
  summary?: string;
  year?: number;
  /** Shown beside the list when the project is opened, e.g. /projects/art-toy.png */
  image?: string;
  location?: string;
  services?: string[];
  /** Rich content paragraphs shown in the project template panel. */
  body?: string[];
  /** Optional gallery. The first item is treated as the hero image. */
  gallery?: ProjectMedia[];
}

export interface ProjectCategory {
  discipline: Discipline;
  /** Short line under the "Projects:" label at the top of the panel. */
  intro: string;
  /** Small paragraphs under the rule at the bottom of the panel. */
  notes: string[];
}

export type QuestionType = "single" | "multi" | "text" | "range" | "date";

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  help?: string;
  options?: string[];
  required?: boolean;
  /** For "range": min/max/step and a unit shown next to the value. */
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export interface QuoteFlowDefinition {
  discipline: Discipline;
  intro: string;
  questions: Question[];
}

export type Answer = string | string[];
export type Answers = Record<string, Answer>;

export interface ContactDetails {
  name: string;
  email: string;
  phone: string;
}

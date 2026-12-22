export type Discipline = "product" | "graphic" | "interior";

export interface Service {
  id: Discipline;
  name: string;
  blurb: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  discipline: Discipline;
  summary: string;
  year: number;
  image?: string;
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

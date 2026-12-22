"use server";

import { z } from "zod";
import { disciplineIds } from "@/data/services";
import { quoteFlows } from "@/data/quote-flows";
import type { Discipline } from "@/types";

const quoteSchema = z.object({
  service: z.enum(disciplineIds as [Discipline, ...Discipline[]]),
  answers: z.record(z.string(), z.union([z.string(), z.array(z.string())])),
  contact: z.object({
    name: z.string().trim().min(1, "Name is required"),
    email: z.email("A valid email is required"),
    phone: z.string().trim().optional().default(""),
  }),
});

export type QuoteSubmission = z.input<typeof quoteSchema>;
export type SubmitQuoteResult = { ok: true } | { ok: false; error: string };

export async function submitQuote(input: QuoteSubmission): Promise<SubmitQuoteResult> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission" };
  }

  const { service, answers, contact } = parsed.data;

  // Server-side check that every required question in the flow was answered.
  const missing = quoteFlows[service].questions.filter((q) => {
    if (!q.required) return false;
    const value = answers[q.id];
    return value === undefined || (Array.isArray(value) ? value.length === 0 : value.trim() === "");
  });
  if (missing.length > 0) {
    return { ok: false, error: `Missing answer: ${missing[0].label}` };
  }

  // TODO: deliver the lead somewhere real (email via Resend, a database, a CRM…).
  console.log("[quote] new submission", JSON.stringify({ service, contact, answers }, null, 2));

  return { ok: true };
}

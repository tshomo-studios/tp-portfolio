"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { quoteFlows } from "@/data/quote-flows";
import { getService, isDiscipline, serviceColors } from "@/data/services";
import type { Answers, ContactDetails, Discipline, Question } from "@/types";
import { QuoteSelector } from "./QuoteSelector";
import { StepRenderer } from "./StepRenderer";
import { ProgressBar } from "./ProgressBar";
import { Summary } from "./Summary";
import { applyPageColors, expandIntoPage } from "./expandIntoPage";

// Pause after a single-choice pick so the selection shows before moving on.
const AUTO_ADVANCE_MS = 350;

const emptyContact: ContactDetails = { name: "", email: "", phone: "" };

function isAnswered(question: Question, answers: Answers) {
  if (question.type === "range") return true; // a slider always has a value (defaults to min)
  const value = answers[question.id];
  if (value === undefined) return false;
  return Array.isArray(value) ? value.length > 0 : value.trim() !== "";
}

export function QuoteFlow({ initialService }: { initialService: Discipline | null }) {
  const searchParams = useSearchParams();
  const queryService = searchParams.get("service");
  const [service, setService] = useState<Discipline | null>(isDiscipline(queryService) ? queryService : initialService);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<ContactDetails>(emptyContact);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pending, startTransition] = useTransition();
  const advanceTimer = useRef<number | undefined>(undefined);

  // Never auto-advance after the step changed some other way (e.g. Back).
  useEffect(() => () => window.clearTimeout(advanceTimer.current), [step, service]);

  // While a service is chosen the whole page takes on its card's colours.
  useEffect(() => {
    applyPageColors(service ? serviceColors[service] : null);
  }, [service]);
  // Restore the site colours when leaving the quote page.
  useEffect(() => () => applyPageColors(null), []);

  function chooseService(id: Discipline | null) {
    setService(id);
    setStep(0);
    setAnswers({});
    setError(null);
    window.history.replaceState(null, "", id ? `?service=${id}` : window.location.pathname);
  }

  // Step 0: pick a service. The clicked card expands to fill the screen first.
  if (!service) {
    return (
      <QuoteSelector onSelect={(id, card) => expandIntoPage(card, serviceColors[id], () => chooseService(id))} />
    );
  }

  const { questions, intro } = quoteFlows[service];
  const contactStep = questions.length;
  const reviewStep = questions.length + 1;
  const totalSteps = questions.length + 2;
  const serviceName = getService(service).name;

  if (submitted) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center">
        <h1 className="text-4xl font-semibold tracking-tight">Thanks, {contact.name.split(" ")[0]}!</h1>
        <p className="mt-4 opacity-70">
          We&apos;ve received your {serviceName.toLowerCase()} enquiry and will be in touch at {contact.email}.
        </p>
        <Link href="/projects" className="mt-8 rounded-full border border-foreground/20 px-6 py-3">
          Browse projects
        </Link>
      </div>
    );
  }

  const question = step < contactStep ? questions[step] : null;
  const contactValid = contact.name.trim() !== "" && /\S+@\S+\.\S+/.test(contact.email);
  const canContinue = question
    ? !question.required || isAnswered(question, answers)
    : step === contactStep
      ? contactValid
      : true;

  function next() {
    // Commit the slider's default so it's included in the submission.
    if (question?.type === "range" && answers[question.id] === undefined) {
      setAnswers((a) => ({ ...a, [question.id]: String(question.min ?? 0) }));
    }
    setStep((s) => Math.min(s + 1, reviewStep));
  }

  function back() {
    if (step === 0) chooseService(null);
    else setStep((s) => s - 1);
  }

  function submit() {
    setError(null);
    startTransition(async () => {
      const missing = questions.find((question) => !isAnswered(question, answers));
      if (missing) {
        setError(`Missing answer: ${missing.label}`);
        return;
      }
      if (!contact.name.trim()) {
        setError("Name is required");
        return;
      }
      if (!/\S+@\S+\.\S+/.test(contact.email)) {
        setError("A valid email is required");
        return;
      }
      setSubmitted(true);
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 animate-[fade-in_0.5s_ease_both] flex-col motion-reduce:animate-none">
      <header>
        <p className="text-sm uppercase tracking-widest opacity-60">{serviceName} quote</p>
        {step === 0 && <p className="mt-2 opacity-70">{intro}</p>}
        <ProgressBar current={step + 1} total={totalSteps} />
      </header>

      <div className="flex flex-1 flex-col justify-center py-12">
        {question && (
          <>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {question.label}
              {!question.required && <span className="ml-2 text-base font-normal opacity-50">(optional)</span>}
            </h2>
            {question.help && <p className="mt-2 opacity-60">{question.help}</p>}
            <div className="mt-8">
              <StepRenderer
                question={question}
                value={answers[question.id]}
                onChange={(value) => setAnswers((a) => ({ ...a, [question.id]: value }))}
                onCommit={() => {
                  window.clearTimeout(advanceTimer.current);
                  advanceTimer.current = window.setTimeout(next, AUTO_ADVANCE_MS);
                }}
              />
            </div>
          </>
        )}

        {step === contactStep && (
          <>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">How can we reach you?</h2>
            <div className="mt-8 grid gap-4">
              {(
                [
                  { key: "name", label: "Full name", type: "text", autoComplete: "name" },
                  { key: "email", label: "Email", type: "email", autoComplete: "email" },
                  { key: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
                ] as const
              ).map((field) => (
                <label key={field.key} className="grid gap-2 text-sm">
                  <span className="opacity-70">{field.label}</span>
                  <input
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={contact[field.key]}
                    onChange={(e) => setContact((c) => ({ ...c, [field.key]: e.target.value }))}
                    className="rounded-xl border border-foreground/15 bg-transparent px-4 py-3 text-base outline-none focus:border-foreground"
                  />
                </label>
              ))}
            </div>
          </>
        )}

        {step === reviewStep && (
          <>
            <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">Review your request</h2>
            <Summary questions={questions} answers={answers} contact={contact} onEdit={setStep} />
          </>
        )}

        {error && (
          <p role="alert" className="mt-6 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>

      <footer className="flex items-center justify-between border-t border-foreground/10 pt-6">
        <button type="button" onClick={back} className="text-sm opacity-60 hover:opacity-100">
          ← {step === 0 ? "Change service" : "Back"}
        </button>
        {step === reviewStep ? (
          <button
            type="button"
            onClick={submit}
            disabled={pending}
            className="rounded-full bg-foreground px-6 py-3 text-background disabled:opacity-40"
          >
            {pending ? "Sending…" : "Submit request"}
          </button>
        ) : (
          <button
            type="button"
            onClick={next}
            disabled={!canContinue}
            className="rounded-full bg-foreground px-6 py-3 text-background disabled:opacity-40"
          >
            Next
          </button>
        )}
      </footer>
    </div>
  );
}

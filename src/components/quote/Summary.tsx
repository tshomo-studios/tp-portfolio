import type { Answers, ContactDetails, Question } from "@/types";

interface Props {
  questions: Question[];
  answers: Answers;
  contact: ContactDetails;
  onEdit: (stepIndex: number) => void;
}

function format(question: Question, value: Answers[string] | undefined) {
  if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) return "-";
  const text = Array.isArray(value) ? value.join(", ") : value;
  return question.unit ? `${text} ${question.unit}` : text;
}

export function Summary({ questions, answers, contact, onEdit }: Props) {
  return (
    <dl className="divide-y divide-foreground/10 rounded-2xl border border-foreground/10">
      {questions.map((q, i) => (
        <div key={q.id} className="flex items-start justify-between gap-4 p-4">
          <div>
            <dt className="text-sm opacity-60">{q.label}</dt>
            <dd className="mt-1">{format(q, answers[q.id])}</dd>
          </div>
          <button type="button" onClick={() => onEdit(i)} className="text-sm underline opacity-60 hover:opacity-100">
            Edit
          </button>
        </div>
      ))}
      <div className="flex items-start justify-between gap-4 p-4">
        <div>
          <dt className="text-sm opacity-60">Contact</dt>
          <dd className="mt-1">
            {contact.name} · {contact.email}
            {contact.phone && ` · ${contact.phone}`}
          </dd>
        </div>
        <button
          type="button"
          onClick={() => onEdit(questions.length)}
          className="text-sm underline opacity-60 hover:opacity-100"
        >
          Edit
        </button>
      </div>
    </dl>
  );
}

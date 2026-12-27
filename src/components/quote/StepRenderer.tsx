import type { Answer, Question } from "@/types";

interface Props {
  question: Question;
  value: Answer | undefined;
  onChange: (value: Answer) => void;
  /** Called after a final choice (single-choice questions), e.g. to move on. */
  onCommit?: () => void;
}

const optionClass = (selected: boolean) =>
  `rounded-xl border px-4 py-3 text-left transition ${
    selected ? "border-foreground bg-foreground text-background" : "border-foreground/15 hover:border-foreground/40"
  }`;

const inputClass =
  "w-full rounded-xl border border-foreground/15 bg-transparent px-4 py-3 outline-none focus:border-foreground";

/** Renders a single question based on its `type`. Add new types here. */
export function StepRenderer({ question, value, onChange, onCommit }: Props) {
  switch (question.type) {
    case "single":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {question.options?.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                onCommit?.();
              }}
              className={optionClass(value === option)}
            >
              {option}
            </button>
          ))}
        </div>
      );

    case "multi": {
      const selected = Array.isArray(value) ? value : [];
      const toggle = (option: string) =>
        onChange(selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option]);
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {question.options?.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={selected.includes(option)}
              onClick={() => toggle(option)}
              className={optionClass(selected.includes(option))}
            >
              {option}
            </button>
          ))}
        </div>
      );
    }

    case "range": {
      const min = question.min ?? 0;
      const current = typeof value === "string" && value !== "" ? Number(value) : min;
      return (
        <div>
          <p className="text-3xl font-semibold">
            {current} <span className="text-base font-normal opacity-60">{question.unit}</span>
          </p>
          <input
            type="range"
            min={min}
            max={question.max ?? 100}
            step={question.step ?? 1}
            value={current}
            onChange={(e) => onChange(e.target.value)}
            className="mt-4 w-full accent-foreground"
            aria-label={question.label}
          />
        </div>
      );
    }

    case "date":
      return (
        <input
          type="date"
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
          aria-label={question.label}
        />
      );

    case "text":
    default:
      return (
        <textarea
          rows={4}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
          aria-label={question.label}
        />
      );
  }
}

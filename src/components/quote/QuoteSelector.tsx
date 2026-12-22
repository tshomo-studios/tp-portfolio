import { services } from "@/data/services";
import type { Discipline } from "@/types";

export function QuoteSelector({ onSelect }: { onSelect: (id: Discipline) => void }) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <h1 className="text-4xl font-semibold tracking-tight">Get a quote</h1>
      <p className="mt-3 opacity-70">Which service are you interested in?</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelect(service.id)}
            className="flex flex-col items-start rounded-2xl border border-foreground/10 p-6 text-left transition hover:border-foreground/40"
          >
            <span className="text-2xl" aria-hidden>
              {service.icon}
            </span>
            <span className="mt-4 font-semibold">{service.name}</span>
            <span className="mt-2 text-sm opacity-70">{service.blurb}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

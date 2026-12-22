import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteFlow } from "@/components/quote/QuoteFlow";
import { isDiscipline } from "@/data/services";

export const metadata: Metadata = { title: "Get a quote" };

// Reads ?service= at request time; the rest of the page is prerendered.
async function FlowFromParams({ searchParams }: { searchParams: PageProps<"/quote">["searchParams"] }) {
  const { service } = await searchParams;
  return <QuoteFlow initialService={isDiscipline(service) ? service : null} />;
}

export default function QuotePage({ searchParams }: PageProps<"/quote">) {
  return (
    <section className="flex min-h-[calc(100dvh-var(--header-h))] flex-col">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-12">
        <Suspense fallback={<div className="flex-1" />}>
          <FlowFromParams searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
